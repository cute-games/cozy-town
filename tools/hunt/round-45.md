# Cozy Town bug hunt · Round 45

Played **2026120630**, commit **`b07c0e2b`**. Local Playwright Chromium profiles were PC 1366 × 768 with keyboard and mouse, iPad landscape 1180 × 820 with touch, and sideways iPhone 844 × 390 with touch. Replays use both themes, day, night and winter snow. Local relay clients joined with independent saves. Fixtures set time, starting resources and inspection cameras. The observed actions used game controls. The fetched hunt-fixes tip d36d3fd4 carries the same game build and only updates hunt bookkeeping after b07c0e2b.

**New findings** · 1 lag · 2 scuff · 0 not working.

## VERIFY

Two independent saves used the ordinary Pet Show action, invitation buttons, Leave and NOW. The Flower Corner recheck used keyboard movement and touch joystick input with fresh lanes and in-game dates.

| Round 44 item | Result | Evidence |
| --- | --- | --- |
| C01 · Leave while watching the Pet Show | Fixed. The spectator left cleanly in 4/4 replays. The host reached the paid results card in 4/4 replays. | [iPad](round-45/ipad-r45-show-leave-before-dark-wait.jpg) · [Sideways iPhone](round-45/iphone-r45-show-leave-before-light-stage.jpg) · [Sideways iPhone](round-45/iphone-r45-show-leave-before-dark-judge.jpg) · [Sideways iPhone](round-45/iphone-r45-show-leave-before-dark-stage.jpg) |
| B01 · Landscape Pet Show cards | Fixed. 8/8 sideways iPhone snapshots kept the visible animal vertices clear of the card. The iPad kept the centered bottom card in 6 sampled scenes. The revised right-side layout only applies below the landscape height breakpoint. Tested NOW in all completed aim replays. | [Sideways iPhone](round-45/iphone-r45-show-aim-light-1.jpg) · [Sideways iPhone](round-45/iphone-r45-show-roster-light.jpg) · [iPad](round-45/ipad-r45-show-aim-light-1.jpg) · [Sideways iPhone](round-45/iphone-r45-show-aim-dark-1.jpg) · [Sideways iPhone](round-45/iphone-r45-show-roster-dark.jpg) · [iPad](round-45/ipad-r45-show-aim-dark-1.jpg) |
| C02 · Reopen entry after No, thanks without a pet | Fixed. 2/2 petless replays reopened the join card from the stage action and offered Just watch. | [iPad](round-45/ipad-r45-show-reopened-dark-wait.jpg) · [Sideways iPhone](round-45/iphone-r45-show-reopened-light-stage.jpg) |
| C03 · Flower Corner Halloween lamp collision | Fixed. Dedicated blockers were present at 10/10 sampled October footprints, and absent at 20/20 July and December footprints. | [PC](round-45/pc-r45-flower-lamp-october-0-straight.jpg) · [PC](round-45/pc-r45-flower-lamp-winter-1-straight.jpg) · [Sideways iPhone](round-45/iphone-r45-flower-lamp-october-0-straight.jpg) · [Sideways iPhone](round-45/iphone-r45-flower-lamp-winter-1-straight.jpg) · [PC](round-45/pc-r45-flower-lamp-october-2.jpg) · [PC](round-45/pc-r45-flower-lamp-summer-2.jpg) · [PC](round-45/pc-r45-flower-lamp-december-2.jpg) |

### Pet Show replay by phase

| Spectator profile | Leave pressed at | Watch cleared | Returned to free movement | Host result | Evidence |
| --- | --- | --- | --- | --- | --- |
| iPad · dark | Countdown | Yes | 1.37 m moved in park | Place 4, 16 points | [iPad](round-45/ipad-r45-show-leave-before-dark-wait.jpg) · [iPad](round-45/ipad-r45-show-leave-after-dark-wait.jpg) · [Sideways iPhone](round-45/iphone-r45-show-host-result-dark-wait.jpg) |
| Sideways iPhone · light | Live trick | Yes | 0.82 m moved in park | Place 4, 16 points | [Sideways iPhone](round-45/iphone-r45-show-leave-before-light-stage.jpg) · [Sideways iPhone](round-45/iphone-r45-show-leave-after-light-stage.jpg) · [iPad](round-45/ipad-r45-show-host-result-light-stage.jpg) |
| Sideways iPhone · dark | Judging | Yes | 0.70 m moved in park | Place 4, 16 points | [Sideways iPhone](round-45/iphone-r45-show-leave-before-dark-judge.jpg) · [Sideways iPhone](round-45/iphone-r45-show-leave-after-dark-judge.jpg) · [Sideways iPhone](round-45/iphone-r45-show-host-result-dark-judge.jpg) |
| Sideways iPhone · dark | Live trick | Yes | 0.90 m moved in park | Place 4, 18 points | [Sideways iPhone](round-45/iphone-r45-show-leave-before-dark-stage.jpg) · [Sideways iPhone](round-45/iphone-r45-show-leave-after-dark-stage.jpg) · [iPad](round-45/ipad-r45-show-host-result-dark-stage.jpg) |

### Pet Show card and animal framing

| Profile | Card state | Card left edge | Projected animal vertices covered | NOW reachable | Evidence |
| --- | --- | --- | --- | --- | --- |
| Sideways iPhone · light | aim-light-0 | 510px | 0/360 | Yes | [Sideways iPhone](round-45/iphone-r45-show-aim-light-0.jpg) |
| Sideways iPhone · light | aim-light-1 | 510px | 0/360 | Yes | [Sideways iPhone](round-45/iphone-r45-show-aim-light-1.jpg) |
| Sideways iPhone · light | aim-light-2 | 510px | 0/360 | Yes | [Sideways iPhone](round-45/iphone-r45-show-aim-light-2.jpg) |
| Sideways iPhone · light | roster-light | 510px | 0/3732 | — | [Sideways iPhone](round-45/iphone-r45-show-roster-light.jpg) |
| iPad · light | aim-light-0 | 280px | 0/360 | Yes | [iPad](round-45/ipad-r45-show-aim-light-0.jpg) |
| iPad · light | aim-light-1 | 280px | 0/360 | Yes | [iPad](round-45/ipad-r45-show-aim-light-1.jpg) |
| iPad · light | aim-light-2 | 280px | 0/360 | Yes | [iPad](round-45/ipad-r45-show-aim-light-2.jpg) |
| Sideways iPhone · dark | aim-dark-0 | 510px | 0/360 | Yes | [Sideways iPhone](round-45/iphone-r45-show-aim-dark-0.jpg) |
| Sideways iPhone · dark | aim-dark-1 | 510px | 0/360 | Yes | [Sideways iPhone](round-45/iphone-r45-show-aim-dark-1.jpg) |
| Sideways iPhone · dark | aim-dark-2 | 510px | 0/360 | Yes | [Sideways iPhone](round-45/iphone-r45-show-aim-dark-2.jpg) |
| Sideways iPhone · dark | roster-dark | 510px | 0/3732 | — | [Sideways iPhone](round-45/iphone-r45-show-roster-dark.jpg) |
| iPad · dark | aim-dark-0 | 280px | 0/360 | Yes | [iPad](round-45/ipad-r45-show-aim-dark-0.jpg) |
| iPad · dark | aim-dark-1 | 280px | 0/360 | Yes | [iPad](round-45/ipad-r45-show-aim-dark-1.jpg) |
| iPad · dark | aim-dark-2 | 280px | 0/360 | Yes | [iPad](round-45/ipad-r45-show-aim-dark-2.jpg) |

### Flower Corner lamp footprints

Coordinates use the town frame. The dedicated October footprint is a 12 cm radius. A walking player stops about 42 cm from its centre on a straight approach. Angled retries distinguish the lamp from an adjacent route boundary or seasonal object.

| Profile | Season | Footprint x, z | Dedicated blocker | Movement after approaching | Evidence |
| --- | --- | --- | --- | --- | --- |
| PC | October | (-14.20, -9.60) | Yes | Passed centre x (+2.50 m along approach) | [PC](round-45/pc-r45-flower-lamp-october-0.jpg) |
| PC | October | (-20.30, -14.60) | Yes | Stopped before centre x (-0.42 m along approach) | [PC](round-45/pc-r45-flower-lamp-october-1.jpg) |
| PC | October | (-15.00, -15.60) | Yes | Stopped before centre x (-0.42 m along approach) | [PC](round-45/pc-r45-flower-lamp-october-2.jpg) |
| PC | October | (-19.80, -19.60) | Yes | Stopped before centre x (-0.42 m along approach) | [PC](round-45/pc-r45-flower-lamp-october-3.jpg) |
| PC | October | (-16.90, -23.60) | Yes | Stopped before centre x (-0.42 m along approach) | [PC](round-45/pc-r45-flower-lamp-october-4.jpg) |
| PC | Summer | (-14.20, -9.60) | No | Passed centre x (+2.68 m along approach) | [PC](round-45/pc-r45-flower-lamp-summer-0.jpg) |
| PC | Summer | (-20.30, -14.60) | No | Passed centre x (+1.74 m along approach) | [PC](round-45/pc-r45-flower-lamp-summer-1.jpg) |
| PC | Summer | (-15.00, -15.60) | No | Passed centre x (+1.90 m along approach) | [PC](round-45/pc-r45-flower-lamp-summer-2.jpg) |
| PC | Summer | (-19.80, -19.60) | No | Passed centre x (+1.74 m along approach) | [PC](round-45/pc-r45-flower-lamp-summer-3.jpg) |
| PC | Summer | (-16.90, -23.60) | No | Passed centre x (+1.87 m along approach) | [PC](round-45/pc-r45-flower-lamp-summer-4.jpg) |
| PC | December | (-14.20, -9.60) | No | Passed centre x (+2.57 m along approach) | [PC](round-45/pc-r45-flower-lamp-december-0.jpg) |
| PC | December | (-20.30, -14.60) | No | Passed centre x (+0.17 m along approach) | [PC](round-45/pc-r45-flower-lamp-december-1.jpg) |
| PC | December | (-15.00, -15.60) | No | Passed centre x (+1.73 m along approach) | [PC](round-45/pc-r45-flower-lamp-december-2.jpg) |
| PC | December | (-19.80, -19.60) | No | Passed centre x (+1.74 m along approach) | [PC](round-45/pc-r45-flower-lamp-december-3.jpg) |
| PC | December | (-16.90, -23.60) | No | Passed centre x (+1.95 m along approach) | [PC](round-45/pc-r45-flower-lamp-december-4.jpg) |
| Sideways iPhone | October | (-14.20, -9.60) | Yes | Passed centre x (+1.56 m along approach) | [Sideways iPhone](round-45/iphone-r45-flower-lamp-october-0.jpg) |
| Sideways iPhone | October | (-20.30, -14.60) | Yes | Stopped before centre x (-0.42 m along approach) | [Sideways iPhone](round-45/iphone-r45-flower-lamp-october-1.jpg) |
| Sideways iPhone | October | (-15.00, -15.60) | Yes | Stopped before centre x (-0.42 m along approach) | [Sideways iPhone](round-45/iphone-r45-flower-lamp-october-2.jpg) |
| Sideways iPhone | October | (-19.80, -19.60) | Yes | Stopped before centre x (-0.42 m along approach) | [Sideways iPhone](round-45/iphone-r45-flower-lamp-october-3.jpg) |
| Sideways iPhone | October | (-16.90, -23.60) | Yes | Stopped before centre x (-0.42 m along approach) | [Sideways iPhone](round-45/iphone-r45-flower-lamp-october-4.jpg) |
| Sideways iPhone | Summer | (-14.20, -9.60) | No | Passed centre x (+1.55 m along approach) | [Sideways iPhone](round-45/iphone-r45-flower-lamp-summer-0.jpg) |
| Sideways iPhone | Summer | (-20.30, -14.60) | No | Passed centre x (+0.70 m along approach) | [Sideways iPhone](round-45/iphone-r45-flower-lamp-summer-1.jpg) |
| Sideways iPhone | Summer | (-15.00, -15.60) | No | Passed centre x (+0.52 m along approach) | [Sideways iPhone](round-45/iphone-r45-flower-lamp-summer-2.jpg) |
| Sideways iPhone | Summer | (-19.80, -19.60) | No | Passed centre x (+0.68 m along approach) | [Sideways iPhone](round-45/iphone-r45-flower-lamp-summer-3.jpg) |
| Sideways iPhone | Summer | (-16.90, -23.60) | No | Passed centre x (+0.62 m along approach) | [Sideways iPhone](round-45/iphone-r45-flower-lamp-summer-4.jpg) |
| Sideways iPhone | December | (-14.20, -9.60) | No | Passed centre x (+1.68 m along approach) | [Sideways iPhone](round-45/iphone-r45-flower-lamp-december-0.jpg) |
| Sideways iPhone | December | (-20.30, -14.60) | No | Passed centre x (+0.17 m along approach) | [Sideways iPhone](round-45/iphone-r45-flower-lamp-december-1.jpg) |
| Sideways iPhone | December | (-15.00, -15.60) | No | Passed centre x (+0.59 m along approach) | [Sideways iPhone](round-45/iphone-r45-flower-lamp-december-2.jpg) |
| Sideways iPhone | December | (-19.80, -19.60) | No | Passed centre x (+1.88 m along approach) | [Sideways iPhone](round-45/iphone-r45-flower-lamp-december-3.jpg) |
| Sideways iPhone | December | (-16.90, -23.60) | No | Passed centre x (+0.67 m along approach) | [Sideways iPhone](round-45/iphone-r45-flower-lamp-december-4.jpg) |
| PC | October retry | (-14.20, -9.60) | Yes | -0.42 m along centreline, 0.00 m sideways | [PC](round-45/pc-r45-flower-lamp-october-0-straight.jpg) |
| PC | Winter retry | (-20.30, -14.60) | No | +0.17 m along centreline, 0.07 m sideways | [PC](round-45/pc-r45-flower-lamp-winter-1-straight.jpg) |
| Sideways iPhone | October retry | (-14.20, -9.60) | Yes | -0.42 m along centreline, 0.00 m sideways | [Sideways iPhone](round-45/iphone-r45-flower-lamp-october-0-straight.jpg) |
| Sideways iPhone | Winter retry | (-20.30, -14.60) | No | +0.59 m along centreline, 0.06 m sideways | [Sideways iPhone](round-45/iphone-r45-flower-lamp-winter-1-straight.jpg) |

## Six-client playtest

All six clients joined one local presence relay. Each saw 5 peers on the pinned build. Camera, Biscuit and Watcher worked in town. Fern, Pip and Ash played at the club table with the regulars.

**Mafia game 1.** Fern as Mafia, Pip as Townsfolk, Ash as Mafia. Mafia won in round 2. 5/5 logged body taps selected their targets. 👻 Round 1, night: Pip was caught · 🗳️ Round 1, vote: Lucky Lucia voted out (not Mafia) · 👻 Round 2, night: Nonna Rosa was caught. The Mafia wins! 2 Mafia are still hiding and only 2 town players are left, so the town can't outvote them. 🎩 [iPad](round-45/ipad-r45-mafia-1-Fern-result.jpg) · [Sideways iPhone](round-45/iphone-r45-mafia-1-Pip-result.jpg) · [iPad](round-45/ipad-r45-mafia-1-Ash-result.jpg)

**Mafia game 2.** Fern as Doctor, Pip as Townsfolk, Ash as Detective. Mafia won in round 3. 12/12 logged body taps selected their targets. 🩺 Round 1, night: the Doctor saved someone · 👻 Round 2, night: Pip was caught · 👻 Round 3, night: Fern was caught · 🗳️ Round 3, vote: Tony Meatball voted out (not Mafia). The Mafia wins! 2 Mafia are still hiding and only 2 town players are left, so the town can't outvote them. 🎩 [iPad](round-45/ipad-r45-mafia-2-Fern-result.jpg) · [Sideways iPhone](round-45/iphone-r45-mafia-2-Pip-result.jpg) · [iPad](round-45/ipad-r45-mafia-2-Ash-result.jpg)

| Phase | Role | Eyes shut | Player prompt |
| --- | --- | --- | --- |
| Night | Mafia | No | 🎩 Mafia · 👆 Tap who to catch |
| Night | Townsfolk | Yes | 🏮 Townsfolk · 😴 Eyes closed |
| Vote | Mafia | No | 🎩 Mafia · 👆 Tap who to vote out |
| Night | Eliminated player | No | 🏮 Townsfolk · 👻 Ghost: watch |
| Night | Doctor | No | 🩺 Doctor · 👆 Tap who to protect |
| Night | Detective | No | 🔍 Detective · ✅ Done |
| Vote | Doctor | No | 🩺 Doctor · 👆 Tap who to vote out |
| Vote | Townsfolk | No | 🏮 Townsfolk · ✅ Waiting… |
| Vote | Detective | No | 🔍 Detective · ✅ Waiting… |
| Vote | Eliminated player | No | 🩺 Doctor · 👻 Ghost: watch |

Picks used ray-confirmed body points and touch input. The table ran through night, dawn, day, voting and the result. [Sideways iPhone](round-45/iphone-r45-mafia-1-Pip-eyes.jpg) · [Sideways iPhone](round-45/iphone-r45-mafia-2-Pip-eyes.jpg) · [iPad](round-45/ipad-r45-mafia-2-Fern-ghost-vote.jpg) · [Sideways iPhone](round-45/iphone-r45-mafia-2-Pip-ghost-vote.jpg) · [iPad](round-45/ipad-r45-mafia-1-Ash-night-body.jpg) · [iPad](round-45/ipad-r45-mafia-1-Fern-night-body.jpg) · [iPad](round-45/ipad-r45-mafia-1-Fern-vote-body.jpg) · [iPad](round-45/ipad-r45-mafia-2-Ash-night-body.jpg) · [iPad](round-45/ipad-r45-mafia-2-Ash-vote-body.jpg) · [iPad](round-45/ipad-r45-mafia-2-Fern-night-body.jpg) · [iPad](round-45/ipad-r45-mafia-2-Fern-vote-body.jpg) · [Sideways iPhone](round-45/iphone-r45-mafia-2-Pip-vote-body.jpg) · [iPad](round-45/ipad-r45-door31-player.jpg)

The iPad and sideways iPhone both responded to a look-around drag from the chair during voting. The new-finding count excludes behavior already tracked in the earlier Mafia rounds.

**Browser console.** The six-client run logged 0 WebGL context losses, 0 shader errors and 0 JavaScript page or HTTP errors.

**Body-pick input by device.** 16/16 target selections on iPad, 1/1 target selections on Sideways iPhone.

**Caught-player view.** Pip was caught during the night. The living players got the dawn announcement. The ghost got the daytime Boo prompt, then kept their eyes open with “Ghost: watch” during the next night.

## Team A · town routes and outside views

| Area or activity | Player or watcher evidence |
| --- | --- |
| Pet Shop ground floor · food, ball and adoption | [Sideways iPhone](round-45/iphone-r45-pet-shop-paid.jpg) · [Sideways iPhone](round-45/iphone-r45-pet-shop-adopt-paid.jpg) · [iPad](round-45/ipad-r45-pet-shop-adopt-watch.jpg) |
| Pet Shop floors 2 and 3 · exhibits and upper register | [PC](round-45/pc-r45-walk-pets-floor2-capys-day.jpg) · [PC](round-45/pc-r45-walk-pets-floor2-ducks-day.jpg) · [PC](round-45/pc-r45-walk-pets-floor2-owl-day.jpg) · [PC](round-45/pc-r45-walk-pets-floor2-railing-day.jpg) · [PC](round-45/pc-r45-walk-pets-floor3-bear-day.jpg) · [PC](round-45/pc-r45-walk-pets-floor3-ceiling-day.jpg) · [PC](round-45/pc-r45-walk-pets-floor3-monkey-day.jpg) · [PC](round-45/pc-r45-walk-pets-floor3-seal-day.jpg) · [Sideways iPhone](round-45/iphone-r45-pet-shop-big-pet-requirements.jpg) · [Sideways iPhone](round-45/iphone-r45-pet-shop-bear-license.jpg) · [iPad](round-45/ipad-r45-pet-shop-friend-upstairs.jpg) |
| Pet yard · approaches and pet care | [Sideways iPhone](round-45/iphone-r45-yard-door-owner.jpg) · [Sideways iPhone](round-45/iphone-r45-yard-splash-live.jpg) · [iPad](round-45/ipad-r45-yard-splash-watcher.jpg) · [Sideways iPhone](round-45/iphone-r45-pet-care.jpg) |
| Café · approach, menu, receipt and friend | [Sideways iPhone](round-45/iphone-r45-cafe-menu.jpg) · [Sideways iPhone](round-45/iphone-r45-cafe-receipt.jpg) · [iPad](round-45/ipad-r45-cafe-watcher.jpg) |
| Bakery · approach, menu, receipt and friend | [Sideways iPhone](round-45/iphone-r45-bakery-menu.jpg) · [Sideways iPhone](round-45/iphone-r45-bakery-receipt.jpg) · [iPad](round-45/ipad-r45-bakery-watcher.jpg) |
| Ice Cream · approach, menu, receipt and friend | [Sideways iPhone](round-45/iphone-r45-icecream-menu.jpg) · [Sideways iPhone](round-45/iphone-r45-icecream-receipt.jpg) · [iPad](round-45/ipad-r45-icecream-watcher.jpg) |
| Market · price panel, purchase and watcher | [Sideways iPhone](round-45/iphone-r45-market-prices.jpg) · [Sideways iPhone](round-45/iphone-r45-market-receipt.jpg) · [iPad](round-45/ipad-r45-market-buyer-watcher.jpg) |
| Stables and riding trail · mount, movement and watcher | [Sideways iPhone](round-45/iphone-r45-farm-mounted.jpg) · [iPad](round-45/ipad-r45-actual-trail-observer-1.jpg) · [iPad](round-45/ipad-r45-actual-trail-observer-3.jpg) · [iPad](round-45/ipad-r45-actual-trail-observer-5.jpg) · [Sideways iPhone](round-45/iphone-r45-actual-trail-dismount.jpg) |
| Home cooking and the Job app | [Sideways iPhone](round-45/iphone-r45-cooking-result.jpg) · [Sideways iPhone](round-45/iphone-r45-cooking-shop-milk.jpg) · [Sideways iPhone](round-45/iphone-r45-phone-job.jpg) |
| Club Back Bar, darts and duet | [iPad](round-45/ipad-r45-darts-coolmath-watcher.jpg) · [iPad](round-45/ipad-r45-darts-watch-0.jpg) · [iPad](round-45/ipad-r45-darts-watch-3.jpg) · [iPad](round-45/ipad-r45-darts-watch-6.jpg) · [Sideways iPhone](round-45/iphone-r45-darts-coolmath-finish.jpg) · [Sideways iPhone](round-45/iphone-r45-darts-horizontal-start.jpg) · [Sideways iPhone](round-45/iphone-r45-darts-throw-0.jpg) · [Sideways iPhone](round-45/iphone-r45-darts-throw-3.jpg) · [Sideways iPhone](round-45/iphone-r45-darts-throw-6.jpg) · [Sideways iPhone](round-45/iphone-r45-darts-tiny-pull-retry.jpg) · [iPad](round-45/ipad-r45-bar-serve-1-watcher.jpg) · [iPad](round-45/ipad-r45-bar-serve-2-player.jpg) · [Sideways iPhone](round-45/iphone-r45-bar-serve-1-player.jpg) · [Sideways iPhone](round-45/iphone-r45-bar-serve-2-watcher.jpg) · [iPad](round-45/ipad-r45-dance-duet-active.jpg) · [iPad](round-45/ipad-r45-dance-duet-result.jpg) · [iPad](round-45/ipad-r45-dance-invite.jpg) · [Sideways iPhone](round-45/iphone-r45-dance-duet-active.jpg) · [Sideways iPhone](round-45/iphone-r45-dance-duet-result.jpg) · [Sideways iPhone](round-45/iphone-r45-velvet-dance-availability.jpg) |
| Phone and side-on motion | [Sideways iPhone](round-45/iphone-r45-phone-cal.jpg) · [Sideways iPhone](round-45/iphone-r45-phone-job.jpg) · [Sideways iPhone](round-45/iphone-r45-phone-map.jpg) · [Sideways iPhone](round-45/iphone-r45-phone-msg.jpg) · [Sideways iPhone](round-45/iphone-r45-phone-pets.jpg) · [Sideways iPhone](round-45/iphone-r45-phone-quest.jpg) · [Sideways iPhone](round-45/iphone-r45-phone-skills.jpg) · [Sideways iPhone](round-45/iphone-r45-yard-duck-iphone-owner-0.jpg) · [Sideways iPhone](round-45/iphone-r45-yard-duck-iphone-owner-1.jpg) · [Sideways iPhone](round-45/iphone-r45-yard-duck-iphone-owner-2.jpg) · [PC](round-45/pc-r45-pet-shop-rail-watcher-iphone-1.jpg) · [PC](round-45/pc-r45-pet-shop-rail-watcher-iphone-2.jpg) · [PC](round-45/pc-r45-yard-duck-iphone-watcher-0.jpg) · [PC](round-45/pc-r45-yard-duck-iphone-watcher-1.jpg) · [PC](round-45/pc-r45-yard-duck-iphone-watcher-2.jpg) |

**Café row.** Café hot cocoa cost 6 coins, Bakery croissant cost 6 coins, Ice Cream Shop ice cream cost 12 coins. Each receipt and the matching inventory count updated.

**Pet Shop.** The kitten adoption added Pudding to the pet list and cost 200 coins.

**Darts.** The player finished all three rounds (22, 18, 18) for 58 points. The watcher’s result card showed the same total. [Sideways iPhone](round-45/iphone-r45-darts-coolmath-finish.jpg) · [iPad](round-45/ipad-r45-darts-coolmath-watcher.jpg)

**Two-player dance.** The home duet reached the score cards on both clients after timed inputs. Both returned to the room using the result controls. [Sideways iPhone](round-45/iphone-r45-dance-duet-result.jpg) · [iPad](round-45/ipad-r45-dance-duet-result.jpg)

**Farm work and sale.** 2/2 sessions collected one egg and one milk, hit both daily limits on a second attempt, then sold both together at the Market for 20 coins. [PC](round-45/pc-r45-farm-goods-collect-eggs.jpg) · [PC](round-45/pc-r45-farm-goods-milk-a-cow.jpg) · [PC](round-45/pc-r45-market-farm-goods-sale.jpg) · [PC](round-45/pc-r45-market-farm-goods-paid.jpg) · [Sideways iPhone](round-45/iphone-r45-farm-goods-collect-eggs.jpg) · [Sideways iPhone](round-45/iphone-r45-farm-goods-milk-a-cow.jpg) · [Sideways iPhone](round-45/iphone-r45-market-farm-goods-sale.jpg) · [Sideways iPhone](round-45/iphone-r45-market-farm-goods-paid.jpg)

**Trail ride.** Biscuit borrowed a paddock horse, reached 5/5 checkpoints by movement input and got off at the end. The watcher’s nearby rider and horse were both present in 5/5 waypoint checks. [Sideways iPhone](round-45/iphone-r45-actual-trail-dismount.jpg)

**Side-on walk.** The player moved 4.70 m. The watcher recorded 18 visible frames, with up to 0.88 rad arm and 1.10 rad leg rotation ranges, a 3.5 cm body-height range, and 1.57 rad of heading range. [Watcher clip](round-45/r45-side-player-iphone.webm)

### Pet Shop staircase arrivals

Both stairs reach an open aisle. The back window is ahead beyond the landing, with a clear path onto the floor.
| Profile | Flight | Arrival floor height | Approach, top and arrival |
| --- | --- | --- | --- |
| PC | Floor 1 → floor 2 | 3.34 m | [PC](round-45/pc-r45-stairs-pet-shop-lower-last.jpg) · [PC](round-45/pc-r45-stairs-pet-shop-lower-top.jpg) · [PC](round-45/pc-r45-stairs-pet-shop-floor2.jpg) |
| PC | Floor 2 → floor 3 | 6.54 m | [PC](round-45/pc-r45-stairs-pet-shop-upper-last.jpg) · [PC](round-45/pc-r45-stairs-pet-shop-upper-top.jpg) · [PC](round-45/pc-r45-stairs-pet-shop-floor3.jpg) |
| iPad | Floor 1 → floor 2 | 3.34 m | [iPad](round-45/ipad-r45-stairs-pet-shop-lower-last.jpg) · [iPad](round-45/ipad-r45-stairs-pet-shop-lower-top.jpg) · [iPad](round-45/ipad-r45-stairs-pet-shop-floor2.jpg) |
| iPad | Floor 2 → floor 3 | 6.54 m | [iPad](round-45/ipad-r45-stairs-pet-shop-upper-last.jpg) · [iPad](round-45/ipad-r45-stairs-pet-shop-upper-top.jpg) · [iPad](round-45/ipad-r45-stairs-pet-shop-floor3.jpg) |

## Confirmed new findings

Severity 1 is limited. Severity 2 affects a regular play action. Severity 3 blocks play or loses progress.

| ID | Kind | Severity | Where | What | Evidence |
| --- | --- | --- | --- | --- | --- |
| B01 | Scuff | 2 | Home pet yard · dog agility course (-12.60, -26.00) and duck splash tub (-12.85, -21.20) | The owner sees the pet using the dog agility course and duck splash tub. For the watcher, the same pet stays on the owner’s walking trail, separated by up to 2.92 m from the active pet. The shared play pose is missing. | [PC](round-45/pc-r45-yard-dog-pc-owner-0.jpg) · [iPad](round-45/ipad-r45-yard-dog-pc-watcher-0.jpg) · [PC](round-45/pc-r45-yard-dog-pc-owner-1.jpg) · [iPad](round-45/ipad-r45-yard-dog-pc-watcher-1.jpg) · [PC](round-45/pc-r45-yard-dog-pc-owner-2.jpg) · [iPad](round-45/ipad-r45-yard-dog-pc-watcher-2.jpg) · [Sideways iPhone](round-45/iphone-r45-yard-duck-iphone-owner-0.jpg) · [PC](round-45/pc-r45-yard-duck-iphone-watcher-0.jpg) · [Sideways iPhone](round-45/iphone-r45-yard-duck-iphone-owner-1.jpg) · [PC](round-45/pc-r45-yard-duck-iphone-watcher-1.jpg) · [Sideways iPhone](round-45/iphone-r45-yard-duck-iphone-owner-2.jpg) · [PC](round-45/pc-r45-yard-duck-iphone-watcher-2.jpg) · [Sideways iPhone](round-45/iphone-r45-yard-duck-detail-owner-0.jpg) · [PC](round-45/pc-r45-yard-duck-detail-watcher-0.jpg) · [Sideways iPhone](round-45/iphone-r45-yard-duck-detail-owner-1.jpg) · [PC](round-45/pc-r45-yard-duck-detail-watcher-1.jpg) |
| B02 | Scuff | 1 | Pet Shop atrium · floors 2 and 3, near (−3.64, 1.35) and (3.66, 1.55) | A friend arriving by the railing can see the owner’s dog in midair inside the open atrium. The watcher’s model is at storey height with no floor beneath it. | [iPad](round-45/ipad-r45-pet-shop-rail-watcher-pc-1.jpg) · [iPad](round-45/ipad-r45-pet-shop-rail-watcher-pc-2.jpg) · [PC](round-45/pc-r45-pet-shop-rail-watcher-iphone-1.jpg) · [PC](round-45/pc-r45-pet-shop-rail-watcher-iphone-2.jpg) · [Sideways iPhone](round-45/iphone-r45-pet-rail-via-friends-go-2.jpg) |
| A01 | Lag | 2 | Riding trail by the far woods (−202.90, −153.90) | Facing back toward town raises the winter-night phone view from 19,008 triangles and 15 draws to 884,513 triangles and 646 draws at the same spot. The attribution probe assigned 753,716 triangles to town geometry. The PC daylight replay also drew 881,151 triangles toward town. This is a separate trail hotspot in the same family as the older Duck Dock town-view finding. | [Sideways iPhone](round-45/iphone-perf-r45-trail-far-wood.jpg) · [Sideways iPhone](round-45/iphone-perf-r45-trail-far-wood-toward-town.jpg) · [Sideways iPhone](round-45/iphone-perf-r45-trail-far-wood-away-from-town.jpg) · [PC](round-45/pc-perf-r45-trail-far-wood-toward-town.jpg) · [PC](round-45/pc-perf-r45-trail-far-wood-away-from-town.jpg) |

## Suggested fix order

1. **B01.** In js/03-game.js, share a small active gear pose keyed by pet ID from gearStep, and have mpPetsTick use it until the play finishes. Recheck both the motion and the return to following.
2. **B02.** In js/03-game.js, check Pet Shop support in mpPetsTick before using the owner’s height on a trail point. Use psSupport in js/02-world.js to stay on the last reachable ledge when the next point is over the void.
3. **A01.** In js/02-world.js, start with the baked city geometry in buildCity and profile a far-distance representation for the trail camera. Preserve the town and tree silhouettes in paired day and winter-night images. Keep the near trail and rider in full detail.

## Self-review

- **B01.** Repeated the real Playtime action on clean saves with an outside watcher. Sampled during the live gear pose. The owner received the completion message.
- **B02.** Repeated on both upper floors with a clean peer trail and different watcher profiles. The remote dog was visible over the opening with no support at its assigned height. Reproduced after staging the owner beside the railing and having the watcher enter the area. An independent Friends Go replay reproduced it on 1 floors with the owner’s local pet on a solid floor.
- **A01.** Repeated the town-facing phone camera on a fresh save and measured the reverse view without moving. The report lists the actual draw count, active lights, shadow estimates and glow costs for both angles.

A broad farm-static cull from the pet yard was dropped from the finding count. Removing the farm meshes changed isolated visible pixels even with the near yard held fixed.
| Profile | Gear from the approach | Triangles removed | Changed pixels | Control and diagnostic |
| --- | --- | --- | --- | --- |
| PC · light | dog | 26,174 | 2,509 | [Normal](round-45/pc-r45-yard-dog-farm-normal.png) · [Farm static hidden](round-45/pc-r45-yard-dog-farm-farm-holdout.png) |
| PC · light | duck | 26,054 | 2,412 | [Normal](round-45/pc-r45-yard-duck-farm-normal.png) · [Farm static hidden](round-45/pc-r45-yard-duck-farm-farm-holdout.png) |
| Sideways iPhone · dark | dog | 26,174 | 647 | [Normal](round-45/iphone-r45-yard-dog-farm-normal.png) · [Farm static hidden](round-45/iphone-r45-yard-dog-farm-farm-holdout.png) |
| Sideways iPhone · dark | duck | 26,174 | 710 | [Normal](round-45/iphone-r45-yard-duck-farm-normal.png) · [Farm static hidden](round-45/iphone-r45-yard-duck-farm-farm-holdout.png) |

## Lag and geometry

Each FPS window counted rendered requestAnimationFrame callbacks for at least 5 seconds. Chromium used SwiftShader at pixel ratio 1 on a shared host. Triangles and draws below come from the ranked main-camera frame. Textures are the renderer’s loaded count. Recording and game clients shared four CPU cores during the timing pass, so device-sized FPS should be read as a software-renderer measurement. The sample frame counts show where a repeat on hardware would be most informative. Lights, shadow casters and transparent effects are listed for each view.

| View | Profile | FPS | Sample seconds | Frames | Triangles | Draws | Textures | Evidence |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Pet Shop main-floor stair and shelves | PC | 0.38 | 7.98 | 3 | 17,380 | 11 | 28 | [View](round-45/pc-perf-r45-pet-shop-food.jpg) |
| Pets Floor2 Capys | PC | 0.27 | 7.28 | 2 | 57,628 | 134 | 28 | [View](round-45/pc-perf-r45-pets-floor2-capys.jpg) |
| Pets Floor3 Bear | PC | 0.57 | 5.27 | 3 | 51,396 | 72 | 29 | [View](round-45/pc-perf-r45-pets-floor3-bear.jpg) |
| Yard Dog Profile | PC | 0.28 | 10.73 | 3 | 125,852 | 73 | 30 | [View](round-45/pc-perf-r45-yard-dog-profile.jpg) |
| Yard Dog Profile | Sideways iPhone | 1.3 | 5.37 | 7 | 131,950 | 85 | 31 | [View](round-45/iphone-perf-r45-yard-dog-profile.jpg) |
| Yard Duck Profile | PC | 0.3 | 10.02 | 3 | 127,532 | 86 | 32 | [View](round-45/pc-perf-r45-yard-duck-profile.jpg) |
| Bakery Counter Trays | PC | 0.59 | 5.12 | 3 | 4,632 | 31 | 35 | [View](round-45/pc-perf-r45-bakery-counter-trays.jpg) |
| Cafe Tables | PC | 0.5 | 6.03 | 3 | 9,752 | 54 | 38 | [View](round-45/pc-perf-r45-cafe-tables.jpg) |
| Icecream Glass Tubs | PC | 1.01 | 5.95 | 6 | 4,172 | 29 | 41 | [View](round-45/pc-perf-r45-icecream-glass-tubs.jpg) |
| Market East Aisle | PC | 1.13 | 6.18 | 7 | 9,030 | 23 | 43 | [View](round-45/pc-perf-r45-market-east-aisle.jpg) |
| Central crossing, south view | PC | 0.14 | 14.27 | 2 | 242,136 | 234 | 51 | [View](round-45/pc-perf-r45-cafe-row-street.jpg) |
| Stables Yard | PC | 0.14 | 13.85 | 2 | 62,724 | 294 | 52 | [View](round-45/pc-perf-r45-stables-yard.jpg) |
| Stables Stall Row | PC | 0.14 | 14.12 | 2 | 56,876 | 118 | 52 | [View](round-45/pc-perf-r45-stables-stall-row.jpg) |
| Trail West | PC | 1.12 | 5.35 | 6 | 43,348 | 21 | 52 | [View](round-45/pc-perf-r45-trail-west.jpg) |
| Club Table | PC | 0.43 | 6.90 | 3 | 37,812 | 385 | 68 | [View](round-45/pc-perf-r45-club-table.jpg) |
| Club Darts | PC | 0.71 | 5.62 | 4 | 2,400 | 22 | 68 | [View](round-45/pc-perf-r45-club-darts.jpg) |
| Pet Shop Birds | iPad | 1.18 | 5.92 | 7 | 26,246 | 54 | 30 | [View](round-45/ipad-perf-r45-pet-shop-birds.jpg) |
| Pets Floor2 Ducks | iPad | 0.55 | 5.50 | 3 | 31,596 | 109 | 30 | [View](round-45/ipad-perf-r45-pets-floor2-ducks.jpg) |
| Pets Floor3 Monkey | iPad | 0.49 | 6.15 | 3 | 40,482 | 63 | 30 | [View](round-45/ipad-perf-r45-pets-floor3-monkey.jpg) |
| Bakery Display Shelves | iPad | 1.04 | 5.75 | 6 | 5,030 | 14 | 32 | [View](round-45/ipad-perf-r45-bakery-display-shelves.jpg) |
| Market Freezer Low | iPad | 1.34 | 5.22 | 7 | 800 | 14 | 33 | [View](round-45/ipad-perf-r45-market-freezer-low.jpg) |
| Farm Paddock Fence | iPad | 0.34 | 5.97 | 2 | 93,172 | 425 | 34 | [View](round-45/ipad-perf-r45-farm-paddock-fence.jpg) |
| Pet Shop Entrance | Sideways iPhone | 0.78 | 5.10 | 4 | 78,880 | 343 | 30 | [View](round-45/iphone-perf-r45-pet-shop-entrance.jpg) |
| Icecream Booth | Sideways iPhone | 5.36 | 5.03 | 27 | 4,624 | 16 | 32 | [View](round-45/iphone-perf-r45-icecream-booth.jpg) |
| Cafe Counter Plates | Sideways iPhone | 5.4 | 5.18 | 28 | 6,468 | 30 | 35 | [View](round-45/iphone-perf-r45-cafe-counter-plates.jpg) |
| Market Rear Price | Sideways iPhone | 2.88 | 5.22 | 15 | 32,374 | 14 | 37 | [View](round-45/iphone-perf-r45-market-rear-price.jpg) |
| Stables Yard To Trail | Sideways iPhone | 2.57 | 5.07 | 13 | 62,104 | 54 | 37 | [View](round-45/iphone-perf-r45-stables-yard-to-trail.jpg) |
| Trail Far Wood | Sideways iPhone | 0.48 | 6.27 | 3 | 887,499 | 653 | 81 | [View](round-45/iphone-perf-r45-trail-far-wood.jpg) |
| Home Dance Active | Sideways iPhone | 2.68 | 5.23 | 14 | 8,640 | 107 | 122 | [View](round-45/iphone-perf-r39-home-dance-active.jpg) |
| Trail Far Wood Toward Town | Sideways iPhone | 0.15 | 13.60 | 2 | 884,513 | 646 | 75 | [View](round-45/iphone-perf-r45-trail-far-wood-toward-town.jpg) |
| Trail Far Wood Toward Town | PC | 0.44 | 6.88 | 3 | 881,151 | 675 | 72 | [View](round-45/pc-perf-r45-trail-far-wood-toward-town.jpg) |
| Trail Far Wood Away From Town | Sideways iPhone | 5.49 | 5.10 | 28 | 19,008 | 15 | 75 | [View](round-45/iphone-perf-r45-trail-far-wood-away-from-town.jpg) |
| Trail Far Wood Away From Town | PC | 2.66 | 5.27 | 14 | 11,868 | 13 | 72 | [View](round-45/pc-perf-r45-trail-far-wood-away-from-town.jpg) |

The largest camera sample was **Trail Far Wood** on Sideways iPhone, with **887,499 triangles and 653 draws**. [Heaviest view](round-45/iphone-perf-r45-trail-far-wood.jpg)

The three slowest software-rendered samples were Central crossing, south view (PC, 0.14 FPS), Stables Yard (PC, 0.14 FPS), Stables Stall Row (PC, 0.14 FPS). The figures reflect this shared SwiftShader host and are useful alongside the draw counts.

### Geometry candidates

- **Pet Shop.** Start with the small trim on the atrium and floors and the caps of tiny food containers. Keep the rounded cheeks and large ears of animals kids can approach. A lower section behind a solid floor is a good candidate for a separate visibility test.
- **Pet yard.** Separate the equipment footprints so a tub behind the camera can be skipped. Remove buried supports and covered faces under the dog ramps. At close range keep the silhouettes of hoops, water, and ramp edges.
- **Café row and Market.** Individual cups, shelf stock and the rounded edges behind opaque counter bases are first candidates for fewer segments and hidden-face removal. Keep the front-facing pastry rings and the transparent cases. Baking compatible copies by aisle can help draw calls while keeping bounds for culling.
- **Stables and trail.** Separate the nearby stall row from the distant props and instance runs. Try fewer sides on small roof pegs and far posts and remove interiors of overlapping components. Keep the horses, rails, and treetop silhouettes at their usual approach distances.
- **Club.** Compare short trim, back faces of the booth base and small tabletop round parts first. Keep the silhouettes and shadow of the lamps and the dartboard scoring boundaries.

### Ten largest meshes submitted in each view

Copy counts match submitted geometry and include instancing. Shadow-caster triangles are an estimate from the main frustum. The ranking lists main-camera submissions.

<details>
<summary>Pet Shop main-floor stair and shelves · PC · 17,380 triangles</summary>

View `pets` (-3.85, 1.10) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 28,882 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-45/pc-perf-r45-pet-shop-food.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / packBuild, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 11,756 | 1 | 11,756 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / packBuild, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 5,412 | 1 | 5,412 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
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
<summary>Pets Floor2 Capys · PC · 57,628 triangles</summary>

View `pets` (-4.90, -1.70) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 29,062 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-45/pc-perf-r45-pets-floor2-capys.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / packBuild, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 17,122 | 1 | 17,122 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / packBuild, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 7,980 | 1 | 7,980 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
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
<summary>Pets Floor3 Bear · PC · 51,396 triangles</summary>

View `pets` (-3.86, -1.16) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 29,052 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-45/pc-perf-r45-pets-floor3-bear.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / packBuild, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 19,730 | 1 | 19,730 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / packBuild, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 8,816 | 1 | 8,816 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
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
<summary>Yard Dog Profile · PC · 125,852 triangles</summary>

View `city` (-104.00, -24.40) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 37,986 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-45/pc-perf-r45-yard-dog-profile.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 17,810 | 1 | 17,810 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 14,194 | 1 | 14,194 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 14,194 | 1 | 14,194 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,948 | 1 | 5,948 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 5,134 | 1 | 5,134 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildCity, batch 42 · baked mesh | 98.41 × 20.52 × 52.77 | 4,070 | 1 | 4,070 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Yard Dog Profile · Sideways iPhone · 131,950 triangles</summary>

View `city` (-104.00, -24.40) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 38,154 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-45/iphone-perf-r45-yard-dog-profile.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 17,810 | 1 | 17,810 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 14,194 | 1 | 14,194 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 14,194 | 1 | 14,194 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,948 | 1 | 5,948 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 5,134 | 1 | 5,134 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Yard Duck Profile · PC · 127,532 triangles</summary>

View `city` (-104.25, -19.60) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 38,490 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-45/pc-perf-r45-yard-duck-profile.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 17,810 | 1 | 17,810 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 14,194 | 1 | 14,194 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 14,194 | 1 | 14,194 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,948 | 1 | 5,948 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 5,134 | 1 | 5,134 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildCity, batch 42 · baked mesh | 98.41 × 20.52 × 52.77 | 4,070 | 1 | 4,070 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Bakery Counter Trays · PC · 4,632 triangles</summary>

View `bakery` (-0.12, -1.77) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 4,256 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-45/pc-perf-r45-bakery-counter-trays.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBakery, batch 1 · baked mesh | 11.35 × 1.80 × 6.70 | 1,848 | 1 | 1,848 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBakery, batch 1 · baked mesh outline | 11.41 × 1.86 × 6.76 | 720 | 1 | 720 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | Mrs. Crumb / buildActors · baked mesh | 0.62 × 0.51 × 0.70 | 408 | 1 | 408 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Mrs. Crumb / buildActors · baked mesh outline | 0.68 × 0.57 × 0.75 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBakery, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Mrs. Crumb / buildActors · baked mesh outline | 0.63 × 0.56 × 0.61 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Mrs. Crumb / buildActors · baked mesh | 0.60 × 0.54 × 0.58 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBakery, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Cafe Tables · PC · 9,752 triangles</summary>

View `cafe` (-2.14, 0.88) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 7,954 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-45/pc-perf-r45-cafe-tables.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCafe, batch 1 · baked mesh | 11.56 × 3.30 × 8.52 | 3,972 | 1 | 3,972 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildCafe, batch 1 · baked mesh outline | 11.66 × 2.80 × 8.59 | 3,188 | 1 | 3,188 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildCafe, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCafe, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCafe scene group · baked mesh | 0.64 × 0.81 × 0.55 | 192 | 1 | 192 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildCafe scene group · baked mesh | 0.60 × 0.51 × 0.54 | 156 | 2 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Mr. Mocha / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 156 | 2 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildCafe scene group · baked mesh outline | 0.70 × 0.87 × 0.60 | 96 | 1 | 96 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Icecream Glass Tubs · PC · 4,172 triangles</summary>

View `icecream` (1.54, -1.65) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 3,298 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-45/pc-perf-r45-icecream-glass-tubs.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildIceCream, batch 1 · baked mesh | 10.13 × 3.02 × 6.60 | 2,150 | 1 | 2,150 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildIceCream, batch 1 · baked mesh outline | 10.20 × 3.08 × 6.66 | 966 | 1 | 966 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildIceCream, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Mr. Sprinkles / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildIceCream, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Mr. Sprinkles / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Mr. Sprinkles / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |
| 10 | Mr. Sprinkles / buildActors · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Market East Aisle · PC · 9,030 triangles</summary>

View `market` (3.18, -0.21) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 19,844 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-45/pc-perf-r45-market-east-aisle.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMarket / shelfUnit, batch 1 · baked mesh | 13.80 × 2.05 × 7.35 | 4,700 | 1 | 4,700 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMarket / shelfUnit, batch 1 · baked mesh outline | 13.86 × 2.11 × 7.41 | 2,792 | 1 | 2,792 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | Mr. Bun / buildActors · baked mesh | 0.62 × 0.73 × 0.54 | 408 | 1 | 408 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildMarket / shelfUnit, batch 0 · baked mesh | 14.60 × 3.40 × 10.60 | 392 | 1 | 392 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Mr. Bun / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildMarket / shelfUnit, batch 0 · baked mesh outline | 14.07 × 2.60 × 10.09 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Mr. Bun / buildActors · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |
| 8 | Mr. Bun / buildActors · baked mesh outline | 0.50 × 0.70 × 0.33 | 24 | 1 | 24 | Already low polygon. |
| 9 | Mr. Bun / buildActors · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |
| 10 | Mr. Bun / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 1 | 24 | Already low polygon. |

</details>

<details>
<summary>Central crossing, south view · PC · 242,136 triangles</summary>

View `city` (-10.55, 8.40) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 164,851 shadow-caster triangles. 18 transparent or glow meshes with 720 triangles. [Screenshot](round-45/pc-perf-r45-cafe-row-street.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,694 | 1 | 16,694 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 12,040 | 1 | 12,040 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 42.63 × 8.85 × 33.35 | 9,984 | 1 | 9,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 8,151 | 1 | 8,151 | Use fewer segments on far hill and tree silhouettes. |
| 9 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 8,151 | 1 | 8,151 | Use fewer segments on far hill and tree silhouettes. |
| 10 | buildCity, batch 0 · baked mesh outline | 32.67 × 8.75 × 33.40 | 7,676 | 1 | 7,676 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Stables Yard · PC · 62,724 triangles</summary>

View `city` (-113.00, -107.00) at 12:15. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 26,054 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-45/pc-perf-r45-stables-yard.jpg)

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
<summary>Stables Stall Row · PC · 56,876 triangles</summary>

View `city` (-116.58, -116.55) at 12:15. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 30,908 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-45/pc-perf-r45-stables-stall-row.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildFarm / static instance · baked mesh | 2.59 × 4.20 × 1.89 | 68 | 36 (36 instanced here) | 2,448 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildCity, world mesh · baked mesh | 0.64 × 0.18 × 0.44 | 1,680 | 1 | 1,680 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 1,644 | 1 | 1,644 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildCity, batch 1 · Sphere | 0.10 × 0.10 × 0.08 | 48 | 34 (34 instanced here) | 1,632 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 42 · baked mesh | 87.61 × 21.26 × 32.51 | 1,628 | 1 | 1,628 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Trail West · PC · 43,348 triangles</summary>

View `city` (-184.00, -113.90) at 12:15. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 5,194 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-45/pc-perf-r45-trail-west.jpg)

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
<summary>Club Table · PC · 37,812 triangles</summary>

View `mafia` (0.00, 2.10) at 12:15. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 12,524 shadow-caster triangles. 10 transparent or glow meshes with 66 triangles. [Screenshot](round-45/pc-perf-r45-club-table.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 5,012 | 1 | 5,012 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | mfBuildRooms / mfNpcs, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 4,520 | 1 | 4,520 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | 2,048 | 1 | 2,048 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | mfBuildRooms / mfNpcs, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | 432 | 1 | 432 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | mfNpcs regular · baked mesh | 0.64 × 0.81 × 0.55 | 404 | 1 | 404 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | mfBuildRooms / mfNpcs, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | mfBuildRooms / mfNpcs, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | mfBuildRooms / mfNpcs, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Club Darts · PC · 2,400 triangles</summary>

View `mafia` (8.80, -7.10) at 12:15. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 11,488 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-45/pc-perf-r45-club-darts.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 824 | 1 | 824 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | mfBuildRooms / mfNpcs, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 728 | 1 | 728 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | mfBuildRooms / mfNpcs, batch 0 · Cylinder outline | 0.56 × 0.07 × 0.56 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | mfBuildRooms / mfNpcs, batch 0 · Cylinder outline | 0.56 × 0.07 × 0.56 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | mfBuildRooms / mfNpcs, batch 0 · Cylinder | 0.54 × 0.05 × 0.54 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | mfBuildRooms / mfNpcs, batch 0 · Cylinder | 0.54 × 0.05 × 0.54 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | mfBuildRooms / mfNpcs, batch 0 · Circle | 0.50 × 0.50 × 0.00 | 40 | 2 | 40 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | mfBuildRooms / mfNpcs, batch 0 · Circle | 0.50 × 0.50 × 0.00 | 40 | 2 | 40 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Pet Shop Birds · iPad · 26,246 triangles</summary>

View `pets` (2.52, -2.10) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 28,742 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-45/ipad-perf-r45-pet-shop-birds.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / packBuild, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 16,718 | 1 | 16,718 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / packBuild, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 7,704 | 1 | 7,704 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop / packBuild, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 828 | 1 | 828 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPetShop / packBuild, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 396 | 1 | 396 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 10 | cat / buildActors · Cone outline | 0.19 × 0.18 × 0.19 | 12 | 4 | 12 | Already low polygon. |

</details>

<details>
<summary>Pets Floor2 Ducks · iPad · 31,596 triangles</summary>

View `pets` (4.67, -1.56) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 29,050 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-45/ipad-perf-r45-pets-floor2-ducks.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / packBuild, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 17,850 | 1 | 17,850 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / packBuild, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 8,336 | 1 | 8,336 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop / packBuild, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 1,284 | 1 | 1,284 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPetShop / packBuild, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 648 | 1 | 648 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | duck / buildActors · Sphere outline | 0.30 × 0.30 × 0.29 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | duck / buildActors · Sphere outline | 0.40 × 0.40 × 0.39 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | duck / buildActors · Sphere outline | 0.30 × 0.30 × 0.29 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | duck / buildActors · Sphere outline | 0.40 × 0.40 × 0.39 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | duck / buildActors · Sphere | 0.24 × 0.24 × 0.23 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | duck / buildActors · Sphere | 0.34 × 0.34 × 0.33 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Pets Floor3 Monkey · iPad · 40,482 triangles</summary>

View `pets` (-4.42, 3.13) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 28,730 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-45/ipad-perf-r45-pets-floor3-monkey.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / packBuild, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 11,756 | 1 | 11,756 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / packBuild, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 5,412 | 1 | 5,412 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | monkey / buildActors · baked mesh outline | 0.11 × 0.58 × 0.37 | 1,152 | 1 | 1,152 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | monkey / buildActors · baked mesh | 0.09 × 0.56 × 0.36 | 1,152 | 1 | 1,152 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | monkey / buildActors · Sphere outline | 0.11 × 0.11 × 0.11 | 520 | 2 | 520 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | monkey / buildActors · Sphere outline | 0.11 × 0.11 × 0.11 | 520 | 2 | 520 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | monkey / buildActors · Sphere outline | 0.14 × 0.14 × 0.14 | 520 | 1 | 520 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | monkey / buildActors · Sphere outline | 0.29 × 0.29 × 0.29 | 520 | 1 | 520 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | monkey / buildActors · Sphere outline | 0.11 × 0.11 × 0.11 | 520 | 2 | 520 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | monkey / buildActors · Sphere outline | 0.11 × 0.11 × 0.11 | 520 | 2 | 520 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Bakery Display Shelves · iPad · 5,030 triangles</summary>

View `bakery` (-3.56, -0.88) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 3,600 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-45/ipad-perf-r45-bakery-display-shelves.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBakery, batch 1 · baked mesh | 11.35 × 1.80 × 6.70 | 2,844 | 1 | 2,844 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBakery, batch 1 · baked mesh outline | 11.41 × 1.86 × 6.76 | 1,716 | 1 | 1,716 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBakery, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildBakery, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Market Freezer Low · iPad · 800 triangles</summary>

View `market` (3.65, 1.78) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 19,468 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-45/ipad-perf-r45-market-freezer-low.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMarket / shelfUnit, batch 0 · baked mesh | 14.60 × 3.40 × 10.60 | 392 | 1 | 392 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildMarket / shelfUnit, batch 0 · baked mesh outline | 14.07 × 2.60 × 10.09 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildMarket / shelfUnit, batch 1 · baked mesh outline | 13.86 × 2.11 × 7.41 | 24 | 1 | 24 | Already low polygon. |
| 6 | buildMarket / shelfUnit, batch 1 · baked mesh | 13.80 × 2.05 × 7.35 | 24 | 1 | 24 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Farm Paddock Fence · iPad · 93,172 triangles</summary>

View `city` (-109.70, -105.65) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 39,460 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-45/ipad-perf-r45-farm-paddock-fence.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 10,960 | 1 | 10,960 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 3 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 5 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,504 | 1 | 5,504 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 3,294 | 1 | 3,294 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildFarm / static instance · baked mesh | 2.59 × 4.20 × 1.89 | 68 | 36 (36 instanced here) | 2,448 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |

</details>

<details>
<summary>Pet Shop Entrance · Sideways iPhone · 78,880 triangles</summary>

View `pets` (0.00, 3.80) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 28,768 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-45/iphone-perf-r45-pet-shop-entrance.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / packBuild, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 23,796 | 1 | 23,796 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / packBuild, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 9,052 | 1 | 9,052 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop / packBuild, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 1,608 | 1 | 1,608 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop / packBuild, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 984 | 1 | 984 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Icecream Booth · Sideways iPhone · 4,624 triangles</summary>

View `icecream` (-1.65, 1.25) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 3,190 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-45/iphone-perf-r45-icecream-booth.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildIceCream, batch 1 · baked mesh | 10.13 × 3.02 × 6.60 | 2,522 | 1 | 2,522 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildIceCream, batch 1 · baked mesh outline | 10.20 × 3.08 × 6.66 | 1,338 | 1 | 1,338 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildIceCream, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildIceCream, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Cafe Counter Plates · Sideways iPhone · 6,468 triangles</summary>

View `cafe` (1.48, -1.87) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 7,198 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-45/iphone-perf-r45-cafe-counter-plates.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCafe, batch 1 · baked mesh | 11.56 × 3.30 × 8.52 | 2,858 | 1 | 2,858 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildCafe, batch 1 · baked mesh outline | 11.66 × 2.80 × 8.59 | 2,194 | 1 | 2,194 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildCafe, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCafe, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Mr. Mocha / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Mr. Mocha / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Mr. Mocha / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |
| 10 | Mr. Mocha / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Market Rear Price · Sideways iPhone · 32,374 triangles</summary>

View `market` (0.24, -2.83) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 19,340 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-45/iphone-perf-r45-market-rear-price.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMarket / shelfUnit, batch 1 · baked mesh | 13.80 × 2.05 × 7.35 | 19,232 | 1 | 19,232 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMarket / shelfUnit, batch 1 · baked mesh outline | 13.86 × 2.11 × 7.41 | 12,504 | 1 | 12,504 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMarket / shelfUnit, batch 0 · baked mesh | 14.60 × 3.40 × 10.60 | 392 | 1 | 392 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildMarket / shelfUnit, batch 0 · baked mesh outline | 14.07 × 2.60 × 10.09 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Stables Yard To Trail · Sideways iPhone · 62,104 triangles</summary>

View `city` (-129.64, -121.15) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 29,240 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-45/iphone-perf-r45-stables-yard-to-trail.jpg)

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
<summary>Trail Far Wood · Sideways iPhone · 887,499 triangles</summary>

View `city` (-202.90, -153.90) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 403,767 shadow-caster triangles. 25 transparent or glow meshes with 1,738 triangles. [Screenshot](round-45/iphone-perf-r45-trail-far-wood.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 20,810 | 1 | 20,810 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 20,810 | 1 | 20,810 | Use fewer segments on far hill and tree silhouettes. |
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
<summary>Home Dance Active · Sideways iPhone · 8,640 triangles</summary>

View `home` (0.00, 1.48) at 22:07. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. Estimated 3,354 shadow-caster triangles. 7 transparent or glow meshes with 388 triangles. [Screenshot](round-45/iphone-perf-r39-home-dance-active.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | scene builder, batch 2 · baked mesh | 17.84 × 5.86 × 10.12 | 1,608 | 1 | 1,608 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | scene builder, batch 2 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,344 | 1 | 1,344 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | discoball / buildFurn · Sphere outline | 0.79 × 0.79 × 0.78 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | discoball / buildFurn · Sphere | 0.76 × 0.76 × 0.75 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | dance avatar · baked mesh | 0.64 × 0.81 × 0.55 | 416 | 2 | 416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Watcher / peer avatar · baked mesh | 0.64 × 0.81 × 0.55 | 416 | 2 | 416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Watcher / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Watcher / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Trail Far Wood Toward Town · Sideways iPhone · 884,513 triangles</summary>

View `city` (-202.90, -153.90) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 401,929 shadow-caster triangles. 25 transparent or glow meshes with 1,738 triangles. [Screenshot](round-45/iphone-perf-r45-trail-far-wood-toward-town.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 20,810 | 1 | 20,810 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 20,810 | 1 | 20,810 | Use fewer segments on far hill and tree silhouettes. |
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
<summary>Trail Far Wood Toward Town · PC · 881,151 triangles</summary>

View `city` (-202.90, -153.90) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 403,729 shadow-caster triangles. 21 transparent or glow meshes with 856 triangles. [Screenshot](round-45/pc-perf-r45-trail-far-wood-toward-town.jpg)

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
<summary>Trail Far Wood Away From Town · Sideways iPhone · 19,008 triangles</summary>

View `city` (-202.90, -153.90) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 72 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-45/iphone-perf-r45-trail-far-wood-away-from-town.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCity, batch 1 · Sphere | 0.10 × 0.10 × 0.08 | 48 | 34 (34 instanced here) | 1,632 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 42 · baked mesh | 38.19 × 11.67 × 28.64 | 814 | 1 | 814 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 256 | 1 | 256 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Trail Far Wood Away From Town · PC · 11,868 triangles</summary>

View `city` (-202.90, -153.90) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 72 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-45/pc-perf-r45-trail-far-wood-away-from-town.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 3,801 | 1 | 3,801 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 3,801 | 1 | 3,801 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, world mesh · baked mesh | 0.64 × 0.18 × 0.44 | 1,680 | 1 | 1,680 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCity, batch 1 · Sphere | 0.10 × 0.10 × 0.08 | 48 | 34 (34 instanced here) | 1,632 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 256 | 1 | 256 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

## Photographer’s patrol

53 day views and 53 winter-night views. The patrol uses the PC profile. Touch action and watcher screenshots are linked in the playtest sections.

| View | Day | Night |
| --- | --- | --- |
| Bakery Ceiling | [Day](round-45/pc-r45-walk-bakery-ceiling-day.jpg) | [Night](round-45/pc-r45-walk-bakery-ceiling-night.jpg) |
| Bakery Counter Trays | [Day](round-45/pc-r45-walk-bakery-counter-trays-day.jpg) | [Night](round-45/pc-r45-walk-bakery-counter-trays-night.jpg) |
| Bakery Display Shelves | [Day](round-45/pc-r45-walk-bakery-display-shelves-day.jpg) | [Night](round-45/pc-r45-walk-bakery-display-shelves-night.jpg) |
| Bakery Entrance | [Day](round-45/pc-r45-walk-bakery-entrance-day.jpg) | [Night](round-45/pc-r45-walk-bakery-entrance-night.jpg) |
| Cafe Ceiling | [Day](round-45/pc-r45-walk-cafe-ceiling-day.jpg) | [Night](round-45/pc-r45-walk-cafe-ceiling-night.jpg) |
| Cafe Counter Plates | [Day](round-45/pc-r45-walk-cafe-counter-plates-day.jpg) | [Night](round-45/pc-r45-walk-cafe-counter-plates-night.jpg) |
| Cafe Entry | [Day](round-45/pc-r45-walk-cafe-entry-day.jpg) | [Night](round-45/pc-r45-walk-cafe-entry-night.jpg) |
| Central crossing, south view | [Day](round-45/pc-r45-walk-cafe-row-street-day.jpg) | [Night](round-45/pc-r45-walk-cafe-row-street-night.jpg) |
| Cafe Tables | [Day](round-45/pc-r45-walk-cafe-tables-day.jpg) | [Night](round-45/pc-r45-walk-cafe-tables-night.jpg) |
| Cafettiere Angle | [Day](round-45/pc-r45-walk-cafettiere-angle-day.jpg) | [Night](round-45/pc-r45-walk-cafettiere-angle-night.jpg) |
| Farm Paddock Fence | [Day](round-45/pc-r45-walk-farm-paddock-fence-day.jpg) | [Night](round-45/pc-r45-walk-farm-paddock-fence-night.jpg) |
| Farm Riding Gate | [Day](round-45/pc-r45-walk-farm-riding-gate-day.jpg) | [Night](round-45/pc-r45-walk-farm-riding-gate-night.jpg) |
| Icecream Booth | [Day](round-45/pc-r45-walk-icecream-booth-day.jpg) | [Night](round-45/pc-r45-walk-icecream-booth-night.jpg) |
| Icecream Ceiling | [Day](round-45/pc-r45-walk-icecream-ceiling-day.jpg) | [Night](round-45/pc-r45-walk-icecream-ceiling-night.jpg) |
| Icecream Entrance | [Day](round-45/pc-r45-walk-icecream-entrance-day.jpg) | [Night](round-45/pc-r45-walk-icecream-entrance-night.jpg) |
| Icecream Glass Tubs | [Day](round-45/pc-r45-walk-icecream-glass-tubs-day.jpg) | [Night](round-45/pc-r45-walk-icecream-glass-tubs-night.jpg) |
| Market Centre | [Day](round-45/pc-r45-walk-market-centre-day.jpg) | [Night](round-45/pc-r45-walk-market-centre-night.jpg) |
| Market Counter Back | [Day](round-45/pc-r45-walk-market-counter-back-day.jpg) | [Night](round-45/pc-r45-walk-market-counter-back-night.jpg) |
| Market East Aisle | [Day](round-45/pc-r45-walk-market-east-aisle-day.jpg) | [Night](round-45/pc-r45-walk-market-east-aisle-night.jpg) |
| Market Exit Up | [Day](round-45/pc-r45-walk-market-exit-up-day.jpg) | [Night](round-45/pc-r45-walk-market-exit-up-night.jpg) |
| Market Freezer Low | [Day](round-45/pc-r45-walk-market-freezer-low-day.jpg) | [Night](round-45/pc-r45-walk-market-freezer-low-night.jpg) |
| Market Rear Price | [Day](round-45/pc-r45-walk-market-rear-price-day.jpg) | [Night](round-45/pc-r45-walk-market-rear-price-night.jpg) |
| Market West Produce | [Day](round-45/pc-r45-walk-market-west-produce-day.jpg) | [Night](round-45/pc-r45-walk-market-west-produce-night.jpg) |
| Pet Shop Birds | [Day](round-45/pc-r45-walk-pet-shop-birds-day.jpg) | [Night](round-45/pc-r45-walk-pet-shop-birds-night.jpg) |
| Pet Shop Dogs | [Day](round-45/pc-r45-walk-pet-shop-dogs-day.jpg) | [Night](round-45/pc-r45-walk-pet-shop-dogs-night.jpg) |
| Pet Shop Entrance | [Day](round-45/pc-r45-walk-pet-shop-entrance-day.jpg) | [Night](round-45/pc-r45-walk-pet-shop-entrance-night.jpg) |
| Pet Shop Floor2 | [Day](round-45/pc-r45-walk-pet-shop-floor2-day.jpg) | [Night](round-45/pc-r45-walk-pet-shop-floor2-night.jpg) |
| Pet Shop Floor3 | [Day](round-45/pc-r45-walk-pet-shop-floor3-day.jpg) | [Night](round-45/pc-r45-walk-pet-shop-floor3-night.jpg) |
| Pet Shop main-floor stair and shelves | [Day](round-45/pc-r45-walk-pet-shop-food-day.jpg) | [Night](round-45/pc-r45-walk-pet-shop-food-night.jpg) |
| Pet Shop Mice | [Day](round-45/pc-r45-walk-pet-shop-mice-day.jpg) | [Night](round-45/pc-r45-walk-pet-shop-mice-night.jpg) |
| Pet Shop Stair | [Day](round-45/pc-r45-walk-pet-shop-stair-day.jpg) | [Night](round-45/pc-r45-walk-pet-shop-stair-night.jpg) |
| Pets East Register | [Day](round-45/pc-r45-walk-pets-east-register-day.jpg) | [Night](round-45/pc-r45-walk-pets-east-register-night.jpg) |
| Pets Floor2 Capys | [Day](round-45/pc-r45-walk-pets-floor2-capys-day.jpg) | [Night](round-45/pc-r45-walk-pets-floor2-capys-night.jpg) |
| Pets Floor2 Ducks | [Day](round-45/pc-r45-walk-pets-floor2-ducks-day.jpg) | [Night](round-45/pc-r45-walk-pets-floor2-ducks-night.jpg) |
| Pets Floor2 Owl | [Day](round-45/pc-r45-walk-pets-floor2-owl-day.jpg) | [Night](round-45/pc-r45-walk-pets-floor2-owl-night.jpg) |
| Pets Floor2 Railing | [Day](round-45/pc-r45-walk-pets-floor2-railing-day.jpg) | [Night](round-45/pc-r45-walk-pets-floor2-railing-night.jpg) |
| Pets Floor3 Bear | [Day](round-45/pc-r45-walk-pets-floor3-bear-day.jpg) | [Night](round-45/pc-r45-walk-pets-floor3-bear-night.jpg) |
| Pets Floor3 Ceiling | [Day](round-45/pc-r45-walk-pets-floor3-ceiling-day.jpg) | [Night](round-45/pc-r45-walk-pets-floor3-ceiling-night.jpg) |
| Pets Floor3 Monkey | [Day](round-45/pc-r45-walk-pets-floor3-monkey-day.jpg) | [Night](round-45/pc-r45-walk-pets-floor3-monkey-night.jpg) |
| Pets Floor3 Seal | [Day](round-45/pc-r45-walk-pets-floor3-seal-day.jpg) | [Night](round-45/pc-r45-walk-pets-floor3-seal-night.jpg) |
| Pets West Hill | [Day](round-45/pc-r45-walk-pets-west-hill-day.jpg) | [Night](round-45/pc-r45-walk-pets-west-hill-night.jpg) |
| Stables Foal | [Day](round-45/pc-r45-walk-stables-foal-day.jpg) | [Night](round-45/pc-r45-walk-stables-foal-night.jpg) |
| Stables Night Eaves | [Day](round-45/pc-r45-walk-stables-night-eaves-day.jpg) | [Night](round-45/pc-r45-walk-stables-night-eaves-night.jpg) |
| Stables Stall Row | [Day](round-45/pc-r45-walk-stables-stall-row-day.jpg) | [Night](round-45/pc-r45-walk-stables-stall-row-night.jpg) |
| Stables Yard | [Day](round-45/pc-r45-walk-stables-yard-day.jpg) | [Night](round-45/pc-r45-walk-stables-yard-night.jpg) |
| Stables Yard To Trail | [Day](round-45/pc-r45-walk-stables-yard-to-trail-day.jpg) | [Night](round-45/pc-r45-walk-stables-yard-to-trail-night.jpg) |
| Trail Far Wood | [Day](round-45/pc-r45-walk-trail-far-wood-day.jpg) | [Night](round-45/pc-r45-walk-trail-far-wood-night.jpg) |
| Trail South | [Day](round-45/pc-r45-walk-trail-south-day.jpg) | [Night](round-45/pc-r45-walk-trail-south-night.jpg) |
| Trail West | [Day](round-45/pc-r45-walk-trail-west-day.jpg) | [Night](round-45/pc-r45-walk-trail-west-night.jpg) |
| Yard Back Fence | [Day](round-45/pc-r45-walk-yard-back-fence-day.jpg) | [Night](round-45/pc-r45-walk-yard-back-fence-night.jpg) |
| Yard Entry | [Day](round-45/pc-r45-walk-yard-entry-day.jpg) | [Night](round-45/pc-r45-walk-yard-entry-night.jpg) |
| Yard Gear Side | [Day](round-45/pc-r45-walk-yard-gear-side-day.jpg) | [Night](round-45/pc-r45-walk-yard-gear-side-night.jpg) |
| Yard Splash Tub | [Day](round-45/pc-r45-walk-yard-splash-tub-day.jpg) | [Night](round-45/pc-r45-walk-yard-splash-tub-night.jpg) |
