# Cozy Town bug hunt · Round 24

Tested **2026120601** from `claude/hunt-fixes`, with the game changes at [`225d582`](https://github.com/cute-games/cozy-town/commit/225d582af0a42a6353f1714b6a70f9e360add199) in [PR 97](https://github.com/cute-games/cozy-town/pull/97). The fetched branch started at `fb3d59b`, which added only hunt bookkeeping after that revision. The game ran from a detached checkout over Python HTTP in Playwright Chromium. Profiles were PC **1366×768**, iPad **1180×820** touch and landscape iPhone **844×390** touch, in light and dark themes with winter daylight and night sessions.

Six independent game profiles shared a local relay. Position and clock controls prepared the scenarios. In-game input drove play. The upgrade recheck opened the targeted plaque with the game’s `useTarget` helper, then tapped the purchase. Severity **1** means low impact or visual, **2** disrupts play or gives a wrong outcome with a workaround, and **3** blocks core play or causes lasting loss.

## Rechecks

| Earlier item | Result | What I checked | Evidence |
| --- | --- | --- | --- |
| R22 C03 · Pet Shop Friends → Go | Pass | The arriving friend stood at **3.34 m** and **6.54 m** on floors 2 and 3. Floor 1 stayed at ground height. Both upstairs checks found the target friend on the same floor. | [Floor 2](round-24/pc-r24-friends-go-2-result.jpg), [Floor 3](round-24/pc-r24-friends-go-3-result.jpg), [Ground-floor control](round-24/pc-r24-friends-go-1-result.jpg) |
| R22 A01 · Claw capsules after Done | Pass | Two prize sessions ended with **Done**. The opened capsule and caught model detached, and sampled geometry and material disposal events fired in both sessions. | [First Done](round-24/iphone-r22-Player24-claw-freed-2.jpg), [Second Done](round-24/iphone-r22-Player24-claw-freed-5.jpg) |
| R19 C03 · Empty sand patch | Pass | The empty centre was walkable from two directions. A built castle blocked it. The wave reset opened the centre again. | [First crossing](round-24/pc-sand22-empty-block-1.jpg), [Second crossing](round-24/pc-sand22-empty-block-2.jpg), [Built](round-24/pc-sand22-built-block.jpg), [Reset](round-24/pc-sand22-reset-block.jpg) |
| R22 B02 · Second-floor card wording | Pass | It says that anything standing where the stairs go is put in **My stuff**. The test chair appeared there after purchase. | [New copy](round-24/pc-r24-house-upgrade-copy-repeat.jpg), [My stuff](round-24/pc-r24-house-item-moved-repeat.jpg) |
| Capybara · 22×16 spheres | Pass | The bath silhouette, ears and snout retain their shape. The owned pet keeps its silhouette and face at ordinary viewing distance. The bath model has **34** 660-triangle spheres, the expected tessellation for 22×16. Whole-model triangles including the outlines and other parts were **44,460 → 24,060** for the bath and **44,460 → 24,060** for the owned pet. | [Old bath](round-24/pc-perf-r24-capy-bath-before.jpg), [New bath](round-24/pc-perf-r24-capy-bath-after.jpg), [Old pet](round-24/pc-perf-r24-capy-own-before.jpg), [New pet](round-24/pc-perf-r24-capy-own-after.jpg) |

**Round 23 findings on the current build**

The branch history contains no round 23 gameplay fixes at the tested revision. These checks are regressions against the earlier report and are excluded from new counts.

| Earlier item | Result | What I checked | Evidence |
| --- | --- | --- | --- |
| R23 A01 · Market shelf batching | Still reproduces | Both views submitted the same shelf pair. The exit camera clipped all **31,808** triangles. | [Exit](round-24/pc-r24-frustum-market-0.jpg), [East aisle](round-24/pc-r24-frustum-market-1.jpg) |
| R23 A02 · Distant hills and trees | Still reproduces | The two 36,618-triangle batches again submitted together at both crossroads. Roughly 49,000–53,000 triangles were wholly outside the frustum. | [Crossing 1](round-24/pc-r24-frustum-city-0.jpg), [Crossing 2](round-24/pc-r24-frustum-city-1.jpg) |
| R23 B01 · Home 2 and Vet doors | Still reproduces | The opaque green doors still fill the last-step view. | [PC](round-24/pc-r24-stairs-home-2-top.jpg), [iPad](round-24/ipad-r24-stairs-vet-2-top.jpg) |
| R23 B02 · Black wedge on home 3–6 | Still reproduces | The guided camera still runs down the centre seam of the split shaft. | [PC](round-24/pc-r24-stairs-home-3-top.jpg), [iPad](round-24/ipad-r24-stairs-home-6-top.jpg) |
| R23 B03 · Apartments shaft wall | Still reproduces | The last-step centre ray still hits a wall about 0.85 m ahead. The destination hall shows up after the fade. | [PC](round-24/pc-r24-stairs-apartments-2-top.jpg), [iPad](round-24/ipad-r24-stairs-apartments-3-top.jpg) |
| R23 B04 · Christmas gifts | Still reproduces | The side-on observer sees the shins intersect two low presents outside the tree collider. | [Gift 1](round-24/ipad-r24-tree-gift-1-inside.jpg), [Gift 2](round-24/ipad-r24-tree-gift-7-inside.jpg) |
| R23 B05 · Sidestep heading | Still reproduces | A PC sidestep repeats the 90° difference between the observed body heading and travel direction. | [Sidestep](round-24/gait-close-D.webm), [Repeat](round-24/gait-close-D-repeat.webm) |
| R23 B06 · Sprint cadence | Still reproduces | In both sprint trials the local gait phase advanced 1.5× faster than the peer phase. The normal-walk control advances at the same rate on both pages. | [Walk](round-24/gait-close-W.webm), [Sprint](round-24/gait-close-run.webm), [Repeat](round-24/gait-close-run-repeat.webm) |

## Confirmed new findings

| ID | Severity | Room and local x,z | What happens and how I rechecked it | Screenshots |
| --- | ---: | --- | --- | --- |
| C01 | 2 | Beach campsite, tent `(-25.40, 6.00)`, observer near `(-21.92, 7.72)` | The builder sees a tent and fire. The visitor sees empty sand and lacks the campsite geometry until the builder sleeps. Getting up removes the tent, fire and collision from the visitor’s page while the builder still has them. Both sleep/wake cycles produced the same mismatch. | [Builder](round-24/pc-r24-camp-built-owner-1.jpg), [Visitor awake](round-24/ipad-r24-camp-built-observer-1.jpg), [Visitor asleep](round-24/ipad-r24-camp-asleep-observer-1.jpg), [Visitor after wake](round-24/ipad-r24-camp-wake-observer-1.jpg), [Repeat](round-24/ipad-r24-camp-wake-observer-2.jpg) |
| A01 | 1 | Beach campsite `(-23.10, 6.10)` and `(-23.40, 6.00)` | Shared baked shoreline fixture geometry accounts for **20,150 submitted triangles** in both views. The conservative clip-plane count puts **16,151** and **19,982** of them completely outside the camera frustum, respectively. | [First view](round-24/pc-r24-frustum-shore-0.jpg), [Second view](round-24/pc-r24-frustum-shore-1.jpg) |
| A02 | 1 | Pet Shop `(0.00, 3.80)` and `(3.10, -0.80)` | Shared Pet Shop shell geometry accounts for **33,872 submitted triangles** in both views. The conservative clip-plane count puts **33,872** and **32,662** of them completely outside the camera frustum, respectively. | [First view](round-24/pc-r24-frustum-petshop-0.jpg), [Second view](round-24/pc-r24-frustum-petshop-1.jpg) |
| B01 | 1 | Home disco floor, play area `(0.00, -0.35)`, sideways iPhone score screen | The note explaining ≥ and the dash sits at the extreme upper-left edge in 10 px text, away from both score cards and the result header. Both full rounds show the same layout. The note exists in the result DOM, and the control buttons and score cards are usable. | [First score](round-24/iphone-r24-duet-1-result-Poppy.jpg), [Rematch score](round-24/iphone-r24-duet-2-result-Poppy.jpg) |
| B02 | 1 | Home disco floor `(0.00, -0.35)`, both duet score screens | The same dancer earns **1 star on their own result and 5 stars on the friend’s result**. The first pair agrees on 15 points, the second on 80. In the first match the host saw one Perfect and 68 misses. The guest saw ≥1 Perfect with the misses shown as a dash. The remote card computes stars from its partial counts. | [First host](round-24/pc-r24-duet-1-result-Biscuit.jpg), [First guest](round-24/iphone-r24-duet-1-result-Poppy.jpg), [Rematch host](round-24/pc-r24-duet-2-result-Biscuit.jpg), [Rematch guest](round-24/iphone-r24-duet-2-result-Poppy.jpg) |

## Owner checklist

The last-step and arrival screenshots show the player’s eye view. The separately linked top frames in the recheck table occur before the fade. On this build the Pet Shop ramps give a usable view of the next landing. The own-home, Park Apartments and vet approaches reached the right floors but retained the visual obstructions listed above. The school hall and History classroom stayed on one playable level. The ordinary shops have no upstairs action. The Velvet Room is level inside and is reached through door 31 after climbing the apartment stairs.

| Flight | PC last steps | PC arrival | iPad last steps | iPad arrival | Result |
| --- | --- | --- | --- | --- | --- |
| Home → floor 2 | [View](round-24/pc-r24-stairs-home-2-last-steps.jpg) | [View](round-24/pc-r24-stairs-home-2-arrival.jpg) | [View](round-24/ipad-r24-stairs-home-2-last-steps.jpg) | [View](round-24/ipad-r24-stairs-home-2-arrival.jpg) | R23 B01 |
| Home → floor 3 | [View](round-24/pc-r24-stairs-home-3-last-steps.jpg) | [View](round-24/pc-r24-stairs-home-3-arrival.jpg) | [View](round-24/ipad-r24-stairs-home-3-last-steps.jpg) | [View](round-24/ipad-r24-stairs-home-3-arrival.jpg) | R23 B02 |
| Home → floor 4 | [View](round-24/pc-r24-stairs-home-4-last-steps.jpg) | [View](round-24/pc-r24-stairs-home-4-arrival.jpg) | [View](round-24/ipad-r24-stairs-home-4-last-steps.jpg) | [View](round-24/ipad-r24-stairs-home-4-arrival.jpg) | R23 B02 |
| Home → floor 5 | [View](round-24/pc-r24-stairs-home-5-last-steps.jpg) | [View](round-24/pc-r24-stairs-home-5-arrival.jpg) | [View](round-24/ipad-r24-stairs-home-5-last-steps.jpg) | [View](round-24/ipad-r24-stairs-home-5-arrival.jpg) | R23 B02 |
| Home → floor 6 | [View](round-24/pc-r24-stairs-home-6-last-steps.jpg) | [View](round-24/pc-r24-stairs-home-6-arrival.jpg) | [View](round-24/ipad-r24-stairs-home-6-last-steps.jpg) | [View](round-24/ipad-r24-stairs-home-6-arrival.jpg) | R23 B02 |
| Park Apartments → floor 2 | [View](round-24/pc-r24-stairs-apartments-2-last-steps.jpg) | [View](round-24/pc-r24-stairs-apartments-2-arrival.jpg) | [View](round-24/ipad-r24-stairs-apartments-2-last-steps.jpg) | [View](round-24/ipad-r24-stairs-apartments-2-arrival.jpg) | R23 B03 |
| Park Apartments → floor 3 | [View](round-24/pc-r24-stairs-apartments-3-last-steps.jpg) | [View](round-24/pc-r24-stairs-apartments-3-arrival.jpg) | [View](round-24/ipad-r24-stairs-apartments-3-last-steps.jpg) | [View](round-24/ipad-r24-stairs-apartments-3-arrival.jpg) | R23 B03 |
| Pet Shop → floor 2 | [View](round-24/pc-r24-stairs-pet-shop-2-last-steps.jpg) | [View](round-24/pc-r24-stairs-pet-shop-2-arrival.jpg) | [View](round-24/ipad-r24-stairs-pet-shop-2-last-steps.jpg) | [View](round-24/ipad-r24-stairs-pet-shop-2-arrival.jpg) | Landing in view |
| Pet Shop → floor 3 | [View](round-24/pc-r24-stairs-pet-shop-3-last-steps.jpg) | [View](round-24/pc-r24-stairs-pet-shop-3-arrival.jpg) | [View](round-24/ipad-r24-stairs-pet-shop-3-last-steps.jpg) | [View](round-24/ipad-r24-stairs-pet-shop-3-arrival.jpg) | Landing in view |
| Vet → floor 2 | [View](round-24/pc-r24-stairs-vet-2-last-steps.jpg) | [View](round-24/pc-r24-stairs-vet-2-arrival.jpg) | [View](round-24/ipad-r24-stairs-vet-2-last-steps.jpg) | [View](round-24/ipad-r24-stairs-vet-2-arrival.jpg) | R23 B01 |

[School hall](round-24/pc-r24-stairs-school-hall.jpg), [History classroom](round-24/ipad-r24-stairs-school-history.jpg), [Door 31](round-24/pc-r24-apartment-door-31.jpg), [Velvet Room](round-24/ipad-r24-velvet-door-31-arrival.jpg).

### Side-on walking

The iPad observer watched keyboard-controlled walking and sprinting. The regular and townsfolk clips use tracked side views from separate inspection sessions. Reported angles are measured on the animation joints.

| Actor | Leg swing / arm swing | Body bob | Heading change | Evidence |
| --- | --- | --- | --- | --- |
| Player shown to friend | 31° / 25° | 0.030 m | 0° | [Side-on clip](round-24/gait-close-W.webm), [Frame](round-24/ipad-r24-gait-close-W-03.jpg) |
| Town walker | 31° / 25° | 0.030 m | 0° | [Side-on clip](round-24/side-townsfolk.webm), [Frame](round-24/pc-r24-side-townsfolk-03.jpg) |
| NPC companion | 31° / 25° | 0.033 m | 0° | [Side-on clip](round-24/side-town-friend.webm), [Frame](round-24/pc-r24-side-town-friend-03.jpg) |
| Velvet Room regular | 31° / 25° | 0.033 m | 64° | [Side-on clip](round-24/side-club-regular.webm), [Frame](round-24/pc-r24-side-club-regular-03.jpg) |

Forward walking shows alternating legs and arm counter-swing. Sideways walking and sprint cadence retain R23 B05 and B06.

## Six-client play and dance-off

The local relay showed five peers on each of the six clients. The town photographer did daylight and night passes. The player and watcher checked actions in the same room from separate views. Team B used Park Apartments door 31 on the first pass. The lower-load replay placed the three clients at the same table after the entry route had been checked.

| Game | Human roles | Outcome and eliminations | Body taps recorded | Result views |
| --- | --- | --- | --- | --- |
| Fern 1 | Fern (Townsfolk), Pip (Townsfolk), Ash (Doctor) | **Mafia wins.** 👻 Round 1, night: Lucky Lucia was caught / 👻 Round 2, night: Fern was caught / 🗳️ Round 2, vote: Ash voted out (not Mafia) | 7/7 | [iPad](round-24/ipad-team-b-Fern-r24-g1-result.jpg), [iPhone](round-24/iphone-team-b-Pip-r24-g1-result.jpg) |
| Fern 2 | Fern (Mafia), Pip (Townsfolk), Ash (Doctor) | **Mafia wins.** 👻 Round 1, night: Vinny Cannoli was caught / 🗳️ Round 1, vote: Lucky Lucia voted out (not Mafia) / 👻 Round 2, night: Pip was caught | 7/7 | [iPad](round-24/ipad-team-b-Fern-r24-g2-result.jpg), [iPhone](round-24/iphone-team-b-Pip-r24-g2-result.jpg) |

The input probe checked a character torso ray hit on the unobstructed touch surface before tapping. Living Townsfolk received the sleep overlay at night, while night roles could see the table. The phase trace records the difference between a night catch, a verdict and an eliminated player watching as a ghost.

[iPad body vote](round-24/ipad-team-b-Fern-r24-g1-vote-1-Fern-body.jpg), [iPhone body vote](round-24/iphone-team-b-Pip-r24-g1-vote-1-Pip-body.jpg), [iPhone night pick](round-24/iphone-team-b-Ash-r24-g1-night-1-Ash-body.jpg), [iPad night pick](round-24/ipad-team-b-Fern-r24-g2-night-2-Fern-body.jpg), [Townsfolk sleep](round-24/ipad-team-b-Fern-r24-g1-night-1-Fern-eyes.jpg).

The first shared run lost both guest seats after the role reveal and recorded them as having left. The local relay still listed both profiles. Resource pressure also caused a screenshot failure in that run. I excluded the unconfirmed disconnect from the new findings.

[Market player](round-24/iphone-r24-town-player-market.jpg), [Market watcher](round-24/ipad-r24-town-watcher-market.jpg).

The supplementary touch play completed a three-dart round with scores **25, 20, 25**. [Player](round-24/iphone-r24-controls-dart-3.jpg), [Watcher](round-24/ipad-r24-controls-darts-watcher-3.jpg).

[Bar order](round-24/iphone-r24-controls-bar-order.jpg), [Bar watcher](round-24/ipad-r24-controls-bar-watcher.jpg), [Pet supplies](round-24/iphone-r24-controls-pet-supplies.jpg), [Pet fed](round-24/iphone-r24-controls-pet-fed.jpg).

The Velvet Room has no Dance! action on this build. The two-player dance route used the home disco floor accessible to the host and a visiting friend. [Velvet Room control](round-24/pc-r24-velvet-dance-control.jpg).

| Duet | Agreed song and difficulty | Score, host–guest | Result | Screenshots |
| --- | --- | --- | --- | --- |
| 1 | Piecemeal · Easy | 15–0 | Host wins | [Host](round-24/pc-r24-duet-1-result-Biscuit.jpg), [Guest](round-24/iphone-r24-duet-1-result-Poppy.jpg) |
| 2 | Piecemeal · Easy | 80–15 | Host wins | [Host](round-24/pc-r24-duet-2-result-Biscuit.jpg), [Guest](round-24/iphone-r24-duet-2-result-Poppy.jpg) |

## Areas and interactions

I checked the delivered location list and the town map definitions. The current build exposes the Pet Shop animal exhibits and farm enclosures. This build has no separate Zoo destination. The beach camp route built the campsite, toasted marshmallows, slept and woke at dawn. The garden harvest yielded four kale, two Brussels sprouts and a pot of snowdrops, with 40 Gardening XP across four beds. The garden route bought winter seeds and used the normal plant, water and harvest actions. The growth tick advanced the waiting interval between watering and harvest. A separate delivery shift paid 40 coins. [Pet Shop animals](round-24/pc-r24-animals-petshop-0.jpg), [Big animals](round-24/pc-r24-animals-petshop-3.jpg), [Farm chickens](round-24/pc-r24-farm-farm.eggs-12-0.jpg), [Camp dawn](round-24/pc-r24-camp-dawn.jpg), [Seed box](round-24/pc-r24-garden-seeds.jpg), [Ripe garden](round-24/pc-r24-garden-ripe.jpg), [Snowdrop harvest](round-24/pc-r24-garden-harvest-2.jpg), [Gardening skill](round-24/pc-r24-garden-skills.jpg), [Delivery payout](round-24/pc-r24-pizza-shift-paid.jpg).

## Lag and geometry

Browser `requestAnimationFrame` intervals were counted for at least 5 seconds at each spot. The software renderer was SwiftShader at device-pixel ratio 1. Several browser passes overlapped, including the six-player route. These measurements describe the shared SwiftShader machine. The lowest samples include windows with very few software-rendered frames. Frame rates on physical devices require separate measurements. Frame totals below are medians from `renderer.info`. Textures are loaded resources.

| Scene | Profile | FPS | Seconds | Triangles | Draws | Textures | Screenshot |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| Home floor 2 arrival | PC | 59.21 | 5.02 | 3,388 | 11 | 30 | [View](round-24/pc-perf-r24-home-2-pc.jpg) |
| Home floor 2 arrival | iPad | 55.22 | 5.02 | 3,376 | 10 | 30 | [View](round-24/ipad-perf-r24-home-2-ipad.jpg) |
| Home floor 6 arrival | PC | 55.62 | 5.02 | 2,776 | 12 | 34 | [View](round-24/pc-perf-r24-home-6-pc.jpg) |
| Home floor 6 arrival | iPad | 47.44 | 5.02 | 2,752 | 10 | 34 | [View](round-24/ipad-perf-r24-home-6-ipad.jpg) |
| Apartment floor 3 arrival | PC | 53.82 | 5.02 | 4,980 | 101 | 42 | [View](round-24/pc-perf-r24-apartments-3-pc.jpg) |
| Apartment floor 3 arrival | iPad | 44.45 | 5.02 | 4,942 | 97 | 41 | [View](round-24/ipad-perf-r24-apartments-3-ipad.jpg) |
| Velvet Room door 31 arrival | PC | 48.64 | 5.02 | 42,082 | 291 | 51 | [View](round-24/pc-perf-r24-velvet-pc.jpg) |
| Velvet Room door 31 arrival | iPad | 50.63 | 5.02 | 39,186 | 235 | 48 | [View](round-24/ipad-perf-r24-velvet-ipad.jpg) |
| Vet Clinic upstairs arrival | PC | 50.03 | 5.02 | 17,644 | 47 | 58 | [View](round-24/pc-perf-r24-vet-pc.jpg) |
| Vet Clinic upstairs arrival | iPad | 49.87 | 5.03 | 17,620 | 45 | 54 | [View](round-24/ipad-perf-r24-vet-ipad.jpg) |
| Pet Shop floor 2 arrival | PC | 47.24 | 5.02 | 65,924 | 61 | 58 | [View](round-24/pc-perf-r24-petshop-2-pc.jpg) |
| Pet Shop floor 2 arrival | iPad | 47.64 | 5.02 | 65,912 | 60 | 54 | [View](round-24/ipad-perf-r24-petshop-2-ipad.jpg) |
| Pet Shop floor 3 arrival | PC | 50.43 | 5.02 | 42,096 | 17 | 59 | [View](round-24/pc-perf-r24-petshop-3-pc.jpg) |
| Pet Shop floor 3 arrival | iPad | 57.21 | 5.02 | 41,692 | 14 | 55 | [View](round-24/ipad-perf-r24-petshop-3-ipad.jpg) |
| School History classroom | PC | 51.23 | 5.02 | 3,714 | 17 | 69 | [View](round-24/pc-perf-r24-history-pc.jpg) |
| School History classroom | iPad | 57.81 | 5.02 | 3,702 | 16 | 64 | [View](round-24/ipad-perf-r24-history-ipad.jpg) |
| Capybara bath, before segment change | PC | 0.77 | 5.18 | 86,322 | 60 | 29 | [View](round-24/pc-perf-r24-capy-bath-before.jpg) |
| Capybara bath, after segment change | PC | 0.41 | 7.27 | 65,922 | 60 | 29 | [View](round-24/pc-perf-r24-capy-bath-after.jpg) |
| Capybara own, before segment change | PC | 0.78 | 5.15 | 46,938 | 62 | 31 | [View](round-24/pc-perf-r24-capy-own-before.jpg) |
| Capybara own, after segment change | PC | 1.10 | 5.43 | 26,538 | 62 | 31 | [View](round-24/pc-perf-r24-capy-own-after.jpg) |
| Beach campsite at night | PC | 1.39 | 5.03 | 46,785 | 73 | 37 | [View](round-24/pc-perf-r24-camp-night.jpg) |
| Beach campsite at dawn | PC | 0.83 | 6.00 | 40,377 | 42 | 37 | [View](round-24/pc-perf-r24-camp-dawn.jpg) |
| Home garden, ripe winter crops | PC | 0.08 | 23.57 | 689,188 | 619 | 70 | [View](round-24/pc-perf-r24-garden-day.jpg) |
| Home garden at night | PC | 0.26 | 7.60 | 348,771 | 164 | 79 | [View](round-24/pc-perf-r24-garden-night.jpg) |
| Home dance-off during song | PC | 0.18 | 5.63 | 7,172 | 97 | 46 | [View](round-24/pc-perf-r24-duet.jpg) |
| Velvet Room table | PC | 0.27 | 7.53 | 49,334 | 392 | 57 | [View](round-24/pc-perf-r24-velvet-night.jpg) |
| Pet Shop small animals | PC | 0.23 | 8.62 | 75,742 | 330 | 28 | [View](round-24/pc-perf-r24-animals-petshop-0.jpg) |
| Pet Shop capybara bath | PC | 0.84 | 5.98 | 65,922 | 60 | 28 | [View](round-24/pc-perf-r24-animals-petshop-1.jpg) |
| Pet Shop big animals | PC | 0.10 | 9.53 | 103,152 | 299 | 30 | [View](round-24/pc-perf-r24-animals-petshop-3.jpg) |
| Farm chicken enclosure | PC | 0.39 | 7.75 | 397,439 | 202 | 41 | [View](round-24/pc-perf-r24-animals-farm.eggs.jpg) |
| Farm cow enclosure | PC | 0.31 | 6.37 | 200,113 | 140 | 32 | [View](round-24/pc-perf-r24-animals-farm.milk.jpg) |
| Camp looking toward the fire | PC | 0.45 | 6.73 | 48,683 | 79 | 29 | [View](round-24/pc-perf-r24-opt-shore-0.jpg) |
| Camp looking toward the tent | PC | 0.29 | 6.88 | 35,524 | 31 | 30 | [View](round-24/pc-perf-r24-opt-shore-1.jpg) |
| Pet Shop toward exit | PC | 0.58 | 5.22 | 41,572 | 11 | 31 | [View](round-24/pc-perf-r24-opt-petshop-0.jpg) |
| Pet Shop toward side wall | PC | 0.58 | 6.92 | 42,550 | 25 | 33 | [View](round-24/pc-perf-r24-opt-petshop-1.jpg) |
| Velvet Room darts lane | iPhone | 4.04 | 5.20 | 21,164 | 26 | 31 | [View](round-24/iphone-perf-r24-darts.jpg) |

The highest triangle sample was **Home garden, ripe winter crops** with **689,188 triangles** and **619 draws**. Its largest single submission was buildSky, distant hills and trees · baked mesh outline at **36,618 triangles**. The camera frustum contained about **258,478 triangles** on shadow casters and **20** transparent or glow meshes, with 1 HemisphereLight, 1 DirectionalLight shadow. The frustum counts describe geometry and effects in view. Individual light timings would need a separate GPU profile.

**Geometry candidates**

- **Home, apartments, clinic and school.** Cull room batches across opaque doors or by floor. Remove cap faces buried across abutting stair blocks. Split the shaft from far hallway fixtures so a top-step view only draws its approach and landing. Keep stair profiles, rails and room signs readable.
- **Pet Shop.** Split shell and displays by floor while preserving the open atrium and sightlines between ramps. Keep the capybara segment reduction. Hidden display undersides and small rounded trim are low-risk reductions.
- **Garden.** Preserve crop silhouettes and growth stages. Simplify the smallest outer kale lobes at far yard distances and keep the harvest and watering sprites readable. Cull unused exterior batches at the back beds.
- **Camp.** The campfire glow and sky are small effects compared with the submitted shoreline meshes. Chunk the distant beach fixtures and baked outlines so the view from the tent submits only the relevant shore.
- **Disco floor.** Keep the two actors and floor response visible. Reduce small rounded prop segments and reuse ray and fleck geometry within the scene. When a material is shared, preserve the per-room light state.
- **Town, farm and Christmas square.** Divide distant trees and farm objects into smaller batches or tiles. Remove hidden caps and reduce segments on small rounded props at distance. Keep ornament silhouettes and profile their transparency separately from shadows. Instancing preserves the triangle cost of every submitted copy.
- **Velvet Room.** Cull each room through its doorway and remove faces fully concealed behind booth backs, wall trim and furniture. Keep the separate body parts used by pose and touch selection.

**Ten largest submitted meshes at each sample**

Each ranking is a single main-camera frame adjacent to the timing window, ordered by submitted triangles. The table shows every submission when the frame has fewer than ten. It excludes shadow-camera draws and includes instanced submissions. Home upper-floor samples retain the 40 m floor offset. A copy count compares the submitted vertex-array shape, triangle count and face side, so it includes matching visible instances and independently built matching parts. Colour variants can share a shape. Unnamed baked meshes are identified by their builder and batch. Their sizes and centres distinguish rows with the same label. Baked meshes often store vertices offset from the object's origin, so the position column is the mesh origin, and some batches share it.

<details>
<summary>Home floor 2 arrival · 3,388 triangles in the ranked frame</summary>

View `home (-3.40, 40.00)` at 12:08. Sources include `02-world.js homeShell, houseFloors and stairsIn`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 60 triangles on visible shadow casters. [Screenshot](round-24/pc-perf-r24-home-2-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | homeShell, batch 6 · baked mesh | 16.26 × 8.50 × 10.08 | 0.00, 0.00, 40.00 | 1,752 | 1 | 1,752 |
| 2 | homeShell, batch 6 · baked mesh outline | 16.29 × 8.53 × 10.10 | 0.00, 0.00, 40.00 | 1,296 | 1 | 1,296 |
| 3 | homeShell, batch 6 · baked mesh | 16.80 × 6.40 × 10.60 | 0.00, 0.00, 40.00 | 156 | 1 | 156 |
| 4 | homeShell, batch 6 · baked mesh | 12.06 × 1.30 × 10.06 | 0.00, 0.00, 40.00 | 120 | 1 | 120 |
| 5 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | -3.31, 1.45, 40.10 | 12 | 1 | 12 |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -3.31, 1.48, 39.87 | 12 | 1 | 12 |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -3.55, 1.34, 39.73 | 12 | 1 | 12 |
| 8 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | -3.53, 1.33, 40.00 | 12 | 1 | 12 |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | -3.53, 1.54, 40.01 | 12 | 1 | 12 |
| 10 | homeShell, batch 6 · Plane | 12.00 × 10.00 × 0.00 | 0.00, 0.00, 40.00 | 2 | 1 | 2 |

</details>

<details>
<summary>Home floor 2 arrival · 3,376 triangles in the ranked frame</summary>

View `home (-3.40, 40.00)` at 12:07. Sources include `02-world.js homeShell, houseFloors and stairsIn`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 48 triangles on visible shadow casters. [Screenshot](round-24/ipad-perf-r24-home-2-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | homeShell, batch 6 · baked mesh | 16.26 × 8.50 × 10.08 | 0.00, 0.00, 40.00 | 1,752 | 1 | 1,752 |
| 2 | homeShell, batch 6 · baked mesh outline | 16.29 × 8.53 × 10.10 | 0.00, 0.00, 40.00 | 1,296 | 1 | 1,296 |
| 3 | homeShell, batch 6 · baked mesh | 16.80 × 6.40 × 10.60 | 0.00, 0.00, 40.00 | 156 | 1 | 156 |
| 4 | homeShell, batch 6 · baked mesh | 12.06 × 1.30 × 10.06 | 0.00, 0.00, 40.00 | 120 | 1 | 120 |
| 5 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | -3.31, 1.45, 40.09 | 12 | 1 | 12 |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -3.31, 1.48, 39.86 | 12 | 1 | 12 |
| 7 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | -3.53, 1.33, 40.00 | 12 | 1 | 12 |
| 8 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | -3.53, 1.54, 40.00 | 12 | 1 | 12 |
| 9 | homeShell, batch 6 · Plane | 12.00 × 10.00 × 0.00 | 0.00, 0.00, 40.00 | 2 | 1 | 2 |
| 10 | homeShell, batch 6 · Plane | 12.40 × 10.40 × 0.00 | 0.00, 3.20, 40.00 | 2 | 1 | 2 |

</details>

<details>
<summary>Home floor 6 arrival · 2,776 triangles in the ranked frame</summary>

View `home (-3.40, 200.00)` at 12:11. Sources include `02-world.js homeShell, houseFloors and stairsIn`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 72 triangles on visible shadow casters. [Screenshot](round-24/pc-perf-r24-home-6-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | homeShell, batch 6 · baked mesh | 16.26 × 6.50 × 10.08 | 0.00, 0.00, 200.00 | 1,440 | 1 | 1,440 |
| 2 | homeShell, batch 6 · baked mesh outline | 16.29 × 5.93 × 10.10 | 0.00, 0.00, 200.00 | 1,032 | 1 | 1,032 |
| 3 | homeShell, batch 6 · baked mesh | 12.06 × 1.30 × 10.06 | 0.00, 0.00, 200.00 | 120 | 1 | 120 |
| 4 | homeShell, batch 6 · baked mesh | 16.80 × 3.20 × 10.60 | 0.00, 0.00, 200.00 | 108 | 1 | 108 |
| 5 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | -3.31, 1.45, 200.09 | 12 | 1 | 12 |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -3.31, 1.48, 199.86 | 12 | 1 | 12 |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -3.55, 1.33, 200.27 | 12 | 2 | 12 |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -3.55, 1.33, 199.73 | 12 | 2 | 12 |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | -3.53, 1.33, 200.00 | 12 | 1 | 12 |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | -3.53, 1.54, 200.00 | 12 | 1 | 12 |

</details>

<details>
<summary>Home floor 6 arrival · 2,752 triangles in the ranked frame</summary>

View `home (-3.40, 200.00)` at 12:10. Sources include `02-world.js homeShell, houseFloors and stairsIn`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 48 triangles on visible shadow casters. [Screenshot](round-24/ipad-perf-r24-home-6-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | homeShell, batch 6 · baked mesh | 16.26 × 6.50 × 10.08 | 0.00, 0.00, 200.00 | 1,440 | 1 | 1,440 |
| 2 | homeShell, batch 6 · baked mesh outline | 16.29 × 5.93 × 10.10 | 0.00, 0.00, 200.00 | 1,032 | 1 | 1,032 |
| 3 | homeShell, batch 6 · baked mesh | 12.06 × 1.30 × 10.06 | 0.00, 0.00, 200.00 | 120 | 1 | 120 |
| 4 | homeShell, batch 6 · baked mesh | 16.80 × 3.20 × 10.60 | 0.00, 0.00, 200.00 | 108 | 1 | 108 |
| 5 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | -3.31, 1.45, 200.08 | 12 | 1 | 12 |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -3.31, 1.48, 199.85 | 12 | 1 | 12 |
| 7 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | -3.53, 1.33, 200.00 | 12 | 1 | 12 |
| 8 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | -3.53, 1.54, 199.99 | 12 | 1 | 12 |
| 9 | homeShell, batch 6 · Plane | 12.00 × 10.00 × 0.00 | 0.00, 0.00, 200.00 | 2 | 1 | 2 |
| 10 | homeShell, batch 6 · Plane | 12.40 × 10.40 × 0.00 | 0.00, 3.20, 200.00 | 2 | 1 | 2 |

</details>

<details>
<summary>Apartment floor 3 arrival · 4,980 triangles in the ranked frame</summary>

View `apt3 (5.00, 1.40)` at 21:20. Sources include `02-world.js buildAptFloor and shaftAt`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 60 triangles on visible shadow casters. [Screenshot](round-24/pc-perf-r24-apartments-3-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | -0.17, 1.10, 2.10 | 252 | 4 | 252 |
| 2 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | -1.58, 1.10, -2.10 | 252 | 4 | 252 |
| 3 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | -4.67, 1.10, 2.10 | 252 | 4 | 252 |
| 4 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | -6.08, 1.10, -2.10 | 252 | 4 | 252 |
| 5 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | -0.17, 1.10, 2.10 | 252 | 4 | 252 |
| 6 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | -1.58, 1.10, -2.10 | 252 | 4 | 252 |
| 7 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | -4.67, 1.10, 2.10 | 252 | 4 | 252 |
| 8 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | -6.08, 1.10, -2.10 | 252 | 4 | 252 |
| 9 | buildAptFloor, batch 0 · Sphere | 0.44 × 0.44 × 0.44 | 2.50, 2.80, 0.00 | 168 | 3 | 168 |
| 10 | buildAptFloor, batch 0 · Sphere | 0.44 × 0.44 × 0.44 | -2.00, 2.80, 0.00 | 168 | 3 | 168 |

</details>

<details>
<summary>Apartment floor 3 arrival · 4,942 triangles in the ranked frame</summary>

View `apt3 (5.00, 1.40)` at 21:20. Sources include `02-world.js buildAptFloor and shaftAt`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 48 triangles on visible shadow casters. [Screenshot](round-24/ipad-perf-r24-apartments-3-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | -0.17, 1.10, 2.10 | 252 | 4 | 252 |
| 2 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | -1.58, 1.10, -2.10 | 252 | 4 | 252 |
| 3 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | -4.67, 1.10, 2.10 | 252 | 4 | 252 |
| 4 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | -6.08, 1.10, -2.10 | 252 | 4 | 252 |
| 5 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | -0.17, 1.10, 2.10 | 252 | 4 | 252 |
| 6 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | -1.58, 1.10, -2.10 | 252 | 4 | 252 |
| 7 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | -4.67, 1.10, 2.10 | 252 | 4 | 252 |
| 8 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | -6.08, 1.10, -2.10 | 252 | 4 | 252 |
| 9 | buildAptFloor, batch 0 · Sphere | 0.44 × 0.44 × 0.44 | 2.50, 2.80, 0.00 | 168 | 3 | 168 |
| 10 | buildAptFloor, batch 0 · Sphere | 0.44 × 0.44 × 0.44 | -2.00, 2.80, 0.00 | 168 | 3 | 168 |

</details>

<details>
<summary>Velvet Room door 31 arrival · 42,082 triangles in the ranked frame</summary>

View `mafia (-0.90, 2.70)` at 21:20. Sources include `09-mainloop.js buildMafia and mfNpcs`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. The frustum estimate included 8 glow or transparent meshes and 11,644 triangles on visible shadow casters. [Screenshot](round-24/pc-perf-r24-velvet-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildMafia, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 0.00, 0.00, 0.00 | 11,404 | 1 | 11,404 |
| 2 | buildMafia, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 0.00, 0.00, 0.00 | 8,988 | 1 | 8,988 |
| 3 | buildMafia, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | -4.80, 1.26, -2.12 | 2,048 | 1 | 2,048 |
| 4 | buildMafia, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | -4.60, 0.00, -2.10 | 800 | 1 | 800 |
| 5 | buildMafia, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | -4.60, 0.00, -2.10 | 800 | 1 | 800 |
| 6 | buildMafia, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | -3.60, 0.00, -3.58 | 432 | 1 | 432 |
| 7 | buildMafia, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | -4.79, 1.72, -0.10 | 400 | 4 | 400 |
| 8 | buildMafia, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | -4.79, 1.72, -0.10 | 400 | 4 | 400 |
| 9 | buildMafia, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | -1.60, 1.72, -3.79 | 400 | 4 | 400 |
| 10 | buildMafia, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | -1.60, 1.72, -3.79 | 400 | 4 | 400 |

</details>

<details>
<summary>Velvet Room door 31 arrival · 39,186 triangles in the ranked frame</summary>

View `mafia (-0.90, 2.70)` at 21:20. Sources include `09-mainloop.js buildMafia and mfNpcs`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. The frustum estimate included 6 glow or transparent meshes and 11,632 triangles on visible shadow casters. [Screenshot](round-24/ipad-perf-r24-velvet-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildMafia, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 0.00, 0.00, 0.00 | 11,404 | 1 | 11,404 |
| 2 | buildMafia, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 0.00, 0.00, 0.00 | 8,988 | 1 | 8,988 |
| 3 | buildMafia, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | -4.80, 1.26, -2.12 | 2,048 | 1 | 2,048 |
| 4 | buildMafia, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | -4.60, 0.00, -2.10 | 800 | 1 | 800 |
| 5 | buildMafia, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | -4.60, 0.00, -2.10 | 800 | 1 | 800 |
| 6 | buildMafia, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | -3.60, 0.00, -3.58 | 432 | 1 | 432 |
| 7 | buildMafia, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | -4.79, 1.72, -0.10 | 400 | 3 | 400 |
| 8 | buildMafia, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | -4.79, 1.72, -0.10 | 400 | 3 | 400 |
| 9 | buildMafia, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | -1.60, 1.72, -3.79 | 400 | 3 | 400 |
| 10 | buildMafia, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | -1.60, 1.72, -3.79 | 400 | 3 | 400 |

</details>

<details>
<summary>Vet Clinic upstairs arrival · 17,644 triangles in the ranked frame</summary>

View `vet (-2.90, 40.00)` at 13:07. Sources include `02-world.js buildVet and stairsIn`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 9,704 triangles on visible shadow casters. [Screenshot](round-24/pc-perf-r24-vet-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildVet, batch 0 · baked mesh | 9.45 × 2.88 × 7.78 | 0.00, 0.00, 40.00 | 4,472 | 1 | 4,472 |
| 2 | buildVet, batch 0 · baked mesh outline | 9.49 × 2.90 × 7.80 | 0.00, 0.00, 40.00 | 2,744 | 1 | 2,744 |
| 3 | Vet nurse Leo / buildActors · baked mesh | 0.44 × 0.53 × 0.32 | -1.00, 0.00, 38.50 | 1,580 | 1 | 1,580 |
| 4 | Vet nurse Leo / buildActors · baked mesh | 0.66 × 0.63 × 0.60 | -1.00, 1.21, 38.50 | 1,276 | 1 | 1,276 |
| 5 | Vet nurse Leo / buildActors · baked mesh outline | 0.72 × 0.69 × 0.65 | -1.00, 1.21, 38.50 | 1,180 | 1 | 1,180 |
| 6 | Dr. Tomas / buildActors · baked mesh | 0.44 × 0.53 × 0.32 | 4.90, 0.00, 40.50 | 1,040 | 1 | 1,040 |
| 7 | buildVet, batch 0 · baked mesh | 15.80 × 6.50 × 8.60 | 0.00, 0.00, 40.00 | 908 | 1 | 908 |
| 8 | Dr. Tomas / buildActors · baked mesh outline | 0.39 × 0.40 × 0.19 | 4.90, 0.00, 40.50 | 724 | 1 | 724 |
| 9 | Vet nurse Leo / buildActors · baked mesh outline | 0.38 × 0.40 × 0.19 | -1.00, 0.00, 38.50 | 712 | 1 | 712 |
| 10 | buildVet, batch 0 · baked mesh outline | 15.29 × 5.93 × 8.07 | 0.00, 0.00, 40.00 | 516 | 1 | 516 |

</details>

<details>
<summary>Vet Clinic upstairs arrival · 17,620 triangles in the ranked frame</summary>

View `vet (-2.90, 40.00)` at 13:07. Sources include `02-world.js buildVet and stairsIn`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 9,680 triangles on visible shadow casters. [Screenshot](round-24/ipad-perf-r24-vet-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildVet, batch 0 · baked mesh | 9.45 × 2.88 × 7.78 | 0.00, 0.00, 40.00 | 4,472 | 1 | 4,472 |
| 2 | buildVet, batch 0 · baked mesh outline | 9.49 × 2.90 × 7.80 | 0.00, 0.00, 40.00 | 2,744 | 1 | 2,744 |
| 3 | Vet nurse Leo / buildActors · baked mesh | 0.44 × 0.53 × 0.32 | -1.00, 0.00, 38.50 | 1,580 | 1 | 1,580 |
| 4 | Vet nurse Leo / buildActors · baked mesh | 0.66 × 0.63 × 0.60 | -1.00, 1.21, 38.50 | 1,276 | 1 | 1,276 |
| 5 | Vet nurse Leo / buildActors · baked mesh outline | 0.72 × 0.69 × 0.65 | -1.00, 1.21, 38.50 | 1,180 | 1 | 1,180 |
| 6 | Dr. Tomas / buildActors · baked mesh | 0.44 × 0.53 × 0.32 | 4.90, 0.00, 40.50 | 1,040 | 1 | 1,040 |
| 7 | buildVet, batch 0 · baked mesh | 15.80 × 6.50 × 8.60 | 0.00, 0.00, 40.00 | 908 | 1 | 908 |
| 8 | Dr. Tomas / buildActors · baked mesh outline | 0.39 × 0.40 × 0.19 | 4.90, 0.00, 40.50 | 724 | 1 | 724 |
| 9 | Vet nurse Leo / buildActors · baked mesh outline | 0.38 × 0.40 × 0.19 | -1.00, 0.00, 38.50 | 712 | 1 | 712 |
| 10 | buildVet, batch 0 · baked mesh outline | 15.29 × 5.93 × 8.07 | 0.00, 0.00, 40.00 | 516 | 1 | 516 |

</details>

<details>
<summary>Pet Shop floor 2 arrival · 65,924 triangles in the ranked frame</summary>

View `pets (-5.96, -0.24)` at 12:09. Sources include `02-world.js buildPetShop and 03-game.js updatePen`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 28,884 triangles on visible shadow casters. [Screenshot](round-24/pc-perf-r24-petshop-2-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 0.00, -0.08, 0.00 | 23,916 | 1 | 23,916 |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 0.00, -0.08, 0.00 | 9,956 | 1 | 9,956 |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 0.00, 0.00, 0.00 | 4,610 | 1 | 4,610 |
| 4 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 0.00, 0.00, 0.00 | 2,862 | 1 | 2,862 |
| 5 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.38, 3.94, -2.98 | 660 | 12 | 660 |
| 6 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.53, 4.09, -3.09 | 660 | 12 | 660 |
| 7 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.36, 4.08, -3.16 | 660 | 12 | 660 |
| 8 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.66, 3.53, -3.13 | 660 | 12 | 660 |
| 9 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.65, 3.38, -3.12 | 660 | 12 | 660 |
| 10 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.42, 3.53, -3.29 | 660 | 12 | 660 |

</details>

<details>
<summary>Pet Shop floor 2 arrival · 65,912 triangles in the ranked frame</summary>

View `pets (-5.96, -0.16)` at 12:12. Sources include `02-world.js buildPetShop and 03-game.js updatePen`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 28,872 triangles on visible shadow casters. [Screenshot](round-24/ipad-perf-r24-petshop-2-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 0.00, -0.08, 0.00 | 23,916 | 1 | 23,916 |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 0.00, -0.08, 0.00 | 9,956 | 1 | 9,956 |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 0.00, 0.00, 0.00 | 4,610 | 1 | 4,610 |
| 4 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 0.00, 0.00, 0.00 | 2,862 | 1 | 2,862 |
| 5 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.38, 3.94, -2.98 | 660 | 12 | 660 |
| 6 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.51, 4.09, -3.11 | 660 | 12 | 660 |
| 7 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.34, 4.08, -3.16 | 660 | 12 | 660 |
| 8 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.66, 3.53, -3.13 | 660 | 12 | 660 |
| 9 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.65, 3.38, -3.12 | 660 | 12 | 660 |
| 10 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.42, 3.53, -3.29 | 660 | 12 | 660 |

</details>

<details>
<summary>Pet Shop floor 3 arrival · 42,096 triangles in the ranked frame</summary>

View `pets (5.96, -0.24)` at 12:16. Sources include `02-world.js buildPetShop and 03-game.js updatePen`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 28,882 triangles on visible shadow casters. [Screenshot](round-24/pc-perf-r24-petshop-3-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 0.00, -0.08, 0.00 | 23,916 | 1 | 23,916 |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 0.00, -0.08, 0.00 | 9,956 | 1 | 9,956 |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 0.00, 0.00, 0.00 | 4,610 | 1 | 4,610 |
| 4 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 0.00, 0.00, 0.00 | 2,862 | 1 | 2,862 |
| 5 | seal / buildActors · Sphere outline | 0.26 × 0.26 × 0.26 | 1.50, 6.88, -3.46 | 196 | 1 | 196 |
| 6 | seal / buildActors · Sphere | 0.24 × 0.24 × 0.23 | 1.50, 6.88, -3.46 | 196 | 1 | 196 |
| 7 | buildPetShop, batch 1 · baked mesh | 12.23 × 7.84 × 9.86 | 0.00, 0.00, 0.00 | 156 | 1 | 156 |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 6.06, 7.88, -0.34 | 64 | 2 | 64 |
| 9 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 5.84, 7.88, -0.34 | 64 | 2 | 64 |
| 10 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 5.81, 8.02, -0.33 | 12 | 1 | 12 |

</details>

<details>
<summary>Pet Shop floor 3 arrival · 41,692 triangles in the ranked frame</summary>

View `pets (5.96, -0.18)` at 12:22. Sources include `02-world.js buildPetShop and 03-game.js updatePen`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 28,870 triangles on visible shadow casters. [Screenshot](round-24/ipad-perf-r24-petshop-3-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 0.00, -0.08, 0.00 | 23,916 | 1 | 23,916 |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 0.00, -0.08, 0.00 | 9,956 | 1 | 9,956 |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 0.00, 0.00, 0.00 | 4,610 | 1 | 4,610 |
| 4 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 0.00, 0.00, 0.00 | 2,862 | 1 | 2,862 |
| 5 | buildPetShop, batch 1 · baked mesh | 12.23 × 7.84 × 9.86 | 0.00, 0.00, 0.00 | 156 | 1 | 156 |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 5.86, 7.91, -0.27 | 64 | 2 | 64 |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 6.08, 7.90, -0.27 | 64 | 2 | 64 |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 5.83, 8.06, -0.26 | 12 | 1 | 12 |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 6.06, 8.02, -0.26 | 12 | 1 | 12 |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 5.98, 8.11, -0.05 | 12 | 1 | 12 |

</details>

<details>
<summary>School History classroom · 3,714 triangles in the ranked frame</summary>

View `cl_history (0.00, 3.40)` at 12:07. Sources include `02-world.js buildClassrooms`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 1,650 triangles on visible shadow casters. [Screenshot](round-24/pc-perf-r24-history-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildClassrooms, batch 1 · baked mesh | 8.58 × 2.70 × 8.30 | 0.00, 0.00, 0.00 | 1,590 | 1 | 1,590 |
| 2 | buildClassrooms, batch 1 · baked mesh outline | 8.62 × 2.76 × 8.34 | 0.00, 0.00, 0.00 | 1,134 | 1 | 1,134 |
| 3 | buildClassrooms, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 |
| 4 | buildClassrooms, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 228 | 1 | 228 |
| 5 | buildClassrooms, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 |
| 6 | buildClassrooms, batch 0 · baked mesh | 0.10 × 1.30 × 4.80 | 0.00, 0.00, 0.00 | 24 | 1 | 24 |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 0.08, 1.45, 3.31 | 12 | 1 | 12 |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -0.16, 1.47, 3.31 | 12 | 1 | 12 |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 0.26, 1.34, 3.55 | 12 | 1 | 12 |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | -0.01, 1.33, 3.53 | 12 | 1 | 12 |

</details>

<details>
<summary>School History classroom · 3,702 triangles in the ranked frame</summary>

View `cl_history (0.00, 3.40)` at 12:08. Sources include `02-world.js buildClassrooms`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 1,638 triangles on visible shadow casters. [Screenshot](round-24/ipad-perf-r24-history-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildClassrooms, batch 1 · baked mesh | 8.58 × 2.70 × 8.30 | 0.00, 0.00, 0.00 | 1,590 | 1 | 1,590 |
| 2 | buildClassrooms, batch 1 · baked mesh outline | 8.62 × 2.76 × 8.34 | 0.00, 0.00, 0.00 | 1,134 | 1 | 1,134 |
| 3 | buildClassrooms, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 |
| 4 | buildClassrooms, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 228 | 1 | 228 |
| 5 | buildClassrooms, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 |
| 6 | buildClassrooms, batch 0 · baked mesh | 0.10 × 1.30 × 4.80 | 0.00, 0.00, 0.00 | 24 | 1 | 24 |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 0.08, 1.45, 3.31 | 12 | 1 | 12 |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -0.15, 1.48, 3.31 | 12 | 1 | 12 |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | -0.00, 1.33, 3.53 | 12 | 1 | 12 |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | -0.01, 1.54, 3.53 | 12 | 1 | 12 |

</details>

<details>
<summary>Capybara bath, before segment change · 86,322 triangles in the ranked frame</summary>

View `pets (-3.82, -1.87)` at 12:06. Sources include `01-models.js packBuild, packPet and 03-game.js updatePen`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 28,882 triangles on visible shadow casters. [Screenshot](round-24/pc-perf-r24-capy-bath-before.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 0.00, -0.08, 0.00 | 23,916 | 1 | 23,916 |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 0.00, -0.08, 0.00 | 9,956 | 1 | 9,956 |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 0.00, 0.00, 0.00 | 4,610 | 1 | 4,610 |
| 4 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 0.00, 0.00, 0.00 | 2,862 | 1 | 2,862 |
| 5 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.99 | -4.38, 3.94, -2.98 | 1,260 | 12 | 1,260 |
| 6 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.99 | -4.56, 4.08, -3.04 | 1,260 | 12 | 1,260 |
| 7 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.99 | -4.42, 4.09, -3.16 | 1,260 | 12 | 1,260 |
| 8 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.99 | -4.66, 3.53, -3.13 | 1,260 | 12 | 1,260 |
| 9 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.99 | -4.42, 3.53, -3.29 | 1,260 | 12 | 1,260 |
| 10 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.99 | -4.65, 3.38, -3.12 | 1,260 | 12 | 1,260 |

</details>

<details>
<summary>Capybara bath, after segment change · 65,922 triangles in the ranked frame</summary>

View `pets (-3.82, -1.87)` at 12:06. Sources include `01-models.js packBuild, packPet and 03-game.js updatePen`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 28,882 triangles on visible shadow casters. [Screenshot](round-24/pc-perf-r24-capy-bath-after.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 0.00, -0.08, 0.00 | 23,916 | 1 | 23,916 |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 0.00, -0.08, 0.00 | 9,956 | 1 | 9,956 |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 0.00, 0.00, 0.00 | 4,610 | 1 | 4,610 |
| 4 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 0.00, 0.00, 0.00 | 2,862 | 1 | 2,862 |
| 5 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.38, 3.94, -2.98 | 660 | 12 | 660 |
| 6 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.54, 4.09, -3.06 | 660 | 12 | 660 |
| 7 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.39, 4.08, -3.16 | 660 | 12 | 660 |
| 8 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.66, 3.53, -3.13 | 660 | 12 | 660 |
| 9 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.42, 3.53, -3.29 | 660 | 12 | 660 |
| 10 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.65, 3.38, -3.12 | 660 | 12 | 660 |

</details>

<details>
<summary>Capybara own, before segment change · 46,938 triangles in the ranked frame</summary>

View `home (0.00, 2.40)` at 12:07. Sources include `01-models.js packBuild, packPet and 03-game.js updatePen`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. The frustum estimate included 0 glow or transparent meshes and 328 triangles on visible shadow casters. [Screenshot](round-24/pc-perf-r24-capy-own-before.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | Capy / makePet(capybara) · Sphere outline | 2.00 × 2.00 × 1.99 | 1.43, 0.61, 2.44 | 1,260 | 12 | 1,260 |
| 2 | Capy / makePet(capybara) · Sphere outline | 2.00 × 2.00 × 1.99 | 1.55, 0.75, 2.58 | 1,260 | 12 | 1,260 |
| 3 | Capy / makePet(capybara) · Sphere outline | 2.00 × 2.00 × 1.99 | 1.61, 0.75, 2.41 | 1,260 | 12 | 1,260 |
| 4 | Capy / makePet(capybara) · Sphere outline | 2.00 × 2.00 × 1.99 | 1.71, 0.20, 2.59 | 1,260 | 12 | 1,260 |
| 5 | Capy / makePet(capybara) · Sphere outline | 2.00 × 2.00 × 1.99 | 1.70, 0.05, 2.59 | 1,260 | 12 | 1,260 |
| 6 | Capy / makePet(capybara) · Sphere outline | 2.00 × 2.00 × 1.99 | 1.71, 0.20, 2.31 | 1,260 | 12 | 1,260 |
| 7 | Capy / makePet(capybara) · Sphere outline | 2.00 × 2.00 × 1.99 | 1.70, 0.05, 2.31 | 1,260 | 12 | 1,260 |
| 8 | Capy / makePet(capybara) · Sphere outline | 2.00 × 2.00 × 1.99 | 2.05, 0.48, 2.46 | 1,260 | 12 | 1,260 |
| 9 | Capy / makePet(capybara) · Sphere outline | 2.00 × 2.00 × 1.99 | 2.38, 0.21, 2.63 | 1,260 | 12 | 1,260 |
| 10 | Capy / makePet(capybara) · Sphere outline | 2.00 × 2.00 × 1.99 | 2.37, 0.05, 2.62 | 1,260 | 12 | 1,260 |

</details>

<details>
<summary>Capybara own, after segment change · 26,538 triangles in the ranked frame</summary>

View `home (0.00, 2.40)` at 12:07. Sources include `01-models.js packBuild, packPet and 03-game.js updatePen`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. The frustum estimate included 0 glow or transparent meshes and 328 triangles on visible shadow casters. [Screenshot](round-24/pc-perf-r24-capy-own-after.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildHome, batch 1 · baked mesh | 12.08 × 2.55 × 10.12 | 0.00, 0.00, 0.00 | 1,032 | 1 | 1,032 |
| 2 | buildHome, batch 1 · baked mesh outline | 12.10 × 2.60 × 10.18 | 0.00, 0.00, 0.00 | 888 | 1 | 888 |
| 3 | Capy / makePet(capybara) · Sphere outline | 2.00 × 2.00 × 1.98 | 1.43, 0.62, 2.44 | 660 | 12 | 660 |
| 4 | Capy / makePet(capybara) · Sphere outline | 2.00 × 2.00 × 1.98 | 1.56, 0.77, 2.31 | 660 | 12 | 660 |
| 5 | Capy / makePet(capybara) · Sphere outline | 2.00 × 2.00 × 1.98 | 1.61, 0.77, 2.49 | 660 | 12 | 660 |
| 6 | Capy / makePet(capybara) · Sphere outline | 2.00 × 2.00 × 1.98 | 1.71, 0.20, 2.60 | 660 | 12 | 660 |
| 7 | Capy / makePet(capybara) · Sphere outline | 2.00 × 2.00 × 1.98 | 1.70, 0.05, 2.60 | 660 | 12 | 660 |
| 8 | Capy / makePet(capybara) · Sphere outline | 2.00 × 2.00 × 1.98 | 1.71, 0.20, 2.30 | 660 | 12 | 660 |
| 9 | Capy / makePet(capybara) · Sphere outline | 2.00 × 2.00 × 1.98 | 1.70, 0.05, 2.30 | 660 | 12 | 660 |
| 10 | Capy / makePet(capybara) · Sphere outline | 2.00 × 2.00 × 1.98 | 2.05, 0.49, 2.46 | 660 | 12 | 660 |

</details>

<details>
<summary>Beach campsite at night · 46,785 triangles in the ranked frame</summary>

View `beach (-22.00, 3.80)` at 22:08. Sources include `02-world.js busStopBeach and busTick`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 5 glow or transparent meshes and 17,756 triangles on visible shadow casters. [Screenshot](round-24/pc-perf-r24-camp-night.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildBeach, batch 4 · baked mesh outline | 171.62 × 48.37 × 483.81 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 |
| 2 | buildBeach, batch 4 · baked mesh | 170.71 × 47.47 × 482.03 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 |
| 3 | buildBeach, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 0.00, 0.00, 0.00 | 5,276 | 1 | 5,276 |
| 4 | buildBeach, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 0.00, 0.00, 0.00 | 5,256 | 1 | 5,256 |
| 5 | buildBeach, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 0.00, 0.00, 0.00 | 3,436 | 1 | 3,436 |
| 6 | buildBeach, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 0.00, 0.00, 0.00 | 3,302 | 1 | 3,302 |
| 7 | buildBeach, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 0.00, 0.00, 0.00 | 2,880 | 1 | 2,880 |
| 8 | buildBeach, batch 0 · baked mesh outline | 29.30 × 6.27 × 23.21 | 0.00, 0.00, 0.00 | 2,792 | 1 | 2,792 |
| 9 | buildBeach, batch 0 · baked mesh outline | 43.11 × 4.96 × 23.46 | 0.00, 0.00, 0.00 | 1,284 | 1 | 1,284 |
| 10 | buildBeach, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 0.00, 0.00, 0.00 | 1,174 | 1 | 1,174 |

</details>

<details>
<summary>Beach campsite at dawn · 40,377 triangles in the ranked frame</summary>

View `beach (-23.50, 6.85)` at 07:03. Sources include `02-world.js busStopBeach`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 1 glow or transparent meshes and 15,148 triangles on visible shadow casters. [Screenshot](round-24/pc-perf-r24-camp-dawn.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildBeach, batch 4 · baked mesh outline | 171.62 × 48.37 × 483.81 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 |
| 2 | buildBeach, batch 4 · baked mesh | 170.71 × 47.47 × 482.03 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 |
| 3 | buildBeach, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 0.00, 0.00, 0.00 | 5,276 | 1 | 5,276 |
| 4 | buildBeach, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 0.00, 0.00, 0.00 | 5,256 | 1 | 5,256 |
| 5 | buildBeach, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 0.00, 0.00, 0.00 | 3,436 | 1 | 3,436 |
| 6 | buildBeach, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 0.00, 0.00, 0.00 | 3,302 | 1 | 3,302 |
| 7 | buildBeach, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 0.00, 0.00, 0.00 | 2,880 | 1 | 2,880 |
| 8 | buildBeach, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 0.00, 0.00, 0.00 | 1,462 | 1 | 1,462 |
| 9 | buildBeach, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 0.00, 0.00, 0.00 | 1,174 | 1 | 1,174 |
| 10 | buildBeach, batch 0 · baked mesh outline | 33.34 × 3.17 × 15.03 | 0.00, 0.00, 0.00 | 1,024 | 1 | 1,024 |

</details>

<details>
<summary>Home garden, ripe winter crops · 689,132 triangles in the ranked frame</summary>

View `city (-125.50, 19.20)` at 12:06. Sources include `03-game.js plotRefresh and buildWinterCrop`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 20 glow or transparent meshes and 258,478 triangles on visible shadow casters. [Screenshot](round-24/pc-perf-r24-garden-day.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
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
<summary>Home garden at night · 348,771 triangles in the ranked frame</summary>

View `city (-124.00, 28.00)` at 21:18. Sources include `02-world.js buildYard and 03-game.js plotRefresh`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 2 glow or transparent meshes and 121,740 triangles on visible shadow casters. [Screenshot](round-24/pc-perf-r24-garden-night.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 |
| 4 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 |
| 5 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 0.00, 0.00, 0.00 | 9,438 | 1 | 9,438 |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 8.77 × 29.21 | 0.00, 0.00, 0.00 | 8,976 | 1 | 8,976 |
| 8 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 0.00, 0.00, 0.00 | 8,946 | 1 | 8,946 |
| 9 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 0.00, 0.00, 0.00 | 8,832 | 1 | 8,832 |
| 10 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 0.00, 0.00, 0.00 | 8,798 | 1 | 8,798 |

</details>

<details>
<summary>Home dance-off during song · 7,172 triangles in the ranked frame</summary>

View `home (0.00, 1.65)` at 23:02. Sources include `09-mainloop.js dnBegin and dnDiscoOn`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. The frustum estimate included 7 glow or transparent meshes and 3,114 triangles on visible shadow casters. [Screenshot](round-24/pc-perf-r24-duet.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildHome, batch 1 · baked mesh | 12.08 × 2.55 × 10.12 | 0.00, 0.00, 0.00 | 1,032 | 1 | 1,032 |
| 2 | buildHome, batch 1 · baked mesh outline | 12.10 × 2.60 × 10.18 | 0.00, 0.00, 0.00 | 888 | 1 | 888 |
| 3 | discoball / buildFurn · Sphere outline | 0.79 × 0.79 × 0.78 | 0.00, 2.38, -1.60 | 468 | 1 | 468 |
| 4 | discoball / buildFurn · Sphere | 0.76 × 0.76 × 0.75 | 0.00, 2.38, -1.60 | 468 | 1 | 468 |
| 5 | dance avatar · baked mesh | 0.64 × 0.81 × 0.55 | -0.86, 1.07, -0.35 | 416 | 2 | 416 |
| 6 | Poppy / peer avatar · baked mesh | 0.64 × 0.81 × 0.55 | 0.90, 1.14, -0.35 | 416 | 2 | 416 |
| 7 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | -0.97, 0.62, -0.28 | 180 | 4 | 180 |
| 8 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | -0.75, 0.62, -0.28 | 180 | 4 | 180 |
| 9 | Poppy / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 0.99, 0.62, -0.35 | 180 | 4 | 180 |
| 10 | Poppy / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 0.78, 0.62, -0.35 | 180 | 4 | 180 |

</details>

<details>
<summary>Velvet Room table · 49,334 triangles in the ranked frame</summary>

View `mafia (0.20, 2.77)` at 21:19. Sources include `09-mainloop.js buildMafia and mfNpcs`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. The frustum estimate included 11 glow or transparent meshes and 13,216 triangles on visible shadow casters. [Screenshot](round-24/pc-perf-r24-velvet-night.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildMafia, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 0.00, 0.00, 0.00 | 11,404 | 1 | 11,404 |
| 2 | buildMafia, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 0.00, 0.00, 0.00 | 8,988 | 1 | 8,988 |
| 3 | buildMafia, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | -4.80, 1.26, -2.12 | 2,048 | 1 | 2,048 |
| 4 | buildMafia, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | -4.60, 0.00, -2.10 | 800 | 1 | 800 |
| 5 | buildMafia, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | -4.60, 0.00, -2.10 | 800 | 1 | 800 |
| 6 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 8.70, 1.13, -4.83 | 620 | 2 | 620 |
| 7 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 7.40, 1.10, -6.50 | 620 | 2 | 620 |
| 8 | buildMafia, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | -3.60, 0.00, -3.58 | 432 | 1 | 432 |
| 9 | buildMafia, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | -1.60, 1.72, -3.79 | 400 | 4 | 400 |
| 10 | buildMafia, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | -1.60, 1.72, -3.79 | 400 | 4 | 400 |

</details>

<details>
<summary>Pet Shop small animals · 75,742 triangles in the ranked frame</summary>

View `pets (0.00, 3.80)` at 12:06. Sources include `02-world.js buildPetShop`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 29,758 triangles on visible shadow casters. [Screenshot](round-24/pc-perf-r24-animals-petshop-0.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 0.00, -0.08, 0.00 | 23,916 | 1 | 23,916 |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 0.00, -0.08, 0.00 | 9,956 | 1 | 9,956 |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 0.00, 0.00, 0.00 | 4,610 | 1 | 4,610 |
| 4 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 0.00, 0.00, 0.00 | 2,862 | 1 | 2,862 |
| 5 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.66, 3.53, -3.13 | 660 | 9 | 660 |
| 6 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.65, 3.38, -3.12 | 660 | 9 | 660 |
| 7 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.42, 3.53, -3.29 | 660 | 9 | 660 |
| 8 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.41, 3.38, -3.28 | 660 | 9 | 660 |
| 9 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.73, 3.81, -3.49 | 660 | 9 | 660 |
| 10 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -5.05, 3.54, -3.68 | 660 | 9 | 660 |

</details>

<details>
<summary>Pet Shop capybara bath · 65,922 triangles in the ranked frame</summary>

View `pets (-3.30, -1.70)` at 12:07. Sources include `02-world.js buildPetShop and 01-models.js packBuild`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 28,882 triangles on visible shadow casters. [Screenshot](round-24/pc-perf-r24-animals-petshop-1.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 0.00, -0.08, 0.00 | 23,916 | 1 | 23,916 |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 0.00, -0.08, 0.00 | 9,956 | 1 | 9,956 |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 0.00, 0.00, 0.00 | 4,610 | 1 | 4,610 |
| 4 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 0.00, 0.00, 0.00 | 2,862 | 1 | 2,862 |
| 5 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.38, 3.94, -2.98 | 660 | 12 | 660 |
| 6 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.36, 4.08, -3.16 | 660 | 12 | 660 |
| 7 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.53, 4.09, -3.09 | 660 | 12 | 660 |
| 8 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.42, 3.53, -3.29 | 660 | 12 | 660 |
| 9 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.66, 3.53, -3.13 | 660 | 12 | 660 |
| 10 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.41, 3.38, -3.28 | 660 | 12 | 660 |

</details>

<details>
<summary>Pet Shop big animals · 103,152 triangles in the ranked frame</summary>

View `pets (3.80, 0.40)` at 12:07. Sources include `02-world.js buildPetShop and 03-game.js updatePen`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 29,640 triangles on visible shadow casters. [Screenshot](round-24/pc-perf-r24-animals-petshop-3.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 0.00, -0.08, 0.00 | 23,916 | 1 | 23,916 |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 0.00, -0.08, 0.00 | 9,956 | 1 | 9,956 |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 0.00, 0.00, 0.00 | 4,610 | 1 | 4,610 |
| 4 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 0.00, 0.00, 0.00 | 2,862 | 1 | 2,862 |
| 5 | bear / buildActors · baked mesh outline | 1.15 × 1.15 × 1.06 | -5.35, 7.33, -2.97 | 1,320 | 1 | 1,320 |
| 6 | bear / buildActors · baked mesh | 1.12 × 1.12 × 1.05 | -5.35, 7.33, -2.97 | 1,320 | 1 | 1,320 |
| 7 | bear / buildActors · Sphere outline | 0.83 × 0.83 × 0.83 | -5.35, 8.53, -2.46 | 1,064 | 1 | 1,064 |
| 8 | bear / buildActors · Sphere | 0.80 × 0.80 × 0.80 | -5.35, 8.53, -2.46 | 1,064 | 1 | 1,064 |
| 9 | bear / buildActors · Sphere outline | 1.03 × 1.03 × 1.02 | -5.35, 7.38, -2.08 | 884 | 1 | 884 |
| 10 | bear / buildActors · Sphere | 1.00 × 1.00 × 0.99 | -5.35, 7.38, -2.08 | 884 | 1 | 884 |

</details>

<details>
<summary>Farm chicken enclosure · 397,439 triangles in the ranked frame</summary>

View `city (-94.25, -96.50)` at 12:06. Sources include `02-world.js buildFarm`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 1 glow or transparent meshes and 132,136 triangles on visible shadow casters. [Screenshot](round-24/pc-perf-r24-animals-farm.eggs.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 |
| 4 | fa.sheep.adult.1 / farmFar · baked mesh | 0.87 × 1.11 × 1.54 | -124.12, 0.00, -100.26 | 11,460 | 4 | 11,460 |
| 5 | fa.sheep.adult.1 / farmFar · baked mesh | 0.87 × 1.11 × 1.54 | -127.17, 0.00, -101.04 | 11,460 | 4 | 11,460 |
| 6 | fa.sheep.adult.1 / farmFar · baked mesh | 0.87 × 1.11 × 1.54 | -129.70, 0.00, -100.07 | 11,460 | 4 | 11,460 |
| 7 | fa.sheep.baby.0 / farmFar · baked mesh | 0.92 × 1.10 × 1.47 | -129.06, 0.00, -99.05 | 11,460 | 3 | 11,460 |
| 8 | fa.sheep.adult.1 / farmFar · baked mesh | 0.87 × 1.11 × 1.54 | -126.53, 0.00, -94.17 | 11,460 | 4 | 11,460 |
| 9 | fa.sheep.baby.0 / farmFar · baked mesh | 0.92 × 1.10 × 1.47 | -132.01, 0.00, -97.64 | 11,460 | 3 | 11,460 |
| 10 | fa.sheep.baby.0 / farmFar · baked mesh | 0.92 × 1.10 × 1.47 | -133.80, 0.00, -92.45 | 11,460 | 3 | 11,460 |

</details>

<details>
<summary>Farm cow enclosure · 200,197 triangles in the ranked frame</summary>

View `city (-136.15, -107.80)` at 12:06. Sources include `02-world.js buildFarm`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 34,682 triangles on visible shadow casters. [Screenshot](round-24/pc-perf-r24-animals-farm.milk.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 |
| 5 | buildCity, batch 42 · baked mesh | 96.92 × 20.14 × 57.63 | 0.00, 0.00, 0.00 | 6,696 | 1 | 6,696 |
| 6 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 0.00, 0.00, 0.00 | 5,948 | 1 | 5,948 |
| 7 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 0.00, 0.00, 0.00 | 5,470 | 1 | 5,470 |
| 8 | buildCity, batch 42 · baked mesh | 92.57 × 25.06 × 55.29 | 0.00, 0.00, 0.00 | 5,106 | 1 | 5,106 |
| 9 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 0.00, 0.00, 0.00 | 228 | 22 (22 instanced here) | 5,016 |
| 10 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 0.00, 0.00, 0.00 | 76 | 63 (63 instanced here) | 4,788 |

</details>

<details>
<summary>Camp looking toward the fire · 48,683 triangles in the ranked frame</summary>

View `beach (-23.10, 6.10)` at 22:08. Sources include `02-world.js buildBeach`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 2 glow or transparent meshes and 17,986 triangles on visible shadow casters. [Screenshot](round-24/pc-perf-r24-opt-shore-0.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildBeach, batch 4 · baked mesh outline | 175.32 × 48.83 × 487.81 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 |
| 2 | buildBeach, batch 4 · baked mesh | 174.41 × 47.93 × 486.04 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 |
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
<summary>Camp looking toward the tent · 35,524 triangles in the ranked frame</summary>

View `beach (-23.40, 6.00)` at 22:08. Sources include `02-world.js buildBeach`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 2 glow or transparent meshes and 13,366 triangles on visible shadow casters. [Screenshot](round-24/pc-perf-r24-opt-shore-1.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildBeach, batch 4 · baked mesh outline | 175.32 × 48.83 × 487.81 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 |
| 2 | buildBeach, batch 4 · baked mesh | 174.41 × 47.93 × 486.04 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 |
| 3 | buildBeach, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 0.00, 0.00, 0.00 | 5,276 | 1 | 5,276 |
| 4 | buildBeach, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 0.00, 0.00, 0.00 | 5,256 | 1 | 5,256 |
| 5 | buildBeach, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 0.00, 0.00, 0.00 | 3,436 | 1 | 3,436 |
| 6 | buildBeach, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 0.00, 0.00, 0.00 | 3,302 | 1 | 3,302 |
| 7 | buildBeach, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 0.00, 0.00, 0.00 | 2,880 | 1 | 2,880 |
| 8 | buildBeach, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 0.00, 0.00, 0.00 | 1,174 | 1 | 1,174 |
| 9 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | -23.40, 1.50, 6.00 | 624 | 1 | 624 |
| 10 | buildBeach, batch 0 · baked mesh | 43.15 × 1.83 × 67.50 | 0.00, 0.00, 0.00 | 418 | 1 | 418 |

</details>

<details>
<summary>Pet Shop toward exit · 41,584 triangles in the ranked frame</summary>

View `pets (0.00, 3.80)` at 12:05. Sources include `02-world.js buildPetShop`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 28,766 triangles on visible shadow casters. [Screenshot](round-24/pc-perf-r24-opt-petshop-0.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 0.00, -0.08, 0.00 | 23,916 | 1 | 23,916 |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 0.00, -0.08, 0.00 | 9,956 | 1 | 9,956 |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 0.00, 0.00, 0.00 | 4,610 | 1 | 4,610 |
| 4 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 0.00, 0.00, 0.00 | 2,862 | 1 | 2,862 |
| 5 | buildPetShop, batch 1 · baked mesh | 12.23 × 7.84 × 9.86 | 0.00, 0.00, 0.00 | 156 | 1 | 156 |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | -0.10, 1.45, 3.88 | 12 | 1 | 12 |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 0.13, 1.48, 3.88 | 12 | 1 | 12 |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -0.27, 1.33, 3.65 | 12 | 2 | 12 |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 0.27, 1.33, 3.65 | 12 | 2 | 12 |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | -0.00, 1.33, 3.67 | 12 | 1 | 12 |

</details>

<details>
<summary>Pet Shop toward side wall · 42,550 triangles in the ranked frame</summary>

View `pets (3.10, -0.80)` at 12:05. Sources include `02-world.js buildPetShop`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 29,282 triangles on visible shadow casters. [Screenshot](round-24/pc-perf-r24-opt-petshop-1.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 0.00, -0.08, 0.00 | 23,916 | 1 | 23,916 |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 0.00, -0.08, 0.00 | 9,956 | 1 | 9,956 |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 0.00, 0.00, 0.00 | 4,610 | 1 | 4,610 |
| 4 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 0.00, 0.00, 0.00 | 2,862 | 1 | 2,862 |
| 5 | Ms. Paws / buildActors · baked mesh | 0.62 × 0.56 × 0.71 | 6.25, 1.10, 2.40 | 420 | 1 | 420 |
| 6 | Ms. Paws / buildActors · baked mesh outline | 0.68 × 0.63 × 0.77 | 6.25, 1.10, 2.40 | 324 | 1 | 324 |
| 7 | buildPetShop, batch 1 · baked mesh | 12.23 × 7.84 × 9.86 | 0.00, 0.00, 0.00 | 156 | 1 | 156 |
| 8 | Ms. Paws / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 6.42, 1.05, 2.16 | 24 | 2 | 24 |
| 9 | Ms. Paws / buildActors · baked mesh outline | 0.25 × 0.68 × 0.33 | 6.31, 0.62, 2.31 | 24 | 2 | 24 |
| 10 | Ms. Paws / buildActors · baked mesh outline | 0.50 × 0.70 × 0.33 | 6.25, 0.00, 2.40 | 24 | 1 | 24 |

</details>

<details>
<summary>Velvet Room darts lane · 21,164 triangles in the ranked frame</summary>

View `mafia (8.80, -7.20)` at 21:37. Sources include `09-mainloop.js buildMafia and mfDartStart`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. The frustum estimate included 1 glow or transparent meshes and 11,404 triangles on visible shadow casters. [Screenshot](round-24/iphone-perf-r24-darts.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildMafia, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 0.00, 0.00, 0.00 | 11,404 | 1 | 11,404 |
| 2 | buildMafia, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 0.00, 0.00, 0.00 | 8,988 | 1 | 8,988 |
| 3 | buildMafia, batch 0 · Cylinder outline | 0.56 × 0.07 × 0.56 | 8.80, 1.78, -10.29 | 160 | 1 | 160 |
| 4 | buildMafia, batch 0 · Cylinder | 0.54 × 0.05 × 0.54 | 8.80, 1.78, -10.29 | 160 | 1 | 160 |
| 5 | buildMafia, batch 0 · Extrude | 0.77 × 0.67 × 0.06 | 11.29, 1.60, -8.90 | 128 | 1 | 128 |
| 6 | buildMafia, batch 0 · Circle | 0.50 × 0.50 × 0.00 | 8.80, 1.78, -10.23 | 40 | 1 | 40 |
| 7 | buildMafia scene group · Cylinder | 0.02 × 0.05 × 0.02 | 8.84, 1.82, -10.08 | 32 | 3 | 32 |
| 8 | buildMafia scene group · Cylinder | 0.02 × 0.05 × 0.02 | 8.77, 1.88, -10.08 | 32 | 3 | 32 |
| 9 | buildMafia scene group · Cylinder | 0.02 × 0.05 × 0.02 | 8.82, 2.04, -10.07 | 32 | 3 | 32 |
| 10 | buildMafia scene group · Cylinder | 0.01 × 0.03 × 0.01 | 8.87, 1.88, -9.97 | 24 | 6 | 24 |

</details>

## Self-review

The new campsite finding repeated twice with the visitor stationary and the owner switching between awake and asleep. The marshmallow reward survived a reload in the recorded control and was excluded. The two duet clients decoded the same audio track and agreed on both final scores. I checked the score-card ratings separately on each side. No game console error appeared in the completed campsite, garden, duet, delivery and regression probes. Round 23 retests and known Mafia vote and dance-off issues stay out of new finding counts. Renderer submissions and frame rates come from separate measurements on shared SwiftShader.

## Suggested fix order

| Priority | Find | Likely cause and change to try |
| --- | --- | --- |
| 1 | C01 | `js/02-world.js` · `campOn`, `busTick`. Share a built-camp flag while its owner is on the beach, with sleep controlling bed occupancy separately. Reuse that shared flag for furniture, prompt availability and collision. |
| 2 | B01 | `js/09-mainloop.js` · `dnEnd`, `css/style-1.css` · `.dnRB .dnResultNote`. Put the explanation inside the styled result header and keep it inside the screen margins on a sideways phone. |
| 3 | B02 | `js/09-mainloop.js` · `dnResultCards`. Share the final star rating with the final score, or leave the remote rating blank when only partial note counts are available. |
| 4 | A01 | `js/02-world.js` · `buildBeach`. Check the broad `st` mesh chunks near the campsite. Keep nearby tent approaches, the kiosk and far shoreline fixtures in separately cullable chunks. |
| 5 | A02 | `js/02-world.js` · `buildPetShop`. Split the shell by floor and by wall bay. Keep the atrium and stair sightlines open. |

**A: 2**, **B: 2**, **C: 1**. Evidence contains **485 screenshots** and **8 clips**. The commit contains only the report and evidence.
