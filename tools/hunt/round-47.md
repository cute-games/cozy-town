# Cozy Town bug hunt · Round 47

Played **2026120632**, commit **`a575561b`**. The later tip a65cdf8f carries the same game build. Local Playwright Chromium profiles were PC 1366 × 768 with keyboard and mouse, iPad landscape 1180 × 820 with touch and sideways iPhone 844 × 390 with touch. Replays use both themes, day, night and winter snow. Six separate saves used one local relay. Fixtures staged time, starting resources and inspection cameras. The playtest used game actions on the pinned source.

**New findings** · 0 lag · 3 scuff · 1 not working.

## VERIFY · Round 46 fixes

PC and iPad played the owner. An iPad and a sideways iPhone inspected the other player in separate replays, in light and dark themes. Time readings below use game movement deltas. A staged follower position is described where used.

| ID | Result | Evidence |
| --- | --- | --- |
| R46 B01 · Stair pauses | **Fixed in the sampled routes**. The dog, cat and bunny used their own landing or stair heights while the owner paused on each climb. | [iPad](round-47/ipad-r47-pet-stairs-pause-1-dark.jpg) · [iPad](round-47/ipad-r47-pet-stairs-pause-2-dark.jpg) · [Sideways iPhone](round-47/iphone-r47-pet-stairs-pause-1-light.jpg) · [Sideways iPhone](round-47/iphone-r47-pet-stairs-pause-2-light.jpg) |
| R46 C01 · Own dog directly above | **Partial.** 10/10 same-x/z controls recovered onto supported ground within 2.52 s. The west-aisle result depends on the owner’s bearing. A recovery can set the correct height and still put the dog in the stair footprint. See C01. | [PC](round-47/pc-r47-owned-pet-catch-floor2-light.jpg) · [PC](round-47/pc-r47-owned-pet-catch-floor3-light.jpg) · [iPad](round-47/ipad-r47-owned-pet-catch-floor2-dark.jpg) · [iPad](round-47/ipad-r47-owned-pet-catch-floor3-dark.jpg) · [PC](round-47/pc-r47-owned-ground-2-open-light.jpg) · [PC](round-47/pc-r47-owned-ground-2-stairs-light.jpg) · [PC](round-47/pc-r47-owned-ground-2-stairs-alt-light.jpg) · [PC](round-47/pc-r47-owned-ground-3-open-light.jpg) · [PC](round-47/pc-r47-owned-ground-3-stairs-light.jpg) · [PC](round-47/pc-r47-owned-ground-3-stairs-alt-light.jpg) · [PC](round-47/pc-r47-owned-ground-corner-2-light.jpg) · [PC](round-47/pc-r47-owned-ground-corner-3-light.jpg) · [iPad](round-47/ipad-r47-owned-ground-corner-2-dark.jpg) · [iPad](round-47/ipad-r47-owned-ground-corner-3-dark.jpg) |
| R46 C02 · Friends Go across atrium | **Fixed in timed replays**. Times start at the first peer update at the actual destination. The recovery can reposition the dog after it waits. Watcher photos show both sides. | [iPad](round-47/ipad-r47-pet-warp-2-before-dark.jpg) · [iPad](round-47/ipad-r47-pet-warp-2-after-dark.jpg) · [Sideways iPhone](round-47/iphone-r47-pet-warp-2-before-light.jpg) · [Sideways iPhone](round-47/iphone-r47-pet-warp-2-after-light.jpg) · [Sideways iPhone](round-47/iphone-r47-pet-warp-3-before-light.jpg) · [Sideways iPhone](round-47/iphone-r47-pet-warp-3-after-light.jpg) · [iPad](round-47/ipad-r47-pet-warp-retry-3-before-dark.jpg) · [iPad](round-47/ipad-r47-pet-warp-retry-3-after-dark.jpg) |
| R46 B02 · Beach return boardwalk and pier | **Fixed**. 10/10 watcher checkpoints matched: sand 0.000 m, return planks 0.075 m and sea pier 0.140 m. | [iPad](round-47/ipad-r47-beach-footing-plank-edge-dark.jpg) · [iPad](round-47/ipad-r47-beach-footing-pier-dark.jpg) · [Sideways iPhone](round-47/iphone-r47-beach-footing-plank-edge-light.jpg) · [Sideways iPhone](round-47/iphone-r47-beach-footing-pier-light.jpg) |
| Ordinary pet following | 2,037 already-visible samples while the owner was reported walking. 0 advances exceeded 0.75 m in one update. 2 also exceeded 0.75 m after movement had stopped. The movement traces include both stair descents, two upper-rail circuits and pauses. The deliberate Friends Go test is timed separately. | [iPad](round-47/ipad-r47-pet-stairs-west-north-3-dark.jpg) · [iPad](round-47/ipad-r47-pet-stairs-east-south-return-3-dark.jpg) · [iPad](round-47/ipad-r47-pet-stairs-ground-finish-dark.jpg) · [Sideways iPhone](round-47/iphone-r47-pet-stairs-west-north-3-light.jpg) · [Sideways iPhone](round-47/iphone-r47-pet-stairs-east-south-return-3-light.jpg) · [Sideways iPhone](round-47/iphone-r47-pet-stairs-ground-finish-light.jpg) |

**Largest discontinuities.** The flag describes the owner’s latest presence packet, which can read stationary during a steering pause. Compare the sustained walk samples separately.

| Route phase | Pet | One-update displacement | Prior recovery timer | Owner local x, z |
| --- | --- | --- | --- | --- |
| down west top | Bun | 6.39 m | 2.52 s | (-4.73, 0.48) |
| down west top | Bun | 3.22 m | 2.51 s | (-4.78, 3.38) |

### Pet Shop landings

| Watcher | Flight | Owner coordinate and height | Pets’ height and sampled support | Evidence |
| --- | --- | --- | --- | --- |
| iPad | pause-1 | (-5.96, 2.25) · 1.71 m | Waffles 0.968 m / 0.968 m · Mochi 0.374 m / 0.374 m · Bun 0.000 m / 0.000 m | [iPad](round-47/ipad-r47-pet-stairs-pause-1-dark.jpg) |
| iPad | pause-2 | (5.96, 2.21) · 5.08 m | Waffles 4.204 m / 4.204 m · Mochi 3.564 m / 3.564 m · Bun 3.686 m / 3.686 m | [iPad](round-47/ipad-r47-pet-stairs-pause-2-dark.jpg) |
| Sideways iPhone | pause-1 | (-5.96, 2.25) · 1.70 m | Waffles 0.524 m / 0.524 m · Mochi 0.353 m / 0.353 m · Bun 0.000 m / 0.000 m | [Sideways iPhone](round-47/iphone-r47-pet-stairs-pause-1-light.jpg) |
| Sideways iPhone | pause-2 | (5.95, 2.32) · 4.99 m | Waffles 3.821 m / 3.821 m · Mochi 3.340 m / 3.340 m · Bun 3.677 m / 3.677 m | [Sideways iPhone](round-47/iphone-r47-pet-stairs-pause-2-light.jpg) |

### Own-dog timer and destination

The starting dog was standing on the requested upper floor. The owner stayed directly below or less than 0.90 m horizontally from that point. A recovery requires ground support and a final distance within 2.50 m.

| Owner | Dog’s starting floor | Ground position or fixture | Time to supported ground | Final dog x, z and support | Evidence |
| --- | --- | --- | --- | --- | --- |
| PC light | 2 | (-4.29, 2.93) | Unsupported after 3.6 s | (-5.91, 1.76) · unsupported | [PC](round-47/pc-r47-owned-pet-catch-floor2-light.jpg) |
| PC light | 3 | (-4.29, 2.93) | Unsupported after 3.6 s | (-5.91, 1.76) · unsupported | [PC](round-47/pc-r47-owned-pet-catch-floor3-light.jpg) |
| iPad dark | 2 | (-4.29, 2.93) | 2.52 s | (-2.74, 4.20) · 0.00 m | [iPad](round-47/ipad-r47-owned-pet-catch-floor2-dark.jpg) |
| iPad dark | 3 | (-4.29, 2.93) | 2.53 s | (-2.74, 4.20) · 0.00 m | [iPad](round-47/ipad-r47-owned-pet-catch-floor3-dark.jpg) |
| PC light | 2 | (3.83, -0.85) · open | 2.52 s | (5.59, -1.79) · 0.00 m | [PC](round-47/pc-r47-owned-ground-2-open-light.jpg) |
| PC light | 2 | (-4.29, 2.93) · stairs | 2.52 s | (-2.29, 2.99) · 0.00 m | [PC](round-47/pc-r47-owned-ground-2-stairs-light.jpg) |
| PC light | 2 | (-4.29, 2.93) · stairs-alt | 2.52 s | (-4.23, 0.93) · 0.00 m | [PC](round-47/pc-r47-owned-ground-2-stairs-alt-light.jpg) |
| PC light | 3 | (3.83, -0.85) · open | 2.52 s | (5.59, -1.79) · 0.00 m | [PC](round-47/pc-r47-owned-ground-3-open-light.jpg) |
| PC light | 3 | (-4.29, 2.93) · stairs | 2.52 s | (-2.29, 2.99) · 0.00 m | [PC](round-47/pc-r47-owned-ground-3-stairs-light.jpg) |
| PC light | 3 | (-4.29, 2.93) · stairs-alt | 2.52 s | (-4.23, 0.93) · 0.00 m | [PC](round-47/pc-r47-owned-ground-3-stairs-alt-light.jpg) |
| PC light | 2 | (-4.29, 2.93) · west stair corner | 2.52 s | (-2.74, 4.20) · 0.00 m | [PC](round-47/pc-r47-owned-ground-corner-2-light.jpg) |
| PC light | 3 | (-4.29, 2.93) · west stair corner | 2.52 s | (-2.74, 4.20) · 0.00 m | [PC](round-47/pc-r47-owned-ground-corner-3-light.jpg) |
| iPad dark | 2 | (-4.29, 2.93) · west stair corner | 2.52 s | (-2.74, 4.20) · 0.00 m | [iPad](round-47/ipad-r47-owned-ground-corner-2-dark.jpg) |
| iPad dark | 3 | (-4.29, 2.93) · west stair corner | 2.52 s | (-2.74, 4.20) · 0.00 m | [iPad](round-47/ipad-r47-owned-ground-corner-3-dark.jpg) |

### Friends Go timing

| Watcher | Floor | Owner before and after | Time to supported spot within 2 m | Evidence |
| --- | --- | --- | --- | --- |
| iPad dark | 2 | (-3.67, 1.46) → (3.76, 1.52) | 2.38 s | [iPad](round-47/ipad-r47-pet-warp-2-before-dark.jpg) · [iPad](round-47/ipad-r47-pet-warp-2-waiting-dark.jpg) · [iPad](round-47/ipad-r47-pet-warp-2-after-dark.jpg) · [PC](round-47/pc-r47-pet-warp-2-owner-dark.jpg) |
| Sideways iPhone light | 2 | (-3.67, 1.46) → (3.76, 1.52) | 2.36 s | [Sideways iPhone](round-47/iphone-r47-pet-warp-2-before-light.jpg) · [Sideways iPhone](round-47/iphone-r47-pet-warp-2-waiting-light.jpg) · [Sideways iPhone](round-47/iphone-r47-pet-warp-2-after-light.jpg) · [PC](round-47/pc-r47-pet-warp-2-owner-light.jpg) |
| Sideways iPhone light | 3 | (3.67, 1.46) → (-3.76, 1.52) | 2.30 s | [Sideways iPhone](round-47/iphone-r47-pet-warp-3-before-light.jpg) · [Sideways iPhone](round-47/iphone-r47-pet-warp-3-waiting-light.jpg) · [Sideways iPhone](round-47/iphone-r47-pet-warp-3-after-light.jpg) · [PC](round-47/pc-r47-pet-warp-3-owner-light.jpg) |
| iPad dark | 3 | (3.67, 1.46) → (-3.76, 1.52) | 2.34 s | [iPad](round-47/ipad-r47-pet-warp-retry-3-before-dark.jpg) · [iPad](round-47/ipad-r47-pet-warp-retry-3-waiting-dark.jpg) · [iPad](round-47/ipad-r47-pet-warp-retry-3-after-dark.jpg) · [PC](round-47/pc-r47-pet-warp-retry-3-owner-dark.jpg) |

### Beach transition and pier

| Watcher | Point | Local x, z | Feet above baseline / top surface | Evidence |
| --- | --- | --- | --- | --- |
| iPad dark | sand | (-24.29, 1.49) | 0.000 m / -0.000 m | [iPad](round-47/ipad-r47-beach-footing-sand-dark.jpg) |
| iPad dark | plank-edge | (-24.32, 0.86) | 0.075 m / 0.075 m | [iPad](round-47/ipad-r47-beach-footing-plank-edge-dark.jpg) |
| iPad dark | planks | (-24.31, 0.32) | 0.075 m / 0.075 m | [iPad](round-47/ipad-r47-beach-footing-planks-dark.jpg) |
| iPad dark | planks-other-end | (-27.10, -0.29) | 0.075 m / 0.075 m | [iPad](round-47/ipad-r47-beach-footing-planks-other-end-dark.jpg) |
| iPad dark | pier | (17.37, -14.00) | 0.140 m / 0.140 m | [iPad](round-47/ipad-r47-beach-footing-pier-dark.jpg) |
| Sideways iPhone light | sand | (-24.30, 1.53) | 0.000 m / -0.000 m | [Sideways iPhone](round-47/iphone-r47-beach-footing-sand-light.jpg) |
| Sideways iPhone light | plank-edge | (-24.29, 0.75) | 0.075 m / 0.075 m | [Sideways iPhone](round-47/iphone-r47-beach-footing-plank-edge-light.jpg) |
| Sideways iPhone light | planks | (-24.32, 0.40) | 0.075 m / 0.075 m | [Sideways iPhone](round-47/iphone-r47-beach-footing-planks-light.jpg) |
| Sideways iPhone light | planks-other-end | (-26.91, -0.02) | 0.075 m / 0.075 m | [Sideways iPhone](round-47/iphone-r47-beach-footing-planks-other-end-light.jpg) |
| Sideways iPhone light | pier | (17.11, -14.00) | 0.140 m / 0.140 m | [Sideways iPhone](round-47/iphone-r47-beach-footing-pier-light.jpg) |

## Six-client playtest

All six clients joined one local presence relay. Each saw five peers on the pinned build. Camera, Biscuit and Watcher worked in town. Fern, Pip and Ash played at the club table with the regulars.

**Mafia game 1.** Fern as Mafia, Pip as Townsfolk, Ash as Mafia. Mafia won in round 2. 5/5 logged body taps selected their targets. 👻 Round 1, night: Lucky Lucia was caught · 🗳️ Round 1, vote: Tony Meatball voted out (not Mafia) · 👻 Round 2, night: Mama Mozzare… was caught. The Mafia wins! 2 Mafia are still hiding and only 2 town players are left, so the town can't outvote them. 🎩 [iPad](round-47/ipad-r47-mafia-1-Fern-result.jpg) · [Sideways iPhone](round-47/iphone-r47-mafia-1-Pip-result.jpg) · [iPad](round-47/ipad-r47-mafia-1-Ash-result.jpg)

**Mafia game 2.** Fern as Doctor, Pip as Townsfolk, Ash as Detective. Mafia won in round 2. 4/4 logged body taps selected their targets. 👻 Round 1, night: Gina Gelato was caught · 🗳️ Round 1, vote: Paulie Pasta voted out (not Mafia) · 👻 Round 2, night: Fern was caught. The Mafia wins! 2 Mafia are still hiding and only 2 town players are left, so the town can't outvote them. 🎩 [iPad](round-47/ipad-r47-mafia-2-Fern-result.jpg) · [Sideways iPhone](round-47/iphone-r47-mafia-2-Pip-result.jpg) · [iPad](round-47/ipad-r47-mafia-2-Ash-result.jpg)

**Follow-up match.** The same three Mafia profiles ran one additional game after the town team signed off.

**Mafia game 3.** Fern as Mafia, Ash as Townsfolk, Pip as Mafia. Mafia won in round 3. 10/10 logged body taps selected their targets. 👻 Round 1, night: Ash was caught · 🩺 Round 2, night: the Doctor saved someone · 🗳️ Round 2, vote: Mama Mozzare… voted out (not Mafia) · 👻 Round 3, night: Paulie Pasta was caught. The Mafia wins! 2 Mafia are still hiding and only 2 town players are left, so the town can't outvote them. 🎩 [Sideways iPhone](round-47/iphone-r47-mafia-3-Fern-result.jpg) · [iPad](round-47/ipad-r47-mafia-3-Ash-result.jpg) · [iPad](round-47/ipad-r47-mafia-3-Pip-result.jpg)

| Phase | Role | Eyes shut | Player prompt |
| --- | --- | --- | --- |
| Night | Mafia | No | 🎩 Mafia · 👆 Tap who to catch |
| Night | Townsfolk | Yes | 🏮 Townsfolk · 😴 Eyes closed |
| Vote | Mafia | No | 🎩 Mafia · 👆 Tap who to vote out |
| Night | Doctor | No | 🩺 Doctor · 👆 Tap who to protect |
| Night | Detective | No | 🔍 Detective · 👆 Tap who to check |
| Vote | Doctor | No | 🩺 Doctor · 👆 Tap who to vote out |
| Vote | Eliminated player | No | 🏮 Townsfolk · 👻 Ghost: watch |
| Night | Eliminated player | No | 🏮 Townsfolk · 👻 Ghost: watch |

Picks used ray-confirmed body points and touch input. The table ran through night, dawn, day, voting and the result. [Sideways iPhone](round-47/iphone-r47-mafia-1-Pip-eyes.jpg) · [Sideways iPhone](round-47/iphone-r47-mafia-2-Pip-eyes.jpg) · [iPad](round-47/ipad-r47-mafia-3-Ash-ghost-vote.jpg) · [iPad](round-47/ipad-r47-mafia-1-Ash-night-body.jpg) · [iPad](round-47/ipad-r47-mafia-1-Fern-night-body.jpg) · [iPad](round-47/ipad-r47-mafia-1-Fern-vote-body.jpg) · [iPad](round-47/ipad-r47-mafia-2-Ash-night-body.jpg) · [iPad](round-47/ipad-r47-mafia-2-Fern-night-body.jpg) · [iPad](round-47/ipad-r47-mafia-2-Fern-vote-body.jpg) · [iPad](round-47/ipad-r47-mafia-3-Pip-night-body.jpg) · [iPad](round-47/ipad-r47-mafia-3-Pip-vote-body.jpg) · [Sideways iPhone](round-47/iphone-r47-mafia-3-Fern-night-body.jpg) · [Sideways iPhone](round-47/iphone-r47-mafia-3-Fern-vote-body.jpg) · [iPad](round-47/ipad-r47-door31-player.jpg) · [Sideways iPhone](round-47/iphone-r47-door31-player.jpg)

The iPad and sideways iPhone both responded to a look-around drag from the chair during voting. The new-finding count excludes behavior already tracked in the earlier Mafia rounds.

**Browser console.** The six-client run logged 6 WebGL context losses, 0 shader errors and 0 JavaScript page or HTTP errors.

## Team A · town routes and outside views

| Area or activity | Player or watcher evidence |
| --- | --- |
| Christmas square and Santa | [iPad](round-47/ipad-r47-santa-watches.jpg) · [Sideways iPhone](round-47/iphone-r47-santa-first.jpg) · [Sideways iPhone](round-47/iphone-r47-santa-repeat.jpg) · [PC](round-47/pc-r47-walk-xmas-santa-front-day.jpg) · [PC](round-47/pc-r47-walk-xmas-santa-front-night.jpg) · [PC](round-47/pc-r47-walk-xmas-santa-queue-day.jpg) · [PC](round-47/pc-r47-walk-xmas-santa-queue-night.jpg) · [PC](round-47/pc-r47-walk-xmas-santa-side-day.jpg) · [PC](round-47/pc-r47-walk-xmas-santa-side-night.jpg) · [PC](round-47/pc-r47-walk-christmas-tree-low-lights-day.jpg) · [PC](round-47/pc-r47-walk-christmas-tree-low-lights-night.jpg) |
| Friends Lane, knock, seat and leave | [Sideways iPhone](round-47/iphone-r47-friends-lane-knock.jpg) · [iPad](round-47/ipad-r47-friend-home-arrival.jpg) · [Sideways iPhone](round-47/iphone-r47-home-sees-visitor.jpg) · [iPad](round-47/ipad-r47-friends-guest-seat.jpg) · [Sideways iPhone](round-47/iphone-r47-friends-leave.jpg) |
| Clothes Shop purchase, mirror and pet Dress up | [iPad](round-47/ipad-perf-r47-clothes-vanity.jpg) · [iPad](round-47/ipad-r47-clothes-cap-watcher.jpg) · [Sideways iPhone](round-47/iphone-perf-r47-clothes-mirror-threshold.jpg) · [Sideways iPhone](round-47/iphone-r47-clothes-cap-mirror.jpg) · [Sideways iPhone](round-47/iphone-r47-clothes-cap-new.jpg) · [Sideways iPhone](round-47/iphone-r47-clothes-cap-owned.jpg) · [PC](round-47/pc-perf-r47-clothes-folded-south.jpg) · [PC](round-47/pc-perf-r47-clothes-racks.jpg) · [Sideways iPhone](round-47/iphone-perf-r47-dress-up-with-hat.jpg) · [Sideways iPhone](round-47/iphone-r47-dress-after-panel.jpg) · [Sideways iPhone](round-47/iphone-r47-dress-head-hat.jpg) |
| Apartments garden, flat doors and stairs | [Sideways iPhone](round-47/iphone-r47-apt-top-approach-2.jpg) · [Sideways iPhone](round-47/iphone-r47-apt-top-approach-3.jpg) · [Sideways iPhone](round-47/iphone-r47-apt-arrival-2.jpg) · [Sideways iPhone](round-47/iphone-r47-apt-arrival-3.jpg) · [iPad](round-47/ipad-r47-apartments-flat11-watcher.jpg) · [Sideways iPhone](round-47/iphone-r47-apartments-flat11-knock.jpg) · [Sideways iPhone](round-47/iphone-r47-apt-park-flat24.jpg) · [Sideways iPhone](round-47/iphone-r47-apartments-garden-after-exit.jpg) · [iPad](round-47/ipad-r47-walk-park-apartments-door-day.jpg) · [iPad](round-47/ipad-r47-walk-park-apartments-door-night.jpg) · [iPad](round-47/ipad-r47-walk-park-apartments-garden-low-day.jpg) · [iPad](round-47/ipad-r47-walk-park-apartments-garden-low-night.jpg) · [iPad](round-47/ipad-r47-walk-park-apartments-garden-path-day.jpg) · [iPad](round-47/ipad-r47-walk-park-apartments-garden-path-night.jpg) · [iPad](round-47/ipad-r47-stairs-apartments-2-approach.jpg) · [iPad](round-47/ipad-r47-stairs-apartments-2-arrival.jpg) · [iPad](round-47/ipad-r47-stairs-apartments-2-top.jpg) · [iPad](round-47/ipad-r47-stairs-apartments-3-approach.jpg) · [iPad](round-47/ipad-r47-stairs-apartments-3-arrival.jpg) · [iPad](round-47/ipad-r47-stairs-apartments-3-top.jpg) · [PC](round-47/pc-r47-stairs-apartments-2-approach.jpg) · [PC](round-47/pc-r47-stairs-apartments-2-arrival.jpg) · [PC](round-47/pc-r47-stairs-apartments-2-top.jpg) · [PC](round-47/pc-r47-stairs-apartments-3-approach.jpg) · [PC](round-47/pc-r47-stairs-apartments-3-arrival.jpg) · [PC](round-47/pc-r47-stairs-apartments-3-top.jpg) |
| Duck Pond feeding at the dock and shore | [iPad](round-47/ipad-perf-r47-duck-pond-deck-under.jpg) · [iPad](round-47/ipad-r47-duck-dock-sole-approach-edge-light.jpg) · [iPad](round-47/ipad-r47-duck-dock-sole-approach-near-light.jpg) · [iPad](round-47/ipad-r47-duck-dock-sole-dock-end-light.jpg) · [iPad](round-47/ipad-r47-duck-dock-sole-shore-control-light.jpg) · [iPad](round-47/ipad-r47-duck-dock-sole-wood-control-light.jpg) · [iPad](round-47/ipad-r47-duck-fed-watcher-end.jpg) · [iPad](round-47/ipad-r47-duck-fed-watcher-shore.jpg) · [Sideways iPhone](round-47/iphone-perf-r47-duck-pond-deck-back.jpg) · [Sideways iPhone](round-47/iphone-perf-r47-duck-pond-shore.jpg) · [Sideways iPhone](round-47/iphone-r47-duck-dock-sole-approach-edge-dark.jpg) · [Sideways iPhone](round-47/iphone-r47-duck-dock-sole-approach-near-dark.jpg) · [Sideways iPhone](round-47/iphone-r47-duck-dock-sole-dock-end-dark.jpg) · [Sideways iPhone](round-47/iphone-r47-duck-dock-sole-shore-control-dark.jpg) · [Sideways iPhone](round-47/iphone-r47-duck-dock-sole-wood-control-dark.jpg) · [Sideways iPhone](round-47/iphone-r47-duck-fed-end.jpg) · [Sideways iPhone](round-47/iphone-r47-duck-fed-shore.jpg) · [PC](round-47/pc-perf-r47-duck-pond-dock.jpg) |
| Farm yard animals, eggs, milk and Market sale | [Sideways iPhone](round-47/iphone-r47-farm-collect-eggs.jpg) · [Sideways iPhone](round-47/iphone-r47-farm-milk-a-cow.jpg) · [iPad](round-47/ipad-r47-farm-feed-watcher-chicken.jpg) · [iPad](round-47/ipad-r47-farm-feed-watcher-cow.jpg) · [iPad](round-47/ipad-r47-farm-feed-watcher-pig.jpg) · [PC](round-47/pc-r47-farm-feed-chicken.jpg) · [PC](round-47/pc-r47-farm-feed-cow.jpg) · [PC](round-47/pc-r47-farm-feed-pig.jpg) · [PC](round-47/pc-r47-farm-market-receipt.jpg) |
| Pizza delivery, Velvet Room bar and darts | [iPad](round-47/ipad-r47-pizza-held-watcher.jpg) · [Sideways iPhone](round-47/iphone-r47-pizza-job-phone.jpg) · [Sideways iPhone](round-47/iphone-r47-pizza-picked-up.jpg) · [Sideways iPhone](round-47/iphone-r47-pizza-wallet-after.jpg) · [iPad](round-47/ipad-r47-bar-menu47.jpg) · [iPad](round-47/ipad-r47-bar-order47.jpg) · [PC](round-47/pc-r47-bar-serve-watcher47.jpg) · [iPad](round-47/ipad-r47-darts-coolmath-finish.jpg) · [iPad](round-47/ipad-r47-darts-horizontal-start.jpg) · [iPad](round-47/ipad-r47-darts-throw-0.jpg) · [iPad](round-47/ipad-r47-darts-throw-3.jpg) · [iPad](round-47/ipad-r47-darts-throw-6.jpg) · [iPad](round-47/ipad-r47-darts-tiny-pull-retry.jpg) · [PC](round-47/pc-r47-darts-coolmath-watcher.jpg) · [PC](round-47/pc-r47-darts-watch-0.jpg) · [PC](round-47/pc-r47-darts-watch-3.jpg) · [PC](round-47/pc-r47-darts-watch-6.jpg) |
| Pet care, phone and duet | [PC](round-47/pc-r47-pet-care-action.jpg) · [Sideways iPhone](round-47/iphone-r47-phone-cal.jpg) · [Sideways iPhone](round-47/iphone-r47-phone-job.jpg) · [Sideways iPhone](round-47/iphone-r47-phone-map.jpg) · [Sideways iPhone](round-47/iphone-r47-phone-msg.jpg) · [Sideways iPhone](round-47/iphone-r47-phone-pets.jpg) · [Sideways iPhone](round-47/iphone-r47-phone-quest.jpg) · [Sideways iPhone](round-47/iphone-r47-phone-skills.jpg) · [iPad](round-47/ipad-r47-dance-duet-active.jpg) · [iPad](round-47/ipad-r47-dance-duet-result.jpg) · [iPad](round-47/ipad-r47-dance-invite.jpg) · [Sideways iPhone](round-47/iphone-r47-dance-duet-active.jpg) · [Sideways iPhone](round-47/iphone-r47-dance-duet-result.jpg) |
| Observer view during walking | [iPad](round-47/ipad-r47-side-apartments-walking-final.jpg) |

**Friends Lane.** The native knock was accepted, the guest sat and stood through the action button, and the final exit returned them to city.

**Apartment stairs.** On PC and iPad, the climb to floors 2 and 3 still fills most of the view with the stairwell wall shortly before the fade. After the floor change the camera faces an open hall. The last visible steps and the arrival are linked separately. The wall is the previously reported staircase symptom.

**Duck Dock.** The player used Feed the ducks at the shore and at the end of the dock. Each action took one bread. [Sideways iPhone](round-47/iphone-r47-duck-fed-shore.jpg) · [iPad](round-47/ipad-r47-duck-fed-watcher-shore.jpg) · [Sideways iPhone](round-47/iphone-r47-duck-fed-end.jpg) · [iPad](round-47/ipad-r47-duck-fed-watcher-end.jpg)

**Back Bar.** The lemonade order used 5 coins. An outside view was captured at the counter. [iPad](round-47/ipad-r47-bar-menu47.jpg) · [iPad](round-47/ipad-r47-bar-order47.jpg) · [PC](round-47/pc-r47-bar-serve-watcher47.jpg)

**Farm.** The trough, pig feed and hen feed actions showed their native feedback while a second player watched. Selling the collected egg and milk added 20 coins. [Receipt](round-47/pc-r47-farm-market-receipt.jpg)

**Side-on movement.** The player walked 12.94 m through the turn. The watcher recorded 16 visible frames, with 0.88 rad arm swing range, 1.09 rad leg swing range and 3.5 cm of torso bob. The visible turn covered 122°. [Watcher clip](round-47/r47-side-apartments-walk.webm)

**Darts.** The player finished with 71 points across 3 rounds. [iPad](round-47/ipad-r47-darts-coolmath-finish.jpg) · [PC](round-47/pc-r47-darts-coolmath-watcher.jpg)

**Dance.** Both clients finished the full duet and displayed a 15–15 tie. [Sideways iPhone](round-47/iphone-r47-dance-duet-result.jpg) · [iPad](round-47/ipad-r47-dance-duet-result.jpg)

## Confirmed findings

Severity 1 is limited. Severity 2 affects a regular play action. Severity 3 blocks play or loses progress.

| ID | Kind | Severity | Where | What | Evidence |
| --- | --- | --- | --- | --- | --- |
| C01 | Not working | 2 | Pet Shop ground-floor west aisle · owner near (−4.29, 2.93) | The dog’s 2.5 s recovery fires after the owner waits below it. The fallback can put it inside the stair footprint at (-5.91, 1.76), where the ground-height support check rejects it. The timer resets and the dog stays stranded after the pause. A second outcome of the fallback is the upper-atrium hover in B01. | [PC](round-47/pc-r47-owned-pet-catch-floor2-light.jpg) · [PC](round-47/pc-r47-owned-pet-catch-floor3-light.jpg) |
| B01 | Scuff | 2 | Pet Shop upper atrium · owner near (−3.69, 1.39) or (3.69, 1.39) | When the owner waits beside the rail and their own dog recovers from downstairs, it can stand across the rail with no floor beneath it. Reproduced on floors 2, 3. The dog stayed suspended after the recovery timer cleared. | [PC](round-47/pc-r47-own-pet-recovery-void-2-0-light.jpg) · [PC](round-47/pc-r47-own-pet-recovery-void-2-4-light.jpg) · [PC](round-47/pc-r47-own-pet-recovery-void-2-5-light.jpg) · [PC](round-47/pc-r47-own-pet-recovery-void-3-2-light.jpg) · [PC](round-47/pc-r47-own-pet-recovery-void-3-6-light.jpg) · [PC](round-47/pc-r47-own-pet-recovery-void-3-7-light.jpg) · [Sideways iPhone](round-47/iphone-r47-own-pet-recovery-void-2-0-dark.jpg) · [Sideways iPhone](round-47/iphone-r47-own-pet-recovery-void-2-4-dark.jpg) · [Sideways iPhone](round-47/iphone-r47-own-pet-recovery-void-2-5-dark.jpg) · [Sideways iPhone](round-47/iphone-r47-own-pet-recovery-void-3-2-dark.jpg) · [Sideways iPhone](round-47/iphone-r47-own-pet-recovery-void-3-6-dark.jpg) · [Sideways iPhone](round-47/iphone-r47-own-pet-recovery-void-3-7-dark.jpg) |
| B02 | Scuff | 1 | Duck Dock town coordinates · approach around (62.69, 62.69) and (62.95, 62.95) | Players rise 13 cm above the support surface before their feet reach the first plank. Their detached foot shadows are visible from the side. The ordinary shore and the actual deck provide height controls. | [iPad](round-47/ipad-r47-duck-dock-sole-approach-near-light.jpg) · [iPad](round-47/ipad-r47-duck-dock-sole-approach-edge-light.jpg) · [Sideways iPhone](round-47/iphone-r47-duck-dock-sole-approach-near-dark.jpg) · [Sideways iPhone](round-47/iphone-r47-duck-dock-sole-approach-edge-dark.jpg) · [iPad](round-47/ipad-r47-duck-dock-sole-shore-control-light.jpg) · [iPad](round-47/ipad-r47-duck-dock-sole-wood-control-light.jpg) · [Sideways iPhone](round-47/iphone-r47-duck-dock-sole-shore-control-dark.jpg) · [Sideways iPhone](round-47/iphone-r47-duck-dock-sole-wood-control-dark.jpg) |
| B03 | Scuff | 1 | Pet Shop floor 2 west landing on return · owner near (−4.73, 0.48) and (−4.78, 3.38) | When the owner pauses after returning from floor 3, the watcher sees the bunny advance 3.22–6.39 m in one update. It has been walking ordinary stairs and aisles. Both replays hit the 2.5 s peer-recovery timer during the west approach. The sustained same-floor movement samples did not show repeated jumps. | [iPad](round-47/ipad-r47-pet-stairs-down-upper-dark.jpg) · [iPad](round-47/ipad-r47-pet-stairs-down-lower-dark.jpg) · [Sideways iPhone](round-47/iphone-r47-pet-stairs-down-upper-light.jpg) · [Sideways iPhone](round-47/iphone-r47-pet-stairs-down-lower-light.jpg) |

## Suggested fix order

1. **C01.** In js/03-game.js, make psPet choose and validate its fallback with psSupport in the owner’s floor before changing e.cy or clearing psT. Choose a reachable same-floor alternate when the suggested point is over a stair opening.
2. **B01.** Use the same psSupport validation as C01 in js/03-game.js. nearMe currently accepts a horizontal candidate before psPet forces the owner’s height. Reject atrium and stair-gap candidates during recovery.
3. **B02.** In js/03-game.js, use the rendered deck bounds for height in brAt. Keep the extra approach length in js/02-world.js buildCity / LAKEW for collision so it still guides players onto the dock.
4. **B03.** In js/03-game.js, let mpPetsTick keep following the walkable trail around the rail during ordinary floor transitions. Reserve a hard reset for the explicit Friends Go jump or an unreachable route. Treat distance along the trail separately from straight-line distance.

## Self-review

- **C01.** Started the dog on supported floors 2 and 3. Repeated the watch from the same ground point, then varied the bearing and used an open aisle as a control. The older symptom was an upstairs dog; the fallback in these samples moved it to an unsupported coordinate.
- **B01.** Checked the pet render and support coordinates at 3.04 s and again at 4.84 s after staging the dog beneath the stationary owner. Turning changed the fallback heading. Some headings placed it on ordinary floor as expected. The watcher’s normal route is a separate control.
- **B02.** Walked to each point through the regular movement input and sampled the rendered avatar against a downward ray. Checked the approach before the wood and compared it with shore and deck checkpoints.
- **B03.** Both watcher profiles recorded the same pet jumping in the same return phase. The linked route cameras bracket the pause. The timing table records the exact jump sizes and the timer values.

- The short tree-canopy views remain in the gallery. Their inspection cameras were closer than a normal walking position, so they are excluded from the findings.
- A Friends Lane seat prompt was missing from an empty test save. The furnished replay reached the seat and the guest exited to the lane.
- Measured software-renderer FPS and geometry are recorded below. The six-client run logged WebGL context losses and invalid-resource warnings. The isolated render passes on all three profiles had clean console captures, so no renderer warning is counted as a reproduced gameplay defect.

## Lag and geometry

Each FPS window counted rendered requestAnimationFrame callbacks for at least 5 seconds. Chromium used SwiftShader at pixel ratio 1 on a shared host. Triangles and draws below come from the ranked main-camera frame. Textures are the renderer’s loaded count. Recording and game clients shared four CPU cores during the timing pass, so device-sized FPS should be read as a software-renderer measurement. The sample frame counts show where a repeat on hardware would be most informative. Lights, shadow casters and transparent effects are listed for each view.

| View | Profile | FPS | Sample seconds | Frames | Triangles | Draws | Textures | Evidence |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Xmas Santa Front | PC | 0.22 | 9.20 | 2 | 278,881 | 190 | 33 | [View](round-47/pc-perf-r47-xmas-santa-front.jpg) |
| Xmas Santa Side | PC | 0.19 | 10.52 | 2 | 355,663 | 279 | 45 | [View](round-47/pc-perf-r47-xmas-santa-side.jpg) |
| Xmas Tree Under | PC | 0.88 | 5.67 | 5 | 62,049 | 57 | 45 | [View](round-47/pc-perf-r47-xmas-tree-under.jpg) |
| Friends Lane Front | PC | 0.52 | 5.82 | 3 | 201,309 | 106 | 45 | [View](round-47/pc-perf-r47-friends-lane-front.jpg) |
| Friends Lane Along Road | PC | 0.55 | 5.48 | 3 | 125,472 | 80 | 45 | [View](round-47/pc-perf-r47-friends-lane-along-road.jpg) |
| Friends Lane Home Entry | PC | 0.64 | 6.22 | 4 | 2,896 | 35 | 48 | [View](round-47/pc-perf-r47-friends-lane-home-entry.jpg) |
| Clothes Racks | PC | 0.86 | 5.78 | 5 | 12,920 | 28 | 49 | [View](round-47/pc-perf-r47-clothes-racks.jpg) |
| Clothes Folded South | PC | 1.7 | 5.28 | 9 | 3,704 | 23 | 49 | [View](round-47/pc-perf-r47-clothes-folded-south.jpg) |
| Apartments by the park · floor hall1 | PC | 1.27 | 5.52 | 7 | 5,696 | 148 | 56 | [View](round-47/pc-perf-r47-apartments-park-hall1.jpg) |
| Apartments by the park · floor hall2 | PC | 1.18 | 5.10 | 6 | 4,118 | 139 | 63 | [View](round-47/pc-perf-r47-apartments-park-hall2.jpg) |
| Cozy Park path, looking west | PC | 0.15 | 6.82 | 1 | 487,697 | 504 | 72 | [View](round-47/pc-perf-r47-apt-garden-path.jpg) |
| Duck Pond Dock | PC | 0.55 | 5.42 | 3 | 57,582 | 31 | 72 | [View](round-47/pc-perf-r47-duck-pond-dock.jpg) |
| Farm Cow Lane | PC | 0.1 | 9.68 | 1 | 1,045,840 | 822 | 100 | [View](round-47/pc-perf-r47-farm-cow-lane.jpg) |
| Xmas Market View | iPad | 0.35 | 5.65 | 2 | 350,069 | 239 | 36 | [View](round-47/ipad-perf-r47-xmas-market-view.jpg) |
| Friends Lane Mailboxes | iPad | 0.3 | 9.98 | 3 | 135,034 | 105 | 36 | [View](round-47/ipad-perf-r47-friends-lane-mailboxes.jpg) |
| Friends Lane Home Living | iPad | 0.67 | 6.00 | 4 | 2,884 | 34 | 39 | [View](round-47/ipad-perf-r47-friends-lane-home-living.jpg) |
| Clothes Vanity | iPad | 1.06 | 5.67 | 6 | 4,362 | 18 | 42 | [View](round-47/ipad-perf-r47-clothes-vanity.jpg) |
| Apartments by the park · floor hall3 | iPad | 0.94 | 5.30 | 5 | 1,178 | 39 | 44 | [View](round-47/ipad-perf-r47-apartments-park-hall3.jpg) |
| Apartments Stairs Turn | iPad | 0.59 | 5.05 | 3 | 2,400 | 92 | 45 | [View](round-47/ipad-perf-r47-apartments-stairs-turn.jpg) |
| Duck Pond Deck Under | iPad | 0.33 | 6.13 | 2 | 53,742 | 33 | 45 | [View](round-47/ipad-perf-r47-duck-pond-deck-under.jpg) |
| Farm Hens Close | iPad | 0.29 | 10.42 | 3 | 64,406 | 58 | 45 | [View](round-47/ipad-perf-r47-farm-hens-close.jpg) |
| Farm Pigs Yard | iPad | 0.19 | 10.60 | 2 | 138,789 | 303 | 47 | [View](round-47/ipad-perf-r47-farm-pigs-yard.jpg) |
| Pet Shop floor 2 west railing | iPad | 0.29 | 10.50 | 3 | 54,098 | 221 | 49 | [View](round-47/ipad-perf-r47-pet-rail-west-profile.jpg) |
| Christmas Tree Low Lights | Sideways iPhone | 0.37 | 5.42 | 2 | 88,233 | 72 | 32 | [View](round-47/iphone-perf-r47-christmas-tree-low-lights.jpg) |
| Friends Lane Back Yard | Sideways iPhone | 0.3 | 10.05 | 3 | 191,193 | 128 | 42 | [View](round-47/iphone-perf-r47-friends-lane-back-yard.jpg) |
| Clothes Mirror Threshold | Sideways iPhone | 0.94 | 5.32 | 5 | 3,136 | 14 | 44 | [View](round-47/iphone-perf-r47-clothes-mirror-threshold.jpg) |
| Apt First Landing | Sideways iPhone | 1.85 | 5.40 | 10 | 2,254 | 79 | 46 | [View](round-47/iphone-perf-r47-apt-first-landing.jpg) |
| Apt Flat Door 22 | Sideways iPhone | 2.66 | 5.27 | 14 | 822 | 31 | 48 | [View](round-47/iphone-perf-r47-apt-flat-door-22.jpg) |
| Duck Pond Shore | Sideways iPhone | 0.49 | 6.12 | 3 | 64,412 | 35 | 49 | [View](round-47/iphone-perf-r47-duck-pond-shore.jpg) |
| Duck Pond Deck Back | Sideways iPhone | 0.05 | 19.40 | 1 | 837,924 | 575 | 73 | [View](round-47/iphone-perf-r47-duck-pond-deck-back.jpg) |
| Farm Water Trough Side | Sideways iPhone | 0.31 | 6.43 | 2 | 90,896 | 67 | 74 | [View](round-47/iphone-perf-r47-farm-water-trough-side.jpg) |
| Farm Pig Feed Pan | Sideways iPhone | 0.17 | 11.47 | 2 | 289,222 | 268 | 74 | [View](round-47/iphone-perf-r47-farm-pig-feed-pan.jpg) |
| Pet Shop floor 3 east railing | Sideways iPhone | 0.24 | 8.18 | 2 | 121,756 | 287 | 77 | [View](round-47/iphone-perf-r47-pet-rail-east-profile.jpg) |
| Beach Return Planks | Sideways iPhone | 1.99 | 5.03 | 10 | 21,670 | 30 | 79 | [View](round-47/iphone-perf-r47-beach-return-planks.jpg) |
| Beach Pier Profile | Sideways iPhone | 1.91 | 5.23 | 10 | 17,620 | 44 | 79 | [View](round-47/iphone-perf-r47-beach-pier-profile.jpg) |
| Mafia Table | Sideways iPhone | 0.39 | 5.18 | 2 | 38,522 | 381 | 95 | [View](round-47/iphone-perf-r47-mafia-table.jpg) |
| Stables trough | PC | 0.38 | 7.97 | 3 | 48,277 | 127 | 27 | [View](round-47/pc-perf-r47-farm-stables-trough.jpg) |
| Apartments by the park, exterior | PC | 0.27 | 11.27 | 3 | 176,048 | 101 | 30 | [View](round-47/pc-perf-r47-apartments-ap3-exterior.jpg) |
| Dress up, party hat | Sideways iPhone | 1.59 | 5.03 | 8 | 3,538 | 45 | 32 | [View](round-47/iphone-perf-r47-dress-up-with-hat.jpg) |
| Home Dance Active | Sideways iPhone | 0.99 | 6.07 | 6 | 8,454 | 100 | 41 | [View](round-47/iphone-perf-r39-home-dance-active.jpg) |

40 camera views were measured. The largest camera sample was **Farm Cow Lane** on PC, with **1,045,840 triangles and 822 draws**. [Heaviest view](round-47/pc-perf-r47-farm-cow-lane.jpg)

The three slowest software-rendered samples were Duck Pond Deck Back (Sideways iPhone, 0.05 FPS), Farm Cow Lane (PC, 0.1 FPS), Cozy Park path, looking west (PC, 0.15 FPS). The figures reflect this shared SwiftShader host and are useful alongside the draw counts.

**Render cost in the heaviest recorded view.** The top single draw was buildCity, batch 0 · baked mesh at 19,700 triangles. The main camera made 822 draws. The frustum had about 507,045 potential shadow-caster triangles and 22 transparent or glow meshes with 910 triangles. Active lights were 1 HemisphereLight, 1 DirectionalLight shadow. The shadow-caster and glow estimates overlap other counts. [Heaviest view](round-47/pc-perf-r47-farm-cow-lane.jpg)

### Geometry candidates

- **Christmas Square.** Keep the three bough silhouettes, gift edges and Santa’s face. Reduce segments on subpixel bulbs and ribbons. Cull the far town spans independently of the tree and compare the projected shadows at night and in snow.
- **Friends Lane and apartment stairs.** Group static walls and trim by landing, hall or plot. Remove hidden mating faces under posts and inside window frames. Keep the floor transitions and front-door numbers legible.
- **Clothes Shop, Dress up and Pet Shop.** Keep the near faces, garments, railing silhouettes and pet features. Fewer sides on small hooks, chair hardware and far fixture edges can lower geometry. Keep mirror tests separate from the main camera.
- **Duck Pond and farm.** Keep deck edges, rails, nearby animal shapes and hoof positions. Move small rail details and distant stable hardware into tight culling groups. Reduce round detail on distant rock, feed bucket and fence-cap props.
- **Club and beach.** Keep seat and body silhouettes, darts lanes and pier edges. Split bulky groups into independent sightlines and trim undersides only where they are hidden from the observer. Preserve light pools and shadow silhouettes.

### Ten largest meshes submitted in each view

Copy counts match submitted geometry and include instancing. Shadow-caster triangles are an estimate from the main frustum. The ranking lists main-camera submissions.

<details>
<summary>Xmas Santa Front · PC · 278,881 triangles</summary>

View `city` (-16.05, -10.65) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 169,413 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-47/pc-perf-r47-xmas-santa-front.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 11,234 | 1 | 11,234 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 9,438 | 1 | 9,438 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 9,205 | 1 | 9,205 | Use fewer segments on far hill and tree silhouettes. |
| 6 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 9,205 | 1 | 9,205 | Use fewer segments on far hill and tree silhouettes. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 8.77 × 29.21 | 8,976 | 1 | 8,976 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 8,832 | 1 | 8,832 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 8,798 | 1 | 8,798 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 7,998 | 1 | 7,998 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Xmas Santa Side · PC · 355,663 triangles</summary>

View `city` (-13.92, -11.68) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 202,011 shadow-caster triangles. 2 transparent or glow meshes with 46 triangles. [Screenshot](round-47/pc-perf-r47-xmas-santa-side.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 14,356 | 1 | 14,356 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 14,356 | 1 | 14,356 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 13,396 | 1 | 13,396 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 11,234 | 1 | 11,234 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 10,606 | 1 | 10,606 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 8,832 | 1 | 8,832 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 8,798 | 1 | 8,798 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 35.07 × 5.86 × 45.20 | 8,078 | 1 | 8,078 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Xmas Tree Under · PC · 62,049 triangles</summary>

View `city` (-20.28, -10.07) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 185,997 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-47/pc-perf-r47-xmas-tree-under.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 11,234 | 1 | 11,234 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 7,792 | 1 | 7,792 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildCity, batch 0 · baked mesh outline | 42.74 × 10.53 × 42.43 | 7,624 | 1 | 7,624 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 42.74 × 8.77 × 29.21 | 7,318 | 1 | 7,318 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 50.00 × 13.18 × 45.20 | 3,392 | 1 | 3,392 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | holiday decoration · baked mesh | 42.75 × 6.31 × 48.54 | 3,174 | 1 | 3,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.63 × 13.24 × 42.43 | 2,126 | 1 | 2,126 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, world mesh · baked mesh | 0.64 × 0.18 × 0.44 | 1,680 | 1 | 1,680 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildCity, batch 1 · Sphere | 0.10 × 0.10 × 0.08 | 48 | 34 (34 instanced here) | 1,632 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 33.27 × 11.94 × 33.72 | 1,172 | 1 | 1,172 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Friends Lane Front · PC · 201,309 triangles</summary>

View `city` (-97.00, -5.45) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 121,976 shadow-caster triangles. 1 transparent or glow meshes with 24 triangles. [Screenshot](round-47/pc-perf-r47-friends-lane-front.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 9,872 | 1 | 9,872 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 9,872 | 1 | 9,872 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 8,832 | 1 | 8,832 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 8,798 | 1 | 8,798 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 31.89 × 7.38 × 30.71 | 6,862 | 1 | 6,862 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 32.56 × 7.34 × 33.10 | 6,734 | 1 | 6,734 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,948 | 1 | 5,948 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildCity, batch 0 · baked mesh outline | 15.66 × 5.21 × 15.51 | 5,656 | 1 | 5,656 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Friends Lane Along Road · PC · 125,472 triangles</summary>

View `city` (-106.55, -4.70) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 18,312 shadow-caster triangles. 1 transparent or glow meshes with 24 triangles. [Screenshot](round-47/pc-perf-r47-friends-lane-along-road.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 19,190 | 1 | 19,190 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 19,190 | 1 | 19,190 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 4 | buildCity, batch 42 · baked mesh | 96.92 × 20.14 × 57.63 | 5,992 | 1 | 5,992 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 42 · baked mesh | 92.57 × 25.06 × 55.29 | 5,106 | 1 | 5,106 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 4,398 | 1 | 4,398 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildCity, batch 42 · baked mesh | 98.41 × 20.52 × 52.77 | 4,070 | 1 | 4,070 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 42 · baked mesh | 96.00 × 9.68 × 57.98 | 3,182 | 1 | 3,182 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Friends Lane Home Entry · PC · 2,896 triangles</summary>

View `home` (0.00, 2.70) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. Estimated 536 shadow-caster triangles. 2 transparent or glow meshes with 4 triangles. [Screenshot](round-47/pc-perf-r47-friends-lane-home-entry.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildLane / laneHostDoor, batch 1 · baked mesh | 12.08 × 2.55 × 10.12 | 1,032 | 1 | 1,032 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildLane / laneHostDoor, batch 1 · baked mesh outline | 12.10 × 2.60 × 10.18 | 888 | 1 | 888 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | rug / buildFurn · Cylinder outline | 2.24 × 0.06 × 2.24 | 128 | 1 | 128 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | rug / buildFurn · Cylinder | 2.20 × 0.03 × 2.20 | 128 | 1 | 128 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | rug / buildFurn · Cylinder | 1.44 × 0.03 × 1.44 | 128 | 1 | 128 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | lamp / buildFurn · Cylinder outline | 0.58 × 0.38 × 0.60 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | lamp / buildFurn · Cylinder outline | 0.49 × 0.11 × 0.50 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | lamp / buildFurn · Cylinder | 0.43 × 0.05 × 0.44 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | lamp / buildFurn · Cylinder | 0.53 × 0.32 × 0.54 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildLane / laneHostDoor, batch 1 · baked mesh | 12.06 × 1.30 × 5.73 | 48 | 1 | 48 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Clothes Racks · PC · 12,920 triangles</summary>

View `clothes` (-2.60, -0.12) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 904 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-47/pc-perf-r47-clothes-racks.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClothesShop scene group · baked mesh | 0.65 × 0.14 × 0.63 | 4,984 | 1 | 4,984 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClothesShop scene group · baked mesh outline | 0.67 × 0.15 × 0.64 | 4,200 | 1 | 4,200 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClothesShop, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 1,376 | 1 | 1,376 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClothesShop, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildClothesShop, batch 1 · baked mesh | 12.51 × 2.20 × 5.26 | 456 | 1 | 456 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildClothesShop, batch 1 · baked mesh outline | 12.45 × 2.26 × 5.30 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildClothesShop scene group · baked mesh | 0.60 × 0.51 × 0.54 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 1 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildClothesShop scene group · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildClothesShop scene group · baked mesh outline | 0.78 × 0.78 × 0.78 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Clothes Folded South · PC · 3,704 triangles</summary>

View `clothes` (-3.68, -1.14) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 896 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-47/pc-perf-r47-clothes-folded-south.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClothesShop, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 1,376 | 1 | 1,376 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClothesShop, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClothesShop, batch 1 · baked mesh | 12.51 × 2.20 × 5.26 | 456 | 1 | 456 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClothesShop, batch 1 · baked mesh outline | 12.45 × 2.26 × 5.30 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildClothesShop scene group · baked mesh | 0.60 × 0.51 × 0.54 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildClothesShop scene group · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildClothesShop scene group · baked mesh outline | 0.78 × 0.78 × 0.78 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildClothesShop scene group · baked mesh | 0.72 × 0.72 × 0.72 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Apartments by the park · floor hall1 · PC · 5,696 triangles</summary>

View `apt1` (-6.64, 0.37) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 60 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-47/pc-perf-r47-apartments-park-hall1.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | scene builder, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | scene builder, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | scene builder, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | scene builder, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | scene builder, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | scene builder, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | scene builder, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | scene builder, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | scene builder, batch 0 · baked mesh | 1.75 × 3.24 × 4.90 | 216 | 1 | 216 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | scene builder, batch 0 · Sphere | 0.44 × 0.44 × 0.44 | 168 | 2 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Apartments by the park · floor hall2 · PC · 4,118 triangles</summary>

View `apt2` (-3.66, 0.35) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 72 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-47/pc-perf-r47-apartments-park-hall2.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | scene builder, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | 252 | 3 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | scene builder, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | 252 | 3 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | scene builder, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | 252 | 3 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | scene builder, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | 252 | 3 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | scene builder, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | 252 | 3 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | scene builder, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | 252 | 3 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | scene builder, batch 0 · baked mesh | 1.75 × 3.24 × 4.90 | 216 | 1 | 216 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | scene builder, batch 0 · baked mesh | 1.75 × 3.04 × 4.90 | 216 | 1 | 216 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | scene builder, batch 0 · Sphere | 0.44 × 0.44 × 0.44 | 168 | 2 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | scene builder, batch 0 · Sphere | 0.44 × 0.44 × 0.44 | 168 | 2 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Cozy Park path, looking west · PC · 487,697 triangles</summary>

View `city` (-9.15, 11.44) at 12:15. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 260,859 shadow-caster triangles. 13 transparent or glow meshes with 730 triangles. [Screenshot](round-47/pc-perf-r47-apt-garden-path.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 20,000 | 1 | 20,000 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 20,000 | 1 | 20,000 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 13,490 | 1 | 13,490 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 11,980 | 1 | 11,980 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 11,790 | 1 | 11,790 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildCity, batch 0 · baked mesh outline | 42.74 × 10.53 × 42.43 | 8,538 | 1 | 8,538 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Duck Pond Dock · PC · 57,582 triangles</summary>

View `city` (63.90, 63.90) at 12:15. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 45,728 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-47/pc-perf-r47-duck-pond-dock.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 10,166 | 1 | 10,166 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 10,166 | 1 | 10,166 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh outline | 31.37 × 4.93 × 30.04 | 5,548 | 1 | 5,548 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 31.33 × 4.88 × 30.01 | 5,326 | 1 | 5,326 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 42 · baked mesh | 92.30 × 8.33 × 84.33 | 4,070 | 1 | 4,070 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 17.22 × 5.71 × 19.43 | 4,020 | 1 | 4,020 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 15.53 × 5.75 × 17.74 | 3,316 | 1 | 3,316 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, world mesh · baked mesh | 0.64 × 0.18 × 0.44 | 1,680 | 1 | 1,680 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildCity, batch 1 · Sphere | 0.10 × 0.10 × 0.08 | 48 | 34 (34 instanced here) | 1,632 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 42 · baked mesh | 24.41 × 9.27 × 81.93 | 1,628 | 1 | 1,628 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Farm Cow Lane · PC · 1,045,840 triangles</summary>

View `city` (-147.30, -109.82) at 12:15. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 507,045 shadow-caster triangles. 22 transparent or glow meshes with 910 triangles. [Screenshot](round-47/pc-perf-r47-farm-cow-lane.jpg)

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
| 10 | fa.sheep.adult.1 / farmFar · baked mesh | 0.87 × 1.11 × 1.54 | 11,460 | 3 | 11,460 | Use lower-poly fleece and smaller outline sections for distant sheep. Keep the near model. |

</details>

<details>
<summary>Xmas Market View · iPad · 350,069 triangles</summary>

View `city` (-13.35, -12.18) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 212,165 shadow-caster triangles. 4 transparent or glow meshes with 766 triangles. [Screenshot](round-47/ipad-perf-r47-xmas-market-view.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 20,000 | 1 | 20,000 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 20,000 | 1 | 20,000 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,634 | 1 | 19,634 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 15,080 | 1 | 15,080 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 12,280 | 1 | 12,280 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 11,980 | 1 | 11,980 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildCity, batch 0 · baked mesh outline | 42.74 × 10.53 × 42.43 | 8,538 | 1 | 8,538 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 35.07 × 5.86 × 45.20 | 8,078 | 1 | 8,078 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 35.13 × 5.76 × 42.43 | 7,980 | 1 | 7,980 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Friends Lane Mailboxes · iPad · 135,034 triangles</summary>

View `city` (-94.20, -5.15) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 43,602 shadow-caster triangles. 2 transparent or glow meshes with 560 triangles. [Screenshot](round-47/ipad-perf-r47-friends-lane-mailboxes.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 14,356 | 1 | 14,356 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 14,356 | 1 | 14,356 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 11,974 | 1 | 11,974 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 5,134 | 1 | 5,134 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 4,988 | 1 | 4,988 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Friends Lane Home Living · iPad · 2,884 triangles</summary>

View `home` (2.10, 1.21) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. Estimated 524 shadow-caster triangles. 2 transparent or glow meshes with 4 triangles. [Screenshot](round-47/ipad-perf-r47-friends-lane-home-living.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildLane / laneHostDoor, batch 1 · baked mesh | 12.08 × 2.55 × 10.12 | 1,032 | 1 | 1,032 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildLane / laneHostDoor, batch 1 · baked mesh outline | 12.10 × 2.60 × 10.18 | 888 | 1 | 888 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | rug / buildFurn · Cylinder outline | 2.24 × 0.06 × 2.24 | 128 | 1 | 128 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | rug / buildFurn · Cylinder | 2.20 × 0.03 × 2.20 | 128 | 1 | 128 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | rug / buildFurn · Cylinder | 1.44 × 0.03 × 1.44 | 128 | 1 | 128 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | lamp / buildFurn · Cylinder outline | 0.58 × 0.38 × 0.60 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | lamp / buildFurn · Cylinder outline | 0.49 × 0.11 × 0.50 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | lamp / buildFurn · Cylinder | 0.43 × 0.05 × 0.44 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | lamp / buildFurn · Cylinder | 0.53 × 0.32 × 0.54 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildLane / laneHostDoor, batch 1 · baked mesh | 12.06 × 1.30 × 5.73 | 48 | 1 | 48 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Clothes Vanity · iPad · 4,362 triangles</summary>

View `clothes` (3.35, 0.67) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,380 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-47/ipad-perf-r47-clothes-vanity.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClothesShop, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 1,376 | 1 | 1,376 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClothesShop, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | Ms. Stitch / buildActors · baked mesh | 0.62 × 0.73 × 0.55 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClothesShop, batch 1 · baked mesh | 12.51 × 2.20 × 5.26 | 456 | 1 | 456 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildClothesShop, batch 1 · baked mesh outline | 12.45 × 2.26 × 5.30 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Ms. Stitch / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Ms. Stitch / buildActors · baked mesh outline | 0.78 × 0.78 × 0.78 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Ms. Stitch / buildActors · baked mesh | 0.72 × 0.72 × 0.72 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Apartments by the park · floor hall3 · iPad · 1,178 triangles</summary>

View `apt3` (-3.70, 0.35) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 48 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-47/ipad-perf-r47-apartments-park-hall3.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | scene builder, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | scene builder, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | scene builder, batch 0 · Sphere | 0.44 × 0.44 × 0.44 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | scene builder, batch 0 · Cylinder outline | 0.90 × 0.22 × 0.90 | 64 | 1 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | scene builder, batch 0 · Cylinder | 0.84 × 0.16 × 0.84 | 64 | 1 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 10 | scene builder, batch 0 · Box outline | 1.56 × 2.56 × 0.18 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Apartments Stairs Turn · iPad · 2,400 triangles</summary>

View `apt3` (3.56, 1.35) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 60 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-47/ipad-perf-r47-apartments-stairs-turn.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | scene builder, batch 0 · baked mesh | 1.75 × 3.04 × 4.90 | 216 | 1 | 216 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | scene builder, batch 0 · Sphere outline | 0.40 × 0.40 × 0.38 | 140 | 1 | 140 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | scene builder, batch 0 · Sphere outline | 0.54 × 0.54 × 0.51 | 140 | 1 | 140 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | scene builder, batch 0 · Sphere outline | 0.34 × 0.34 × 0.32 | 140 | 1 | 140 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | scene builder, batch 0 · Sphere outline | 0.38 × 0.38 × 0.36 | 140 | 1 | 140 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | scene builder, batch 0 · Sphere | 0.34 × 0.34 × 0.32 | 140 | 1 | 140 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | scene builder, batch 0 · Sphere | 0.48 × 0.48 × 0.46 | 140 | 1 | 140 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | scene builder, batch 0 · Sphere | 0.28 × 0.28 × 0.27 | 140 | 1 | 140 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | scene builder, batch 0 · Sphere | 0.32 × 0.32 × 0.30 | 140 | 1 | 140 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | scene builder, batch 0 · Cylinder outline | 0.48 × 0.11 × 0.48 | 48 | 1 | 48 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Duck Pond Deck Under · iPad · 53,742 triangles</summary>

View `city` (65.16, 66.84) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 45,896 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-47/ipad-perf-r47-duck-pond-deck-under.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 14,896 | 1 | 14,896 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 14,896 | 1 | 14,896 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCity, batch 0 · baked mesh outline | 30.04 × 5.77 × 32.34 | 3,062 | 1 | 3,062 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 17.22 × 5.71 × 19.43 | 3,012 | 1 | 3,012 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 30.01 × 5.72 × 32.30 | 2,896 | 1 | 2,896 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 15.53 × 5.75 × 17.74 | 2,308 | 1 | 2,308 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 1 · Sphere | 0.10 × 0.10 × 0.08 | 48 | 34 (34 instanced here) | 1,632 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | Lake or pond duck / buildCity · baked mesh | 0.37 × 0.41 × 0.66 | 858 | 3 | 858 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Lake or pond duck / buildCity · baked mesh | 0.37 × 0.41 × 0.66 | 858 | 3 | 858 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Farm Hens Close · iPad · 64,406 triangles</summary>

View `city` (-79.48, -104.05) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 24,500 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-47/ipad-perf-r47-farm-hens-close.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 2 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 5,644 | 1 | 5,644 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,120 | 1 | 5,120 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 100 | 39 (39 instanced here) | 3,900 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildFarm / static instance · baked mesh | 2.59 × 4.20 × 1.89 | 68 | 36 (36 instanced here) | 2,448 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | farm static · baked mesh outline | 71.39 × 5.23 × 27.92 | 2,280 | 1 | 2,280 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Farm Pigs Yard · iPad · 138,789 triangles</summary>

View `city` (-112.00, -89.70) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 58,414 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-47/ipad-perf-r47-farm-pigs-yard.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 6,439 | 1 | 6,439 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 6,439 | 1 | 6,439 | Use fewer segments on far hill and tree silhouettes. |
| 4 | fa.sheep.adult.1 / farmModel · baked mesh outline | 0.90 × 0.70 × 1.23 | 6,000 | 2 | 6,000 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | fa.sheep.adult.1 / farmModel · baked mesh outline | 0.90 × 0.70 × 1.23 | 6,000 | 2 | 6,000 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | fa.sheep.adult.1 / farmModel · baked mesh | 0.87 × 0.68 × 1.21 | 6,000 | 2 | 6,000 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | fa.sheep.adult.1 / farmModel · baked mesh | 0.87 × 0.68 × 1.21 | 6,000 | 2 | 6,000 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 5,644 | 1 | 5,644 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,568 | 1 | 5,568 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |

</details>

<details>
<summary>Pet Shop floor 2 west railing · iPad · 54,098 triangles</summary>

View `pets` (-4.34, 0.90) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 29,306 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-47/ipad-perf-r47-pet-rail-west-profile.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / packBuild, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 21,924 | 1 | 21,924 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / packBuild, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 9,064 | 1 | 9,064 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop / packBuild, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 4,286 | 1 | 4,286 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop / packBuild, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 2,610 | 1 | 2,610 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | Ms. Paws / buildActors · baked mesh | 0.62 × 0.56 × 0.71 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Ms. Paws / buildActors · baked mesh outline | 0.68 × 0.63 × 0.77 | 324 | 1 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | bunny / buildActors · Sphere outline | 0.46 × 0.46 × 0.45 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | seal / buildActors · Sphere outline | 0.20 × 0.20 × 0.19 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | owl / buildActors · Sphere outline | 0.40 × 0.40 × 0.39 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | owl / buildActors · Sphere outline | 0.46 × 0.46 × 0.45 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Christmas Tree Low Lights · Sideways iPhone · 88,233 triangles</summary>

View `city` (-20.40, -12.10) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 199,186 shadow-caster triangles. 3 transparent or glow meshes with 742 triangles. [Screenshot](round-47/iphone-perf-r47-christmas-tree-low-lights.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildCity, batch 0 · baked mesh outline | 42.74 × 10.53 × 42.43 | 8,852 | 1 | 8,852 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 7,792 | 1 | 7,792 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 7,370 | 1 | 7,370 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 42.74 × 8.77 × 29.21 | 4,852 | 1 | 4,852 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 4,546 | 1 | 4,546 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.63 × 10.24 × 42.43 | 4,440 | 1 | 4,440 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildCity, batch 0 · baked mesh | 50.00 × 13.18 × 45.20 | 3,920 | 1 | 3,920 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 36.47 × 9.74 × 30.01 | 3,496 | 1 | 3,496 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Friends Lane Back Yard · Sideways iPhone · 191,193 triangles</summary>

View `city` (-115.40, 11.00) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 89,912 shadow-caster triangles. 2 transparent or glow meshes with 560 triangles. [Screenshot](round-47/iphone-perf-r47-friends-lane-back-yard.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 9,872 | 1 | 9,872 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 9,872 | 1 | 9,872 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 8,784 | 1 | 8,784 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 8,678 | 1 | 8,678 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,948 | 1 | 5,948 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildCity, batch 0 · baked mesh outline | 15.66 × 5.21 × 15.51 | 5,656 | 1 | 5,656 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 15.60 × 5.15 × 15.45 | 5,656 | 1 | 5,656 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 5,134 | 1 | 5,134 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Clothes Mirror Threshold · Sideways iPhone · 3,136 triangles</summary>

View `clothes` (4.12, -0.10) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 528 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-47/iphone-perf-r47-clothes-mirror-threshold.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClothesShop, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 1,376 | 1 | 1,376 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClothesShop, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClothesShop, batch 1 · baked mesh | 12.51 × 2.20 × 5.26 | 456 | 1 | 456 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClothesShop, batch 1 · baked mesh outline | 12.45 × 2.26 × 5.30 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Apt First Landing · Sideways iPhone · 2,254 triangles</summary>

View `apt1` (4.93, -0.70) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 72 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-47/iphone-perf-r47-apt-first-landing.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildAptFloor / buildCity, batch 0 · baked mesh | 1.75 × 3.24 × 4.90 | 216 | 1 | 216 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildAptFloor / buildCity, batch 0 · Sphere outline | 0.40 × 0.40 × 0.38 | 140 | 1 | 140 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildAptFloor / buildCity, batch 0 · Sphere outline | 0.34 × 0.34 × 0.32 | 140 | 1 | 140 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildAptFloor / buildCity, batch 0 · Sphere outline | 0.54 × 0.54 × 0.51 | 140 | 1 | 140 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildAptFloor / buildCity, batch 0 · Sphere outline | 0.38 × 0.38 × 0.36 | 140 | 1 | 140 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildAptFloor / buildCity, batch 0 · Sphere | 0.34 × 0.34 × 0.32 | 140 | 1 | 140 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildAptFloor / buildCity, batch 0 · Sphere | 0.28 × 0.28 × 0.27 | 140 | 1 | 140 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildAptFloor / buildCity, batch 0 · Sphere | 0.48 × 0.48 × 0.46 | 140 | 1 | 140 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildAptFloor / buildCity, batch 0 · Sphere | 0.32 × 0.32 × 0.30 | 140 | 1 | 140 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildAptFloor / buildCity, batch 0 · Cylinder outline | 0.48 × 0.11 × 0.48 | 48 | 1 | 48 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Apt Flat Door 22 · Sideways iPhone · 822 triangles</summary>

View `apt2` (-4.25, 0.25) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 72 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-47/iphone-perf-r47-apt-flat-door-22.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildAptFloor / buildCity, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildAptFloor / buildCity, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 4 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 5 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildAptFloor / buildCity, batch 0 · Box outline | 19.04 × 0.10 × 0.10 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildAptFloor / buildCity, batch 0 · Box outline | 1.56 × 2.56 × 0.18 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Duck Pond Shore · Sideways iPhone · 64,412 triangles</summary>

View `city` (61.40, 62.25) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 45,728 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-47/iphone-perf-r47-duck-pond-shore.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 10,166 | 1 | 10,166 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 10,166 | 1 | 10,166 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh outline | 31.37 × 4.93 × 30.04 | 5,548 | 1 | 5,548 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 31.33 × 4.88 × 30.01 | 5,326 | 1 | 5,326 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildCity, batch 42 · baked mesh | 92.30 × 8.33 × 84.33 | 4,070 | 1 | 4,070 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 17.22 × 5.71 × 19.43 | 4,020 | 1 | 4,020 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 15.53 × 5.75 × 17.74 | 3,316 | 1 | 3,316 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 30.01 × 5.72 × 32.30 | 3,036 | 1 | 3,036 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 30.04 × 5.77 × 32.34 | 2,686 | 1 | 2,686 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Duck Pond Deck Back · Sideways iPhone · 837,924 triangles</summary>

View `city` (67.23, 66.97) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 394,581 shadow-caster triangles. 25 transparent or glow meshes with 1,738 triangles. [Screenshot](round-47/iphone-perf-r47-duck-pond-deck-back.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 20,000 | 1 | 20,000 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 19,838 | 1 | 19,838 | Use fewer segments on far hill and tree silhouettes. |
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
<summary>Farm Water Trough Side · Sideways iPhone · 90,896 triangles</summary>

View `city` (-120.05, -115.11) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 32,716 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-47/iphone-perf-r47-farm-water-trough-side.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 10,864 | 1 | 10,864 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 3 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 5 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 5,134 | 1 | 5,134 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 4,860 | 1 | 4,860 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Farm Pig Feed Pan · Sideways iPhone · 289,222 triangles</summary>

View `city` (-108.65, -95.42) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 120,286 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-47/iphone-perf-r47-farm-pig-feed-pan.jpg)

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
<summary>Pet Shop floor 3 east railing · Sideways iPhone · 121,756 triangles</summary>

View `pets` (4.49, 1.60) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 28,756 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-47/iphone-perf-r47-pet-rail-east-profile.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / packBuild, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 23,796 | 1 | 23,796 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / packBuild, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 9,908 | 1 | 9,908 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop / packBuild, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 4,610 | 1 | 4,610 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop / packBuild, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 1,666 | 1 | 1,666 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | bear / buildActors · baked mesh outline | 1.15 × 1.15 × 1.06 | 1,320 | 1 | 1,320 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | bear / buildActors · baked mesh | 1.12 × 1.12 × 1.05 | 1,320 | 1 | 1,320 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | monkey / buildActors · baked mesh outline | 0.11 × 0.58 × 0.37 | 1,152 | 1 | 1,152 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | monkey / buildActors · baked mesh | 0.09 × 0.56 × 0.36 | 1,152 | 1 | 1,152 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | bear / buildActors · Sphere outline | 0.83 × 0.83 × 0.83 | 1,064 | 1 | 1,064 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | bear / buildActors · Sphere | 0.80 × 0.80 × 0.80 | 1,064 | 1 | 1,064 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Beach Return Planks · Sideways iPhone · 21,670 triangles</summary>

View `beach` (-25.30, 1.55) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 13,008 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-47/iphone-perf-r47-beach-return-planks.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach / brAt, batch 4 · baked mesh outline | 162.41 × 23.37 × 476.32 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach / brAt, batch 4 · baked mesh | 161.50 × 23.00 × 474.55 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach / brAt, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 2,522 | 1 | 2,522 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildBeach / brAt, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 2,516 | 1 | 2,516 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | buildBeach / brAt, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 2,012 | 1 | 2,012 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 6 | buildBeach / brAt, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 1,912 | 1 | 1,912 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 7 | buildBeach / brAt, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | buildBeach / brAt, batch 13 · baked mesh outline | 4.60 × 3.21 × 1.76 | 428 | 1 | 428 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBeach / brAt, batch 0 · baked mesh | 43.15 × 1.83 × 67.50 | 418 | 1 | 418 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Beach Pier Profile · Sideways iPhone · 17,620 triangles</summary>

View `beach` (19.50, -14.00) at 21:28. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 6,226 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-47/iphone-perf-r47-beach-pier-profile.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach / brAt, batch 4 · baked mesh outline | 162.41 × 23.37 × 476.32 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach / brAt, batch 4 · baked mesh | 161.50 × 23.00 × 474.55 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach / brAt, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildBeach / brAt, batch 7 · baked mesh | 39.84 × 11.35 × 18.49 | 840 | 1 | 840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBeach / brAt, batch 10 · baked mesh | 41.23 × 11.59 × 17.30 | 840 | 1 | 840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildBeach / brAt, batch 6 · baked mesh | 33.67 × 11.19 × 19.98 | 672 | 1 | 672 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildBeach / brAt, batch 9 · baked mesh | 32.87 × 10.63 × 15.63 | 672 | 1 | 672 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | buildBeach / brAt, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 536 | 1 | 536 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBeach / brAt, batch 5 · baked mesh | 25.64 × 9.29 × 17.10 | 504 | 1 | 504 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Mafia Table · Sideways iPhone · 38,522 triangles</summary>

View `mafia` (0.01, 2.27) at 21:28. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 11,668 shadow-caster triangles. 11 transparent or glow meshes with 68 triangles. [Screenshot](round-47/iphone-perf-r47-mafia-table.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 5,372 | 1 | 5,372 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | mfBuildRooms / mfNpcs, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 4,520 | 1 | 4,520 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | 2,048 | 1 | 2,048 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | mfBuildRooms / mfNpcs, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | 432 | 1 | 432 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | mfBuildRooms / mfNpcs, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 5 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | mfBuildRooms / mfNpcs, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 5 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | mfBuildRooms / mfNpcs, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 5 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | mfBuildRooms / mfNpcs, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 5 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Stables trough · PC · 48,277 triangles</summary>

View `city` (-117.80, -113.90) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 22,322 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-47/pc-perf-r47-farm-stables-trough.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 2 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 3 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 4 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 100 | 39 (39 instanced here) | 3,900 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildFarm / static instance · baked mesh | 2.59 × 4.20 × 1.89 | 68 | 36 (36 instanced here) | 2,448 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildCity, world mesh · baked mesh | 0.64 × 0.18 × 0.44 | 1,680 | 1 | 1,680 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 1,644 | 1 | 1,644 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildCity, batch 1 · Sphere | 0.10 × 0.10 × 0.08 | 48 | 34 (34 instanced here) | 1,632 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 1,472 | 1 | 1,472 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Apartments by the park, exterior · PC · 176,048 triangles</summary>

View `city` (-55.60, 22.72) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 87,283 shadow-caster triangles. 1 transparent or glow meshes with 24 triangles. [Screenshot](round-47/pc-perf-r47-apartments-ap3-exterior.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 19,514 | 1 | 19,514 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 19,514 | 1 | 19,514 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 11,554 | 1 | 11,554 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 8,668 | 1 | 8,668 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 34.99 × 9.65 × 32.70 | 7,548 | 1 | 7,548 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 42 · baked mesh | 96.92 × 20.14 × 57.63 | 6,696 | 1 | 6,696 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 16.23 × 5.53 × 17.39 | 6,528 | 1 | 6,528 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 16.17 × 5.47 × 17.33 | 6,528 | 1 | 6,528 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 42 · baked mesh | 92.57 × 25.06 × 55.29 | 5,106 | 1 | 5,106 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 30.01 × 8.77 × 30.25 | 5,068 | 1 | 5,068 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Dress up, party hat · Sideways iPhone · 3,538 triangles</summary>

View `home` (1.41, 1.76) at 12:16. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. Estimated 380 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-47/iphone-perf-r47-dress-up-with-hat.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | makePet / pet preview, batch 1 · baked mesh | 12.08 × 2.55 × 10.12 | 1,032 | 1 | 1,032 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | makePet / pet preview, batch 1 · baked mesh outline | 12.10 × 2.60 × 10.18 | 888 | 1 | 888 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | Waffles / makePet(dog) · baked mesh | 0.18 × 0.28 × 0.18 | 652 | 1 | 652 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Waffles / makePet(dog) · baked mesh outline | 0.21 × 0.31 × 0.22 | 182 | 1 | 182 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | makePet / pet preview, batch 1 · baked mesh | 12.06 × 1.30 × 5.73 | 48 | 1 | 48 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | makePet / pet preview, batch 1 · baked mesh | 12.60 × 3.20 × 10.60 | 48 | 1 | 48 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Home Dance Active · Sideways iPhone · 8,454 triangles</summary>

View `home` (0.00, 1.48) at 22:19. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. Estimated 3,114 shadow-caster triangles. 8 transparent or glow meshes with 464 triangles. [Screenshot](round-47/iphone-perf-r39-home-dance-active.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildHome / dance floor, batch 2 · baked mesh | 17.84 × 5.86 × 10.12 | 1,608 | 1 | 1,608 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildHome / dance floor, batch 2 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,344 | 1 | 1,344 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | discoball / buildFurn · Sphere outline | 0.79 × 0.79 × 0.78 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | discoball / buildFurn · Sphere | 0.76 × 0.76 × 0.75 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | dance avatar · baked mesh | 0.64 × 0.81 × 0.55 | 416 | 2 | 416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Watcher / peer avatar · baked mesh | 0.64 × 0.81 × 0.55 | 416 | 2 | 416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Watcher / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Watcher / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

## Photographer’s patrol

63 day views and 62 winter-night views. The primary patrol uses the PC profile. The apartment exterior has supplementary iPad views. Touch action and watcher screenshots are linked in the playtest sections.

| View | Day | Night |
| --- | --- | --- |
| Apartments by the park · floor door31 | [Day](round-47/pc-r47-walk-apartments-door31-day.jpg) | [Night](round-47/pc-r47-walk-apartments-door31-night.jpg) |
| Cozy Park entrance | [Day](round-47/pc-r47-walk-apartments-park-entrance-day.jpg) | [Night](round-47/pc-r47-walk-apartments-park-entrance-night.jpg) |
| Apartments by the park · floor hall1 | [Day](round-47/pc-r47-walk-apartments-park-hall1-day.jpg) | [Night](round-47/pc-r47-walk-apartments-park-hall1-night.jpg) |
| Apartments by the park · floor hall2 | [Day](round-47/pc-r47-walk-apartments-park-hall2-day.jpg) | [Night](round-47/pc-r47-walk-apartments-park-hall2-night.jpg) |
| Apartments by the park · floor hall3 | [Day](round-47/pc-r47-walk-apartments-park-hall3-day.jpg) | [Night](round-47/pc-r47-walk-apartments-park-hall3-night.jpg) |
| Apartments Stairs Turn | [Day](round-47/pc-r47-walk-apartments-stairs-turn-day.jpg) | [Night](round-47/pc-r47-walk-apartments-stairs-turn-night.jpg) |
| Apt First Landing | [Day](round-47/pc-r47-walk-apt-first-landing-day.jpg) | [Night](round-47/pc-r47-walk-apt-first-landing-night.jpg) |
| Apt Flat Door 12 | [Day](round-47/pc-r47-walk-apt-flat-door-12-day.jpg) | [Night](round-47/pc-r47-walk-apt-flat-door-12-night.jpg) |
| Apt Flat Door 22 | [Day](round-47/pc-r47-walk-apt-flat-door-22-day.jpg) | [Night](round-47/pc-r47-walk-apt-flat-door-22-night.jpg) |
| Cozy Park garden edge | [Day](round-47/pc-r47-walk-apt-garden-edge-day.jpg) | [Night](round-47/pc-r47-walk-apt-garden-edge-night.jpg) |
| Cozy Park path, looking west | [Day](round-47/pc-r47-walk-apt-garden-path-day.jpg) | [Night](round-47/pc-r47-walk-apt-garden-path-night.jpg) |
| Christmas Tree Low Lights | [Day](round-47/pc-r47-walk-christmas-tree-low-lights-day.jpg) | [Night](round-47/pc-r47-walk-christmas-tree-low-lights-night.jpg) |
| Clothes Ceiling | [Day](round-47/pc-r47-walk-clothes-ceiling-day.jpg) | [Night](round-47/pc-r47-walk-clothes-ceiling-night.jpg) |
| Clothes Counter | [Day](round-47/pc-r47-walk-clothes-counter-day.jpg) | [Night](round-47/pc-r47-walk-clothes-counter-night.jpg) |
| Clothes Dresses | [Day](round-47/pc-r47-walk-clothes-dresses-day.jpg) | [Night](round-47/pc-r47-walk-clothes-dresses-night.jpg) |
| Clothes Edgelit | [Day](round-47/pc-r47-walk-clothes-edgelit-day.jpg) | [Night](round-47/pc-r47-walk-clothes-edgelit-night.jpg) |
| Clothes Folded Display | [Day](round-47/pc-r47-walk-clothes-folded-display-day.jpg) | [Night](round-47/pc-r47-walk-clothes-folded-display-night.jpg) |
| Clothes Folded South | [Day](round-47/pc-r47-walk-clothes-folded-south-day.jpg) | [Night](round-47/pc-r47-walk-clothes-folded-south-night.jpg) |
| Clothes Mannequin East | [Day](round-47/pc-r47-walk-clothes-mannequin-east-day.jpg) | [Night](round-47/pc-r47-walk-clothes-mannequin-east-night.jpg) |
| Clothes Mirror | [Day](round-47/pc-r47-walk-clothes-mirror-day.jpg) | [Night](round-47/pc-r47-walk-clothes-mirror-night.jpg) |
| Clothes Mirror Threshold | [Day](round-47/pc-r47-walk-clothes-mirror-threshold-day.jpg) | [Night](round-47/pc-r47-walk-clothes-mirror-threshold-night.jpg) |
| Clothes Racks | [Day](round-47/pc-r47-walk-clothes-racks-day.jpg) | [Night](round-47/pc-r47-walk-clothes-racks-night.jpg) |
| Clothes Rear | [Day](round-47/pc-r47-walk-clothes-rear-day.jpg) | [Night](round-47/pc-r47-walk-clothes-rear-night.jpg) |
| Clothes Register | [Day](round-47/pc-r47-walk-clothes-register-day.jpg) | [Night](round-47/pc-r47-walk-clothes-register-night.jpg) |
| Clothes Vanity | [Day](round-47/pc-r47-walk-clothes-vanity-day.jpg) | [Night](round-47/pc-r47-walk-clothes-vanity-night.jpg) |
| Duck Pond Deck Back | [Day](round-47/pc-r47-walk-duck-pond-deck-back-day.jpg) | [Night](round-47/pc-r47-walk-duck-pond-deck-back-night.jpg) |
| Duck Pond Deck Under | [Day](round-47/pc-r47-walk-duck-pond-deck-under-day.jpg) | [Night](round-47/pc-r47-walk-duck-pond-deck-under-night.jpg) |
| Duck Pond Dock | [Day](round-47/pc-r47-walk-duck-pond-dock-day.jpg) | [Night](round-47/pc-r47-walk-duck-pond-dock-night.jpg) |
| Duck Pond Dock Tip | [Day](round-47/pc-r47-walk-duck-pond-dock-tip-day.jpg) | [Night](round-47/pc-r47-walk-duck-pond-dock-tip-night.jpg) |
| Duck Pond Low Side | [Day](round-47/pc-r47-walk-duck-pond-low-side-day.jpg) | [Night](round-47/pc-r47-walk-duck-pond-low-side-night.jpg) |
| Duck Pond Shore | [Day](round-47/pc-r47-walk-duck-pond-shore-day.jpg) | [Night](round-47/pc-r47-walk-duck-pond-shore-night.jpg) |
| Farm Cow Lane | [Day](round-47/pc-r47-walk-farm-cow-lane-day.jpg) | [Night](round-47/pc-r47-walk-farm-cow-lane-night.jpg) |
| Farm Cow Sheep Trough | [Day](round-47/pc-r47-walk-farm-cow-sheep-trough-day.jpg) | [Night](round-47/pc-r47-walk-farm-cow-sheep-trough-night.jpg) |
| Farm Hens Close | [Day](round-47/pc-r47-walk-farm-hens-close-day.jpg) | [Night](round-47/pc-r47-walk-farm-hens-close-night.jpg) |
| Farm Paddock Fence | [Day](round-47/pc-r47-walk-farm-paddock-fence-day.jpg) | [Night](round-47/pc-r47-walk-farm-paddock-fence-night.jpg) |
| Farm Pig Feed Pan | [Day](round-47/pc-r47-walk-farm-pig-feed-pan-day.jpg) | [Night](round-47/pc-r47-walk-farm-pig-feed-pan-night.jpg) |
| Farm Pigs Yard | [Day](round-47/pc-r47-walk-farm-pigs-yard-day.jpg) | [Night](round-47/pc-r47-walk-farm-pigs-yard-night.jpg) |
| Farm Shop Approach | [Day](round-47/pc-r47-walk-farm-shop-approach-day.jpg) | [Night](round-47/pc-r47-walk-farm-shop-approach-night.jpg) |
| Farm Water Trough Side | [Day](round-47/pc-r47-walk-farm-water-trough-side-day.jpg) | [Night](round-47/pc-r47-walk-farm-water-trough-side-night.jpg) |
| Friends Lane Along Road | [Day](round-47/pc-r47-walk-friends-lane-along-road-day.jpg) | [Night](round-47/pc-r47-walk-friends-lane-along-road-night.jpg) |
| Friends Lane Front | [Day](round-47/pc-r47-walk-friends-lane-front-day.jpg) | [Night](round-47/pc-r47-walk-friends-lane-front-night.jpg) |
| Friends Lane Home Entry | [Day](round-47/pc-r47-walk-friends-lane-home-entry-day.jpg) | [Night](round-47/pc-r47-walk-friends-lane-home-entry-night.jpg) |
| Friends Lane Home Living | [Day](round-47/pc-r47-walk-friends-lane-home-living-day.jpg) | [Night](round-47/pc-r47-walk-friends-lane-home-living-night.jpg) |
| Friends Lane Home Window | [Day](round-47/pc-r47-walk-friends-lane-home-window-day.jpg) | [Night](round-47/pc-r47-walk-friends-lane-home-window-night.jpg) |
| Friends Lane Mailboxes | [Day](round-47/pc-r47-walk-friends-lane-mailboxes-day.jpg) | [Night](round-47/pc-r47-walk-friends-lane-mailboxes-night.jpg) |
| Friends Lane Sign | [Day](round-47/pc-r47-walk-friends-lane-sign-day.jpg) | [Night](round-47/pc-r47-walk-friends-lane-sign-night.jpg) |
| Park Apartments Door | [Day](round-47/ipad-r47-walk-park-apartments-door-day.jpg) | [Night](round-47/ipad-r47-walk-park-apartments-door-night.jpg) |
| Park Apartments Garden Low | [Day](round-47/ipad-r47-walk-park-apartments-garden-low-day.jpg) | [Night](round-47/ipad-r47-walk-park-apartments-garden-low-night.jpg) |
| Park Apartments Garden Path | [Day](round-47/ipad-r47-walk-park-apartments-garden-path-day.jpg) | [Night](round-47/ipad-r47-walk-park-apartments-garden-path-night.jpg) |
| Stables Foal | [Day](round-47/pc-r47-walk-stables-foal-day.jpg) | [Night](round-47/pc-r47-walk-stables-foal-night.jpg) |
| Stables Stall Row | [Day](round-47/pc-r47-walk-stables-stall-row-day.jpg) | [Night](round-47/pc-r47-walk-stables-stall-row-night.jpg) |
| Stables Yard | [Day](round-47/pc-r47-walk-stables-yard-day.jpg) | [Night](round-47/pc-r47-walk-stables-yard-night.jpg) |
| Xmas Garden Path | [Day](round-47/pc-r47-walk-xmas-garden-path-day.jpg) | [Night](round-47/pc-r47-walk-xmas-garden-path-night.jpg) |
| Xmas Garden Sculpture | [Day](round-47/pc-r47-walk-xmas-garden-sculpture-day.jpg) | [Night](round-47/pc-r47-walk-xmas-garden-sculpture-night.jpg) |
| Xmas Santa Front | [Day](round-47/pc-r47-walk-xmas-santa-front-day.jpg) | [Night](round-47/pc-r47-walk-xmas-santa-front-night.jpg) |
| Xmas Santa Queue | [Day](round-47/pc-r47-walk-xmas-santa-queue-day.jpg) | [Night](round-47/pc-r47-walk-xmas-santa-queue-night.jpg) |
| Xmas Santa Side | [Day](round-47/pc-r47-walk-xmas-santa-side-day.jpg) | [Night](round-47/pc-r47-walk-xmas-santa-side-night.jpg) |
| Xmas Square Gate | [Day](round-47/pc-r47-walk-xmas-square-gate-day.jpg) | — |
| Xmas Tree East | [Day](round-47/pc-r47-walk-xmas-tree-east-day.jpg) | [Night](round-47/pc-r47-walk-xmas-tree-east-night.jpg) |
| Xmas Tree Gifts Side | [Day](round-47/pc-r47-walk-xmas-tree-gifts-side-day.jpg) | [Night](round-47/pc-r47-walk-xmas-tree-gifts-side-night.jpg) |
| Xmas Tree North | [Day](round-47/pc-r47-walk-xmas-tree-north-day.jpg) | [Night](round-47/pc-r47-walk-xmas-tree-north-night.jpg) |
| Xmas Tree South | [Day](round-47/pc-r47-walk-xmas-tree-south-day.jpg) | [Night](round-47/pc-r47-walk-xmas-tree-south-night.jpg) |
| Xmas Tree Under | [Day](round-47/pc-r47-walk-xmas-tree-under-day.jpg) | [Night](round-47/pc-r47-walk-xmas-tree-under-night.jpg) |
