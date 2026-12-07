# Cozy Town bug hunt · Round 55

Tested **2026120641**, commit **8401f4ae** on **claude/hunt-fixes**. Local Playwright Chromium profiles were PC 1366 × 768 with keyboard and mouse, iPad landscape 1180 × 820 with touch, and sideways iPhone 844 × 390 with touch. Light and dark themes, daylight and snowy winter night were covered. Independent test saves and one local presence relay powered the six-client playtest. The fetched tip includes the named gameplay commit 53448f8c. The subsequent commit changes documentation only. Selected test dates, starting cash and positions made the replays comparable. Native Playwright keyboard, mouse and touch inputs exercised the player actions.

**New findings** · 1 lag · 1 scuff · 2 not working.

## Verify · Round 54 fixes

| Previous finding | Result | Evidence |
| --- | --- | --- |
| r54 C01 · Blank Adopt name through closing and colour change | **Fixed.** 4/4 replays. The input stayed blank through 20:00 and after tapping a different colour. At reopening, an empty submission adopted the newly selected coat under the suggested name. | [PC](round-55/pc-r55-verify-adopt-blank-before.jpg) · [PC](round-55/pc-r55-verify-adopt-blank-after.jpg) · [PC](round-55/pc-r55-verify-adopt-blank-colour.jpg) · [PC](round-55/pc-r55-verify-adopt-suggested-fallback.jpg) · [Sideways iPhone](round-55/iphone-r55-verify-adopt-blank-before.jpg) · [Sideways iPhone](round-55/iphone-r55-verify-adopt-blank-after.jpg) · [Sideways iPhone](round-55/iphone-r55-verify-adopt-blank-colour.jpg) · [Sideways iPhone](round-55/iphone-r55-verify-adopt-suggested-fallback.jpg) · [iPad](round-55/ipad-r55-verify-adopt-blank-before.jpg) · [iPad](round-55/ipad-r55-verify-adopt-blank-after.jpg) · [iPad](round-55/ipad-r55-verify-adopt-blank-colour.jpg) · [iPad](round-55/ipad-r55-verify-adopt-suggested-fallback.jpg) |
| r54 C02 · Initial claw Play button at 23:00 and 07:00 | **Fixed.** 4/4 replays. The same open card disabled Play at closing, showed the hours note, and enabled Play again when the store opened. The paid attempt cost 10 coins. | [PC](round-55/pc-r55-verify-claw-before.jpg) · [PC](round-55/pc-r55-verify-claw-closed.jpg) · [PC](round-55/pc-r55-verify-claw-reopened.jpg) · [PC](round-55/pc-r55-verify-claw-paid.jpg) · [Sideways iPhone](round-55/iphone-r55-verify-claw-before.jpg) · [Sideways iPhone](round-55/iphone-r55-verify-claw-closed.jpg) · [Sideways iPhone](round-55/iphone-r55-verify-claw-reopened.jpg) · [Sideways iPhone](round-55/iphone-r55-verify-claw-paid.jpg) · [iPad](round-55/ipad-r55-verify-claw-before.jpg) · [iPad](round-55/ipad-r55-verify-claw-closed.jpg) · [iPad](round-55/ipad-r55-verify-claw-reopened.jpg) · [iPad](round-55/ipad-r55-verify-claw-paid.jpg) |
| r54 B01 · Both Salon waiting bench seats | **Fixed.** 4/4 replays. Both seats offered Sit down. The local view faced the room and the other player saw the seated avatar. | [PC](round-55/pc-r55-verify-bench-0-0-seat.jpg) · [Sideways iPhone](round-55/iphone-r55-verify-bench-0-0-watcher.jpg) · [Sideways iPhone](round-55/iphone-r55-verify-bench-0-1-seat.jpg) · [PC](round-55/pc-r55-verify-bench-0-1-watcher.jpg) · [iPad](round-55/ipad-r55-verify-bench-1-0-seat.jpg) · [Sideways iPhone](round-55/iphone-r55-verify-bench-1-0-watcher.jpg) · [Sideways iPhone](round-55/iphone-r55-verify-bench-1-1-seat.jpg) · [iPad](round-55/ipad-r55-verify-bench-1-1-watcher.jpg) |
| r54 A01 · Doorstep lamp shade after Bye | **Fixed.** 6/6 paid scenes drew and freed all four tracked materials. pc light settled uses 131 → 131 → 131 · iphone dark settled uses 138 → 138 → 138. | [PC](round-55/pc-r55-find-pizza-material-0-0-open.jpg) · [PC](round-55/pc-r55-find-pizza-material-0-0-closed.jpg) · [PC](round-55/pc-r55-find-pizza-material-0-1-open.jpg) · [PC](round-55/pc-r55-find-pizza-material-0-1-closed.jpg) · [PC](round-55/pc-r55-find-pizza-material-0-2-open.jpg) · [PC](round-55/pc-r55-find-pizza-material-0-2-closed.jpg) · [Sideways iPhone](round-55/iphone-r55-find-pizza-material-1-0-open.jpg) · [Sideways iPhone](round-55/iphone-r55-find-pizza-material-1-0-closed.jpg) · [Sideways iPhone](round-55/iphone-r55-find-pizza-material-1-1-open.jpg) · [Sideways iPhone](round-55/iphone-r55-find-pizza-material-1-1-closed.jpg) · [Sideways iPhone](round-55/iphone-r55-find-pizza-material-1-2-open.jpg) · [Sideways iPhone](round-55/iphone-r55-find-pizza-material-1-2-closed.jpg) |

## Confirmed findings

Severity 1 is limited. Severity 2 affects a regular play action. Severity 3 blocks play or loses progress.

| ID | Kind | Severity | Where | What | Evidence |
| --- | --- | --- | --- | --- | --- |
| C01 | Not working | 2 | Cozy Park Pet Show stage, town (−34.30, 22.85) | Finish a Pet Show on Saturday. When a friend starts a later show, dismiss the automatic invitation with No, thanks and try the stage again during the countdown. The stage says See you next Saturday and never offers Just watch again. | [Sideways iPhone](round-55/iphone-r55-find-show-repeat-watch-0-invite.jpg) · [Sideways iPhone](round-55/iphone-r55-find-show-repeat-watch-0-manual.jpg) · [Sideways iPhone](round-55/iphone-r55-find-show-repeat-watch-0-control.jpg) · [iPad](round-55/ipad-r55-find-show-repeat-watch-1-invite.jpg) · [iPad](round-55/ipad-r55-find-show-repeat-watch-1-manual.jpg) · [iPad](round-55/ipad-r55-find-show-repeat-watch-1-control.jpg) |
| C02 | Not working | 1 | Pet Shop ground-floor kitten pen, local (4.20, −3.60) | Type a trial name, pick a different coat, clear the name entirely, then adopt. The blank field submits the trial name carried over from before the coat change. The original generated suggestion is lost. | [PC](round-55/pc-r55-find-adopt-history-0-blank.jpg) · [PC](round-55/pc-r55-find-adopt-history-0-actual.jpg) · [Sideways iPhone](round-55/iphone-r55-find-adopt-history-1-blank.jpg) · [Sideways iPhone](round-55/iphone-r55-find-adopt-history-1-actual.jpg) |
| B01 | Scuff | 1 | Farm combine, town model at (−140.00, −97.10) | From the side and rear, the black exhaust looks like a pipe suspended over the red body. The upright mesh stops about 0.63 m above the surface directly below it. | [PC](round-55/pc-r55-combine-inspection-0-1.jpg) · [PC](round-55/pc-r55-combine-inspection-0-2.jpg) · [Sideways iPhone](round-55/iphone-r55-combine-inspection-1-2.jpg) |
| A01 | Lag | 1 | Designer job, Park Apartments flat 24, Room 1 local (0.95, 0.28) | Switch between Room 1 with a floor lamp and empty Room 2. Each visit creates a new shade material and detaches the old lamp without disposing its shade. The existing shader program retains more material references across visits. | [PC](round-55/pc-r55-find-designer-shade-0-0-open.jpg) · [PC](round-55/pc-r55-find-designer-shade-0-0-closed.jpg) · [PC](round-55/pc-r55-find-designer-shade-0-1-open.jpg) · [PC](round-55/pc-r55-find-designer-shade-0-1-closed.jpg) · [PC](round-55/pc-r55-find-designer-shade-0-2-open.jpg) · [PC](round-55/pc-r55-find-designer-shade-0-2-closed.jpg) · [Sideways iPhone](round-55/iphone-r55-find-designer-shade-1-0-open.jpg) · [Sideways iPhone](round-55/iphone-r55-find-designer-shade-1-0-closed.jpg) · [Sideways iPhone](round-55/iphone-r55-find-designer-shade-1-1-open.jpg) · [Sideways iPhone](round-55/iphone-r55-find-designer-shade-1-1-closed.jpg) · [Sideways iPhone](round-55/iphone-r55-find-designer-shade-1-2-open.jpg) · [Sideways iPhone](round-55/iphone-r55-find-designer-shade-1-2-closed.jpg) |

## Suggested fix order

1. **C01.** In `js/07-designer.js`, let `psTargetLabel` and `openShow` check for a live friend countdown before the personal completion check. Preserve the existing one-entry restriction on competing.
2. **C02.** In `js/04-panels.js`, keep the generated suggestion from `openAdopt` separate from the editable value restored by `ACT.acol`. Use the suggestion when `ACT.adopt` submits a blank name.
3. **B01.** Seat or extend the black stack at local (0.85, 4.70, −2.60) in `PACKM.o["farm.combine"]` in `js/01-models.js`. Recheck the side and rear silhouette.
4. **A01.** In `js/07-designer.js`, free explicitly owned furniture shade materials when `removeClItem` removes a client room item. Keep cached shared materials intact.

## Self-review

- **C01.** Reproduced from two fresh local-relay pairs with sideways iPhone and iPad watchers. At the same spot and countdown, clearing only the fixture’s personal completion flag made the stage reopen the card with Just watch.
- **C02.** Both fresh saves adopted for 200 coins with the discarded trial name. The Round 54 control, where the generated suggestion was never overwritten before clearing the field, passed.
- **B01.** Rechecked the side and rear at different camera heights in daylight and snowy night. The same packed part had the same base and gap in both Chromium profiles.
- **A01.** Three native room changes per profile detached all six lamps and disposed all six shade geometries while disposing zero shade materials. Program uses after leaving each Room 1 visit were pc 23 → 24 → 25 and iphone 23 → 24 → 25.

The hand-fed horse’s local animation still differed on the watcher. Round 41 B02 already covers it. The heavy farm camera looking towards town has the same dominant city and farm costs as Round 25 A03, from a different position.

The new totals exclude earlier findings and any discrepancy that a fresh replay did not establish. The geometry tables list submitted main-camera geometry, including copies that can be occluded.

## Six-client playtest

All six clients joined one local presence relay. Each saw 5 peers on the pinned build. Camera, Biscuit and Watcher worked in town. Fern, Pip and Ash played at the club table with the regulars.

**Mafia game 1.** Fern as Mafia, Pip as Townsfolk, Ash as Mafia. Mafia won in round 4. 10/10 logged body taps selected their targets. 👻 Round 1, night: Pip was caught · 🩺 Round 2, night: the Doctor saved someone · 🗳️ Round 2, vote: Fern voted out (Mafia!) · 👻 Round 3, night: Lucky Lucia was caught · 🗳️ Round 3, vote: Gina Gelato voted out (not Mafia) · 👻 Round 4, night: Paulie Pasta was caught. The Mafia wins! 1 Mafia is still hiding and only 1 town player is left, so the town can't outvote them. 🎩 [Sideways iPhone](round-55/iphone-r55-mafia-1-Fern-result.jpg) · [iPad](round-55/ipad-r55-mafia-1-Pip-result.jpg) · [iPad](round-55/ipad-r55-mafia-1-Ash-result.jpg)

**Mafia game 2.** Fern as Townsfolk, Pip as Doctor, Ash as Detective. Town won in round 4. 9/9 logged body taps selected their targets. 👻 Round 1, night: Lucky Lucia was caught · 🗳️ Round 1, vote: Tony Meatball voted out (Mafia!) · 👻 Round 2, night: Fern was caught · 🗳️ Round 2, vote: Ash voted out (not Mafia) · 🩺 Round 3, night: the Doctor saved someone · 🩺 Round 4, night: the Doctor saved someone · 🗳️ Round 4, vote: Vinny Cannoli voted out (Mafia!). The town wins! Every Mafia is caught. 🏮 [Sideways iPhone](round-55/iphone-r55-mafia-2-Fern-result.jpg) · [iPad](round-55/ipad-r55-mafia-2-Pip-result.jpg) · [iPad](round-55/ipad-r55-mafia-2-Ash-result.jpg)

| Phase | Role | Eyes shut | Player prompt |
| --- | --- | --- | --- |
| Night | Townsfolk | Yes | 🏮 Townsfolk · 😴 Eyes closed |
| Vote | Townsfolk | No | 🏮 Townsfolk · 👆 Tap who to vote out |
| Vote | Doctor | No | 🩺 Doctor · ✅ Waiting… |
| Vote | Detective | No | 🔍 Detective · ✅ Waiting… |
| Night | Doctor | No | 🩺 Doctor · ✅ Done |
| Night | Detective | No | 🔍 Detective · ✅ Done |
| Vote | Eliminated player | No | 🎩 Mafia · 👻 Ghost: watch |
| Night | Eliminated player | No | 🎩 Mafia · 👻 Ghost: watch |
| Night | Mafia | No | 🎩 Mafia · 👆 Tap who to catch |
| Vote | Mafia | No | 🎩 Mafia · 👆 Tap who to vote out |

Picks used ray-confirmed body points and touch input. The table ran through night, dawn, day, voting and the result. [Sideways iPhone](round-55/iphone-r55-mafia-2-Fern-eyes.jpg) · [iPad](round-55/ipad-r55-mafia-1-Pip-ghost-vote.jpg) · [iPad](round-55/ipad-r55-mafia-2-Ash-ghost-vote.jpg) · [Sideways iPhone](round-55/iphone-r55-mafia-1-Fern-ghost-vote.jpg) · [Sideways iPhone](round-55/iphone-r55-mafia-2-Fern-ghost-vote.jpg) · [iPad](round-55/ipad-r55-mafia-1-Ash-night-body.jpg) · [iPad](round-55/ipad-r55-mafia-1-Ash-vote-body.jpg) · [iPad](round-55/ipad-r55-mafia-2-Ash-night-body.jpg) · [iPad](round-55/ipad-r55-mafia-2-Ash-vote-body.jpg) · [iPad](round-55/ipad-r55-mafia-2-Pip-night-body.jpg) · [iPad](round-55/ipad-r55-mafia-2-Pip-vote-body.jpg) · [Sideways iPhone](round-55/iphone-r55-mafia-1-Fern-night-body.jpg) · [Sideways iPhone](round-55/iphone-r55-mafia-1-Fern-vote-body.jpg) · [Sideways iPhone](round-55/iphone-r55-mafia-2-Fern-vote-body.jpg) · [Sideways iPhone](round-55/iphone-r55-door31-player.jpg)

The iPad and sideways iPhone both responded to a look-around drag from the chair during voting. The new-finding count excludes behavior already tracked in the earlier Mafia rounds.

**Browser console.** The six-client run logged 0 WebGL context losses, 0 shader errors and 0 JavaScript page or HTTP errors.

The first lobby attempt raced with a presence update. A fresh six-client run recovered the match.

Pip was caught on the first night in the first game and saw the other players vote while he watched. Fern was later voted out and reached the same view. [iPad](round-55/ipad-r55-mafia-1-Pip-ghost-vote.jpg) · [Sideways iPhone](round-55/iphone-r55-mafia-1-Fern-ghost-vote.jpg) · [iPad](round-55/ipad-r55-mafia-2-Ash-ghost-vote.jpg) · [Sideways iPhone](round-55/iphone-r55-mafia-2-Fern-ghost-vote.jpg)

The seeded deals covered Mafia, Doctor, Detective and sleeping townsfolk. The live game advanced its own timers, votes and eliminations.

19/19 measured body-target attempts resolved to the aimed character. The clients used look-around input when a target needed to move into view.

## Team A · town actions and watcher views

The PC photographer took staged comparison views and used keyboard input on the farm and exterior apartment paths. The player and watcher used native touches and separate saves. Focused follow-ups exercised the market sale, paid Designer finish, garden harvest, side-on movement, darts and the home duet in smaller local sessions.

| Area or activity | Evidence |
| --- | --- |
| Farm milking, eggs, feed and sale | [Sideways iPhone](round-55/iphone-r55-farm-collect-eggs.jpg) · [PC](round-55/pc-r55-farm-collect-eggs-receipt.jpg) · [Sideways iPhone](round-55/iphone-r55-farm-milk-a-cow.jpg) · [PC](round-55/pc-r55-farm-milk-a-cow-receipt.jpg) · [iPad](round-55/ipad-r55-farm-feed-watcher-chicken.jpg) · [PC](round-55/pc-r55-farm-feed-chicken.jpg) · [PC](round-55/pc-r55-farm-market-receipt.jpg) · [PC](round-55/pc-r55-walked-farm-1-day.jpg) · [PC](round-55/pc-r55-walked-farm-2-day.jpg) |
| Stables, riding and watcher | [iPad](round-55/ipad-perf-r55-stables-paddock-fence-night.jpg) · [Sideways iPhone](round-55/iphone-perf-r55-stables-foal-night.jpg) · [Sideways iPhone](round-55/iphone-perf-r55-stables-gate-from-trail-night.jpg) · [PC](round-55/pc-perf-r55-stables-stall-side-day.jpg) · [PC](round-55/pc-perf-r55-stables-yard-day.jpg) · [iPad](round-55/ipad-r55-trail-mount-watch.jpg) · [Sideways iPhone](round-55/iphone-r55-trail-ride-1.jpg) · [iPad](round-55/ipad-r55-trail-watch-1.jpg) · [iPad](round-55/ipad-r55-trail-jump-watch.jpg) · [Sideways iPhone](round-55/iphone-r55-trail-jump-player.jpg) · [Sideways iPhone](round-55/iphone-r55-trail-dismount.jpg) |
| Pet Shop supplies, adoption and upper floors | [iPad](round-55/ipad-perf-r55-pet-shop-dogs-night.jpg) · [iPad](round-55/ipad-perf-r55-pet-shop-floor2-night.jpg) · [iPad](round-55/ipad-perf-r55-pet-shop-floor3-night.jpg) · [iPad](round-55/ipad-r55-pet-shop-adopt-watch.jpg) · [iPad](round-55/ipad-r55-pet-shop-friend-upstairs.jpg) · [iPad](round-55/ipad-r55-pet-shop-second-floor-watcher.jpg) · [Sideways iPhone](round-55/iphone-perf-r55-pet-shop-kitten-front-night.jpg) · [Sideways iPhone](round-55/iphone-r55-pet-shop-adopt-paid.jpg) · [Sideways iPhone](round-55/iphone-r55-pet-shop-bear-license.jpg) · [Sideways iPhone](round-55/iphone-r55-pet-shop-big-pet-requirements.jpg) · [Sideways iPhone](round-55/iphone-r55-pet-shop-paid.jpg) · [PC](round-55/pc-perf-r55-pet-shop-entrance-day.jpg) |
| Pet Show rewards, tricks and licence | [iPad](round-55/ipad-r55-show-license-wallet-replay.jpg) · [iPad](round-55/ipad-r55-show-pair-result.jpg) · [iPad](round-55/ipad-r55-show-pair-roster.jpg) · [Sideways iPhone](round-55/iphone-r55-show-license-wallet-replay.jpg) · [Sideways iPhone](round-55/iphone-r55-show-pair-result.jpg) · [Sideways iPhone](round-55/iphone-r55-show-pair-roster.jpg) |
| Own home moving, putting away, winter planting and harvesting | [PC](round-55/pc-r55-home-shop-chair-away-independent.jpg) · [PC](round-55/pc-r55-home-shop-chair-moved-independent.jpg) · [PC](round-55/pc-r55-home-shop-chair-placed-independent.jpg) · [PC](round-55/pc-r55-garden-plant-0-independent.jpg) · [PC](round-55/pc-r55-garden-plant-1-independent.jpg) · [PC](round-55/pc-r55-garden-plant-2-independent.jpg) · [PC](round-55/pc-r55-garden-water-0-independent.jpg) · [PC](round-55/pc-r55-garden-water-1-independent.jpg) · [PC](round-55/pc-r55-garden-water-2-independent.jpg) · [PC](round-55/pc-r55-garden-ripe-three-independent.jpg) · [PC](round-55/pc-r55-garden-harvested-independent.jpg) |
| Designer order and apartment flats, doors and garden | [Sideways iPhone](round-55/iphone-r55-two-room-1-furnished-dark.jpg) · [Sideways iPhone](round-55/iphone-r55-two-room-1-opening-dark.jpg) · [Sideways iPhone](round-55/iphone-r55-two-room-2-furnished-dark.jpg) · [Sideways iPhone](round-55/iphone-r55-two-room-2-opening-dark.jpg) · [Sideways iPhone](round-55/iphone-r55-two-room-help-dark.jpg) · [Sideways iPhone](round-55/iphone-r55-two-room-paid-dark.jpg) · [Sideways iPhone](round-55/iphone-r55-apt-arrival-2.jpg) · [Sideways iPhone](round-55/iphone-r55-apt-arrival-3.jpg) · [Sideways iPhone](round-55/iphone-r55-apt-top-approach-2.jpg) · [Sideways iPhone](round-55/iphone-r55-apt-top-approach-3.jpg) · [iPad](round-55/ipad-r55-apartments-flat11-watcher.jpg) · [Sideways iPhone](round-55/iphone-r55-apartments-flat11-knock.jpg) · [Sideways iPhone](round-55/iphone-r55-apartments-garden-after-exit.jpg) · [PC](round-55/pc-r55-walked-park-apartments-1-day.jpg) · [PC](round-55/pc-r55-walked-park-apartments-2-day.jpg) |
| Phone, Back Bar, Coolmath darts, pets and home dance-off | [Sideways iPhone](round-55/iphone-r55-phone-cal.jpg) · [Sideways iPhone](round-55/iphone-r55-phone-job.jpg) · [Sideways iPhone](round-55/iphone-r55-phone-map.jpg) · [Sideways iPhone](round-55/iphone-r55-phone-msg.jpg) · [Sideways iPhone](round-55/iphone-r55-phone-pets.jpg) · [Sideways iPhone](round-55/iphone-r55-phone-quest.jpg) · [Sideways iPhone](round-55/iphone-r55-phone-skills.jpg) · [iPad](round-55/ipad-r55-bar-menu47.jpg) · [iPad](round-55/ipad-r55-bar-order47.jpg) · [Sideways iPhone](round-55/iphone-r55-bar-serve-watcher47.jpg) · [iPad](round-55/ipad-r55-darts-coolmath-finish.jpg) · [Sideways iPhone](round-55/iphone-r55-darts-coolmath-watcher.jpg) · [Sideways iPhone](round-55/iphone-r55-replay-pet-care-action.jpg) · [iPad](round-55/ipad-r55-replay-dance-duet-active.jpg) · [iPad](round-55/ipad-r55-replay-dance-duet-result.jpg) · [iPad](round-55/ipad-r55-replay-dance-invite.jpg) · [Sideways iPhone](round-55/iphone-r55-replay-dance-duet-active.jpg) · [Sideways iPhone](round-55/iphone-r55-replay-dance-duet-result.jpg) |

**Farm.** The Market took one egg and one pail of milk and added 20 coins. [Market receipt](round-55/pc-r55-farm-market-receipt.jpg)

**Pet Show.** Both local players reached the results, collected their rewards and reopened the pet licence screen. Both screens showed Marshmallow 26, Snowy 19, Daisy 19, Waffles 18. [iPad](round-55/ipad-r55-show-license-wallet-replay.jpg) · [Sideways iPhone](round-55/iphone-r55-show-license-wallet-replay.jpg)

**Apartments by the park.** The route climbed to floors 2 and 3. The pair knocked at flat 11, then exited to the garden. [Sideways iPhone](round-55/iphone-r55-apt-arrival-2.jpg) · [Sideways iPhone](round-55/iphone-r55-apt-arrival-3.jpg) · [iPad](round-55/ipad-r55-apartments-flat11-watcher.jpg) · [Sideways iPhone](round-55/iphone-r55-apartments-flat11-knock.jpg) · [Sideways iPhone](round-55/iphone-r55-apartments-garden-after-exit.jpg)

Keyboard routes reached 3/4 attempted waypoints. [PC](round-55/pc-r55-walked-farm-1-day.jpg) · [PC](round-55/pc-r55-walked-farm-2-day.jpg) · [PC](round-55/pc-r55-walked-park-apartments-1-day.jpg) · [PC](round-55/pc-r55-walked-park-apartments-2-day.jpg)

**Side-on friend walk.** Over 18 watcher frames the player moved 17.08 m. Arms swung through 0.87 rad and legs 1.09 rad, with 3.0 cm of torso bob. Body yaw changed by up to 90° after the input turned. [Watcher clip](round-55/r55-side-player-ipad.webm)

**Side-on townsfolk.** Across 17 frames the arm range was 0.88 rad and the leg range 1.10 rad, with 3.4 cm of torso bob and up to 0° of heading change. [Watcher clip](round-55/r55-side-townsfolk.webm)

**Side-on town friend.** Across 8 frames the arm range was 0.86 rad and the leg range 1.07 rad, with 2.5 cm of torso bob and up to 0° of heading change. [Watcher clip](round-55/r55-side-town-friend.webm)

**Dance.** The home duet reached the results after 61 s. [Sideways iPhone](round-55/iphone-r55-replay-dance-duet-result.jpg) · [iPad](round-55/ipad-r55-replay-dance-duet-result.jpg)

**Garden.** Bought winter seeds, planted and watered kale, snowdrops and Brussels sprouts, then harvested all three after advancing growth in the test page. [PC](round-55/pc-r55-garden-winter-seed-box-independent.jpg) · [PC](round-55/pc-r55-garden-plant-0-independent.jpg) · [PC](round-55/pc-r55-garden-water-0-independent.jpg) · [PC](round-55/pc-r55-garden-plant-1-independent.jpg) · [PC](round-55/pc-r55-garden-water-1-independent.jpg) · [PC](round-55/pc-r55-garden-plant-2-independent.jpg) · [PC](round-55/pc-r55-garden-water-2-independent.jpg) · [PC](round-55/pc-r55-garden-ripe-three-independent.jpg) · [PC](round-55/pc-r55-garden-harvested-independent.jpg)

**Designer.** Both rooms contained placed items, the client graded each, and the finish paid 80 coins. [Sideways iPhone](round-55/iphone-r55-two-room-1-opening-dark.jpg) · [Sideways iPhone](round-55/iphone-r55-two-room-help-dark.jpg) · [Sideways iPhone](round-55/iphone-r55-two-room-1-furnished-dark.jpg) · [Sideways iPhone](round-55/iphone-r55-two-room-2-opening-dark.jpg) · [Sideways iPhone](round-55/iphone-r55-two-room-2-furnished-dark.jpg) · [Sideways iPhone](round-55/iphone-r55-two-room-paid-dark.jpg)

## Stair tops and arrivals

The last steps, the frame before the fade and the arrival came from the ordinary stair action. The upstairs sign and window at home and in the vet, and the wall at apartment landings, are longstanding observations covered in earlier rounds.

| Flight | Top before transition | Last steps, top, and arrival |
| --- | --- | --- |
| Apartments 2 | Shaft wall fills the top view | [PC](round-55/pc-r55-stairs-apartments-2-last-steps.jpg) · [PC](round-55/pc-r55-stairs-apartments-2-top.jpg) · [PC](round-55/pc-r55-stairs-apartments-2-arrival.jpg) · [iPad](round-55/ipad-r55-stairs-apartments-2-last-steps.jpg) · [iPad](round-55/ipad-r55-stairs-apartments-2-top.jpg) · [iPad](round-55/ipad-r55-stairs-apartments-2-arrival.jpg) |
| Apartments 3 | Shaft wall fills the top view | [PC](round-55/pc-r55-stairs-apartments-3-last-steps.jpg) · [PC](round-55/pc-r55-stairs-apartments-3-top.jpg) · [PC](round-55/pc-r55-stairs-apartments-3-arrival.jpg) · [iPad](round-55/ipad-r55-stairs-apartments-3-last-steps.jpg) · [iPad](round-55/ipad-r55-stairs-apartments-3-top.jpg) · [iPad](round-55/ipad-r55-stairs-apartments-3-arrival.jpg) |
| Apartments Ap1 2 | Shaft wall fills the top view | [PC](round-55/pc-r55-stairs-apartments-ap1-2-last-steps.jpg) · [PC](round-55/pc-r55-stairs-apartments-ap1-2-top.jpg) · [PC](round-55/pc-r55-stairs-apartments-ap1-2-arrival.jpg) · [iPad](round-55/ipad-r55-stairs-apartments-ap1-2-last-steps.jpg) · [iPad](round-55/ipad-r55-stairs-apartments-ap1-2-top.jpg) · [iPad](round-55/ipad-r55-stairs-apartments-ap1-2-arrival.jpg) |
| Apartments Ap1 3 | Shaft wall fills the top view | [PC](round-55/pc-r55-stairs-apartments-ap1-3-last-steps.jpg) · [PC](round-55/pc-r55-stairs-apartments-ap1-3-top.jpg) · [PC](round-55/pc-r55-stairs-apartments-ap1-3-arrival.jpg) · [iPad](round-55/ipad-r55-stairs-apartments-ap1-3-last-steps.jpg) · [iPad](round-55/ipad-r55-stairs-apartments-ap1-3-top.jpg) · [iPad](round-55/ipad-r55-stairs-apartments-ap1-3-arrival.jpg) |
| Apartments Ap2 2 | Shaft wall fills the top view | [PC](round-55/pc-r55-stairs-apartments-ap2-2-last-steps.jpg) · [PC](round-55/pc-r55-stairs-apartments-ap2-2-top.jpg) · [PC](round-55/pc-r55-stairs-apartments-ap2-2-arrival.jpg) · [iPad](round-55/ipad-r55-stairs-apartments-ap2-2-last-steps.jpg) · [iPad](round-55/ipad-r55-stairs-apartments-ap2-2-top.jpg) · [iPad](round-55/ipad-r55-stairs-apartments-ap2-2-arrival.jpg) |
| Apartments Ap2 3 | Shaft wall fills the top view | [PC](round-55/pc-r55-stairs-apartments-ap2-3-last-steps.jpg) · [PC](round-55/pc-r55-stairs-apartments-ap2-3-top.jpg) · [PC](round-55/pc-r55-stairs-apartments-ap2-3-arrival.jpg) · [iPad](round-55/ipad-r55-stairs-apartments-ap2-3-last-steps.jpg) · [iPad](round-55/ipad-r55-stairs-apartments-ap2-3-top.jpg) · [iPad](round-55/ipad-r55-stairs-apartments-ap2-3-arrival.jpg) |
| Guest Home 2 | Window and Upstairs sign fill the top view | [PC](round-55/pc-r55-stairs-guest-home-2-last-steps.jpg) · [PC](round-55/pc-r55-stairs-guest-home-2-top.jpg) · [PC](round-55/pc-r55-stairs-guest-home-2-arrival.jpg) · [iPad](round-55/ipad-r55-stairs-guest-home-2-last-steps.jpg) · [iPad](round-55/ipad-r55-stairs-guest-home-2-top.jpg) · [iPad](round-55/ipad-r55-stairs-guest-home-2-arrival.jpg) |
| Guest Home 3 | Window and Upstairs sign fill the top view | [PC](round-55/pc-r55-stairs-guest-home-3-last-steps.jpg) · [PC](round-55/pc-r55-stairs-guest-home-3-top.jpg) · [PC](round-55/pc-r55-stairs-guest-home-3-arrival.jpg) · [iPad](round-55/ipad-r55-stairs-guest-home-3-last-steps.jpg) · [iPad](round-55/ipad-r55-stairs-guest-home-3-top.jpg) · [iPad](round-55/ipad-r55-stairs-guest-home-3-arrival.jpg) |
| Guest Home 4 | Window and Upstairs sign fill the top view | [PC](round-55/pc-r55-stairs-guest-home-4-last-steps.jpg) · [PC](round-55/pc-r55-stairs-guest-home-4-top.jpg) · [PC](round-55/pc-r55-stairs-guest-home-4-arrival.jpg) · [iPad](round-55/ipad-r55-stairs-guest-home-4-last-steps.jpg) · [iPad](round-55/ipad-r55-stairs-guest-home-4-top.jpg) · [iPad](round-55/ipad-r55-stairs-guest-home-4-arrival.jpg) |
| Guest Home 5 | Window and Upstairs sign fill the top view | [PC](round-55/pc-r55-stairs-guest-home-5-last-steps.jpg) · [PC](round-55/pc-r55-stairs-guest-home-5-top.jpg) · [PC](round-55/pc-r55-stairs-guest-home-5-arrival.jpg) · [iPad](round-55/ipad-r55-stairs-guest-home-5-last-steps.jpg) · [iPad](round-55/ipad-r55-stairs-guest-home-5-top.jpg) · [iPad](round-55/ipad-r55-stairs-guest-home-5-arrival.jpg) |
| Guest Home 6 | Window and Upstairs sign fill the top view | [PC](round-55/pc-r55-stairs-guest-home-6-last-steps.jpg) · [PC](round-55/pc-r55-stairs-guest-home-6-top.jpg) · [PC](round-55/pc-r55-stairs-guest-home-6-arrival.jpg) · [iPad](round-55/ipad-r55-stairs-guest-home-6-last-steps.jpg) · [iPad](round-55/ipad-r55-stairs-guest-home-6-top.jpg) · [iPad](round-55/ipad-r55-stairs-guest-home-6-arrival.jpg) |
| Home 2 | Window and Upstairs sign fill the top view | [PC](round-55/pc-r55-stairs-home-2-last-steps.jpg) · [PC](round-55/pc-r55-stairs-home-2-top.jpg) · [PC](round-55/pc-r55-stairs-home-2-arrival.jpg) · [iPad](round-55/ipad-r55-stairs-home-2-last-steps.jpg) · [iPad](round-55/ipad-r55-stairs-home-2-top.jpg) · [iPad](round-55/ipad-r55-stairs-home-2-arrival.jpg) |
| Home 3 | Window and Upstairs sign fill the top view | [PC](round-55/pc-r55-stairs-home-3-last-steps.jpg) · [PC](round-55/pc-r55-stairs-home-3-top.jpg) · [PC](round-55/pc-r55-stairs-home-3-arrival.jpg) · [iPad](round-55/ipad-r55-stairs-home-3-last-steps.jpg) · [iPad](round-55/ipad-r55-stairs-home-3-top.jpg) · [iPad](round-55/ipad-r55-stairs-home-3-arrival.jpg) |
| Home 4 | Window and Upstairs sign fill the top view | [PC](round-55/pc-r55-stairs-home-4-last-steps.jpg) · [PC](round-55/pc-r55-stairs-home-4-top.jpg) · [PC](round-55/pc-r55-stairs-home-4-arrival.jpg) · [iPad](round-55/ipad-r55-stairs-home-4-last-steps.jpg) · [iPad](round-55/ipad-r55-stairs-home-4-top.jpg) · [iPad](round-55/ipad-r55-stairs-home-4-arrival.jpg) |
| Home 5 | Window and Upstairs sign fill the top view | [PC](round-55/pc-r55-stairs-home-5-last-steps.jpg) · [PC](round-55/pc-r55-stairs-home-5-top.jpg) · [PC](round-55/pc-r55-stairs-home-5-arrival.jpg) · [iPad](round-55/ipad-r55-stairs-home-5-last-steps.jpg) · [iPad](round-55/ipad-r55-stairs-home-5-top.jpg) · [iPad](round-55/ipad-r55-stairs-home-5-arrival.jpg) |
| Home 6 | Window and Upstairs sign fill the top view | [PC](round-55/pc-r55-stairs-home-6-last-steps.jpg) · [PC](round-55/pc-r55-stairs-home-6-top.jpg) · [PC](round-55/pc-r55-stairs-home-6-arrival.jpg) · [iPad](round-55/ipad-r55-stairs-home-6-last-steps.jpg) · [iPad](round-55/ipad-r55-stairs-home-6-top.jpg) · [iPad](round-55/ipad-r55-stairs-home-6-arrival.jpg) |
| Pet Shop 2 | Open landing with next-floor geometry visible | [PC](round-55/pc-r55-stairs-pet-shop-2-last-steps.jpg) · [PC](round-55/pc-r55-stairs-pet-shop-2-top.jpg) · [PC](round-55/pc-r55-stairs-pet-shop-2-arrival.jpg) · [iPad](round-55/ipad-r55-stairs-pet-shop-2-last-steps.jpg) · [iPad](round-55/ipad-r55-stairs-pet-shop-2-top.jpg) · [iPad](round-55/ipad-r55-stairs-pet-shop-2-arrival.jpg) |
| Pet Shop 3 | Open landing with next-floor geometry visible | [PC](round-55/pc-r55-stairs-pet-shop-3-last-steps.jpg) · [PC](round-55/pc-r55-stairs-pet-shop-3-top.jpg) · [PC](round-55/pc-r55-stairs-pet-shop-3-arrival.jpg) · [iPad](round-55/ipad-r55-stairs-pet-shop-3-last-steps.jpg) · [iPad](round-55/ipad-r55-stairs-pet-shop-3-top.jpg) · [iPad](round-55/ipad-r55-stairs-pet-shop-3-arrival.jpg) |
| Vet 2 | Window and Upstairs sign fill the top view | [PC](round-55/pc-r55-stairs-vet-2-last-steps.jpg) · [PC](round-55/pc-r55-stairs-vet-2-top.jpg) · [PC](round-55/pc-r55-stairs-vet-2-arrival.jpg) · [iPad](round-55/ipad-r55-stairs-vet-2-last-steps.jpg) · [iPad](round-55/ipad-r55-stairs-vet-2-top.jpg) · [iPad](round-55/ipad-r55-stairs-vet-2-arrival.jpg) |

## Lag and geometry

Each FPS window counted rendered requestAnimationFrame callbacks for at least 5 seconds. Chromium used SwiftShader at pixel ratio 1 on a shared host. Triangles and draws below come from the ranked main-camera frame. Textures are the renderer’s loaded count. These emulated viewports shared a four-core software-rendering host with the recording and playtest clients. Use draw counts and ranked meshes for scene comparison. Lights, shadow casters and transparent effects are listed for each view.

| View | Profile | FPS | Sample seconds | Frames | Triangles | Draws | Textures | Evidence |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Stables Yard | PC | 0.26 | 7.80 | 2 | 62,272 | 297 | 28 | [View](round-55/pc-perf-r55-stables-yard-day.jpg) |
| Stables Stall Side | PC | 0.22 | 9.13 | 2 | 85,028 | 129 | 29 | [View](round-55/pc-perf-r55-stables-stall-side-day.jpg) |
| Farm Cow Lane | PC | 0.09 | 11.60 | 1 | 967,372 | 839 | 79 | [View](round-55/pc-perf-r55-farm-cow-lane-day.jpg) |
| Farm Hen Yard Crossing | PC | 0.54 | 5.58 | 3 | 69,673 | 111 | 79 | [View](round-55/pc-perf-r55-farm-hen-yard-crossing-day.jpg) |
| Trail West | PC | 0.94 | 5.33 | 5 | 43,336 | 20 | 79 | [View](round-55/pc-perf-r55-trail-west-day.jpg) |
| Pet Shop Entrance | PC | 0.23 | 8.72 | 2 | 79,772 | 361 | 80 | [View](round-55/pc-perf-r55-pet-shop-entrance-day.jpg) |
| Pets Floor2 Capys | PC | 0.21 | 9.43 | 2 | 57,768 | 119 | 80 | [View](round-55/pc-perf-r55-pets-floor2-capys-day.jpg) |
| Pets Floor3 Bear | PC | 0.7 | 5.70 | 4 | 51,776 | 76 | 81 | [View](round-55/pc-perf-r55-pets-floor3-bear-day.jpg) |
| Cozy Park Stage Sidelong | PC | 0.11 | 9.23 | 1 | 389,615 | 381 | 81 | [View](round-55/pc-perf-r55-cozy-park-stage-sidelong-day.jpg) |
| Garden Front Beds | PC | 0.52 | 5.75 | 3 | 120,838 | 72 | 81 | [View](round-55/pc-perf-r55-garden-front-beds-day.jpg) |
| Home Entry | PC | 0.52 | 5.75 | 3 | 5,364 | 76 | 85 | [View](round-55/pc-perf-r55-home-entry-day.jpg) |
| Apartment Lobby | PC | 1.2 | 5.02 | 6 | 2,730 | 70 | 90 | [View](round-55/pc-perf-r55-apartment-lobby-day.jpg) |
| Club Round Table | PC | 0.36 | 5.52 | 2 | 38,844 | 396 | 105 | [View](round-55/pc-perf-r55-club-round-table-day.jpg) |
| Farm Shop Approach | iPad | 0.36 | 5.63 | 2 | 69,423 | 52 | 29 | [View](round-55/ipad-perf-r55-farm-shop-approach-night.jpg) |
| Farm Cow Sheep Trough | iPad | 0.35 | 5.72 | 2 | 133,168 | 117 | 30 | [View](round-55/ipad-perf-r55-farm-cow-sheep-trough-night.jpg) |
| Stables Paddock Fence | iPad | 0.25 | 7.95 | 2 | 196,832 | 115 | 31 | [View](round-55/ipad-perf-r55-stables-paddock-fence-night.jpg) |
| Farm Water Trough Side | iPad | 0.29 | 6.82 | 2 | 78,270 | 65 | 31 | [View](round-55/ipad-perf-r55-farm-water-trough-side-night.jpg) |
| Pet Shop Dogs | iPad | 0.5 | 5.97 | 3 | 22,606 | 27 | 34 | [View](round-55/ipad-perf-r55-pet-shop-dogs-night.jpg) |
| Pet Shop Floor2 | iPad | 0.31 | 6.37 | 2 | 50,900 | 187 | 34 | [View](round-55/ipad-perf-r55-pet-shop-floor2-night.jpg) |
| Pet Shop Floor3 | iPad | 0.5 | 5.97 | 3 | 36,478 | 95 | 35 | [View](round-55/ipad-perf-r55-pet-shop-floor3-night.jpg) |
| Cozy Park Pet Show Approach | iPad | 0.55 | 5.42 | 3 | 233,574 | 135 | 38 | [View](round-55/ipad-perf-r55-cozy-park-pet-show-approach-night.jpg) |
| Garden Rear Beds | iPad | 0.68 | 5.87 | 4 | 124,076 | 80 | 38 | [View](round-55/ipad-perf-r55-garden-rear-beds-night.jpg) |
| Home Window Floor | iPad | 0.73 | 5.47 | 4 | 3,444 | 16 | 39 | [View](round-55/ipad-perf-r55-home-window-floor-night.jpg) |
| Apartments by the park · floor hall2 | iPad | 0.8 | 5.02 | 4 | 3,588 | 134 | 45 | [View](round-55/ipad-perf-r55-apartments-park-hall2-night.jpg) |
| Apartments by the park · floor hall3 | iPad | 0.75 | 5.35 | 4 | 1,178 | 39 | 47 | [View](round-55/ipad-perf-r55-apartments-park-hall3-night.jpg) |
| Club Back Bar | iPad | 0.74 | 5.40 | 4 | 31,580 | 117 | 60 | [View](round-55/ipad-perf-r55-club-back-bar-night.jpg) |
| Farm Milking Lane | Sideways iPhone | 0.24 | 8.25 | 2 | 178,754 | 159 | 33 | [View](round-55/iphone-perf-r55-farm-milking-lane-night.jpg) |
| Farm Pigs Yard | Sideways iPhone | 0.27 | 7.40 | 2 | 173,679 | 341 | 35 | [View](round-55/iphone-perf-r55-farm-pigs-yard-night.jpg) |
| Stables Foal | Sideways iPhone | 0.58 | 5.17 | 3 | 90,013 | 358 | 35 | [View](round-55/iphone-perf-r55-stables-foal-night.jpg) |
| Stables Gate From Trail | Sideways iPhone | 0.19 | 5.28 | 1 | 557,743 | 574 | 47 | [View](round-55/iphone-perf-r55-stables-gate-from-trail-night.jpg) |
| Pet Shop Kitten Front | Sideways iPhone | 0.8 | 5.02 | 4 | 23,954 | 59 | 48 | [View](round-55/iphone-perf-r55-pet-shop-kitten-front-night.jpg) |
| Pets Floor2 Ducks | Sideways iPhone | 1.32 | 5.28 | 7 | 32,892 | 109 | 48 | [View](round-55/iphone-perf-r55-pets-floor2-ducks-night.jpg) |
| Pets Floor3 Seal | Sideways iPhone | 0.37 | 5.40 | 2 | 53,220 | 190 | 51 | [View](round-55/iphone-perf-r55-pets-floor3-seal-night.jpg) |
| Pets Floor3 Void | Sideways iPhone | 0.28 | 7.27 | 2 | 90,148 | 360 | 51 | [View](round-55/iphone-perf-r55-pets-floor3-void-night.jpg) |
| Garden Pots | Sideways iPhone | 0.22 | 8.98 | 2 | 152,199 | 77 | 53 | [View](round-55/iphone-perf-r55-garden-pots-night.jpg) |
| Home Disco | Sideways iPhone | 1.79 | 5.02 | 9 | 5,494 | 79 | 58 | [View](round-55/iphone-perf-r55-home-disco-night.jpg) |
| Apartment Door11 Low | Sideways iPhone | 2.35 | 5.12 | 12 | 998 | 37 | 60 | [View](round-55/iphone-perf-r55-apartment-door11-low-night.jpg) |
| Apartment Floor3 Door31 | Sideways iPhone | 2.74 | 5.12 | 14 | 998 | 37 | 62 | [View](round-55/iphone-perf-r55-apartment-floor3-door31-night.jpg) |
| Club Darts Lane | Sideways iPhone | 2.72 | 5.15 | 14 | 2,388 | 21 | 65 | [View](round-55/iphone-perf-r55-club-darts-lane-night.jpg) |
| Client Designer Room1 Pc | PC | 1.27 | 5.53 | 7 | 1,302 | 21 | 50 | [View](round-55/pc-perf-r55-client-designer-room1-pc.jpg) |
| Client Designer Room1 Iphone | Sideways iPhone | 1.88 | 5.33 | 10 | 1,238 | 20 | 51 | [View](round-55/iphone-perf-r55-client-designer-room1-iphone.jpg) |
| Home Dance Active | Sideways iPhone | 0.74 | 5.42 | 4 | 8,376 | 97 | 42 | [View](round-55/iphone-perf-r39-home-dance-active.jpg) |

The largest camera sample was **Farm Cow Lane** on PC, with **967,372 triangles and 839 draws**. [Heaviest view](round-55/pc-perf-r55-farm-cow-lane-day.jpg)

The three slowest software-rendered samples were Farm Cow Lane (PC, 0.09 FPS), Cozy Park Stage Sidelong (PC, 0.11 FPS), Stables Gate From Trail (Sideways iPhone, 0.19 FPS). The figures reflect this shared SwiftShader host and are useful alongside the draw counts.

**Largest camera · Farm Cow Lane.** Frustum attribution put the leading groups at city about 746,928, farm animals and riders about 113,678, hills and far trees about 48,652. The glow and transparent meshes accounted for an estimated 912 triangles. [Ranked camera](round-55/pc-perf-r55-farm-cow-lane-day.jpg)

| Area | Heaviest ranked frame | Largest submitted mesh family | Lights and effects |
| --- | --- | --- | --- |
| Farm and stables | Farm Cow Lane · 967,372 triangles / 839 draws. [View](round-55/pc-perf-r55-farm-cow-lane-day.jpg) | buildCity, batch 0 · baked mesh, 19,700 triangles | 2 lights, 462,973 estimated shadow-caster triangles and 912 transparent or glow triangles |
| Pet Shop | Pets Floor3 Void · 90,148 triangles / 360 draws. [View](round-55/iphone-perf-r55-pets-floor3-void-night.jpg) | buildPetShop / makePet, batch 0 · baked mesh, 23,796 triangles | 3 lights, 29,076 estimated shadow-caster triangles and 0 transparent or glow triangles |
| Pet Show stage and approach | Cozy Park Stage Sidelong · 389,615 triangles / 381 draws. [View](round-55/pc-perf-r55-cozy-park-stage-sidelong-day.jpg) | buildSky, distant hills and trees · baked mesh outline, 18,597 triangles | 2 lights, 219,668 estimated shadow-caster triangles and 826 transparent or glow triangles |
| Home and garden | Garden Pots · 152,199 triangles / 77 draws. [View](round-55/iphone-perf-r55-garden-pots-night.jpg) | farm static · baked mesh, 19,682 triangles | 2 lights, 64,406 estimated shadow-caster triangles and 536 transparent or glow triangles |
| Designer rooms | Client Designer Room1 Pc · 1,302 triangles / 21 draws. [View](round-55/pc-perf-r55-client-designer-room1-pc.jpg) | addClItem / buildFurn, batch 0 · baked mesh, 444 triangles | 3 lights, 272 estimated shadow-caster triangles and 2 transparent or glow triangles |
| Apartments | Apartments by the park · floor hall2 · 3,588 triangles / 134 draws. [View](round-55/ipad-perf-r55-apartments-park-hall2-night.jpg) | buildAptFloor, batch 0 · Sphere outline, 252 triangles | 3 lights, 48 estimated shadow-caster triangles and 0 transparent or glow triangles |
| Velvet Room and Back Bar | Club Round Table · 38,844 triangles / 396 draws. [View](round-55/pc-perf-r55-club-round-table-day.jpg) | buildMafia / mfBuildRooms, batch 0 · baked mesh, 5,372 triangles | 7 lights, 12,872 estimated shadow-caster triangles and 66 transparent or glow triangles |

### Geometry candidates

- **Farm and stables.** Try fewer segments on the far coats, noses and fence post caps. Preserve the silhouette of nearby animals. Split long fence and trough batches at gates or turns so hidden spans can cull separately.
- **Pet Shop and Pet Show.** Keep faces, eyes and trick silhouettes. Simplify small bottle lids, dish rims and far fur details. Preserve distinct span bounds across the atrium and during stair turns.
- **Garden and own home.** Cull crops by bed and distant pots by shelf row. Remove buried join faces under furniture and storey trim where both ordinary and low camera views agree.
- **Apartments and club.** Remove concealed faces behind flat-door frames and repeated wall trims. Keep seat and stair silhouettes, readable number signs and corridor shadows.

### Ten largest meshes submitted in each view

Copy counts match submitted geometry and include instancing. Shadow-caster triangles are an estimate from the main frustum. The ranking lists main-camera submissions.

<details>
<summary>Stables Yard · PC · 62,272 triangles</summary>

View `city` (-112.37, -107.17) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 25,786 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-55/pc-perf-r55-stables-yard-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 2 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,248 | 1 | 5,248 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 4 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 100 | 39 (39 instanced here) | 3,900 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 3,164 | 1 | 3,164 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildFarm / static instance · baked mesh | 2.59 × 4.20 × 1.89 | 68 | 36 (36 instanced here) | 2,448 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | farm static · baked mesh outline | 71.39 × 5.23 × 27.92 | 2,008 | 1 | 2,008 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildCity, world mesh · baked mesh | 0.64 × 0.18 × 0.44 | 1,680 | 1 | 1,680 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Stables Stall Side · PC · 85,028 triangles</summary>

View `city` (-116.20, -117.50) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 31,212 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-55/pc-perf-r55-stables-stall-side-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 10,960 | 1 | 10,960 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 3 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 5 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 4,766 | 1 | 4,766 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 3,904 | 1 | 3,904 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildCity, batch 42 · baked mesh | 98.41 × 20.52 × 52.77 | 3,774 | 1 | 3,774 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Farm Cow Lane · PC · 967,372 triangles</summary>

View `city` (-147.30, -109.82) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 462,973 shadow-caster triangles. 22 transparent or glow meshes with 912 triangles. [Screenshot](round-55/pc-perf-r55-farm-cow-lane-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 17,622 | 1 | 17,622 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 17,333 | 1 | 17,333 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 17,333 | 1 | 17,333 | Use fewer segments on far hill and tree silhouettes. |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Farm Hen Yard Crossing · PC · 69,673 triangles</summary>

View `city` (-137.15, -100.04) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 26,326 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-55/pc-perf-r55-farm-hen-yard-crossing-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 10,960 | 1 | 10,960 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 3 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,504 | 1 | 5,504 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 100 | 39 (39 instanced here) | 3,900 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildFarm / static instance · baked mesh | 2.59 × 4.20 × 1.89 | 68 | 36 (36 instanced here) | 2,448 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | farm static · baked mesh outline | 71.39 × 5.23 × 27.92 | 2,432 | 1 | 2,432 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildCity, world mesh · baked mesh | 0.64 × 0.18 × 0.44 | 1,680 | 1 | 1,680 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Trail West · PC · 43,336 triangles</summary>

View `city` (-184.00, -113.90) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 5,182 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-55/pc-perf-r55-trail-west-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, batch 42 · baked mesh | 98.41 × 20.52 × 52.77 | 3,774 | 1 | 3,774 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildFarm / static instance · baked mesh | 2.59 × 4.20 × 1.89 | 68 | 36 (36 instanced here) | 2,448 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildCity, batch 42 · baked mesh | 87.61 × 21.26 × 32.51 | 1,850 | 1 | 1,850 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 42 · baked mesh | 45.88 × 11.38 × 52.13 | 1,776 | 1 | 1,776 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, world mesh · baked mesh | 0.64 × 0.18 × 0.44 | 1,680 | 1 | 1,680 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildCity, batch 1 · Sphere | 0.10 × 0.10 × 0.08 | 48 | 34 (34 instanced here) | 1,632 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Pet Shop Entrance · PC · 79,772 triangles</summary>

View `pets` (0.00, 3.80) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 29,764 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-55/pc-perf-r55-pet-shop-entrance-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / makePet, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 23,796 | 1 | 23,796 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / makePet, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 8,620 | 1 | 8,620 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop / makePet, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 1,608 | 1 | 1,608 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop / makePet, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 900 | 1 | 900 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Pets Floor2 Capys · PC · 57,768 triangles</summary>

View `pets` (-4.90, -1.70) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 29,062 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-55/pc-perf-r55-pets-floor2-capys-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / makePet, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 17,122 | 1 | 17,122 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / makePet, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 7,980 | 1 | 7,980 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Pets Floor3 Bear · PC · 51,776 triangles</summary>

View `pets` (-3.86, -1.16) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 29,052 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-55/pc-perf-r55-pets-floor3-bear-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / makePet, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 19,730 | 1 | 19,730 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / makePet, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 8,816 | 1 | 8,816 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | bear / buildActors · baked mesh outline | 1.15 × 1.15 × 1.06 | 1,320 | 1 | 1,320 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | bear / buildActors · baked mesh | 1.12 × 1.12 × 1.05 | 1,320 | 1 | 1,320 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | bear / buildActors · Sphere outline | 0.83 × 0.83 × 0.83 | 1,064 | 1 | 1,064 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | bear / buildActors · Sphere | 0.80 × 0.80 × 0.80 | 1,064 | 1 | 1,064 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | bear / buildActors · Sphere outline | 1.03 × 1.03 × 1.02 | 884 | 1 | 884 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | bear / buildActors · Sphere | 1.00 × 1.00 × 0.99 | 884 | 1 | 884 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | bear / buildActors · Sphere outline | 0.79 × 0.79 × 0.78 | 660 | 1 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 2 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Cozy Park Stage Sidelong · PC · 389,615 triangles</summary>

View `city` (-38.00, 20.00) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 219,668 shadow-caster triangles. 17 transparent or glow meshes with 826 triangles. [Screenshot](round-55/pc-perf-r55-cozy-park-stage-sidelong-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 18,597 | 1 | 18,597 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 18,597 | 1 | 18,597 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,694 | 1 | 16,694 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 14,984 | 1 | 14,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 13,860 | 1 | 13,860 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 42.63 × 8.85 × 33.35 | 9,984 | 1 | 9,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Garden Front Beds · PC · 120,838 triangles</summary>

View `city` (-112.30, -19.58) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 37,138 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-55/pc-perf-r55-garden-front-beds-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 15,750 | 1 | 15,750 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 14,194 | 1 | 14,194 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 14,194 | 1 | 14,194 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 5,134 | 1 | 5,134 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,052 | 1 | 5,052 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildCity, batch 42 · baked mesh | 98.41 × 20.52 × 52.77 | 4,070 | 1 | 4,070 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Home Entry · PC · 5,364 triangles</summary>

View `home` (0.00, 2.65) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. Estimated 1,514 shadow-caster triangles. 2 transparent or glow meshes with 4 triangles. [Screenshot](round-55/pc-perf-r55-home-entry-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildHome / buildFurn, batch 2 · baked mesh | 17.84 × 5.86 × 10.12 | 1,608 | 1 | 1,608 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildHome / buildFurn, batch 2 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,344 | 1 | 1,344 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | discoball / buildFurn · Sphere outline | 0.79 × 0.79 × 0.78 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | discoball / buildFurn · Sphere | 0.76 × 0.76 × 0.75 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | buildHome / buildFurn, batch 2 · baked mesh | 18.20 × 6.40 × 10.60 | 180 | 1 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildHome / buildFurn, batch 2 · baked mesh | 12.06 × 1.30 × 10.06 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | lamp / buildFurn · Cylinder outline | 0.58 × 0.38 × 0.60 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | lamp / buildFurn · Cylinder outline | 0.49 × 0.11 × 0.50 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | lamp / buildFurn · Cylinder | 0.43 × 0.05 × 0.44 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | lamp / buildFurn · Cylinder | 0.53 × 0.32 × 0.54 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Apartment Lobby · PC · 2,730 triangles</summary>

View `apt1` (1.80, 1.15) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 72 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-55/pc-perf-r55-apartment-lobby-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | 252 | 3 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | 252 | 3 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | 252 | 3 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | 252 | 3 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | 252 | 3 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | 252 | 3 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildAptFloor, batch 0 · Sphere | 0.44 × 0.44 × 0.44 | 168 | 2 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildAptFloor, batch 0 · Sphere | 0.44 × 0.44 × 0.44 | 168 | 2 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildAptFloor, batch 0 · Cylinder outline | 0.90 × 0.22 × 0.90 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildAptFloor, batch 0 · Cylinder outline | 0.90 × 0.22 × 0.90 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Club Round Table · PC · 38,844 triangles</summary>

View `mafia` (0.01, 2.27) at 12:15. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 12,872 shadow-caster triangles. 10 transparent or glow meshes with 66 triangles. [Screenshot](round-55/pc-perf-r55-club-round-table-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 5,372 | 1 | 5,372 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia / mfBuildRooms, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 4,520 | 1 | 4,520 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | 2,048 | 1 | 2,048 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildMafia / mfBuildRooms, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 620 | 1 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | 432 | 1 | 432 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildMafia / mfBuildRooms, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | buildMafia / mfBuildRooms, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildMafia / mfBuildRooms, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Farm Shop Approach · iPad · 69,423 triangles</summary>

View `city` (-98.80, -100.35) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 33,754 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-55/ipad-perf-r55-farm-shop-approach-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 2 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,120 | 1 | 5,120 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 4 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 4,192 | 1 | 4,192 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 100 | 39 (39 instanced here) | 3,900 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | fa.lab / farmModel · baked mesh | 1.91 × 0.79 × 1.20 | 3,716 | 1 | 3,716 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 2,650 | 1 | 2,650 | Use fewer segments on far hill and tree silhouettes. |

</details>

<details>
<summary>Farm Cow Sheep Trough · iPad · 133,168 triangles</summary>

View `city` (-136.25, -106.18) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 33,018 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-55/ipad-perf-r55-farm-cow-sheep-trough-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 19,190 | 1 | 19,190 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 19,190 | 1 | 19,190 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 15,750 | 1 | 15,750 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 5,134 | 1 | 5,134 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildCity, batch 42 · baked mesh | 92.57 × 25.06 × 55.29 | 5,106 | 1 | 5,106 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 4,860 | 1 | 4,860 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |

</details>

<details>
<summary>Stables Paddock Fence · iPad · 196,832 triangles</summary>

View `city` (-125.40, -126.50) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 53,382 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-55/ipad-perf-r55-stables-paddock-fence-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 19,190 | 1 | 19,190 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 19,190 | 1 | 19,190 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 17,250 | 1 | 17,250 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, batch 42 · baked mesh | 96.92 × 20.14 × 57.63 | 6,362 | 1 | 6,362 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,884 | 1 | 5,884 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 5,134 | 1 | 5,134 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildCity, batch 42 · baked mesh | 92.57 × 25.06 × 55.29 | 5,106 | 1 | 5,106 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |

</details>

<details>
<summary>Farm Water Trough Side · iPad · 78,270 triangles</summary>

View `city` (-120.05, -115.11) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 29,876 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-55/ipad-perf-r55-farm-water-trough-side-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 10,400 | 1 | 10,400 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 3 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 5 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 4,398 | 1 | 4,398 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 3,776 | 1 | 3,776 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildCity, batch 42 · baked mesh | 98.41 × 20.52 × 52.77 | 2,998 | 1 | 2,998 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Pet Shop Dogs · iPad · 22,606 triangles</summary>

View `pets` (2.00, 0.95) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 29,422 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-55/ipad-perf-r55-pet-shop-dogs-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / makePet, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 10,862 | 1 | 10,862 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / makePet, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 4,716 | 1 | 4,716 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop / makePet, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 3,638 | 1 | 3,638 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop / makePet, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 2,190 | 1 | 2,190 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | Ms. Paws / buildActors · baked mesh | 0.62 × 0.56 × 0.71 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Ms. Paws / buildActors · baked mesh outline | 0.68 × 0.63 × 0.77 | 324 | 1 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Ms. Paws / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |
| 10 | Ms. Paws / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Pet Shop Floor2 · iPad · 50,900 triangles</summary>

View `pets` (-3.85, -0.65) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 29,294 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-55/ipad-perf-r55-pet-shop-floor2-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / makePet, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 23,032 | 1 | 23,032 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / makePet, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 9,672 | 1 | 9,672 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop / makePet, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 4,430 | 1 | 4,430 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop / makePet, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 852 | 1 | 852 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Ms. Paws / buildActors · baked mesh | 0.62 × 0.56 × 0.71 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Ms. Paws / buildActors · baked mesh outline | 0.68 × 0.63 × 0.77 | 324 | 1 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | owl / buildActors · Sphere outline | 0.40 × 0.40 × 0.39 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | owl / buildActors · Sphere outline | 0.46 × 0.46 × 0.45 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | seal / buildActors · Sphere outline | 0.20 × 0.20 × 0.19 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | seal / buildActors · Sphere outline | 0.40 × 0.40 × 0.39 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Pet Shop Floor3 · iPad · 36,478 triangles</summary>

View `pets` (3.65, 1.50) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 28,882 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-55/ipad-perf-r55-pet-shop-floor3-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / makePet, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 19,354 | 1 | 19,354 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / makePet, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 8,136 | 1 | 8,136 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop / makePet, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 1,284 | 1 | 1,284 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPetShop / makePet, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 336 | 1 | 336 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | seal / buildActors · Sphere outline | 0.16 × 0.16 × 0.16 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | seal / buildActors · Sphere outline | 0.36 × 0.36 × 0.35 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | seal / buildActors · Sphere outline | 0.40 × 0.40 × 0.39 | 252 | 3 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | seal / buildActors · Sphere outline | 0.20 × 0.20 × 0.19 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | duck / buildActors · Sphere outline | 0.30 × 0.30 × 0.29 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | duck / buildActors · Sphere outline | 0.40 × 0.40 × 0.39 | 252 | 3 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Cozy Park Pet Show Approach · iPad · 233,574 triangles</summary>

View `city` (-32.30, 21.20) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 135,169 shadow-caster triangles. 5 transparent or glow meshes with 862 triangles. [Screenshot](round-55/ipad-perf-r55-cozy-park-pet-show-approach-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 17,171 | 1 | 17,171 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 17,171 | 1 | 17,171 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 16,716 | 1 | 16,716 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 12,780 | 1 | 12,780 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,306 | 1 | 10,306 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 34.99 × 9.65 × 32.70 | 10,014 | 1 | 10,014 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 7,270 | 1 | 7,270 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 16.23 × 5.53 × 17.39 | 7,172 | 1 | 7,172 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 16.17 × 5.47 × 17.33 | 7,172 | 1 | 7,172 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 42 · baked mesh | 96.92 × 20.14 × 57.63 | 6,696 | 1 | 6,696 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Garden Rear Beds · iPad · 124,076 triangles</summary>

View `city` (-108.55, -26.00) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 18,864 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-55/ipad-perf-r55-garden-rear-beds-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 19,190 | 1 | 19,190 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 19,190 | 1 | 19,190 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 4 | buildCity, batch 42 · baked mesh | 92.57 × 25.06 × 55.29 | 5,106 | 1 | 5,106 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildCity, batch 42 · baked mesh | 96.92 × 20.14 × 57.63 | 4,292 | 1 | 4,292 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildCity, batch 42 · baked mesh | 98.41 × 20.52 × 52.77 | 4,070 | 1 | 4,070 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 25 · baked mesh | 10.20 × 9.86 × 8.80 | 3,524 | 1 | 3,524 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Home Window Floor · iPad · 3,444 triangles</summary>

View `home` (3.72, 2.85) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. Estimated 212 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-55/ipad-perf-r55-home-window-floor-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildHome / buildFurn, batch 2 · baked mesh | 17.84 × 5.86 × 10.12 | 1,608 | 1 | 1,608 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildHome / buildFurn, batch 2 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,344 | 1 | 1,344 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildHome / buildFurn, batch 2 · baked mesh | 18.20 × 6.40 × 10.60 | 180 | 1 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildHome / buildFurn, batch 2 · baked mesh | 12.06 × 1.30 × 10.06 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Apartments by the park · floor hall2 · iPad · 3,588 triangles</summary>

View `apt2` (-3.66, 0.35) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 48 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-55/ipad-perf-r55-apartments-park-hall2-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildAptFloor, batch 0 · baked mesh | 1.75 × 3.24 × 4.90 | 216 | 1 | 216 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildAptFloor, batch 0 · baked mesh | 1.75 × 3.04 × 4.90 | 216 | 1 | 216 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildAptFloor, batch 0 · Sphere | 0.44 × 0.44 × 0.44 | 168 | 2 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildAptFloor, batch 0 · Sphere | 0.44 × 0.44 × 0.44 | 168 | 2 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildAptFloor, batch 0 · Sphere | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildAptFloor, batch 0 · Cylinder outline | 0.90 × 0.22 × 0.90 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Apartments by the park · floor hall3 · iPad · 1,178 triangles</summary>

View `apt3` (-3.70, 0.35) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 48 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-55/ipad-perf-r55-apartments-park-hall3-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildAptFloor, batch 0 · Sphere | 0.44 × 0.44 × 0.44 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildAptFloor, batch 0 · Cylinder outline | 0.90 × 0.22 × 0.90 | 64 | 1 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildAptFloor, batch 0 · Cylinder | 0.84 × 0.16 × 0.84 | 64 | 1 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildAptFloor, batch 0 · Box outline | 1.56 × 2.56 × 0.18 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Club Back Bar · iPad · 31,580 triangles</summary>

View `mafia` (8.55, 0.80) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 13,884 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-55/ipad-perf-r55-club-back-bar-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 9,404 | 1 | 9,404 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia / mfBuildRooms, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 7,418 | 1 | 7,418 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 620 | 2 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 620 | 2 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.10 × 0.31 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.10 × 0.28 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.10 × 0.34 × 0.10 | 416 | 4 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.10 × 0.30 × 0.10 | 416 | 4 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.10 × 0.31 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.10 × 0.28 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Farm Milking Lane · Sideways iPhone · 178,754 triangles</summary>

View `city` (-140.14, -107.56) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 42,458 shadow-caster triangles. 2 transparent or glow meshes with 560 triangles. [Screenshot](round-55/iphone-perf-r55-farm-milking-lane-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 19,676 | 1 | 19,676 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 19,676 | 1 | 19,676 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 15,750 | 1 | 15,750 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, batch 42 · baked mesh | 96.92 × 20.14 × 57.63 | 6,696 | 1 | 6,696 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 42 · baked mesh | 92.57 × 25.06 × 55.29 | 5,106 | 1 | 5,106 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 4,860 | 1 | 4,860 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 4,398 | 1 | 4,398 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Farm Pigs Yard · Sideways iPhone · 173,679 triangles</summary>

View `city` (-112.00, -89.70) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 78,840 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-55/iphone-perf-r55-farm-pigs-yard-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 10,960 | 1 | 10,960 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 3 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 6,439 | 1 | 6,439 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 6,439 | 1 | 6,439 | Use fewer segments on far hill and tree silhouettes. |
| 5 | fa.sheep.adult.1 / farmModel · baked mesh outline | 0.90 × 0.70 × 1.23 | 6,000 | 3 | 6,000 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | fa.sheep.baby.0 / farmModel · baked mesh outline | 0.90 × 0.70 × 1.23 | 6,000 | 3 | 6,000 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | fa.sheep.adult.1 / farmModel · baked mesh outline | 0.90 × 0.70 × 1.23 | 6,000 | 3 | 6,000 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | fa.sheep.adult.1 / farmModel · baked mesh | 0.87 × 0.68 × 1.21 | 6,000 | 3 | 6,000 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | fa.sheep.baby.0 / farmModel · baked mesh | 0.87 × 0.68 × 1.21 | 6,000 | 3 | 6,000 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | fa.sheep.adult.1 / farmModel · baked mesh | 0.87 × 0.68 × 1.21 | 6,000 | 3 | 6,000 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Stables Foal · Sideways iPhone · 90,013 triangles</summary>

View `city` (-115.90, -107.05) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 39,548 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-55/iphone-perf-r55-stables-foal-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 2 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 5,644 | 1 | 5,644 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 5,590 | 1 | 5,590 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 5,590 | 1 | 5,590 | Use fewer segments on far hill and tree silhouettes. |
| 5 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,248 | 1 | 5,248 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 100 | 39 (39 instanced here) | 3,900 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |

</details>

<details>
<summary>Stables Gate From Trail · Sideways iPhone · 557,743 triangles</summary>

View `city` (-111.20, -112.20) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 286,559 shadow-caster triangles. 22 transparent or glow meshes with 1,570 triangles. [Screenshot](round-55/iphone-perf-r55-stables-gate-from-trail-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 17,495 | 1 | 17,495 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 17,495 | 1 | 17,495 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 16,658 | 1 | 16,658 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,588 | 1 | 10,588 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Pet Shop Kitten Front · Sideways iPhone · 23,954 triangles</summary>

View `pets` (3.24, -3.15) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 29,050 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-55/iphone-perf-r55-pet-shop-kitten-front-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / makePet, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 14,914 | 1 | 14,914 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / makePet, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 6,980 | 1 | 6,980 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop / makePet, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 828 | 1 | 828 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPetShop / makePet, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Pets Floor2 Ducks · Sideways iPhone · 32,892 triangles</summary>

View `pets` (4.67, -1.56) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 29,050 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-55/iphone-perf-r55-pets-floor2-ducks-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / makePet, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 18,358 | 1 | 18,358 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / makePet, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 8,596 | 1 | 8,596 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop / makePet, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 1,584 | 1 | 1,584 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPetShop / makePet, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 876 | 1 | 876 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | duck / buildActors · Sphere outline | 0.30 × 0.30 × 0.29 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | duck / buildActors · Sphere outline | 0.40 × 0.40 × 0.39 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | duck / buildActors · Sphere outline | 0.30 × 0.30 × 0.29 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | duck / buildActors · Sphere outline | 0.40 × 0.40 × 0.39 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | duck / buildActors · Sphere | 0.24 × 0.24 × 0.23 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | duck / buildActors · Sphere | 0.34 × 0.34 × 0.33 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Pets Floor3 Seal · Sideways iPhone · 53,220 triangles</summary>

View `pets` (-2.67, -2.85) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 29,422 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-55/iphone-perf-r55-pets-floor3-seal-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / makePet, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 23,032 | 1 | 23,032 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / makePet, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 9,672 | 1 | 9,672 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop / makePet, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 4,586 | 1 | 4,586 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop / makePet, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 2,838 | 1 | 2,838 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | Ms. Paws / buildActors · baked mesh | 0.62 × 0.56 × 0.71 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Ms. Paws / buildActors · baked mesh outline | 0.68 × 0.63 × 0.77 | 324 | 1 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | seal / buildActors · Sphere outline | 0.20 × 0.20 × 0.19 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | seal / buildActors · Sphere outline | 0.40 × 0.40 × 0.39 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | owl / buildActors · Sphere outline | 0.40 × 0.40 × 0.39 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | owl / buildActors · Sphere outline | 0.46 × 0.46 × 0.45 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Pets Floor3 Void · Sideways iPhone · 90,148 triangles</summary>

View `pets` (3.65, 1.40) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 29,076 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-55/iphone-perf-r55-pets-floor3-void-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / makePet, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 23,796 | 1 | 23,796 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / makePet, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 9,908 | 1 | 9,908 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop / makePet, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 4,610 | 1 | 4,610 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop / makePet, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 1,666 | 1 | 1,666 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Garden Pots · Sideways iPhone · 152,199 triangles</summary>

View `city` (-106.40, -20.60) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 64,406 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-55/iphone-perf-r55-garden-pots-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 9,872 | 1 | 9,872 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 9,872 | 1 | 9,872 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 6,032 | 1 | 6,032 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,948 | 1 | 5,948 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 5,624 | 1 | 5,624 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 5,134 | 1 | 5,134 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildCity, batch 0 · baked mesh outline | 15.66 × 5.21 × 15.51 | 5,012 | 1 | 5,012 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Home Disco · Sideways iPhone · 5,494 triangles</summary>

View `home` (2.22, 1.70) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. Estimated 1,642 shadow-caster triangles. 2 transparent or glow meshes with 4 triangles. [Screenshot](round-55/iphone-perf-r55-home-disco-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildHome / buildFurn, batch 2 · baked mesh | 17.84 × 5.86 × 10.12 | 1,608 | 1 | 1,608 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildHome / buildFurn, batch 2 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,344 | 1 | 1,344 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | discoball / buildFurn · Sphere outline | 0.79 × 0.79 × 0.78 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | discoball / buildFurn · Sphere | 0.76 × 0.76 × 0.75 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | buildHome / buildFurn, batch 2 · baked mesh | 18.20 × 6.40 × 10.60 | 180 | 1 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildHome / buildFurn, batch 2 · baked mesh | 12.06 × 1.30 × 10.06 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | lamp / buildFurn · Cylinder outline | 0.58 × 0.38 × 0.60 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | lamp / buildFurn · Cylinder outline | 0.49 × 0.11 × 0.50 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Apartment Door11 Low · Sideways iPhone · 998 triangles</summary>

View `apt1` (-5.73, -0.17) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 200 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-55/iphone-perf-r55-apartment-door11-low-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Apartment Floor3 Door31 · Sideways iPhone · 998 triangles</summary>

View `apt3` (-6.50, -0.40) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 200 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-55/iphone-perf-r55-apartment-floor3-door31-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Club Darts Lane · Sideways iPhone · 2,388 triangles</summary>

View `mafia` (8.80, -7.02) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 11,476 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-55/iphone-perf-r55-club-darts-lane-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 824 | 1 | 824 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildMafia / mfBuildRooms, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 728 | 1 | 728 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildMafia / mfBuildRooms, batch 0 · Cylinder outline | 0.56 × 0.07 × 0.56 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildMafia / mfBuildRooms, batch 0 · Cylinder outline | 0.56 × 0.07 × 0.56 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildMafia / mfBuildRooms, batch 0 · Cylinder | 0.54 × 0.05 × 0.54 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildMafia / mfBuildRooms, batch 0 · Cylinder | 0.54 × 0.05 × 0.54 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildMafia / mfBuildRooms, batch 0 · Circle | 0.50 × 0.50 × 0.00 | 40 | 2 | 40 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildMafia / mfBuildRooms, batch 0 · Circle | 0.50 × 0.50 × 0.00 | 40 | 2 | 40 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Client Designer Room1 Pc · PC · 1,302 triangles</summary>

View `client` (0.95, 0.28) at 12:28. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 272 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-55/pc-perf-r55-client-designer-room1-pc.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | addClItem / buildFurn, batch 0 · baked mesh | 7.28 × 2.55 × 6.08 | 444 | 1 | 444 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | addClItem / buildFurn, batch 0 · baked mesh outline | 7.30 × 2.60 × 6.12 | 348 | 1 | 348 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 1 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | client furniture · Cylinder outline | 0.58 × 0.38 × 0.60 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | client furniture · Cylinder outline | 0.49 × 0.11 × 0.50 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | client furniture · Cylinder | 0.43 × 0.05 × 0.44 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | client furniture · Cylinder | 0.53 × 0.32 × 0.54 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | addClItem / buildFurn, batch 0 · baked mesh | 7.26 × 1.30 × 3.73 | 48 | 1 | 48 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | addClItem / buildFurn, batch 0 · baked mesh | 7.80 × 2.90 × 6.60 | 48 | 1 | 48 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | client furniture · Cylinder outline | 0.07 × 1.38 × 0.08 | 24 | 1 | 24 | Already low polygon. |

</details>

<details>
<summary>Client Designer Room1 Iphone · Sideways iPhone · 1,238 triangles</summary>

View `client` (0.95, 0.28) at 12:33. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 208 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-55/iphone-perf-r55-client-designer-room1-iphone.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | addClItem / buildFurn, batch 0 · baked mesh | 7.28 × 2.55 × 6.08 | 444 | 1 | 444 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | addClItem / buildFurn, batch 0 · baked mesh outline | 7.30 × 2.60 × 6.12 | 348 | 1 | 348 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | client furniture · Cylinder outline | 0.58 × 0.38 × 0.60 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | client furniture · Cylinder outline | 0.49 × 0.11 × 0.50 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | client furniture · Cylinder | 0.43 × 0.05 × 0.44 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | client furniture · Cylinder | 0.53 × 0.32 × 0.54 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | addClItem / buildFurn, batch 0 · baked mesh | 7.26 × 1.30 × 3.73 | 48 | 1 | 48 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | addClItem / buildFurn, batch 0 · baked mesh | 7.80 × 2.90 × 6.60 | 48 | 1 | 48 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | client furniture · Cylinder outline | 0.07 × 1.38 × 0.08 | 24 | 1 | 24 | Already low polygon. |
| 10 | client furniture · Cylinder | 0.04 × 1.35 × 0.05 | 24 | 1 | 24 | Already low polygon. |

</details>

<details>
<summary>Home Dance Active · Sideways iPhone · 8,376 triangles</summary>

View `home` (0.00, 1.48) at 22:35. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. Estimated 3,114 shadow-caster triangles. 7 transparent or glow meshes with 388 triangles. [Screenshot](round-55/iphone-perf-r39-home-dance-active.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildHome / buildFurn, batch 2 · baked mesh | 17.84 × 5.86 × 10.12 | 1,608 | 1 | 1,608 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildHome / buildFurn, batch 2 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,344 | 1 | 1,344 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | discoball / buildFurn · Sphere outline | 0.79 × 0.79 × 0.78 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | discoball / buildFurn · Sphere | 0.76 × 0.76 × 0.75 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | dance avatar · baked mesh | 0.64 × 0.81 × 0.55 | 416 | 2 | 416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Watcher / peer avatar · baked mesh | 0.64 × 0.81 × 0.55 | 416 | 2 | 416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Watcher / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Watcher / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

## Photographer’s patrol

87 day views and 46 winter-night views. The patrol uses the PC profile. Touch action and watcher screenshots are linked in the playtest sections.

| View | Day | Night |
| --- | --- | --- |
| Apartment Door11 Low | [Day](round-55/pc-r55-walk-apartment-door11-low-day.jpg) | — |
| Apartment Floor2 Hall | [Day](round-55/pc-r55-walk-apartment-floor2-hall-day.jpg) | [Night](round-55/pc-r55-walk-apartment-floor2-hall-night.jpg) |
| Apartment Floor3 Door31 | [Day](round-55/pc-r55-walk-apartment-floor3-door31-day.jpg) | [Night](round-55/pc-r55-walk-apartment-floor3-door31-night.jpg) |
| Apartment Front Garden | [Day](round-55/pc-r55-walk-apartment-front-garden-day.jpg) | — |
| Apartment Lobby | [Day](round-55/pc-r55-walk-apartment-lobby-day.jpg) | [Night](round-55/pc-r55-walk-apartment-lobby-night.jpg) |
| Apartment West Across Path | [Day](round-55/pc-r55-walk-apartment-west-across-path-day.jpg) | — |
| Apartments by the park · floor door31 | [Day](round-55/pc-r55-walk-apartments-door31-day.jpg) | — |
| Apartments Park Entrance | [Day](round-55/pc-r55-walk-apartments-park-entrance-day.jpg) | — |
| Apartments by the park · floor hall1 | [Day](round-55/pc-r55-walk-apartments-park-hall1-day.jpg) | — |
| Apartments by the park · floor hall2 | [Day](round-55/pc-r55-walk-apartments-park-hall2-day.jpg) | — |
| Apartments by the park · floor hall3 | [Day](round-55/pc-r55-walk-apartments-park-hall3-day.jpg) | — |
| Apartments Row Doors | [Day](round-55/pc-r55-walk-apartments-row-doors-day.jpg) | — |
| Apartments Stairs Turn | [Day](round-55/pc-r55-walk-apartments-stairs-turn-day.jpg) | — |
| Apartments Upper Upstairs Sign | [Day](round-55/pc-r55-walk-apartments-upper-upstairs-sign-day.jpg) | — |
| Apt First Landing | [Day](round-55/pc-r55-walk-apt-first-landing-day.jpg) | — |
| Apt Flat Door 12 | [Day](round-55/pc-r55-walk-apt-flat-door-12-day.jpg) | — |
| Apt Flat Door 22 | [Day](round-55/pc-r55-walk-apt-flat-door-22-day.jpg) | — |
| Apt Garden Edge | [Day](round-55/pc-r55-walk-apt-garden-edge-day.jpg) | — |
| Apt Garden Path | [Day](round-55/pc-r55-walk-apt-garden-path-day.jpg) | — |
| Cozy Park Pet Show Approach | [Day](round-55/pc-r55-walk-cozy-park-pet-show-approach-day.jpg) | — |
| Cozy Park Stage Sidelong | [Day](round-55/pc-r55-walk-cozy-park-stage-sidelong-day.jpg) | [Night](round-55/pc-r55-walk-cozy-park-stage-sidelong-night.jpg) |
| Farm Cow Lane | [Day](round-55/pc-r55-walk-farm-cow-lane-day.jpg) | [Night](round-55/pc-r55-walk-farm-cow-lane-night.jpg) |
| Farm Cow Sheep Trough | [Day](round-55/pc-r55-walk-farm-cow-sheep-trough-day.jpg) | [Night](round-55/pc-r55-walk-farm-cow-sheep-trough-night.jpg) |
| Farm Cow Trough Low | [Day](round-55/pc-r55-walk-farm-cow-trough-low-day.jpg) | [Night](round-55/pc-r55-walk-farm-cow-trough-low-night.jpg) |
| Farm Hen Yard Crossing | [Day](round-55/pc-r55-walk-farm-hen-yard-crossing-day.jpg) | — |
| Farm Hens Close | [Day](round-55/pc-r55-walk-farm-hens-close-day.jpg) | [Night](round-55/pc-r55-walk-farm-hens-close-night.jpg) |
| Farm Milking Lane | [Day](round-55/pc-r55-walk-farm-milking-lane-day.jpg) | — |
| Farm Paddock Fence | [Day](round-55/pc-r55-walk-farm-paddock-fence-day.jpg) | [Night](round-55/pc-r55-walk-farm-paddock-fence-night.jpg) |
| Farm Pig Feed Pan | [Day](round-55/pc-r55-walk-farm-pig-feed-pan-day.jpg) | [Night](round-55/pc-r55-walk-farm-pig-feed-pan-night.jpg) |
| Farm Piglet | [Day](round-55/pc-r55-walk-farm-piglet-day.jpg) | — |
| Farm Pigs Yard | [Day](round-55/pc-r55-walk-farm-pigs-yard-day.jpg) | [Night](round-55/pc-r55-walk-farm-pigs-yard-night.jpg) |
| Farm Riding Gate | [Day](round-55/pc-r55-walk-farm-riding-gate-day.jpg) | [Night](round-55/pc-r55-walk-farm-riding-gate-night.jpg) |
| Farm Shop Approach | [Day](round-55/pc-r55-walk-farm-shop-approach-day.jpg) | [Night](round-55/pc-r55-walk-farm-shop-approach-night.jpg) |
| Farm Village Turn | [Day](round-55/pc-r55-walk-farm-village-turn-day.jpg) | [Night](round-55/pc-r55-walk-farm-village-turn-night.jpg) |
| Farm Water Trough Side | [Day](round-55/pc-r55-walk-farm-water-trough-side-day.jpg) | [Night](round-55/pc-r55-walk-farm-water-trough-side-night.jpg) |
| Farm Yard Gate | [Day](round-55/pc-r55-walk-farm-yard-gate-day.jpg) | — |
| Garden Back Fence | [Day](round-55/pc-r55-walk-garden-back-fence-day.jpg) | — |
| Garden Front | [Day](round-55/pc-r55-walk-garden-front-day.jpg) | — |
| Garden Front Beds | [Day](round-55/pc-r55-walk-garden-front-beds-day.jpg) | [Night](round-55/pc-r55-walk-garden-front-beds-night.jpg) |
| Garden Gate | [Day](round-55/pc-r55-walk-garden-gate-day.jpg) | — |
| Garden Pots | [Day](round-55/pc-r55-walk-garden-pots-day.jpg) | — |
| Garden Rear Beds | [Day](round-55/pc-r55-walk-garden-rear-beds-day.jpg) | — |
| Home Disco | [Day](round-55/pc-r55-walk-home-disco-day.jpg) | — |
| Home Disco Low | [Day](round-55/pc-r55-walk-home-disco-low-day.jpg) | — |
| Home Entry | [Day](round-55/pc-r55-walk-home-entry-day.jpg) | [Night](round-55/pc-r55-walk-home-entry-night.jpg) |
| Own home · floor floor2 | [Day](round-55/pc-r55-walk-home-floor2-day.jpg) | — |
| Home Wardrobe | [Day](round-55/pc-r55-walk-home-wardrobe-day.jpg) | — |
| Home Window Floor | [Day](round-55/pc-r55-walk-home-window-floor-day.jpg) | — |
| Pet Shop Atrium Arrival | [Day](round-55/pc-r55-walk-pet-shop-atrium-arrival-day.jpg) | [Night](round-55/pc-r55-walk-pet-shop-atrium-arrival-night.jpg) |
| Pet Shop Birds | [Day](round-55/pc-r55-walk-pet-shop-birds-day.jpg) | [Night](round-55/pc-r55-walk-pet-shop-birds-night.jpg) |
| Pet Shop Dogs | [Day](round-55/pc-r55-walk-pet-shop-dogs-day.jpg) | [Night](round-55/pc-r55-walk-pet-shop-dogs-night.jpg) |
| Pet Shop Entrance | [Day](round-55/pc-r55-walk-pet-shop-entrance-day.jpg) | [Night](round-55/pc-r55-walk-pet-shop-entrance-night.jpg) |
| Pet Shop Floor2 | [Day](round-55/pc-r55-walk-pet-shop-floor2-day.jpg) | [Night](round-55/pc-r55-walk-pet-shop-floor2-night.jpg) |
| Pet Shop Floor2 Left | [Day](round-55/pc-r55-walk-pet-shop-floor2-left-day.jpg) | [Night](round-55/pc-r55-walk-pet-shop-floor2-left-night.jpg) |
| Pet Shop Floor3 | [Day](round-55/pc-r55-walk-pet-shop-floor3-day.jpg) | [Night](round-55/pc-r55-walk-pet-shop-floor3-night.jpg) |
| Pet Shop Floor3 Left | [Day](round-55/pc-r55-walk-pet-shop-floor3-left-day.jpg) | [Night](round-55/pc-r55-walk-pet-shop-floor3-left-night.jpg) |
| Pet Shop Food | [Day](round-55/pc-r55-walk-pet-shop-food-day.jpg) | [Night](round-55/pc-r55-walk-pet-shop-food-night.jpg) |
| Pet Shop Kitten Front | [Day](round-55/pc-r55-walk-pet-shop-kitten-front-day.jpg) | — |
| Pet Shop Mice | [Day](round-55/pc-r55-walk-pet-shop-mice-day.jpg) | [Night](round-55/pc-r55-walk-pet-shop-mice-night.jpg) |
| Pet Shop Stair | [Day](round-55/pc-r55-walk-pet-shop-stair-day.jpg) | [Night](round-55/pc-r55-walk-pet-shop-stair-night.jpg) |
| Pet Shop Wall Tub | [Day](round-55/pc-r55-walk-pet-shop-wall-tub-day.jpg) | — |
| Pets East Register | [Day](round-55/pc-r55-walk-pets-east-register-day.jpg) | [Night](round-55/pc-r55-walk-pets-east-register-night.jpg) |
| Pets Floor1 Kennel | [Day](round-55/pc-r55-walk-pets-floor1-kennel-day.jpg) | — |
| Pets Floor2 Capys | [Day](round-55/pc-r55-walk-pets-floor2-capys-day.jpg) | [Night](round-55/pc-r55-walk-pets-floor2-capys-night.jpg) |
| Pets Floor2 Ducks | [Day](round-55/pc-r55-walk-pets-floor2-ducks-day.jpg) | [Night](round-55/pc-r55-walk-pets-floor2-ducks-night.jpg) |
| Pets Floor2 Owl | [Day](round-55/pc-r55-walk-pets-floor2-owl-day.jpg) | [Night](round-55/pc-r55-walk-pets-floor2-owl-night.jpg) |
| Pets Floor2 Railing | [Day](round-55/pc-r55-walk-pets-floor2-railing-day.jpg) | [Night](round-55/pc-r55-walk-pets-floor2-railing-night.jpg) |
| Pets Floor2 West Banister | [Day](round-55/pc-r55-walk-pets-floor2-west-banister-day.jpg) | — |
| Pets Floor3 Bear | [Day](round-55/pc-r55-walk-pets-floor3-bear-day.jpg) | [Night](round-55/pc-r55-walk-pets-floor3-bear-night.jpg) |
| Pets Floor3 Bear Side | [Day](round-55/pc-r55-walk-pets-floor3-bear-side-day.jpg) | — |
| Pets Floor3 Ceiling | [Day](round-55/pc-r55-walk-pets-floor3-ceiling-day.jpg) | [Night](round-55/pc-r55-walk-pets-floor3-ceiling-night.jpg) |
| Pets Floor3 Monkey | [Day](round-55/pc-r55-walk-pets-floor3-monkey-day.jpg) | [Night](round-55/pc-r55-walk-pets-floor3-monkey-night.jpg) |
| Pets Floor3 Seal | [Day](round-55/pc-r55-walk-pets-floor3-seal-day.jpg) | [Night](round-55/pc-r55-walk-pets-floor3-seal-night.jpg) |
| Pets Floor3 Void | [Day](round-55/pc-r55-walk-pets-floor3-void-day.jpg) | — |
| Pets West Hill | [Day](round-55/pc-r55-walk-pets-west-hill-day.jpg) | [Night](round-55/pc-r55-walk-pets-west-hill-night.jpg) |
| Stables Foal | [Day](round-55/pc-r55-walk-stables-foal-day.jpg) | [Night](round-55/pc-r55-walk-stables-foal-night.jpg) |
| Stables Gate From Trail | [Day](round-55/pc-r55-walk-stables-gate-from-trail-day.jpg) | — |
| Stables Horse Rack | [Day](round-55/pc-r55-walk-stables-horse-rack-day.jpg) | — |
| Stables Night Eaves | [Day](round-55/pc-r55-walk-stables-night-eaves-day.jpg) | [Night](round-55/pc-r55-walk-stables-night-eaves-night.jpg) |
| Stables Paddock Fence | [Day](round-55/pc-r55-walk-stables-paddock-fence-day.jpg) | — |
| Stables Stall Row | [Day](round-55/pc-r55-walk-stables-stall-row-day.jpg) | [Night](round-55/pc-r55-walk-stables-stall-row-night.jpg) |
| Stables Stall Side | [Day](round-55/pc-r55-walk-stables-stall-side-day.jpg) | — |
| Stables Yard | [Day](round-55/pc-r55-walk-stables-yard-day.jpg) | [Night](round-55/pc-r55-walk-stables-yard-night.jpg) |
| Stables Yard To Trail | [Day](round-55/pc-r55-walk-stables-yard-to-trail-day.jpg) | [Night](round-55/pc-r55-walk-stables-yard-to-trail-night.jpg) |
| Trail Far Wood | [Day](round-55/pc-r55-walk-trail-far-wood-day.jpg) | [Night](round-55/pc-r55-walk-trail-far-wood-night.jpg) |
| Trail South | [Day](round-55/pc-r55-walk-trail-south-day.jpg) | [Night](round-55/pc-r55-walk-trail-south-night.jpg) |
| Trail West | [Day](round-55/pc-r55-walk-trail-west-day.jpg) | [Night](round-55/pc-r55-walk-trail-west-night.jpg) |
