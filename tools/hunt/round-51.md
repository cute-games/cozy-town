# Cozy Town bug hunt · Round 51

Tested **2026120636**, commit **c1a67561** on **claude/hunt-fixes**. The requested 26bae523 has identical gameplay code. Local Playwright Chromium profiles were PC 1366 × 768 with keyboard and mouse, iPad landscape 1180 × 820 with touch, and sideways iPhone 844 × 390 with touch. Light and dark themes, daylight and snowy winter night were covered. Independent test saves and one local presence relay powered the six-client playtest.

**New findings** · 1 lag · 2 scuff · 1 not working.

## Verify · Round 50 fixes

| Round 50 item | Result | Evidence |
| --- | --- | --- |
| B01 · Two friends race for one bus seat | **Fixed.** 4/4 same-seat races across outbound and return routes retained the new seat number through arrival. Both players paid the 20-coin fare. The riders arrived about 2.01 m apart. 1 staggered boarding control. | [PC](round-51/pc-r51-verify-bus-0-park-seat-milo.jpg) · [iPad](round-51/ipad-r51-verify-bus-0-park-seat-nora.jpg) · [Sideways iPhone](round-51/iphone-r51-verify-bus-0-park-arrival-watcher.jpg) · [PC](round-51/pc-r51-verify-bus-0-beach-seat-milo.jpg) · [iPad](round-51/ipad-r51-verify-bus-0-beach-seat-nora.jpg) · [Sideways iPhone](round-51/iphone-r51-verify-bus-0-beach-arrival-watcher.jpg) · [Sideways iPhone](round-51/iphone-r51-verify-bus-1-park-seat-milo.jpg) · [PC](round-51/pc-r51-verify-bus-1-park-seat-nora.jpg) · [iPad](round-51/ipad-r51-verify-bus-1-park-arrival-watcher.jpg) · [Sideways iPhone](round-51/iphone-r51-verify-bus-1-beach-seat-milo.jpg) · [PC](round-51/pc-r51-verify-bus-1-beach-seat-nora.jpg) · [iPad](round-51/ipad-r51-verify-bus-1-beach-arrival-watcher.jpg) · [iPad](round-51/ipad-r51-verify-bus-2-park-seat-milo.jpg) · [Sideways iPhone](round-51/iphone-r51-verify-bus-2-park-seat-nora.jpg) · [PC](round-51/pc-r51-verify-bus-2-park-arrival-watcher.jpg) |
| C01 · Claw retry after 23:00 | **Partial.** 6/6 result cards created after closing disabled Try again or Play again and showed 7:00 reopening. 3/3 result cards already open at 23:00 still showed an enabled retry with no hours note. Tapping it produced a closed toast and left the wallet unchanged. Done still exited. | [Sideways iPhone](round-51/iphone-r51-verify-claw-created-closed-0-miss.jpg) · [Sideways iPhone](round-51/iphone-r51-verify-claw-created-closed-0-0-aim.jpg) · [iPad](round-51/ipad-r51-verify-claw-created-closed-1-miss.jpg) · [iPad](round-51/ipad-r51-verify-claw-created-closed-1-0-aim.jpg) · [PC](round-51/pc-r51-verify-claw-created-closed-2-miss.jpg) · [PC](round-51/pc-r51-verify-claw-created-closed-2-0-aim.jpg) · [Sideways iPhone](round-51/iphone-r51-verify-claw-0-22-before.jpg) · [Sideways iPhone](round-51/iphone-r51-verify-claw-0-23-result.jpg) · [Sideways iPhone](round-51/iphone-r51-verify-claw-0-23-after-click.jpg) · [iPad](round-51/ipad-r51-verify-claw-1-22-before.jpg) · [iPad](round-51/ipad-r51-verify-claw-1-23-result.jpg) · [iPad](round-51/ipad-r51-verify-claw-1-23-after-click.jpg) · [PC](round-51/pc-r51-verify-claw-2-22-before.jpg) · [PC](round-51/pc-r51-verify-claw-2-23-result.jpg) · [PC](round-51/pc-r51-verify-claw-2-23-after-click.jpg) |
| B02 · Toy castle turrets on the white stand | **Fixed.** 9/9 views across the three profiles kept the turret feet over the stand. All 720 sampled perimeter rays found its 0.30 m top. The model now has 4.7 cm nominal side clearance. Dark outline spikes remain visible around the plinth in the close views. | [Sideways iPhone](round-51/iphone-r51-verify-castle-0-0.jpg) · [Sideways iPhone](round-51/iphone-r51-verify-castle-0-1.jpg) · [Sideways iPhone](round-51/iphone-r51-verify-castle-0-2.jpg) · [iPad](round-51/ipad-r51-verify-castle-1-0.jpg) · [iPad](round-51/ipad-r51-verify-castle-1-1.jpg) · [iPad](round-51/ipad-r51-verify-castle-1-2.jpg) · [PC](round-51/pc-r51-verify-castle-2-0.jpg) · [PC](round-51/pc-r51-verify-castle-2-1.jpg) · [PC](round-51/pc-r51-verify-castle-2-2.jpg) |

## Confirmed findings

Severity 1 is limited. Severity 2 affects a regular play action. Severity 3 blocks play or loses progress.

| ID | Kind | Severity | Where | What | Evidence |
| --- | --- | --- | --- | --- | --- |
| B01 | Scuff | 2 | Pet Shop floor 2 · south railing (−0.72, 2.64) and floor 3 · back aisle (2.64, −2.26) | Look toward the display owl from the south railing, choose Adopt an owl and pay. In 4 independent replays the pet spawned above the atrium near (−0.87, 0.95), with its feet at 3.34 m and no floor there. It remained suspended after a four-second wait and still offered Play with the named pet. An eligible seal bought with Adopt a seal reproduces it on floor 3. | [Sideways iPhone](round-51/iphone-r51-find-adopt-0-1-target.jpg) · [Sideways iPhone](round-51/iphone-r51-find-adopt-0-1-initial.jpg) · [iPad](round-51/ipad-r51-find-adopt-0-1-watch.jpg) · [Sideways iPhone](round-51/iphone-r51-find-adopt-0-1-late.jpg) · [PC](round-51/pc-r51-find-adopt-1-1-target.jpg) · [PC](round-51/pc-r51-find-adopt-1-1-initial.jpg) · [Sideways iPhone](round-51/iphone-r51-find-adopt-1-1-watch.jpg) · [PC](round-51/pc-r51-find-adopt-1-1-late.jpg) · [Sideways iPhone](round-51/iphone-r51-find-adopt-2-1-target.jpg) · [Sideways iPhone](round-51/iphone-r51-find-adopt-2-1-initial.jpg) · [iPad](round-51/ipad-r51-find-adopt-2-1-watch.jpg) · [Sideways iPhone](round-51/iphone-r51-find-adopt-2-1-late.jpg) · [Sideways iPhone](round-51/iphone-r51-find-adopt-2-2-target.jpg) · [Sideways iPhone](round-51/iphone-r51-find-adopt-2-2-initial.jpg) · [iPad](round-51/ipad-r51-find-adopt-2-2-watch.jpg) · [Sideways iPhone](round-51/iphone-r51-find-adopt-2-2-late.jpg) · [PC](round-51/pc-r51-find-adopt-3-1-target.jpg) · [PC](round-51/pc-r51-find-adopt-3-1-initial.jpg) · [Sideways iPhone](round-51/iphone-r51-find-adopt-3-1-watch.jpg) · [PC](round-51/pc-r51-find-adopt-3-1-late.jpg) · [PC](round-51/pc-r51-find-adopt-3-2-target.jpg) · [PC](round-51/pc-r51-find-adopt-3-2-initial.jpg) · [Sideways iPhone](round-51/iphone-r51-find-adopt-3-2-watch.jpg) · [PC](round-51/pc-r51-find-adopt-3-2-late.jpg) |
| B02 | Scuff | 1 | Farm cow field · (−139.40, −104.45) | The stationary Milk a cow prompt grants milk and plays the success line with the nearest adult cow 7.04 m away. The avatar stays standing in place while the remote cow changes to its standing animation. The milk was usable and sold at the Market. | [iPad](round-51/ipad-r51-find-milk-0-before.jpg) · [iPad](round-51/ipad-r51-find-milk-0-after.jpg) · [Sideways iPhone](round-51/iphone-r51-find-milk-0-watch.jpg) · [PC](round-51/pc-r51-find-milk-1-before.jpg) · [PC](round-51/pc-r51-find-milk-1-after.jpg) · [iPad](round-51/ipad-r51-find-milk-1-watch.jpg) |
| A01 | Lag | 1 | Clothes Shop fitting mirror prompt · (5.00, 1.35), local player | Alternating a cap and no hat and saving four times detached four local player models without disposing their uploaded geometry. Each old body retained 24–25 tracked uploaded geometries. Total renderer geometry counts went from 585 → 625 → 649 → 674 → 698 on Sideways iPhone and 562 → 602 → 626 → 651 → 675 on PC. Cancel kept the original local body. The separate editor preview raised disposal events. | [Sideways iPhone](round-51/iphone-r51-find-body-0-0-crdone.jpg) · [iPad](round-51/ipad-r51-find-body-0-friend-control.jpg) · [Sideways iPhone](round-51/iphone-r51-find-body-0-4-crcancel.jpg) · [PC](round-51/pc-r51-find-body-1-0-crdone.jpg) · [Sideways iPhone](round-51/iphone-r51-find-body-1-friend-control.jpg) · [PC](round-51/pc-r51-find-body-1-1-crdone.jpg) · [PC](round-51/pc-r51-find-body-1-2-crdone.jpg) · [PC](round-51/pc-r51-find-body-1-3-crdone.jpg) · [PC](round-51/pc-r51-find-body-1-4-crcancel.jpg) |
| C01 | Not working | 1 | Pet Shop floor 1 · kitten pen, prompts at (4.35, −3.60) and (4.85, −3.60) | Leave the kitten adoption card open at 20:00. The closing note updates, but Adopt for 200 stays enabled. Pressing it rejects the purchase, plays the return-at-8 toast and keeps the card open. The same card accepts payment once the shop opens. | [PC](round-51/pc-r51-find-adopt-hours-0-stale.jpg) · [PC](round-51/pc-r51-find-adopt-hours-0-refused.jpg) · [PC](round-51/pc-r51-find-adopt-hours-0-reopen.jpg) · [PC](round-51/pc-r51-find-adopt-hours-0-paid-control.jpg) · [Sideways iPhone](round-51/iphone-r51-find-adopt-hours-1-stale.jpg) · [Sideways iPhone](round-51/iphone-r51-find-adopt-hours-1-refused.jpg) · [Sideways iPhone](round-51/iphone-r51-find-adopt-hours-1-reopen.jpg) · [Sideways iPhone](round-51/iphone-r51-find-adopt-hours-1-paid-control.jpg) |

## Suggested fix order

1. **B01.** In js/04-panels.js, validate the candidate points in petSpot with psSupport before ACT.adopt places the follower. Reuse the same-floor spawn rule from the existing Pet Shop follower recovery.
2. **A01.** In js/03-game.js, dispose the previous local player body in buildPlayerBody after it leaves the scene. The fitting save in js/05-map.js already frees the creator preview separately. Keep shared materials such as SHADOW_ONLY alive.
3. **C01.** In js/04-panels.js, include shopOpen in renderAdopt’s enabled state. In js/03-game.js, have dayTick update the adoption action along with the hours note, including when the shop reopens.
4. **B02.** In js/03-game.js, anchor farmTargets to a nearby adult cow for milking, or make the stationary pickup read and look like collecting a filled bucket. farmMilk currently awards milk before finding an animal to animate.

For the remaining r50 C01 case, refresh the claw result at the Toy Store’s closing boundary. The clawResult function in js/07-designer.js now renders a disabled control for a newly created result. The ordinary time or shop-hours update also needs to refresh an already open result.

## Self-review

- **B01.** Repeated the paid adoption with independent saves and checked the independent owner and watcher captures. Confirmed the absence of support and a successful charge. This path starts in ACT.adopt, independently of the already tracked cross-floor recovery.
- **B02.** Repeated independently via PC and iPad after other farm chores. Measured the cow distance and checked the item went into inventory and paid normally at the Market.
- **A01.** Tracked geometry identities on main-camera draws, then checked dispose events after each save. Repeated on two profiles, with an unsaved Cancel control for each. This allocation is the local shadow and legs body, separate from the preview and friend bodies reported previously.
- **C01.** Repeated on PC light and sideways iPhone dark. Verified coin and pet counts before closing, after the rejected tap and after a valid opening-time tap.

The round 50 claw carryover is excluded from new counts. The heavy town-facing trail camera matches r45 A01 and stays in the lag measurements only. Both ordinary stall-horse races settled on one rider, and the watcher saw one horse, so the double-horse candidate was dropped.

## Six-client playtest

All six clients joined one local presence relay. Each saw 5 peers on the pinned build. Camera, Biscuit and Watcher worked in town. Fern, Pip and Ash played at the club table with the regulars.

**Mafia game 1.** Fern as Mafia, Pip as Mafia, Ash as Townsfolk. Mafia won in round 3. 7/7 logged body taps selected their targets. 👻 Round 1, night: Ash was caught · 🗳️ Round 1, vote: Pip voted out (Mafia!) · 👻 Round 2, night: Nonna Rosa was caught · 🗳️ Round 2, vote: Big Sal voted out (not Mafia) · 👻 Round 3, night: Gina Gelato was caught. The Mafia wins! 1 Mafia is still hiding and only 1 town player is left, so the town can't outvote them. 🎩 [Sideways iPhone](round-51/iphone-r51-mafia-1-Fern-result.jpg) · [iPad](round-51/ipad-r51-mafia-1-Pip-result.jpg) · [iPad](round-51/ipad-r51-mafia-1-Ash-result.jpg)

**Mafia game 2.** Fern as Townsfolk, Pip as Doctor, Ash as Detective. Mafia won in round 5. 16/16 logged body taps selected their targets. 👻 Round 1, night: Gina Gelato was caught · 👻 Round 2, night: Fern was caught · 🩺 Round 3, night: the Doctor saved someone · 🗳️ Round 3, vote: Nonna Rosa voted out (Mafia!) · 👻 Round 4, night: Pip was caught · 👻 Round 5, night: Paulie Pasta was caught. The Mafia wins! 1 Mafia is still hiding and only 1 town player is left, so the town can't outvote them. 🎩 [Sideways iPhone](round-51/iphone-r51-mafia-2-Fern-result.jpg) · [iPad](round-51/ipad-r51-mafia-2-Pip-result.jpg) · [iPad](round-51/ipad-r51-mafia-2-Ash-result.jpg)

| Phase | Role | Eyes shut | Player prompt |
| --- | --- | --- | --- |
| Night | Mafia | No | 🎩 Mafia · 👆 Tap who to catch |
| Night | Townsfolk | Yes | 🏮 Townsfolk · 😴 Eyes closed |
| Vote | Mafia | No | 🎩 Mafia · 👆 Tap who to vote out |
| Vote | Eliminated player | No | 🩺 Doctor · 👻 Ghost: watch |
| Night | Eliminated player | No | 🏮 Townsfolk · 👻 Ghost: watch |
| Vote | Townsfolk | No | 🏮 Townsfolk · 👆 Tap who to vote out |
| Vote | Doctor | No | 🩺 Doctor · ✅ Waiting… |
| Vote | Detective | No | 🔍 Detective · ✅ Waiting… |
| Night | Doctor | No | 🩺 Doctor · ⚖️ The verdict |
| Night | Detective | No | 🔍 Detective · ⚖️ The verdict |

Picks used ray-confirmed body points and touch input. The table ran through night, dawn, day, voting and the result. [iPad](round-51/ipad-r51-mafia-1-Ash-eyes.jpg) · [Sideways iPhone](round-51/iphone-r51-mafia-2-Fern-eyes.jpg) · [iPad](round-51/ipad-r51-mafia-1-Ash-ghost-vote.jpg) · [iPad](round-51/ipad-r51-mafia-1-Pip-ghost-vote.jpg) · [iPad](round-51/ipad-r51-mafia-2-Pip-ghost-vote.jpg) · [Sideways iPhone](round-51/iphone-r51-mafia-2-Fern-ghost-vote.jpg) · [iPad](round-51/ipad-r51-mafia-1-Pip-night-body.jpg) · [iPad](round-51/ipad-r51-mafia-1-Pip-vote-body.jpg) · [iPad](round-51/ipad-r51-mafia-2-Ash-night-body.jpg) · [iPad](round-51/ipad-r51-mafia-2-Ash-vote-body.jpg) · [iPad](round-51/ipad-r51-mafia-2-Pip-night-body.jpg) · [iPad](round-51/ipad-r51-mafia-2-Pip-vote-body.jpg) · [Sideways iPhone](round-51/iphone-r51-mafia-1-Fern-night-body.jpg) · [Sideways iPhone](round-51/iphone-r51-mafia-1-Fern-vote-body.jpg) · [Sideways iPhone](round-51/iphone-r51-door31-player.jpg)

The iPad and sideways iPhone both responded to a look-around drag from the chair during voting. The new-finding count excludes behavior already tracked in the earlier Mafia rounds.

**Browser console.** The six-client run logged 0 WebGL context losses, 0 shader errors and 0 JavaScript page or HTTP errors.

The role deals exercised the Mafia, Doctor, Detective and sleeping townsfolk. The live game advanced the timers, votes and eliminations.

23/24 measured body-target attempts resolved to the aimed character. The clients used look-around input when a target needed to move into view.

## Team A · town actions and watcher views

The PC photographer captured each area from multiple directions and used the keyboard on the grounds and paths. Touch players used the normal action buttons. The watcher recorded other-client poses and held items. Shortcut test helpers set initial locations and time for comparable replays.

| Area or activity | Evidence |
| --- | --- |
| Farm chores, animal feeding and Market receipt | [Sideways iPhone](round-51/iphone-r51-farm-collect-eggs.jpg) · [Sideways iPhone](round-51/iphone-r51-farm-milk-a-cow.jpg) · [iPad](round-51/ipad-r51-farm-feed-chicken.jpg) · [iPad](round-51/ipad-r51-farm-feed-cow.jpg) · [iPad](round-51/ipad-r51-farm-feed-pig.jpg) · [iPad](round-51/ipad-r51-farm-feed-watcher-chicken.jpg) · [iPad](round-51/ipad-r51-farm-feed-watcher-cow.jpg) · [iPad](round-51/ipad-r51-farm-feed-watcher-pig.jpg) · [Sideways iPhone](round-51/iphone-r51-farm-feed-watcher-chicken.jpg) · [Sideways iPhone](round-51/iphone-r51-farm-feed-watcher-cow.jpg) · [Sideways iPhone](round-51/iphone-r51-farm-feed-watcher-pig.jpg) · [PC](round-51/pc-r51-farm-feed-chicken.jpg) · [PC](round-51/pc-r51-farm-feed-cow.jpg) · [PC](round-51/pc-r51-farm-feed-pig.jpg) · [iPad](round-51/ipad-r51-farm-market-receipt-0.jpg) · [PC](round-51/pc-r51-farm-market-receipt-1.jpg) |
| Stables hire, riding trail, jump and dismount | [iPad](round-51/ipad-r51-trail-jump-watch.jpg) · [iPad](round-51/ipad-r51-trail-mount-watch.jpg) · [iPad](round-51/ipad-r51-trail-watch-0.jpg) · [iPad](round-51/ipad-r51-trail-watch-1.jpg) · [iPad](round-51/ipad-r51-trail-watch-2.jpg) · [iPad](round-51/ipad-r51-trail-watch-3.jpg) · [iPad](round-51/ipad-r51-trail-watch-4.jpg) · [Sideways iPhone](round-51/iphone-r51-trail-dismount.jpg) · [Sideways iPhone](round-51/iphone-r51-trail-jump-player.jpg) · [Sideways iPhone](round-51/iphone-r51-trail-ride-0.jpg) · [Sideways iPhone](round-51/iphone-r51-trail-ride-1.jpg) · [Sideways iPhone](round-51/iphone-r51-trail-ride-2.jpg) · [Sideways iPhone](round-51/iphone-r51-trail-ride-3.jpg) · [Sideways iPhone](round-51/iphone-r51-trail-ride-4.jpg) · [PC](round-51/pc-perf-r51-trail-far-wood-day.jpg) |
| Duck Pond feed, park slide and outside view | [Sideways iPhone](round-51/iphone-r51-duck-pond-fed.jpg) · [iPad](round-51/ipad-r51-duck-pond-watcher.jpg) · [iPad](round-51/ipad-r51-park-slide-watcher.jpg) · [Sideways iPhone](round-51/iphone-r51-park-slide-rider.jpg) |
| Clothes Shop checkout, owned colour and fitting-room save | [iPad](round-51/ipad-r51-clothes-cap-watcher.jpg) · [Sideways iPhone](round-51/iphone-r51-clothes-cap-mirror.jpg) · [Sideways iPhone](round-51/iphone-r51-clothes-cap-new.jpg) · [Sideways iPhone](round-51/iphone-r51-clothes-cap-owned.jpg) |
| Dress up, pets and yard | [Sideways iPhone](round-51/iphone-r51-dress-head-hat.jpg) · [Sideways iPhone](round-51/iphone-r51-dress-after-panel.jpg) · [Sideways iPhone](round-51/iphone-r51-pet-care-action.jpg) · [iPad](round-51/ipad-r51-yard-dog-agility-3-watcher.jpg) · [Sideways iPhone](round-51/iphone-r51-yard-dog-agility-3.jpg) · [iPad](round-51/ipad-r51-yard-splash-watcher.jpg) · [Sideways iPhone](round-51/iphone-perf-r51-yard-splash-tub-night-gear.jpg) · [Sideways iPhone](round-51/iphone-perf-r51-yard-splash-tub-night.jpg) · [Sideways iPhone](round-51/iphone-r51-yard-splash-live.jpg) · [PC](round-51/pc-perf-r51-yard-splash-tub-day-gear.jpg) · [PC](round-51/pc-perf-r51-yard-splash-tub-day.jpg) |
| Pet Shop food and toy checkout, kitten adoption and top-floor license | [Sideways iPhone](round-51/iphone-r51-pet-shop-paid.jpg) · [iPad](round-51/ipad-r51-pet-shop-adopt-watch.jpg) · [Sideways iPhone](round-51/iphone-r51-pet-shop-adopt-paid.jpg) · [iPad](round-51/ipad-r51-pet-shop-second-floor-watcher.jpg) · [iPad](round-51/ipad-r51-pet-shop-friend-upstairs.jpg) · [Sideways iPhone](round-51/iphone-r51-pet-shop-bear-license.jpg) |
| Phone, Back Bar, Coolmath darts and home dance-off | [Sideways iPhone](round-51/iphone-r51-phone-cal.jpg) · [Sideways iPhone](round-51/iphone-r51-phone-job.jpg) · [Sideways iPhone](round-51/iphone-r51-phone-map.jpg) · [Sideways iPhone](round-51/iphone-r51-phone-msg.jpg) · [Sideways iPhone](round-51/iphone-r51-phone-pets.jpg) · [Sideways iPhone](round-51/iphone-r51-phone-quest.jpg) · [Sideways iPhone](round-51/iphone-r51-phone-skills.jpg) · [iPad](round-51/ipad-r51-bar-serve-watcher47.jpg) · [Sideways iPhone](round-51/iphone-r51-bar-menu47.jpg) · [Sideways iPhone](round-51/iphone-r51-bar-order47.jpg) · [Sideways iPhone](round-51/iphone-r51-darts-coolmath-finish.jpg) · [iPad](round-51/ipad-r51-darts-coolmath-watcher.jpg) · [iPad](round-51/ipad-r51-dance-duet-active.jpg) · [iPad](round-51/ipad-r51-dance-duet-result.jpg) · [iPad](round-51/ipad-r51-dance-invite.jpg) · [Sideways iPhone](round-51/iphone-r51-dance-duet-active.jpg) · [Sideways iPhone](round-51/iphone-r51-dance-duet-result.jpg) |
| Pizza job and carrying animation | [iPad](round-51/ipad-r51-pizza-held-watcher.jpg) · [PC](round-51/pc-r51-pizza-job-phone.jpg) · [PC](round-51/pc-r51-pizza-picked-up.jpg) · [PC](round-51/pc-r51-pizza-wallet-after.jpg) |

Keyboard routes reached 16/16 attempted waypoints at the Duck Pond, Cozy Park and farm. [PC](round-51/pc-r51-walked-cozy-park-1-day.jpg) · [PC](round-51/pc-r51-walked-cozy-park-1-night.jpg) · [PC](round-51/pc-r51-walked-cozy-park-2-day.jpg) · [PC](round-51/pc-r51-walked-cozy-park-2-night.jpg) · [PC](round-51/pc-r51-walked-cozy-park-3-day.jpg) · [PC](round-51/pc-r51-walked-cozy-park-3-night.jpg) · [PC](round-51/pc-r51-walked-duck-pond-1-day.jpg) · [PC](round-51/pc-r51-walked-duck-pond-1-night.jpg) · [PC](round-51/pc-r51-walked-duck-pond-2-day.jpg) · [PC](round-51/pc-r51-walked-duck-pond-2-night.jpg) · [PC](round-51/pc-r51-walked-duck-pond-3-day.jpg) · [PC](round-51/pc-r51-walked-duck-pond-3-night.jpg) · [PC](round-51/pc-r51-walked-farm-yard-1-day.jpg) · [PC](round-51/pc-r51-walked-farm-yard-1-night.jpg) · [PC](round-51/pc-r51-walked-farm-yard-2-day.jpg) · [PC](round-51/pc-r51-walked-farm-yard-2-night.jpg)

**Pizza delivery.** The player carried the order from the counter, opened the Job app and delivered it for 40 coins. [PC](round-51/pc-r51-pizza-picked-up.jpg) · [iPad](round-51/ipad-r51-pizza-held-watcher.jpg) · [PC](round-51/pc-r51-pizza-wallet-after.jpg)

**Riding.** The stables ride reached 4/5 targeted trail waypoints. The player and watcher both captured the jump and dismount. [iPad](round-51/ipad-r51-trail-jump-watch.jpg) · [Sideways iPhone](round-51/iphone-r51-trail-jump-player.jpg) · [Sideways iPhone](round-51/iphone-r51-trail-dismount.jpg)

**Side-on friend walk.** Over 18 watcher frames the player moved 28.68 m. Arms swung through 0.88 rad and legs 1.07 rad, with 3.5 cm of torso bob. Body yaw changed by up to 90° after the input turned. [Watcher clip](round-51/r51-side-player-iphone.webm)

**Side-on townsfolk.** Across 17 frames the arm range was 0.88 rad and the leg range 1.10 rad, with 3.2 cm of torso bob and up to 0° of heading change. [Watcher clip](round-51/r51-side-townsfolk.webm)

**Dance.** The home duet reached the results after 85 s. [Sideways iPhone](round-51/iphone-r51-dance-duet-result.jpg) · [iPad](round-51/ipad-r51-dance-duet-result.jpg)

## Stair tops and arrivals

Last steps, the last frame before a transition, and arrival use the ordinary stairs. These captures track the earlier stair checklist.

| Flight | Top before transition | Last steps, top, and arrival |
| --- | --- | --- |
| Apartments 2 | Shaft wall fills the top view | [PC](round-51/pc-r51-stairs-apartments-2-last-steps.jpg) · [PC](round-51/pc-r51-stairs-apartments-2-top.jpg) · [PC](round-51/pc-r51-stairs-apartments-2-arrival.jpg) · [iPad](round-51/ipad-r51-stairs-apartments-2-last-steps.jpg) · [iPad](round-51/ipad-r51-stairs-apartments-2-top.jpg) · [iPad](round-51/ipad-r51-stairs-apartments-2-arrival.jpg) |
| Apartments 3 | Shaft wall fills the top view | [PC](round-51/pc-r51-stairs-apartments-3-last-steps.jpg) · [PC](round-51/pc-r51-stairs-apartments-3-top.jpg) · [PC](round-51/pc-r51-stairs-apartments-3-arrival.jpg) · [iPad](round-51/ipad-r51-stairs-apartments-3-last-steps.jpg) · [iPad](round-51/ipad-r51-stairs-apartments-3-top.jpg) · [iPad](round-51/ipad-r51-stairs-apartments-3-arrival.jpg) |
| Apartments Ap1 2 | Shaft wall fills the top view | [PC](round-51/pc-r51-stairs-apartments-ap1-2-last-steps.jpg) · [PC](round-51/pc-r51-stairs-apartments-ap1-2-top.jpg) · [PC](round-51/pc-r51-stairs-apartments-ap1-2-arrival.jpg) · [iPad](round-51/ipad-r51-stairs-apartments-ap1-2-last-steps.jpg) · [iPad](round-51/ipad-r51-stairs-apartments-ap1-2-top.jpg) · [iPad](round-51/ipad-r51-stairs-apartments-ap1-2-arrival.jpg) |
| Apartments Ap1 3 | Shaft wall fills the top view | [PC](round-51/pc-r51-stairs-apartments-ap1-3-last-steps.jpg) · [PC](round-51/pc-r51-stairs-apartments-ap1-3-top.jpg) · [PC](round-51/pc-r51-stairs-apartments-ap1-3-arrival.jpg) · [iPad](round-51/ipad-r51-stairs-apartments-ap1-3-last-steps.jpg) · [iPad](round-51/ipad-r51-stairs-apartments-ap1-3-top.jpg) · [iPad](round-51/ipad-r51-stairs-apartments-ap1-3-arrival.jpg) |
| Apartments Ap2 2 | Shaft wall fills the top view | [PC](round-51/pc-r51-stairs-apartments-ap2-2-last-steps.jpg) · [PC](round-51/pc-r51-stairs-apartments-ap2-2-top.jpg) · [PC](round-51/pc-r51-stairs-apartments-ap2-2-arrival.jpg) · [iPad](round-51/ipad-r51-stairs-apartments-ap2-2-last-steps.jpg) · [iPad](round-51/ipad-r51-stairs-apartments-ap2-2-top.jpg) · [iPad](round-51/ipad-r51-stairs-apartments-ap2-2-arrival.jpg) |
| Apartments Ap2 3 | Shaft wall fills the top view | [PC](round-51/pc-r51-stairs-apartments-ap2-3-last-steps.jpg) · [PC](round-51/pc-r51-stairs-apartments-ap2-3-top.jpg) · [PC](round-51/pc-r51-stairs-apartments-ap2-3-arrival.jpg) · [iPad](round-51/ipad-r51-stairs-apartments-ap2-3-last-steps.jpg) · [iPad](round-51/ipad-r51-stairs-apartments-ap2-3-top.jpg) · [iPad](round-51/ipad-r51-stairs-apartments-ap2-3-arrival.jpg) |
| Guest Home 2 | Window and Upstairs sign fill the top view | [PC](round-51/pc-r51-stairs-guest-home-2-last-steps.jpg) · [PC](round-51/pc-r51-stairs-guest-home-2-top.jpg) · [PC](round-51/pc-r51-stairs-guest-home-2-arrival.jpg) · [iPad](round-51/ipad-r51-stairs-guest-home-2-last-steps.jpg) · [iPad](round-51/ipad-r51-stairs-guest-home-2-top.jpg) · [iPad](round-51/ipad-r51-stairs-guest-home-2-arrival.jpg) |
| Guest Home 3 | Window and Upstairs sign fill the top view | [PC](round-51/pc-r51-stairs-guest-home-3-last-steps.jpg) · [PC](round-51/pc-r51-stairs-guest-home-3-top.jpg) · [PC](round-51/pc-r51-stairs-guest-home-3-arrival.jpg) · [iPad](round-51/ipad-r51-stairs-guest-home-3-last-steps.jpg) · [iPad](round-51/ipad-r51-stairs-guest-home-3-top.jpg) · [iPad](round-51/ipad-r51-stairs-guest-home-3-arrival.jpg) |
| Guest Home 4 | Window and Upstairs sign fill the top view | [PC](round-51/pc-r51-stairs-guest-home-4-last-steps.jpg) · [PC](round-51/pc-r51-stairs-guest-home-4-top.jpg) · [PC](round-51/pc-r51-stairs-guest-home-4-arrival.jpg) · [iPad](round-51/ipad-r51-stairs-guest-home-4-last-steps.jpg) · [iPad](round-51/ipad-r51-stairs-guest-home-4-top.jpg) · [iPad](round-51/ipad-r51-stairs-guest-home-4-arrival.jpg) |
| Guest Home 5 | Window and Upstairs sign fill the top view | [PC](round-51/pc-r51-stairs-guest-home-5-last-steps.jpg) · [PC](round-51/pc-r51-stairs-guest-home-5-top.jpg) · [PC](round-51/pc-r51-stairs-guest-home-5-arrival.jpg) · [iPad](round-51/ipad-r51-stairs-guest-home-5-last-steps.jpg) · [iPad](round-51/ipad-r51-stairs-guest-home-5-top.jpg) · [iPad](round-51/ipad-r51-stairs-guest-home-5-arrival.jpg) |
| Guest Home 6 | Window and Upstairs sign fill the top view | [PC](round-51/pc-r51-stairs-guest-home-6-last-steps.jpg) · [PC](round-51/pc-r51-stairs-guest-home-6-top.jpg) · [PC](round-51/pc-r51-stairs-guest-home-6-arrival.jpg) · [iPad](round-51/ipad-r51-stairs-guest-home-6-last-steps.jpg) · [iPad](round-51/ipad-r51-stairs-guest-home-6-top.jpg) · [iPad](round-51/ipad-r51-stairs-guest-home-6-arrival.jpg) |
| Home 2 | Window and Upstairs sign fill the top view | [PC](round-51/pc-r51-stairs-home-2-last-steps.jpg) · [PC](round-51/pc-r51-stairs-home-2-top.jpg) · [PC](round-51/pc-r51-stairs-home-2-arrival.jpg) · [iPad](round-51/ipad-r51-stairs-home-2-last-steps.jpg) · [iPad](round-51/ipad-r51-stairs-home-2-top.jpg) · [iPad](round-51/ipad-r51-stairs-home-2-arrival.jpg) |
| Home 3 | Window and Upstairs sign fill the top view | [PC](round-51/pc-r51-stairs-home-3-last-steps.jpg) · [PC](round-51/pc-r51-stairs-home-3-top.jpg) · [PC](round-51/pc-r51-stairs-home-3-arrival.jpg) · [iPad](round-51/ipad-r51-stairs-home-3-last-steps.jpg) · [iPad](round-51/ipad-r51-stairs-home-3-top.jpg) · [iPad](round-51/ipad-r51-stairs-home-3-arrival.jpg) |
| Home 4 | Window and Upstairs sign fill the top view | [PC](round-51/pc-r51-stairs-home-4-last-steps.jpg) · [PC](round-51/pc-r51-stairs-home-4-top.jpg) · [PC](round-51/pc-r51-stairs-home-4-arrival.jpg) · [iPad](round-51/ipad-r51-stairs-home-4-last-steps.jpg) · [iPad](round-51/ipad-r51-stairs-home-4-top.jpg) · [iPad](round-51/ipad-r51-stairs-home-4-arrival.jpg) |
| Home 5 | Window and Upstairs sign fill the top view | [PC](round-51/pc-r51-stairs-home-5-last-steps.jpg) · [PC](round-51/pc-r51-stairs-home-5-top.jpg) · [PC](round-51/pc-r51-stairs-home-5-arrival.jpg) · [iPad](round-51/ipad-r51-stairs-home-5-last-steps.jpg) · [iPad](round-51/ipad-r51-stairs-home-5-top.jpg) · [iPad](round-51/ipad-r51-stairs-home-5-arrival.jpg) |
| Home 6 | Window and Upstairs sign fill the top view | [PC](round-51/pc-r51-stairs-home-6-last-steps.jpg) · [PC](round-51/pc-r51-stairs-home-6-top.jpg) · [PC](round-51/pc-r51-stairs-home-6-arrival.jpg) · [iPad](round-51/ipad-r51-stairs-home-6-last-steps.jpg) · [iPad](round-51/ipad-r51-stairs-home-6-top.jpg) · [iPad](round-51/ipad-r51-stairs-home-6-arrival.jpg) |
| Pet Shop 2 | Open landing with next-floor geometry visible | [PC](round-51/pc-r51-stairs-pet-shop-2-top.jpg) · [PC](round-51/pc-r51-stairs-pet-shop-2-arrival.jpg) · [iPad](round-51/ipad-r51-stairs-pet-shop-2-last-steps.jpg) · [iPad](round-51/ipad-r51-stairs-pet-shop-2-top.jpg) · [iPad](round-51/ipad-r51-stairs-pet-shop-2-arrival.jpg) |
| Pet Shop 3 | Open landing with next-floor geometry visible | [PC](round-51/pc-r51-stairs-pet-shop-3-last-steps.jpg) · [PC](round-51/pc-r51-stairs-pet-shop-3-top.jpg) · [PC](round-51/pc-r51-stairs-pet-shop-3-arrival.jpg) · [iPad](round-51/ipad-r51-stairs-pet-shop-3-last-steps.jpg) · [iPad](round-51/ipad-r51-stairs-pet-shop-3-top.jpg) · [iPad](round-51/ipad-r51-stairs-pet-shop-3-arrival.jpg) |
| Vet 2 | Window and Upstairs sign fill the top view | [PC](round-51/pc-r51-stairs-vet-2-last-steps.jpg) · [PC](round-51/pc-r51-stairs-vet-2-top.jpg) · [PC](round-51/pc-r51-stairs-vet-2-arrival.jpg) · [iPad](round-51/ipad-r51-stairs-vet-2-last-steps.jpg) · [iPad](round-51/ipad-r51-stairs-vet-2-top.jpg) · [iPad](round-51/ipad-r51-stairs-vet-2-arrival.jpg) |

## Lag and geometry

Each FPS window counted rendered requestAnimationFrame callbacks for at least 5 seconds. Chromium used SwiftShader at pixel ratio 1 on a shared host. Triangles and draws below come from the ranked main-camera frame. Textures are the renderer’s loaded count. These emulated viewports shared a four-core software-rendering host with the recording and playtest clients. Use draw counts and ranked meshes for scene comparison. Lights, shadow casters and transparent effects are listed for each view.

| View | Profile | FPS | Sample seconds | Frames | Triangles | Draws | Textures | Evidence |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Farm Yard Gate | PC | 0.72 | 5.58 | 4 | 220,692 | 497 | 31 | [View](round-51/pc-perf-r51-farm-yard-gate-day.jpg) |
| Stables Stall Side | PC | 0.74 | 5.43 | 4 | 88,828 | 129 | 31 | [View](round-51/pc-perf-r51-stables-stall-side-day.jpg) |
| Trail Far Wood | PC | 0.22 | 9.27 | 2 | 881,967 | 671 | 75 | [View](round-51/pc-perf-r51-trail-far-wood-day.jpg) |
| Cozy Park Central Path | PC | 0.59 | 5.12 | 3 | 247,860 | 174 | 75 | [View](round-51/pc-perf-r51-cozy-park-central-path-day.jpg) |
| Cozy Park Stage Sidelong | PC | 0.43 | 6.98 | 3 | 370,155 | 301 | 75 | [View](round-51/pc-perf-r51-cozy-park-stage-sidelong-day.jpg) |
| Clothes Counter Side | PC | 1.97 | 5.07 | 10 | 6,142 | 56 | 78 | [View](round-51/pc-perf-r51-clothes-counter-side-day.jpg) |
| Pet Shop floor 3 · bear side | PC | 1.39 | 5.03 | 7 | 26,304 | 14 | 79 | [View](round-51/pc-perf-r51-pets-floor3-bear-side-day.jpg) |
| Yard Splash Tub | PC | 1.17 | 5.97 | 7 | 96,036 | 51 | 79 | [View](round-51/pc-perf-r51-yard-splash-tub-day.jpg) |
| Club Round Table | PC | 0.46 | 6.48 | 3 | 39,460 | 407 | 95 | [View](round-51/pc-perf-r51-club-round-table-day.jpg) |
| Toys Claw Side | PC | 1.06 | 5.67 | 6 | 24,674 | 68 | 99 | [View](round-51/pc-perf-r51-toys-claw-side-day.jpg) |
| Stables Yard To Trail | PC | 1.12 | 5.35 | 6 | 54,552 | 73 | 99 | [View](round-51/pc-perf-r51-stables-yard-to-trail-day.jpg) |
| Farm Milking Lane | iPad | 0.21 | 9.43 | 2 | 141,534 | 110 | 30 | [View](round-51/ipad-perf-r51-farm-milking-lane-night.jpg) |
| Stables Paddock Fence | iPad | 0.36 | 8.23 | 3 | 296,548 | 137 | 30 | [View](round-51/ipad-perf-r51-stables-paddock-fence-night.jpg) |
| Duck Pond South Path | iPad | 0.23 | 13.22 | 3 | 213,832 | 122 | 41 | [View](round-51/ipad-perf-r51-duck-pond-south-path-night.jpg) |
| Cozy Park Fountain North | iPad | 0.19 | 15.95 | 3 | 350,717 | 227 | 50 | [View](round-51/ipad-perf-r51-cozy-park-fountain-north-night.jpg) |
| Clothes Dressing Mirror | iPad | 0.95 | 5.27 | 5 | 3,124 | 13 | 52 | [View](round-51/ipad-perf-r51-clothes-dressing-mirror-night.jpg) |
| Pet Shop floor 1 · kennel | iPad | 0.69 | 5.82 | 4 | 26,326 | 59 | 53 | [View](round-51/ipad-perf-r51-pets-floor1-kennel-night.jpg) |
| Pet Shop floor 3 · void | iPad | 0.24 | 12.72 | 3 | 88,956 | 348 | 53 | [View](round-51/ipad-perf-r51-pets-floor3-void-night.jpg) |
| Yard Gear Side | iPad | 0.58 | 5.22 | 3 | 78,452 | 79 | 55 | [View](round-51/ipad-perf-r51-yard-gear-side-night.jpg) |
| Club Back Bar | iPad | 0.93 | 5.37 | 5 | 28,276 | 78 | 68 | [View](round-51/ipad-perf-r51-club-back-bar-night.jpg) |
| Park Bus Stop | iPad | 0.3 | 6.58 | 2 | 256,019 | 182 | 73 | [View](round-51/ipad-perf-r51-park-bus-stop-night.jpg) |
| Pet Shop floor 2 · west banister | iPad | 0.41 | 7.28 | 3 | 40,418 | 113 | 75 | [View](round-51/ipad-perf-r51-pets-floor2-west-banister-night.jpg) |
| Stables Yard To Trail | iPad | 0.49 | 6.13 | 3 | 52,542 | 26 | 75 | [View](round-51/ipad-perf-r51-stables-yard-to-trail-night.jpg) |
| Farm Pig Feed Pan | Sideways iPhone | 0.34 | 8.93 | 3 | 288,638 | 260 | 31 | [View](round-51/iphone-perf-r51-farm-pig-feed-pan-night.jpg) |
| Stables Yard To Trail | Sideways iPhone | 1.39 | 5.77 | 8 | 62,104 | 54 | 31 | [View](round-51/iphone-perf-r51-stables-yard-to-trail-night.jpg) |
| Duck Pond Bank East | Sideways iPhone | 0.2 | 5.10 | 1 | 567,842 | 403 | 51 | [View](round-51/iphone-perf-r51-duck-pond-bank-east-night.jpg) |
| Cozy Park Pet Show Approach | Sideways iPhone | 0.23 | 13.22 | 3 | 279,428 | 173 | 51 | [View](round-51/iphone-perf-r51-cozy-park-pet-show-approach-night.jpg) |
| Clothes Folded Rail Low | Sideways iPhone | 1.34 | 5.22 | 7 | 3,452 | 18 | 53 | [View](round-51/iphone-perf-r51-clothes-folded-rail-low-night.jpg) |
| Pet Shop floor 2 · west banister | Sideways iPhone | 0.32 | 6.27 | 2 | 41,834 | 128 | 55 | [View](round-51/iphone-perf-r51-pets-floor2-west-banister-night.jpg) |
| Yard Entry | Sideways iPhone | 0.45 | 6.60 | 3 | 120,199 | 68 | 55 | [View](round-51/iphone-perf-r51-yard-entry-night.jpg) |
| Yard Back Fence | Sideways iPhone | 0.53 | 5.67 | 3 | 129,226 | 88 | 55 | [View](round-51/iphone-perf-r51-yard-back-fence-night.jpg) |
| Club Darts Lane | Sideways iPhone | 1.31 | 5.33 | 7 | 2,388 | 21 | 59 | [View](round-51/iphone-perf-r51-club-darts-lane-night.jpg) |
| Beach Bus Stop | Sideways iPhone | 1.34 | 5.23 | 7 | 11,902 | 21 | 59 | [View](round-51/iphone-perf-r51-beach-bus-stop-night.jpg) |
| Clothes Dressing Mirror | Sideways iPhone | 2.45 | 5.30 | 13 | 3,136 | 14 | 60 | [View](round-51/iphone-perf-r51-clothes-dressing-mirror-night.jpg) |
| Yard Splash Tub | Sideways iPhone | 0.33 | 6.02 | 2 | 105,674 | 57 | 60 | [View](round-51/iphone-perf-r51-yard-splash-tub-night.jpg) |
| Club Round Table | Sideways iPhone | 0.6 | 6.70 | 4 | 41,838 | 423 | 72 | [View](round-51/iphone-perf-r51-club-round-table-night.jpg) |
| Yard Entry | PC | 0.18 | 5.45 | 1 | 114,965 | 63 | 27 | [View](round-51/pc-perf-r51-yard-entry-day-gear.jpg) |
| Yard Splash Tub | PC | 0.07 | 13.43 | 1 | 659,322 | 541 | 62 | [View](round-51/pc-perf-r51-yard-splash-tub-day-gear.jpg) |
| Yard Gear Side | PC | 0.26 | 7.57 | 2 | 547,199 | 338 | 67 | [View](round-51/pc-perf-r51-yard-gear-side-day-gear.jpg) |
| Yard Entry | Sideways iPhone | 0.45 | 6.73 | 3 | 120,709 | 68 | 31 | [View](round-51/iphone-perf-r51-yard-entry-night-gear.jpg) |
| Yard Splash Tub | Sideways iPhone | 0.2 | 9.90 | 2 | 699,012 | 519 | 66 | [View](round-51/iphone-perf-r51-yard-splash-tub-night-gear.jpg) |
| Yard Gear Side | Sideways iPhone | 0.13 | 14.92 | 2 | 623,723 | 381 | 69 | [View](round-51/iphone-perf-r51-yard-gear-side-night-gear.jpg) |
| Home Dance Active | Sideways iPhone | 3.17 | 5.05 | 16 | 8,840 | 99 | 118 | [View](round-51/iphone-perf-r39-home-dance-active.jpg) |

The largest camera sample was **Trail Far Wood** on PC, with **881,967 triangles and 671 draws**. [Heaviest view](round-51/pc-perf-r51-trail-far-wood-day.jpg)

The three slowest software-rendered samples were Yard Splash Tub (PC, 0.07 FPS), Yard Gear Side (Sideways iPhone, 0.13 FPS), Yard Entry (PC, 0.18 FPS). The figures reflect this shared SwiftShader host and are useful alongside the draw counts.

**Far riding trail toward town.** The sample submitted 881,967 triangles in 671 draws. Frustum attribution put the largest groups at city about 751,412, hills and far trees about 53,692, farm static about 28,730. The glow and transparent meshes accounted for an estimated 856 triangles. [Ranked camera](round-51/pc-perf-r51-trail-far-wood-day.jpg)

**Backyard beside the installed splash tub.** The sample submitted 659,322 triangles in 541 draws. Frustum attribution put the largest groups at city about 692,188, hills and far trees about 43,444, holiday decorations and Santa about 25,219. The glow and transparent meshes accounted for an estimated 912 triangles. [Ranked camera](round-51/pc-perf-r51-yard-splash-tub-day-gear.jpg)

### Geometry candidates

- **Farm and stables.** Preserve hoof, saddle and fence silhouettes up close. Test distance-specific detail on far conifers, distant animals and small roof and fence rounds. Split broad city and farm batches where bounds are wider than the visible portion. Keep shadows in the comparison.
- **Duck Pond and Cozy Park.** Keep the edge at the water, ducks and playground footholds. Simplify tiny leaf lobes, reeds and caps that are subpixel from the path. Separate distant banks and static park trim so opposite-bank objects can be culled without changing the route.
- **Clothes Shop, Pet Shop and yard.** Merge repeats in individually bounded fixture bays. Remove invisible faces under shelves and tubs. Use fewer segments for small pet-toy rounds and distant fittings. Preserve the atrium and stairs, close pet faces, costume outlines and yard gear contact points.
- **Club, bus stops and Toy Store.** Start with opaque faces hidden behind built-in fixtures. Keep separate bounds per club room, and compare shadows alongside glow counts. Preserve accessible stair tops and body-tap areas.

### Ten largest meshes submitted in each view

Copy counts match submitted geometry and include instancing. Shadow-caster triangles are an estimate from the main frustum. The ranking lists main-camera submissions.

<details>
<summary>Farm Yard Gate · PC · 220,692 triangles</summary>

View `city` (-109.12, -106.50) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 97,924 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-51/pc-perf-r51-farm-yard-gate-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 17,810 | 1 | 17,810 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | fa.sheep.baby.0 / farmFar · baked mesh | 0.92 × 1.10 × 1.47 | 11,460 | 1 | 11,460 | Use lower-poly fleece and smaller outline sections for distant sheep. Keep the near model. |
| 3 | fa.sheep.adult.1 / farmFar · baked mesh | 0.87 × 1.11 × 1.54 | 11,460 | 1 | 11,460 | Use lower-poly fleece and smaller outline sections for distant sheep. Keep the near model. |
| 4 | fa.sheep.baby.0 / farmFar · baked mesh outline | 0.95 × 1.12 × 1.46 | 10,224 | 1 | 10,224 | Use lower-poly fleece and smaller outline sections for distant sheep. Keep the near model. |
| 5 | fa.sheep.adult.1 / farmFar · baked mesh outline | 0.90 × 1.12 × 1.54 | 10,224 | 1 | 10,224 | Use lower-poly fleece and smaller outline sections for distant sheep. Keep the near model. |
| 6 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | fa.sheep.adult.1 / farmModel · baked mesh outline | 0.90 × 0.70 × 1.23 | 6,000 | 3 | 6,000 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | fa.sheep.baby.0 / farmModel · baked mesh outline | 0.90 × 0.70 × 1.23 | 6,000 | 3 | 6,000 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | fa.sheep.adult.1 / farmModel · baked mesh outline | 0.90 × 0.70 × 1.23 | 6,000 | 3 | 6,000 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | fa.sheep.adult.1 / farmModel · baked mesh | 0.87 × 0.68 × 1.21 | 6,000 | 3 | 6,000 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Stables Stall Side · PC · 88,828 triangles</summary>

View `city` (-116.20, -117.50) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 34,052 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-51/pc-perf-r51-stables-stall-side-day.jpg)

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
<summary>Trail Far Wood · PC · 881,967 triangles</summary>

View `city` (-202.90, -153.90) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 404,269 shadow-caster triangles. 21 transparent or glow meshes with 856 triangles. [Screenshot](round-51/pc-perf-r51-trail-far-wood-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 20,648 | 1 | 20,648 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 20,648 | 1 | 20,648 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Cozy Park Central Path · PC · 247,860 triangles</summary>

View `city` (-21.70, 10.05) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 146,225 shadow-caster triangles. 20 transparent or glow meshes with 832 triangles. [Screenshot](round-51/pc-perf-r51-cozy-park-central-path-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 15,416 | 1 | 15,416 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 15,160 | 1 | 15,160 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 13,284 | 1 | 13,284 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 10,324 | 1 | 10,324 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,300 | 1 | 10,300 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 34.99 × 9.65 × 32.70 | 9,624 | 1 | 9,624 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 42.63 × 8.85 × 33.35 | 8,844 | 1 | 8,844 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Cozy Park Stage Sidelong · PC · 370,155 triangles</summary>

View `city` (-38.00, 20.00) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 213,156 shadow-caster triangles. 18 transparent or glow meshes with 882 triangles. [Screenshot](round-51/pc-perf-r51-cozy-park-stage-sidelong-day.jpg)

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
<summary>Clothes Counter Side · PC · 6,142 triangles</summary>

View `clothes` (1.65, -2.62) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,216 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-51/pc-perf-r51-clothes-counter-side-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClothesShop / makePerson, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 1,376 | 1 | 1,376 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClothesShop / makePerson, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | Ms. Stitch / buildActors · baked mesh | 0.62 × 0.73 × 0.55 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClothesShop / makePerson, batch 1 · baked mesh | 12.51 × 2.20 × 5.26 | 456 | 1 | 456 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildClothesShop / makePerson, batch 1 · baked mesh outline | 12.45 × 2.26 × 5.30 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Ms. Stitch / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildClothesShop / makePerson scene group · baked mesh | 0.58 × 0.35 × 0.72 | 256 | 1 | 256 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildClothesShop / makePerson scene group · baked mesh outline | 0.61 × 0.34 × 0.75 | 208 | 1 | 208 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildClothesShop / makePerson scene group · baked mesh | 0.60 × 0.51 × 0.54 | 192 | 1 | 192 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildClothesShop / makePerson scene group · baked mesh | 0.64 × 0.81 × 0.55 | 192 | 1 | 192 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Pet Shop floor 3 · bear side · PC · 26,304 triangles</summary>

View `pets` (2.98, -2.20) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 28,882 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-51/pc-perf-r51-pets-floor3-bear-side-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / makePet, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 16,718 | 1 | 16,718 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / makePet, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 7,704 | 1 | 7,704 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop / makePet, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 1,284 | 1 | 1,284 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPetShop / makePet, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 336 | 1 | 336 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPetShop / makePet, batch 1 · baked mesh | 12.23 × 7.84 × 9.86 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Yard Splash Tub · PC · 96,036 triangles</summary>

View `city` (-114.50, -22.30) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 30,948 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-51/pc-perf-r51-yard-splash-tub-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 17,810 | 1 | 17,810 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 3 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 6,439 | 1 | 6,439 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 6,439 | 1 | 6,439 | Use fewer segments on far hill and tree silhouettes. |
| 5 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,948 | 1 | 5,948 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 5,134 | 1 | 5,134 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildCity, batch 42 · baked mesh | 98.41 × 20.52 × 52.77 | 4,070 | 1 | 4,070 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Club Round Table · PC · 39,460 triangles</summary>

View `mafia` (0.01, 2.27) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 13,096 shadow-caster triangles. 10 transparent or glow meshes with 66 triangles. [Screenshot](round-51/pc-perf-r51-club-round-table-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 5,372 | 1 | 5,372 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia / mfBuildRooms, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 4,520 | 1 | 4,520 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | 2,048 | 1 | 2,048 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildMafia / mfBuildRooms, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | 432 | 1 | 432 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | mfNpcs regular · baked mesh | 0.64 × 0.81 × 0.55 | 404 | 1 | 404 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildMafia / mfBuildRooms, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | buildMafia / mfBuildRooms, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildMafia / mfBuildRooms, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Toys Claw Side · PC · 24,674 triangles</summary>

View `toys` (-3.22, 0.13) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 11,194 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-51/pc-perf-r51-toys-claw-side-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / buildClaw, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 9,438 | 1 | 9,438 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / buildClaw, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 6,262 | 1 | 6,262 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | Mr. Toby / buildActors · baked mesh | 0.68 × 0.51 × 0.56 | 716 | 1 | 716 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Mr. Toby / buildActors · baked mesh outline | 0.74 × 0.57 × 0.61 | 620 | 1 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | capsule / clawAdd · baked mesh | 0.19 × 0.26 × 0.19 | 400 | 2 | 400 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | capsule / clawAdd · baked mesh | 0.19 × 0.26 × 0.19 | 400 | 2 | 400 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 12 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 8 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 12 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 9 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 12 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 10 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 12 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |

</details>

<details>
<summary>Stables Yard To Trail · PC · 54,552 triangles</summary>

View `city` (-129.64, -121.15) at 12:15. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 28,488 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-51/pc-perf-r51-stables-yard-to-trail-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 3,294 | 1 | 3,294 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildCity, batch 42 · baked mesh | 98.41 × 20.52 × 52.77 | 2,998 | 1 | 2,998 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildFarm / static instance · baked mesh | 2.59 × 4.20 × 1.89 | 68 | 36 (36 instanced here) | 2,448 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildCity, batch 42 · baked mesh | 87.61 × 21.26 × 32.51 | 1,850 | 1 | 1,850 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 42 · baked mesh | 45.88 × 11.38 × 52.13 | 1,702 | 1 | 1,702 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Farm Milking Lane · iPad · 141,534 triangles</summary>

View `city` (-140.35, -107.05) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 33,006 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-51/ipad-perf-r51-farm-milking-lane-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 17,171 | 1 | 17,171 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 17,171 | 1 | 17,171 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 15,750 | 1 | 15,750 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, batch 42 · baked mesh | 96.92 × 20.14 × 57.63 | 6,362 | 1 | 6,362 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 42 · baked mesh | 92.57 × 25.06 × 55.29 | 5,106 | 1 | 5,106 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 4,860 | 1 | 4,860 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |

</details>

<details>
<summary>Stables Paddock Fence · iPad · 296,548 triangles</summary>

View `city` (-125.40, -126.50) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 106,574 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-51/ipad-perf-r51-stables-paddock-fence-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 19,190 | 1 | 19,190 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 19,190 | 1 | 19,190 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 17,250 | 1 | 17,250 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | fa.sheep.adult.1 / farmFar · baked mesh | 0.87 × 1.11 × 1.54 | 11,460 | 3 | 11,460 | Use lower-poly fleece and smaller outline sections for distant sheep. Keep the near model. |
| 5 | fa.sheep.adult.1 / farmFar · baked mesh | 0.87 × 1.11 × 1.54 | 11,460 | 3 | 11,460 | Use lower-poly fleece and smaller outline sections for distant sheep. Keep the near model. |
| 6 | fa.sheep.baby.0 / farmFar · baked mesh | 0.92 × 1.10 × 1.47 | 11,460 | 3 | 11,460 | Use lower-poly fleece and smaller outline sections for distant sheep. Keep the near model. |
| 7 | fa.sheep.adult.1 / farmFar · baked mesh | 0.87 × 1.11 × 1.54 | 11,460 | 3 | 11,460 | Use lower-poly fleece and smaller outline sections for distant sheep. Keep the near model. |
| 8 | fa.sheep.baby.0 / farmFar · baked mesh | 0.92 × 1.10 × 1.47 | 11,460 | 3 | 11,460 | Use lower-poly fleece and smaller outline sections for distant sheep. Keep the near model. |
| 9 | fa.sheep.baby.0 / farmFar · baked mesh | 0.92 × 1.10 × 1.47 | 11,460 | 3 | 11,460 | Use lower-poly fleece and smaller outline sections for distant sheep. Keep the near model. |
| 10 | fa.sheep.adult.1 / farmFar · baked mesh outline | 0.90 × 1.12 × 1.54 | 10,224 | 3 | 10,224 | Use lower-poly fleece and smaller outline sections for distant sheep. Keep the near model. |

</details>

<details>
<summary>Duck Pond South Path · iPad · 213,832 triangles</summary>

View `city` (33.90, -38.30) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 144,143 shadow-caster triangles. 2 transparent or glow meshes with 730 triangles. [Screenshot](round-51/ipad-perf-r51-duck-pond-south-path-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 11,746 | 1 | 11,746 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 11,746 | 1 | 11,746 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 34.65 × 9.62 × 46.25 | 9,614 | 1 | 9,614 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 38.38 × 12.66 × 42.43 | 9,084 | 1 | 9,084 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 38.30 × 12.61 × 45.20 | 8,998 | 1 | 8,998 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 34.24 × 9.66 × 42.43 | 8,700 | 1 | 8,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 30.04 × 5.77 × 32.34 | 7,884 | 1 | 7,884 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 30.00 × 5.30 × 34.12 | 7,788 | 1 | 7,788 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 30.01 × 5.72 × 32.30 | 7,768 | 1 | 7,768 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 30.03 × 5.34 × 34.18 | 7,638 | 1 | 7,638 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Cozy Park Fountain North · iPad · 350,717 triangles</summary>

View `city` (-21.00, 16.90) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 207,241 shadow-caster triangles. 6 transparent or glow meshes with 862 triangles. [Screenshot](round-51/ipad-perf-r51-cozy-park-fountain-north-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 13,418 | 1 | 13,418 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 12,130 | 1 | 12,130 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,082 | 1 | 12,082 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 10,882 | 1 | 10,882 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 10,758 | 1 | 10,758 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 9,872 | 1 | 9,872 | Use fewer segments on far hill and tree silhouettes. |
| 8 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 9,872 | 1 | 9,872 | Use fewer segments on far hill and tree silhouettes. |
| 9 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 9,438 | 1 | 9,438 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Clothes Dressing Mirror · iPad · 3,124 triangles</summary>

View `clothes` (4.85, 1.20) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 516 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-51/ipad-perf-r51-clothes-dressing-mirror-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClothesShop / makePerson, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 1,376 | 1 | 1,376 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClothesShop / makePerson, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClothesShop / makePerson, batch 1 · baked mesh | 12.51 × 2.20 × 5.26 | 456 | 1 | 456 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClothesShop / makePerson, batch 1 · baked mesh outline | 12.45 × 2.26 × 5.30 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 10 | clothes root · Plane | 12.00 × 9.00 × 0.00 | 2 | 1 | 2 | Already low polygon. |

</details>

<details>
<summary>Pet Shop floor 1 · kennel · iPad · 26,326 triangles</summary>

View `pets` (2.45, -1.05) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 28,882 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-51/ipad-perf-r51-pets-floor1-kennel-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / makePet, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 16,718 | 1 | 16,718 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / makePet, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 7,704 | 1 | 7,704 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop / makePet, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 828 | 1 | 828 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPetShop / makePet, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Pet Shop floor 3 · void · iPad · 88,956 triangles</summary>

View `pets` (3.65, 1.40) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 29,076 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-51/ipad-perf-r51-pets-floor3-void-night.jpg)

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
<summary>Yard Gear Side · iPad · 78,452 triangles</summary>

View `city` (-114.20, -24.70) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 14,400 shadow-caster triangles. 2 transparent or glow meshes with 560 triangles. [Screenshot](round-51/ipad-perf-r51-yard-gear-side-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 9,680 | 1 | 9,680 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 9,680 | 1 | 9,680 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 42 · baked mesh | 96.92 × 20.14 × 57.63 | 6,696 | 1 | 6,696 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 42 · baked mesh | 92.57 × 25.06 × 55.29 | 5,106 | 1 | 5,106 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildCity, batch 25 · baked mesh | 10.20 × 9.86 × 8.80 | 3,524 | 1 | 3,524 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 42 · baked mesh | 96.33 × 24.93 × 31.81 | 3,328 | 1 | 3,328 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 42 · baked mesh | 93.85 × 19.24 × 31.92 | 3,144 | 1 | 3,144 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 42 · baked mesh | 42.71 × 9.29 × 55.83 | 2,958 | 1 | 2,958 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 25 · baked mesh outline | 10.31 × 9.94 × 8.85 | 2,828 | 1 | 2,828 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Club Back Bar · iPad · 28,276 triangles</summary>

View `mafia` (8.55, 0.80) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 11,940 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-51/ipad-perf-r51-club-back-bar-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 9,404 | 1 | 9,404 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia / mfBuildRooms, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 7,418 | 1 | 7,418 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.10 × 0.31 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.10 × 0.28 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.10 × 0.34 × 0.10 | 416 | 4 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.10 × 0.30 × 0.10 | 416 | 4 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.10 × 0.31 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.10 × 0.28 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.10 × 0.34 × 0.10 | 416 | 4 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.10 × 0.30 × 0.10 | 416 | 4 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Park Bus Stop · iPad · 256,019 triangles</summary>

View `city` (-15.35, 1.10) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 147,101 shadow-caster triangles. 26 transparent or glow meshes with 1,738 triangles. [Screenshot](round-51/ipad-perf-r51-park-bus-stop-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 18,556 | 1 | 18,556 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,694 | 1 | 16,694 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 14,984 | 1 | 14,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 14,460 | 1 | 14,460 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,576 | 1 | 10,576 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 34.99 × 9.65 × 32.70 | 10,128 | 1 | 10,128 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 9,586 | 1 | 9,586 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 9,360 | 1 | 9,360 | Use fewer segments on far hill and tree silhouettes. |

</details>

<details>
<summary>Pet Shop floor 2 · west banister · iPad · 40,418 triangles</summary>

View `pets` (-4.02, -1.82) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 29,434 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-51/ipad-perf-r51-pets-floor2-west-banister-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / makePet, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 18,332 | 1 | 18,332 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / makePet, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 7,100 | 1 | 7,100 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop / makePet, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 3,638 | 1 | 3,638 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop / makePet, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 2,190 | 1 | 2,190 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | Ms. Paws / buildActors · baked mesh | 0.62 × 0.56 × 0.71 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Ms. Paws / buildActors · baked mesh outline | 0.68 × 0.63 × 0.77 | 324 | 1 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | bunny / buildActors · Sphere outline | 0.46 × 0.46 × 0.45 | 252 | 3 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | bunny / buildActors · Sphere outline | 0.36 × 0.36 × 0.35 | 252 | 3 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | bunny / buildActors · Sphere outline | 0.18 × 0.18 × 0.18 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | owl / buildActors · Sphere outline | 0.40 × 0.40 × 0.39 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Stables Yard To Trail · iPad · 52,542 triangles</summary>

View `city` (-129.64, -121.15) at 21:28. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 27,264 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-51/ipad-perf-r51-stables-yard-to-trail-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildFarm / static instance · baked mesh | 2.59 × 4.20 × 1.89 | 68 | 36 (36 instanced here) | 2,448 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 2,310 | 1 | 2,310 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildCity, batch 42 · baked mesh | 98.41 × 20.52 × 52.77 | 1,960 | 1 | 1,960 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 42 · baked mesh | 87.61 × 21.26 × 32.51 | 1,850 | 1 | 1,850 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Farm Pig Feed Pan · Sideways iPhone · 288,638 triangles</summary>

View `city` (-108.65, -95.42) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 119,914 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-51/iphone-perf-r51-farm-pig-feed-pan-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 17,250 | 1 | 17,250 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 14,356 | 1 | 14,356 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 14,356 | 1 | 14,356 | Use fewer segments on far hill and tree silhouettes. |
| 4 | fa.sheep.adult.1 / farmFar · baked mesh | 0.87 × 1.11 × 1.54 | 11,460 | 1 | 11,460 | Use lower-poly fleece and smaller outline sections for distant sheep. Keep the near model. |
| 5 | fa.sheep.baby.0 / farmFar · baked mesh | 0.92 × 1.10 × 1.47 | 11,460 | 2 | 11,460 | Use lower-poly fleece and smaller outline sections for distant sheep. Keep the near model. |
| 6 | fa.sheep.baby.0 / farmFar · baked mesh | 0.92 × 1.10 × 1.47 | 11,460 | 2 | 11,460 | Use lower-poly fleece and smaller outline sections for distant sheep. Keep the near model. |
| 7 | fa.sheep.adult.1 / farmFar · baked mesh outline | 0.90 × 1.12 × 1.54 | 10,224 | 1 | 10,224 | Use lower-poly fleece and smaller outline sections for distant sheep. Keep the near model. |
| 8 | fa.sheep.baby.0 / farmFar · baked mesh outline | 0.95 × 1.12 × 1.46 | 10,224 | 2 | 10,224 | Use lower-poly fleece and smaller outline sections for distant sheep. Keep the near model. |
| 9 | fa.sheep.baby.0 / farmFar · baked mesh outline | 0.95 × 1.12 × 1.46 | 10,224 | 2 | 10,224 | Use lower-poly fleece and smaller outline sections for distant sheep. Keep the near model. |
| 10 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |

</details>

<details>
<summary>Stables Yard To Trail · Sideways iPhone · 62,104 triangles</summary>

View `city` (-129.64, -121.15) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 29,240 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-51/iphone-perf-r51-stables-yard-to-trail-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 3,598 | 1 | 3,598 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildCity, batch 42 · baked mesh | 98.41 × 20.52 × 52.77 | 3,480 | 1 | 3,480 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 3,072 | 1 | 3,072 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildFarm / static instance · baked mesh | 2.59 × 4.20 × 1.89 | 68 | 36 (36 instanced here) | 2,448 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |

</details>

<details>
<summary>Duck Pond Bank East · Sideways iPhone · 567,842 triangles</summary>

View `city` (38.90, -35.80) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 284,387 shadow-caster triangles. 21 transparent or glow meshes with 1,750 triangles. [Screenshot](round-51/iphone-perf-r51-duck-pond-bank-east-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 20,486 | 1 | 20,486 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 20,486 | 1 | 20,486 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 15,752 | 1 | 15,752 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 14,112 | 1 | 14,112 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,306 | 1 | 10,306 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 34.99 × 9.65 × 32.70 | 10,002 | 1 | 10,002 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Cozy Park Pet Show Approach · Sideways iPhone · 279,428 triangles</summary>

View `city` (-32.30, 21.20) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 143,855 shadow-caster triangles. 8 transparent or glow meshes with 868 triangles. [Screenshot](round-51/iphone-perf-r51-cozy-park-pet-show-approach-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 20,162 | 1 | 20,162 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 20,162 | 1 | 20,162 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,676 | 1 | 19,676 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,576 | 1 | 10,576 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 34.99 × 9.65 × 32.70 | 10,128 | 1 | 10,128 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 7,270 | 1 | 7,270 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 16.23 × 5.53 × 17.39 | 7,172 | 1 | 7,172 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 16.17 × 5.47 × 17.33 | 7,172 | 1 | 7,172 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Clothes Folded Rail Low · Sideways iPhone · 3,452 triangles</summary>

View `clothes` (-3.98, -0.40) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 716 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-51/iphone-perf-r51-clothes-folded-rail-low-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClothesShop / makePerson, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 1,376 | 1 | 1,376 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClothesShop / makePerson, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClothesShop / makePerson, batch 1 · baked mesh | 12.51 × 2.20 × 5.26 | 456 | 1 | 456 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClothesShop / makePerson, batch 1 · baked mesh outline | 12.45 × 2.26 × 5.30 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildClothesShop / makePerson scene group · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildClothesShop / makePerson scene group · baked mesh outline | 0.78 × 0.78 × 0.78 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildClothesShop / makePerson scene group · baked mesh | 0.72 × 0.72 × 0.72 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Pet Shop floor 2 · west banister · Sideways iPhone · 41,834 triangles</summary>

View `pets` (-4.02, -1.82) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 29,434 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-51/iphone-perf-r51-pets-floor2-west-banister-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / makePet, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 18,332 | 1 | 18,332 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / makePet, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 7,100 | 1 | 7,100 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop / makePet, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 3,830 | 1 | 3,830 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop / makePet, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 2,274 | 1 | 2,274 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | Ms. Paws / buildActors · baked mesh | 0.62 × 0.56 × 0.71 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Ms. Paws / buildActors · baked mesh outline | 0.68 × 0.63 × 0.77 | 324 | 1 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | bunny / buildActors · Sphere outline | 0.18 × 0.18 × 0.18 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | bunny / buildActors · Sphere outline | 0.46 × 0.46 × 0.45 | 252 | 3 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | bunny / buildActors · Sphere outline | 0.36 × 0.36 × 0.35 | 252 | 3 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | bunny / buildActors · Sphere outline | 0.36 × 0.36 × 0.35 | 252 | 3 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Yard Entry · Sideways iPhone · 120,199 triangles</summary>

View `city` (-114.00, -17.35) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 43,586 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-51/iphone-perf-r51-yard-entry-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,634 | 1 | 19,634 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 3 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 7,761 | 1 | 7,761 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 7,761 | 1 | 7,761 | Use fewer segments on far hill and tree silhouettes. |
| 5 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,948 | 1 | 5,948 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 5,134 | 1 | 5,134 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Yard Back Fence · Sideways iPhone · 129,226 triangles</summary>

View `city` (-112.50, -26.40) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 14,272 shadow-caster triangles. 2 transparent or glow meshes with 560 triangles. [Screenshot](round-51/iphone-perf-r51-yard-back-fence-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 19,190 | 1 | 19,190 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 19,190 | 1 | 19,190 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 4 | buildCity, batch 42 · baked mesh | 96.92 × 20.14 × 57.63 | 6,548 | 1 | 6,548 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 42 · baked mesh | 92.57 × 25.06 × 55.29 | 5,106 | 1 | 5,106 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildCity, batch 42 · baked mesh | 98.41 × 20.52 × 52.77 | 4,070 | 1 | 4,070 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 25 · baked mesh | 10.20 × 9.86 × 8.80 | 3,524 | 1 | 3,524 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Club Darts Lane · Sideways iPhone · 2,388 triangles</summary>

View `mafia` (8.80, -7.02) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 11,476 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-51/iphone-perf-r51-club-darts-lane-night.jpg)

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
<summary>Beach Bus Stop · Sideways iPhone · 11,902 triangles</summary>

View `beach` (-31.00, 1.50) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 9,410 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-51/iphone-perf-r51-beach-bus-stop-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach / buildBus, batch 4 · baked mesh outline | 166.01 × 23.59 × 467.39 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach / buildBus, batch 4 · baked mesh | 165.09 × 23.22 × 465.61 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach / buildBus, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | buildBeach / buildBus, batch 0 · baked mesh | 43.15 × 1.83 × 67.50 | 418 | 1 | 418 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Clothes Dressing Mirror · Sideways iPhone · 3,136 triangles</summary>

View `clothes` (4.85, 1.20) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 528 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-51/iphone-perf-r51-clothes-dressing-mirror-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClothesShop / makePerson, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 1,376 | 1 | 1,376 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClothesShop / makePerson, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClothesShop / makePerson, batch 1 · baked mesh | 12.51 × 2.20 × 5.26 | 456 | 1 | 456 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClothesShop / makePerson, batch 1 · baked mesh outline | 12.45 × 2.26 × 5.30 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Yard Splash Tub · Sideways iPhone · 105,674 triangles</summary>

View `city` (-114.50, -22.30) at 21:28. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 32,046 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-51/iphone-perf-r51-yard-splash-tub-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 18,802 | 1 | 18,802 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 3 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 6,439 | 1 | 6,439 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 6,439 | 1 | 6,439 | Use fewer segments on far hill and tree silhouettes. |
| 5 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,948 | 1 | 5,948 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 5,134 | 1 | 5,134 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Club Round Table · Sideways iPhone · 41,838 triangles</summary>

View `mafia` (0.01, 2.27) at 21:28. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 13,132 shadow-caster triangles. 11 transparent or glow meshes with 68 triangles. [Screenshot](round-51/iphone-perf-r51-club-round-table-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 5,372 | 1 | 5,372 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia / mfBuildRooms, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 4,520 | 1 | 4,520 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | 2,048 | 1 | 2,048 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildMafia / mfBuildRooms, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | 432 | 1 | 432 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | mfNpcs regular · baked mesh | 0.64 × 0.81 × 0.55 | 404 | 1 | 404 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildMafia / mfBuildRooms, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 5 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | buildMafia / mfBuildRooms, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 5 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildMafia / mfBuildRooms, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 5 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Yard Entry · PC · 114,965 triangles</summary>

View `city` (-114.00, -17.35) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 34,770 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-51/pc-perf-r51-yard-entry-day-gear.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,634 | 1 | 19,634 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 3 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 6,987 | 1 | 6,987 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 6,987 | 1 | 6,987 | Use fewer segments on far hill and tree silhouettes. |
| 5 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,948 | 1 | 5,948 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 5,134 | 1 | 5,134 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildCity, batch 42 · baked mesh | 98.41 × 20.52 × 52.77 | 4,070 | 1 | 4,070 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Yard Splash Tub · PC · 659,322 triangles</summary>

View `city` (-108.55, -22.30) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 354,717 shadow-caster triangles. 22 transparent or glow meshes with 912 triangles. [Screenshot](round-51/pc-perf-r51-yard-splash-tub-day-gear.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 20,000 | 1 | 20,000 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 20,000 | 1 | 20,000 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Yard Gear Side · PC · 547,199 triangles</summary>

View `city` (-108.40, -24.95) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 308,713 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-51/pc-perf-r51-yard-gear-side-day-gear.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 17,644 | 1 | 17,644 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 17,644 | 1 | 17,644 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 15,164 | 1 | 15,164 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 14,038 | 1 | 14,038 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 13,480 | 1 | 13,480 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildCity, batch 0 · baked mesh | 34.65 × 9.62 × 46.25 | 9,638 | 1 | 9,638 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 9,512 | 1 | 9,512 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Yard Entry · Sideways iPhone · 120,709 triangles</summary>

View `city` (-114.00, -17.35) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 43,716 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-51/iphone-perf-r51-yard-entry-night-gear.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,634 | 1 | 19,634 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 3 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 7,761 | 1 | 7,761 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 7,761 | 1 | 7,761 | Use fewer segments on far hill and tree silhouettes. |
| 5 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,948 | 1 | 5,948 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 5,134 | 1 | 5,134 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Yard Splash Tub · Sideways iPhone · 699,012 triangles</summary>

View `city` (-108.55, -22.30) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 354,433 shadow-caster triangles. 22 transparent or glow meshes with 1,526 triangles. [Screenshot](round-51/iphone-perf-r51-yard-splash-tub-night-gear.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 20,000 | 1 | 20,000 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 20,000 | 1 | 20,000 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Yard Gear Side · Sideways iPhone · 623,723 triangles</summary>

View `city` (-108.40, -24.95) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 324,207 shadow-caster triangles. 4 transparent or glow meshes with 838 triangles. [Screenshot](round-51/iphone-perf-r51-yard-gear-side-night-gear.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 20,162 | 1 | 20,162 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 20,162 | 1 | 20,162 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 18,038 | 1 | 18,038 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 15,164 | 1 | 15,164 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 13,628 | 1 | 13,628 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 13,620 | 1 | 13,620 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 10,758 | 1 | 10,758 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Home Dance Active · Sideways iPhone · 8,840 triangles</summary>

View `home` (0.00, 1.48) at 22:10. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. Estimated 3,114 shadow-caster triangles. 7 transparent or glow meshes with 388 triangles. [Screenshot](round-51/iphone-perf-r39-home-dance-active.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | scene builder, batch 2 · baked mesh | 17.84 × 5.86 × 10.12 | 1,608 | 1 | 1,608 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | scene builder, batch 2 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,344 | 1 | 1,344 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | discoball / buildFurn · Sphere outline | 0.79 × 0.79 × 0.78 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | discoball / buildFurn · Sphere | 0.76 × 0.76 × 0.75 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | dance avatar · baked mesh | 0.64 × 0.81 × 0.55 | 416 | 2 | 416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Watcher / peer avatar · baked mesh | 0.64 × 0.81 × 0.55 | 416 | 2 | 416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | dance avatar · baked mesh | 0.58 × 0.35 × 0.72 | 256 | 1 | 256 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | dance avatar · baked mesh outline | 0.61 × 0.34 × 0.75 | 208 | 1 | 208 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

## Photographer’s patrol

92 day views and 92 winter-night views. The patrol uses the PC profile. Touch action and watcher screenshots are linked in the playtest sections.

| View | Day | Night |
| --- | --- | --- |
| Clothes Ceiling | [Day](round-51/pc-r51-walk-clothes-ceiling-day.jpg) | [Night](round-51/pc-r51-walk-clothes-ceiling-night.jpg) |
| Clothes Counter | [Day](round-51/pc-r51-walk-clothes-counter-day.jpg) | [Night](round-51/pc-r51-walk-clothes-counter-night.jpg) |
| Clothes Counter Side | [Day](round-51/pc-r51-walk-clothes-counter-side-day.jpg) | [Night](round-51/pc-r51-walk-clothes-counter-side-night.jpg) |
| Clothes Dresses | [Day](round-51/pc-r51-walk-clothes-dresses-day.jpg) | [Night](round-51/pc-r51-walk-clothes-dresses-night.jpg) |
| Clothes Dressing Mirror | [Day](round-51/pc-r51-walk-clothes-dressing-mirror-day.jpg) | [Night](round-51/pc-r51-walk-clothes-dressing-mirror-night.jpg) |
| Clothes Edgelit | [Day](round-51/pc-r51-walk-clothes-edgelit-day.jpg) | [Night](round-51/pc-r51-walk-clothes-edgelit-night.jpg) |
| Clothes Folded Display | [Day](round-51/pc-r51-walk-clothes-folded-display-day.jpg) | [Night](round-51/pc-r51-walk-clothes-folded-display-night.jpg) |
| Clothes Folded Rail Low | [Day](round-51/pc-r51-walk-clothes-folded-rail-low-day.jpg) | [Night](round-51/pc-r51-walk-clothes-folded-rail-low-night.jpg) |
| Clothes Folded South | [Day](round-51/pc-r51-walk-clothes-folded-south-day.jpg) | [Night](round-51/pc-r51-walk-clothes-folded-south-night.jpg) |
| Clothes Mannequin East | [Day](round-51/pc-r51-walk-clothes-mannequin-east-day.jpg) | [Night](round-51/pc-r51-walk-clothes-mannequin-east-night.jpg) |
| Clothes Mirror | [Day](round-51/pc-r51-walk-clothes-mirror-day.jpg) | [Night](round-51/pc-r51-walk-clothes-mirror-night.jpg) |
| Clothes Mirror Threshold | [Day](round-51/pc-r51-walk-clothes-mirror-threshold-day.jpg) | [Night](round-51/pc-r51-walk-clothes-mirror-threshold-night.jpg) |
| Clothes Racks | [Day](round-51/pc-r51-walk-clothes-racks-day.jpg) | [Night](round-51/pc-r51-walk-clothes-racks-night.jpg) |
| Clothes Rear | [Day](round-51/pc-r51-walk-clothes-rear-day.jpg) | [Night](round-51/pc-r51-walk-clothes-rear-night.jpg) |
| Clothes Register | [Day](round-51/pc-r51-walk-clothes-register-day.jpg) | [Night](round-51/pc-r51-walk-clothes-register-night.jpg) |
| Clothes Vanity | [Day](round-51/pc-r51-walk-clothes-vanity-day.jpg) | [Night](round-51/pc-r51-walk-clothes-vanity-night.jpg) |
| Cozy Park Central Path | [Day](round-51/pc-r51-walk-cozy-park-central-path-day.jpg) | [Night](round-51/pc-r51-walk-cozy-park-central-path-night.jpg) |
| Cozy Park Fountain North | [Day](round-51/pc-r51-walk-cozy-park-fountain-north-day.jpg) | [Night](round-51/pc-r51-walk-cozy-park-fountain-north-night.jpg) |
| Cozy Park Pet Show Approach | [Day](round-51/pc-r51-walk-cozy-park-pet-show-approach-day.jpg) | [Night](round-51/pc-r51-walk-cozy-park-pet-show-approach-night.jpg) |
| Cozy Park Stage Sidelong | [Day](round-51/pc-r51-walk-cozy-park-stage-sidelong-day.jpg) | [Night](round-51/pc-r51-walk-cozy-park-stage-sidelong-night.jpg) |
| Dock Approach | [Day](round-51/pc-r51-walk-dock-approach-day.jpg) | [Night](round-51/pc-r51-walk-dock-approach-night.jpg) |
| Dock Bank Side | [Day](round-51/pc-r51-walk-dock-bank-side-day.jpg) | [Night](round-51/pc-r51-walk-dock-bank-side-night.jpg) |
| Dock First Boards | [Day](round-51/pc-r51-walk-dock-first-boards-day.jpg) | [Night](round-51/pc-r51-walk-dock-first-boards-night.jpg) |
| Dock Lake Side | [Day](round-51/pc-r51-walk-dock-lake-side-day.jpg) | [Night](round-51/pc-r51-walk-dock-lake-side-night.jpg) |
| Dock Tip Ducks | [Day](round-51/pc-r51-walk-dock-tip-ducks-day.jpg) | [Night](round-51/pc-r51-walk-dock-tip-ducks-night.jpg) |
| Dock Tip Town | [Day](round-51/pc-r51-walk-dock-tip-town-day.jpg) | [Night](round-51/pc-r51-walk-dock-tip-town-night.jpg) |
| Duck Pond Bank East | [Day](round-51/pc-r51-walk-duck-pond-bank-east-day.jpg) | [Night](round-51/pc-r51-walk-duck-pond-bank-east-night.jpg) |
| Duck Pond Bench Front | [Day](round-51/pc-r51-walk-duck-pond-bench-front-day.jpg) | [Night](round-51/pc-r51-walk-duck-pond-bench-front-night.jpg) |
| Duck Pond Deck Back | [Day](round-51/pc-r51-walk-duck-pond-deck-back-day.jpg) | [Night](round-51/pc-r51-walk-duck-pond-deck-back-night.jpg) |
| Duck Pond Deck Under | [Day](round-51/pc-r51-walk-duck-pond-deck-under-day.jpg) | [Night](round-51/pc-r51-walk-duck-pond-deck-under-night.jpg) |
| Duck Pond Dock | [Day](round-51/pc-r51-walk-duck-pond-dock-day.jpg) | [Night](round-51/pc-r51-walk-duck-pond-dock-night.jpg) |
| Duck Pond Dock Tip | [Day](round-51/pc-r51-walk-duck-pond-dock-tip-day.jpg) | [Night](round-51/pc-r51-walk-duck-pond-dock-tip-night.jpg) |
| Duck Pond Low Side | [Day](round-51/pc-r51-walk-duck-pond-low-side-day.jpg) | [Night](round-51/pc-r51-walk-duck-pond-low-side-night.jpg) |
| Duck Pond Path | [Day](round-51/pc-r51-walk-duck-pond-path-day.jpg) | [Night](round-51/pc-r51-walk-duck-pond-path-night.jpg) |
| Duck Pond Return View | [Day](round-51/pc-r51-walk-duck-pond-return-view-day.jpg) | [Night](round-51/pc-r51-walk-duck-pond-return-view-night.jpg) |
| Duck Pond Shore | [Day](round-51/pc-r51-walk-duck-pond-shore-day.jpg) | [Night](round-51/pc-r51-walk-duck-pond-shore-night.jpg) |
| Duck Pond South Path | [Day](round-51/pc-r51-walk-duck-pond-south-path-day.jpg) | [Night](round-51/pc-r51-walk-duck-pond-south-path-night.jpg) |
| Farm Cow Lane | [Day](round-51/pc-r51-walk-farm-cow-lane-day.jpg) | [Night](round-51/pc-r51-walk-farm-cow-lane-night.jpg) |
| Farm Cow Sheep Trough | [Day](round-51/pc-r51-walk-farm-cow-sheep-trough-day.jpg) | [Night](round-51/pc-r51-walk-farm-cow-sheep-trough-night.jpg) |
| Farm Hens Close | [Day](round-51/pc-r51-walk-farm-hens-close-day.jpg) | [Night](round-51/pc-r51-walk-farm-hens-close-night.jpg) |
| Farm Milking Lane | [Day](round-51/pc-r51-walk-farm-milking-lane-day.jpg) | [Night](round-51/pc-r51-walk-farm-milking-lane-night.jpg) |
| Farm Paddock Fence | [Day](round-51/pc-r51-walk-farm-paddock-fence-day.jpg) | [Night](round-51/pc-r51-walk-farm-paddock-fence-night.jpg) |
| Farm Pig Feed Pan | [Day](round-51/pc-r51-walk-farm-pig-feed-pan-day.jpg) | [Night](round-51/pc-r51-walk-farm-pig-feed-pan-night.jpg) |
| Farm Piglet | [Day](round-51/pc-r51-walk-farm-piglet-day.jpg) | [Night](round-51/pc-r51-walk-farm-piglet-night.jpg) |
| Farm Pigs Yard | [Day](round-51/pc-r51-walk-farm-pigs-yard-day.jpg) | [Night](round-51/pc-r51-walk-farm-pigs-yard-night.jpg) |
| Farm Riding Gate | [Day](round-51/pc-r51-walk-farm-riding-gate-day.jpg) | [Night](round-51/pc-r51-walk-farm-riding-gate-night.jpg) |
| Farm Shop Approach | [Day](round-51/pc-r51-walk-farm-shop-approach-day.jpg) | [Night](round-51/pc-r51-walk-farm-shop-approach-night.jpg) |
| Farm Village Turn | [Day](round-51/pc-r51-walk-farm-village-turn-day.jpg) | [Night](round-51/pc-r51-walk-farm-village-turn-night.jpg) |
| Farm Water Trough Side | [Day](round-51/pc-r51-walk-farm-water-trough-side-day.jpg) | [Night](round-51/pc-r51-walk-farm-water-trough-side-night.jpg) |
| Farm Yard Gate | [Day](round-51/pc-r51-walk-farm-yard-gate-day.jpg) | [Night](round-51/pc-r51-walk-farm-yard-gate-night.jpg) |
| Pet Shop Birds | [Day](round-51/pc-r51-walk-pet-shop-birds-day.jpg) | [Night](round-51/pc-r51-walk-pet-shop-birds-night.jpg) |
| Pet Shop Dogs | [Day](round-51/pc-r51-walk-pet-shop-dogs-day.jpg) | [Night](round-51/pc-r51-walk-pet-shop-dogs-night.jpg) |
| Pet Shop Entrance | [Day](round-51/pc-r51-walk-pet-shop-entrance-day.jpg) | [Night](round-51/pc-r51-walk-pet-shop-entrance-night.jpg) |
| Pet Shop Floor2 | [Day](round-51/pc-r51-walk-pet-shop-floor2-day.jpg) | [Night](round-51/pc-r51-walk-pet-shop-floor2-night.jpg) |
| Pet Shop Floor2 Left | [Day](round-51/pc-r51-walk-pet-shop-floor2-left-day.jpg) | [Night](round-51/pc-r51-walk-pet-shop-floor2-left-night.jpg) |
| Pet Shop Floor3 | [Day](round-51/pc-r51-walk-pet-shop-floor3-day.jpg) | [Night](round-51/pc-r51-walk-pet-shop-floor3-night.jpg) |
| Pet Shop Floor3 Left | [Day](round-51/pc-r51-walk-pet-shop-floor3-left-day.jpg) | [Night](round-51/pc-r51-walk-pet-shop-floor3-left-night.jpg) |
| Pet Shop Food | [Day](round-51/pc-r51-walk-pet-shop-food-day.jpg) | [Night](round-51/pc-r51-walk-pet-shop-food-night.jpg) |
| Pet Shop Mice | [Day](round-51/pc-r51-walk-pet-shop-mice-day.jpg) | [Night](round-51/pc-r51-walk-pet-shop-mice-night.jpg) |
| Pet Shop Stair | [Day](round-51/pc-r51-walk-pet-shop-stair-day.jpg) | [Night](round-51/pc-r51-walk-pet-shop-stair-night.jpg) |
| Pet Shop Wall Tub | [Day](round-51/pc-r51-walk-pet-shop-wall-tub-day.jpg) | [Night](round-51/pc-r51-walk-pet-shop-wall-tub-night.jpg) |
| Pets East Register | [Day](round-51/pc-r51-walk-pets-east-register-day.jpg) | [Night](round-51/pc-r51-walk-pets-east-register-night.jpg) |
| Pet Shop floor 1 · kennel | [Day](round-51/pc-r51-walk-pets-floor1-kennel-day.jpg) | [Night](round-51/pc-r51-walk-pets-floor1-kennel-night.jpg) |
| Pet Shop floor 2 · capys | [Day](round-51/pc-r51-walk-pets-floor2-capys-day.jpg) | [Night](round-51/pc-r51-walk-pets-floor2-capys-night.jpg) |
| Pet Shop floor 2 · ducks | [Day](round-51/pc-r51-walk-pets-floor2-ducks-day.jpg) | [Night](round-51/pc-r51-walk-pets-floor2-ducks-night.jpg) |
| Pet Shop floor 2 · owl | [Day](round-51/pc-r51-walk-pets-floor2-owl-day.jpg) | [Night](round-51/pc-r51-walk-pets-floor2-owl-night.jpg) |
| Pet Shop floor 2 · railing | [Day](round-51/pc-r51-walk-pets-floor2-railing-day.jpg) | [Night](round-51/pc-r51-walk-pets-floor2-railing-night.jpg) |
| Pet Shop floor 2 · west banister | [Day](round-51/pc-r51-walk-pets-floor2-west-banister-day.jpg) | [Night](round-51/pc-r51-walk-pets-floor2-west-banister-night.jpg) |
| Pet Shop floor 3 · bear | [Day](round-51/pc-r51-walk-pets-floor3-bear-day.jpg) | [Night](round-51/pc-r51-walk-pets-floor3-bear-night.jpg) |
| Pet Shop floor 3 · bear side | [Day](round-51/pc-r51-walk-pets-floor3-bear-side-day.jpg) | [Night](round-51/pc-r51-walk-pets-floor3-bear-side-night.jpg) |
| Pet Shop floor 3 · ceiling | [Day](round-51/pc-r51-walk-pets-floor3-ceiling-day.jpg) | [Night](round-51/pc-r51-walk-pets-floor3-ceiling-night.jpg) |
| Pet Shop floor 3 · monkey | [Day](round-51/pc-r51-walk-pets-floor3-monkey-day.jpg) | [Night](round-51/pc-r51-walk-pets-floor3-monkey-night.jpg) |
| Pet Shop floor 3 · seal | [Day](round-51/pc-r51-walk-pets-floor3-seal-day.jpg) | [Night](round-51/pc-r51-walk-pets-floor3-seal-night.jpg) |
| Pet Shop floor 3 · void | [Day](round-51/pc-r51-walk-pets-floor3-void-day.jpg) | [Night](round-51/pc-r51-walk-pets-floor3-void-night.jpg) |
| Pets West Hill | [Day](round-51/pc-r51-walk-pets-west-hill-day.jpg) | [Night](round-51/pc-r51-walk-pets-west-hill-night.jpg) |
| Playground Fountain | [Day](round-51/pc-r51-walk-playground-fountain-day.jpg) | [Night](round-51/pc-r51-walk-playground-fountain-night.jpg) |
| Playground Slide | [Day](round-51/pc-r51-walk-playground-slide-day.jpg) | [Night](round-51/pc-r51-walk-playground-slide-night.jpg) |
| Playground Swing | [Day](round-51/pc-r51-walk-playground-swing-day.jpg) | [Night](round-51/pc-r51-walk-playground-swing-night.jpg) |
| Stables Foal | [Day](round-51/pc-r51-walk-stables-foal-day.jpg) | [Night](round-51/pc-r51-walk-stables-foal-night.jpg) |
| Stables Night Eaves | [Day](round-51/pc-r51-walk-stables-night-eaves-day.jpg) | [Night](round-51/pc-r51-walk-stables-night-eaves-night.jpg) |
| Stables Paddock Fence | [Day](round-51/pc-r51-walk-stables-paddock-fence-day.jpg) | [Night](round-51/pc-r51-walk-stables-paddock-fence-night.jpg) |
| Stables Stall Row | [Day](round-51/pc-r51-walk-stables-stall-row-day.jpg) | [Night](round-51/pc-r51-walk-stables-stall-row-night.jpg) |
| Stables Stall Side | [Day](round-51/pc-r51-walk-stables-stall-side-day.jpg) | [Night](round-51/pc-r51-walk-stables-stall-side-night.jpg) |
| Stables Yard | [Day](round-51/pc-r51-walk-stables-yard-day.jpg) | [Night](round-51/pc-r51-walk-stables-yard-night.jpg) |
| Stables Yard To Trail | [Day](round-51/pc-r51-walk-stables-yard-to-trail-day.jpg) | [Night](round-51/pc-r51-walk-stables-yard-to-trail-night.jpg) |
| Trail Far Wood | [Day](round-51/pc-r51-walk-trail-far-wood-day.jpg) | [Night](round-51/pc-r51-walk-trail-far-wood-night.jpg) |
| Trail South | [Day](round-51/pc-r51-walk-trail-south-day.jpg) | [Night](round-51/pc-r51-walk-trail-south-night.jpg) |
| Trail West | [Day](round-51/pc-r51-walk-trail-west-day.jpg) | [Night](round-51/pc-r51-walk-trail-west-night.jpg) |
| Yard Back Fence | [Day](round-51/pc-r51-walk-yard-back-fence-day.jpg) | [Night](round-51/pc-r51-walk-yard-back-fence-night.jpg) |
| Yard Entry | [Day](round-51/pc-r51-walk-yard-entry-day.jpg) | [Night](round-51/pc-r51-walk-yard-entry-night.jpg) |
| Yard Gear Side | [Day](round-51/pc-r51-walk-yard-gear-side-day.jpg) | [Night](round-51/pc-r51-walk-yard-gear-side-night.jpg) |
| Yard Splash Tub | [Day](round-51/pc-r51-walk-yard-splash-tub-day.jpg) | [Night](round-51/pc-r51-walk-yard-splash-tub-night.jpg) |
