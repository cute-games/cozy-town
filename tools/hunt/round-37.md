# Cozy Town bug hunt · Round 37

Tested **2026120621**, commit **`5c5d5877`**. Local Playwright Chromium used PC 1366 × 768 with keyboard and mouse, iPad landscape 1180 × 820 with touch, and sideways iPhone 844 × 390 with touch. Replays use both themes, day, night and winter snow. Independent saves and a local presence relay drove the multiplayer clients. QA fixtures set the calendar, initial eligibility and repeatable camera poses. The original batch changes and before/after controls are linked here. [Batch 13 manifest](https://github.com/cute-games/cozy-town/blob/5c5d5877afb9c20988b3b971934085ebc48aa5d5/tools/hunt/fixes/batch-13.md)

**New findings** · 0 lag · 2 scuff · 3 not working.

## Claw rechecks

**r36 B01 · Pass.** 4/4 sideways iPhone aiming views left every capsule centre on screen and outside the aiming card, with a reachable button. **r36 B02 · Pass.** In 12/12 aiming views, neither the friend’s avatar nor the friend’s pet submitted a draw to the claw camera. The watcher’s normal view is checked separately below.

| Player profile | Stage | Capsules in view | Behind aiming card | Button reachable | Friend and pet draws | Watcher sees player | Evidence |
| --- | --- | ---: | ---: | --- | --- | --- | --- |
| PC light | stop | 14/14 | 0 | Yes | 0 / 0 | Yes | [PC](round-37/pc-r37-claw-pc-light-stop.jpg) · [iPad](round-37/ipad-r37-claw-pc-light-watcher-stop.jpg) |
| PC light | drop | 14/14 | 0 | Yes | 0 / 0 | Yes | [PC](round-37/pc-r37-claw-pc-light-drop.jpg) · [iPad](round-37/ipad-r37-claw-pc-light-watcher-drop.jpg) |
| iPad dark | stop | 14/14 | 0 | Yes | 0 / 0 | Yes | [iPad](round-37/ipad-r37-claw-ipad-dark-stop.jpg) · [PC](round-37/pc-r37-claw-ipad-dark-watcher-stop.jpg) |
| iPad dark | drop | 14/14 | 0 | Yes | 0 / 0 | Yes | [iPad](round-37/ipad-r37-claw-ipad-dark-drop.jpg) · [PC](round-37/pc-r37-claw-ipad-dark-watcher-drop.jpg) |
| iPad light | stop | 14/14 | 0 | Yes | 0 / 0 | Yes | [iPad](round-37/ipad-r37-claw-ipad-light-stop.jpg) · [Sideways iPhone](round-37/iphone-r37-claw-ipad-light-watcher-stop.jpg) |
| iPad light | drop | 14/14 | 0 | Yes | 0 / 0 | Yes | [iPad](round-37/ipad-r37-claw-ipad-light-drop.jpg) · [Sideways iPhone](round-37/iphone-r37-claw-ipad-light-watcher-drop.jpg) |
| Sideways iPhone dark | stop | 14/14 | 0 | Yes | 0 / 0 | Yes | [Sideways iPhone](round-37/iphone-r37-claw-iphone-dark-stop.jpg) · [iPad](round-37/ipad-r37-claw-iphone-dark-watcher-stop.jpg) |
| Sideways iPhone dark | drop | 14/14 | 0 | Yes | 0 / 0 | Yes | [Sideways iPhone](round-37/iphone-r37-claw-iphone-dark-drop.jpg) · [iPad](round-37/ipad-r37-claw-iphone-dark-watcher-drop.jpg) |
| Sideways iPhone light | stop | 14/14 | 0 | Yes | 0 / 0 | Yes | [Sideways iPhone](round-37/iphone-r37-claw-iphone-light-stop.jpg) · [PC](round-37/pc-r37-claw-iphone-light-watcher-stop.jpg) |
| Sideways iPhone light | drop | 14/14 | 0 | Yes | 0 / 0 | Yes | [Sideways iPhone](round-37/iphone-r37-claw-iphone-light-drop.jpg) · [PC](round-37/pc-r37-claw-iphone-light-watcher-drop.jpg) |
| PC dark | stop | 14/14 | 0 | Yes | 0 / 0 | Yes | [PC](round-37/pc-r37-claw-pc-dark-stop.jpg) · [Sideways iPhone](round-37/iphone-r37-claw-pc-dark-watcher-stop.jpg) |
| PC dark | drop | 14/14 | 0 | Yes | 0 / 0 | Yes | [PC](round-37/pc-r37-claw-pc-dark-drop.jpg) · [Sideways iPhone](round-37/iphone-r37-claw-pc-dark-watcher-drop.jpg) |

External aisle view at **Stop**. The player avatar drew 13 times in the watcher’s camera. [iPad](round-37/ipad-r37-claw-side-watcher-stop.jpg) · [Sideways iPhone](round-37/iphone-r37-claw-side-stop.jpg)

External aisle view at **Drop**. The player avatar drew 13 times in the watcher’s camera. [iPad](round-37/ipad-r37-claw-side-watcher-drop.jpg) · [Sideways iPhone](round-37/iphone-r37-claw-side-drop.jpg)

## Batch 13 stairs and classrooms

Each climb used the ordinary stair action and fade. Batch 13’s home, vet and apartment stair change was reverted before this build. The merged apartment camera turn is present. The criteria are visual, with the last-step and arrival frames shown separately. The Pet Shop’s continuous ramps are a control.

| Destination | Profile | Player view at the top | Last steps, top, arrival |
| --- | --- | ---: | --- |
| Friend’s house · floor 2 | PC | Wall and upstairs sign before the fade | [Last-Steps](round-37/pc-r37-stairs-guest-home-2-last-steps.jpg) · [Top](round-37/pc-r37-stairs-guest-home-2-top.jpg) · [Arrival](round-37/pc-r37-stairs-guest-home-2-arrival.jpg) |
| Friend’s house · floor 2 | iPad | Wall and upstairs sign before the fade | [Last-Steps](round-37/ipad-r37-stairs-guest-home-2-last-steps.jpg) · [Top](round-37/ipad-r37-stairs-guest-home-2-top.jpg) · [Arrival](round-37/ipad-r37-stairs-guest-home-2-arrival.jpg) |
| Friend’s house · floor 2 | Sideways iPhone | Wall and upstairs sign before the fade | [Last-Steps](round-37/iphone-r37-stairs-guest-home-2-last-steps.jpg) · [Top](round-37/iphone-r37-stairs-guest-home-2-top.jpg) · [Arrival](round-37/iphone-r37-stairs-guest-home-2-arrival.jpg) |
| Friend’s house · floor 3 | PC | Wall and upstairs sign before the fade | [Last-Steps](round-37/pc-r37-stairs-guest-home-3-last-steps.jpg) · [Top](round-37/pc-r37-stairs-guest-home-3-top.jpg) · [Arrival](round-37/pc-r37-stairs-guest-home-3-arrival.jpg) |
| Friend’s house · floor 3 | iPad | Wall and upstairs sign before the fade | [Last-Steps](round-37/ipad-r37-stairs-guest-home-3-last-steps.jpg) · [Top](round-37/ipad-r37-stairs-guest-home-3-top.jpg) · [Arrival](round-37/ipad-r37-stairs-guest-home-3-arrival.jpg) |
| Friend’s house · floor 3 | Sideways iPhone | Wall and upstairs sign before the fade | [Last-Steps](round-37/iphone-r37-stairs-guest-home-3-last-steps.jpg) · [Top](round-37/iphone-r37-stairs-guest-home-3-top.jpg) · [Arrival](round-37/iphone-r37-stairs-guest-home-3-arrival.jpg) |
| Own home · floor 2 | PC | Wall and upstairs sign before the fade | [Last-Steps](round-37/pc-r37-stairs-home-2-last-steps.jpg) · [Top](round-37/pc-r37-stairs-home-2-top.jpg) · [Arrival](round-37/pc-r37-stairs-home-2-arrival.jpg) |
| Own home · floor 2 | iPad | Wall and upstairs sign before the fade | [Last-Steps](round-37/ipad-r37-stairs-home-2-last-steps.jpg) · [Top](round-37/ipad-r37-stairs-home-2-top.jpg) · [Arrival](round-37/ipad-r37-stairs-home-2-arrival.jpg) |
| Own home · floor 2 | Sideways iPhone | Wall and upstairs sign before the fade | [Last-Steps](round-37/iphone-r37-stairs-home-2-last-steps.jpg) · [Top](round-37/iphone-r37-stairs-home-2-top.jpg) · [Arrival](round-37/iphone-r37-stairs-home-2-arrival.jpg) |
| Own home · floor 3 | PC | Wall and upstairs sign before the fade | [Last-Steps](round-37/pc-r37-stairs-home-3-last-steps.jpg) · [Top](round-37/pc-r37-stairs-home-3-top.jpg) · [Arrival](round-37/pc-r37-stairs-home-3-arrival.jpg) |
| Own home · floor 3 | iPad | Wall and upstairs sign before the fade | [Last-Steps](round-37/ipad-r37-stairs-home-3-last-steps.jpg) · [Top](round-37/ipad-r37-stairs-home-3-top.jpg) · [Arrival](round-37/ipad-r37-stairs-home-3-arrival.jpg) |
| Own home · floor 3 | Sideways iPhone | Wall and upstairs sign before the fade | [Last-Steps](round-37/iphone-r37-stairs-home-3-last-steps.jpg) · [Top](round-37/iphone-r37-stairs-home-3-top.jpg) · [Arrival](round-37/iphone-r37-stairs-home-3-arrival.jpg) |
| Own home · floor 4 | PC | Wall and upstairs sign before the fade | [Last-Steps](round-37/pc-r37-stairs-home-4-last-steps.jpg) · [Top](round-37/pc-r37-stairs-home-4-top.jpg) · [Arrival](round-37/pc-r37-stairs-home-4-arrival.jpg) |
| Own home · floor 4 | iPad | Wall and upstairs sign before the fade | [Last-Steps](round-37/ipad-r37-stairs-home-4-last-steps.jpg) · [Top](round-37/ipad-r37-stairs-home-4-top.jpg) · [Arrival](round-37/ipad-r37-stairs-home-4-arrival.jpg) |
| Own home · floor 4 | Sideways iPhone | Wall and upstairs sign before the fade | [Last-Steps](round-37/iphone-r37-stairs-home-4-last-steps.jpg) · [Top](round-37/iphone-r37-stairs-home-4-top.jpg) · [Arrival](round-37/iphone-r37-stairs-home-4-arrival.jpg) |
| Own home · floor 5 | PC | Wall and upstairs sign before the fade | [Last-Steps](round-37/pc-r37-stairs-home-5-last-steps.jpg) · [Top](round-37/pc-r37-stairs-home-5-top.jpg) · [Arrival](round-37/pc-r37-stairs-home-5-arrival.jpg) |
| Own home · floor 5 | iPad | Wall and upstairs sign before the fade | [Last-Steps](round-37/ipad-r37-stairs-home-5-last-steps.jpg) · [Top](round-37/ipad-r37-stairs-home-5-top.jpg) · [Arrival](round-37/ipad-r37-stairs-home-5-arrival.jpg) |
| Own home · floor 5 | Sideways iPhone | Wall and upstairs sign before the fade | [Last-Steps](round-37/iphone-r37-stairs-home-5-last-steps.jpg) · [Top](round-37/iphone-r37-stairs-home-5-top.jpg) · [Arrival](round-37/iphone-r37-stairs-home-5-arrival.jpg) |
| Own home · floor 6 | PC | Wall and upstairs sign before the fade | [Last-Steps](round-37/pc-r37-stairs-home-6-last-steps.jpg) · [Top](round-37/pc-r37-stairs-home-6-top.jpg) · [Arrival](round-37/pc-r37-stairs-home-6-arrival.jpg) |
| Own home · floor 6 | iPad | Wall and upstairs sign before the fade | [Last-Steps](round-37/ipad-r37-stairs-home-6-last-steps.jpg) · [Top](round-37/ipad-r37-stairs-home-6-top.jpg) · [Arrival](round-37/ipad-r37-stairs-home-6-arrival.jpg) |
| Own home · floor 6 | Sideways iPhone | Wall and upstairs sign before the fade | [Last-Steps](round-37/iphone-r37-stairs-home-6-last-steps.jpg) · [Top](round-37/iphone-r37-stairs-home-6-top.jpg) · [Arrival](round-37/iphone-r37-stairs-home-6-arrival.jpg) |
| Vet · floor 2 | PC | Wall and upstairs sign before the fade | [Last-Steps](round-37/pc-r37-stairs-vet-2-last-steps.jpg) · [Top](round-37/pc-r37-stairs-vet-2-top.jpg) · [Arrival](round-37/pc-r37-stairs-vet-2-arrival.jpg) |
| Vet · floor 2 | iPad | Wall and upstairs sign before the fade | [Last-Steps](round-37/ipad-r37-stairs-vet-2-last-steps.jpg) · [Top](round-37/ipad-r37-stairs-vet-2-top.jpg) · [Arrival](round-37/ipad-r37-stairs-vet-2-arrival.jpg) |
| Vet · floor 2 | Sideways iPhone | Wall and upstairs sign before the fade | [Last-Steps](round-37/iphone-r37-stairs-vet-2-last-steps.jpg) · [Top](round-37/iphone-r37-stairs-vet-2-top.jpg) · [Arrival](round-37/iphone-r37-stairs-vet-2-arrival.jpg) |
| Apartments by the park · floor 2 | PC | Turns toward a blank wall at the end of the landing | [Last-Steps](round-37/pc-r37-stairs-apartments-2-last-steps.jpg) · [Top](round-37/pc-r37-stairs-apartments-2-top.jpg) · [Arrival](round-37/pc-r37-stairs-apartments-2-arrival.jpg) |
| Apartments by the park · floor 2 | iPad | Turns toward a blank wall at the end of the landing | [Last-Steps](round-37/ipad-r37-stairs-apartments-2-last-steps.jpg) · [Top](round-37/ipad-r37-stairs-apartments-2-top.jpg) · [Arrival](round-37/ipad-r37-stairs-apartments-2-arrival.jpg) |
| Apartments by the park · floor 2 | Sideways iPhone | Turns toward a blank wall at the end of the landing | [Last-Steps](round-37/iphone-r37-stairs-apartments-2-last-steps.jpg) · [Top](round-37/iphone-r37-stairs-apartments-2-top.jpg) · [Arrival](round-37/iphone-r37-stairs-apartments-2-arrival.jpg) |
| Apartments by the park · floor 3 | PC | Turns toward a blank wall at the end of the landing | [Last-Steps](round-37/pc-r37-stairs-apartments-3-last-steps.jpg) · [Top](round-37/pc-r37-stairs-apartments-3-top.jpg) · [Arrival](round-37/pc-r37-stairs-apartments-3-arrival.jpg) |
| Apartments by the park · floor 3 | iPad | Turns toward a blank wall at the end of the landing | [Last-Steps](round-37/ipad-r37-stairs-apartments-3-last-steps.jpg) · [Top](round-37/ipad-r37-stairs-apartments-3-top.jpg) · [Arrival](round-37/ipad-r37-stairs-apartments-3-arrival.jpg) |
| Apartments by the park · floor 3 | Sideways iPhone | Turns toward a blank wall at the end of the landing | [Last-Steps](round-37/iphone-r37-stairs-apartments-3-last-steps.jpg) · [Top](round-37/iphone-r37-stairs-apartments-3-top.jpg) · [Arrival](round-37/iphone-r37-stairs-apartments-3-arrival.jpg) |
| Pet Shop 2 | PC | Open ramp landing | [Last-Steps](round-37/pc-r37-stairs-pet-shop-2-last-steps.jpg) · [Top](round-37/pc-r37-stairs-pet-shop-2-top.jpg) · [Arrival](round-37/pc-r37-stairs-pet-shop-2-arrival.jpg) |
| Pet Shop 2 | iPad | Open ramp landing | [Last-Steps](round-37/ipad-r37-stairs-pet-shop-2-last-steps.jpg) · [Top](round-37/ipad-r37-stairs-pet-shop-2-top.jpg) · [Arrival](round-37/ipad-r37-stairs-pet-shop-2-arrival.jpg) |
| Pet Shop 3 | PC | Open ramp landing | [Last-Steps](round-37/pc-r37-stairs-pet-shop-3-last-steps.jpg) · [Top](round-37/pc-r37-stairs-pet-shop-3-top.jpg) · [Arrival](round-37/pc-r37-stairs-pet-shop-3-arrival.jpg) |
| Pet Shop 3 | iPad | Open ramp landing | [Last-Steps](round-37/ipad-r37-stairs-pet-shop-3-last-steps.jpg) · [Top](round-37/ipad-r37-stairs-pet-shop-3-top.jpg) · [Arrival](round-37/ipad-r37-stairs-pet-shop-3-arrival.jpg) |

| Classroom | Watcher | r35 B02 teacher dog during lesson | r35 B03 paper tops | Evidence |
| --- | --- | --- | --- | --- |
| Math | iPad dark | Hidden | 0.713 m, 0.713 m, 0.713 m, 0.713 m, 0.713 m, 0.713 m | [iPad](round-37/ipad-r37-classroom-math-ipad-dark-dog-before.jpg) · [iPad](round-37/ipad-r37-classroom-math-ipad-dark-dog-during.jpg) · [iPad](round-37/ipad-r37-classroom-math-ipad-dark-paper.jpg) |
| English | Sideways iPhone dark | Hidden | 0.713 m, 0.713 m, 0.713 m, 0.713 m, 0.713 m, 0.713 m | [Sideways iPhone](round-37/iphone-r37-classroom-english-iphone-dark-dog-before.jpg) · [Sideways iPhone](round-37/iphone-r37-classroom-english-iphone-dark-dog-during.jpg) · [Sideways iPhone](round-37/iphone-r37-classroom-english-iphone-dark-paper.jpg) |
| History | PC dark | Hidden | 0.713 m, 0.713 m, 0.713 m, 0.713 m, 0.713 m, 0.713 m | [PC](round-37/pc-r37-classroom-history-pc-dark-dog-before.jpg) · [PC](round-37/pc-r37-classroom-history-pc-dark-dog-during.jpg) · [PC](round-37/pc-r37-classroom-history-pc-dark-paper.jpg) |

## Batch 13 outdoor rendering

The paired render check compares the normal pass with full draw ranges on 96 camera views, with the same geometry, animation and snow state across each pair. 0 comparisons changed rendered pixels. The camera angles include reversals and side views.

| Area | Profile | First angle, triangles with culling / full ranges | Largest reduction | Changed pixels in worst angle | Shadow submissions with shortened ranges | Evidence |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| r3 A03 · Duck Pond Photo | PC light | 188,207 / 284,887 | 134,018 | 0 | 0 / 272 | [PC](round-37/pc-r37-cull-duck-pond-photo-ahead.jpg) · [PC](round-37/pc-r37-cull-duck-pond-photo-reverse.jpg) |
| r3 A03 · Cozy Park Photo | PC light | 269,712 / 385,270 | 144,202 | 0 | 0 / 232 | [PC](round-37/pc-r37-cull-cozy-park-photo-ahead.jpg) |
| r15 A01 · Dock Toward Town | PC light | 791,048 / 865,826 | 93,772 | 0 | 0 / 176 | [PC](round-37/pc-r37-cull-dock-toward-town-ahead.jpg) · [PC](round-37/pc-r37-cull-dock-toward-town-reverse.jpg) |
| r15 A01 · Dock Toward Lake | PC light | 86,241 / 166,325 | 153,356 | 0 | 0 / 152 | [PC](round-37/pc-r37-cull-dock-toward-lake-ahead.jpg) |
| r13 A02 · Tree Tower | PC light | 900,252 / 905,024 | 115,514 | 0 | 0 / 40 | [PC](round-37/pc-r37-cull-tree-tower-ahead.jpg) · [PC](round-37/pc-r37-cull-tree-tower-reverse.jpg) |
| r6 A02 · Stable Road | PC light | 69,535 / 138,247 | 147,968 | 0 | 0 / 48 | [PC](round-37/pc-r37-cull-stable-road-ahead.jpg) |
| r25 A03 · Jump Field | PC light | 65,789 / 113,145 | 81,822 | 0 | 0 / 8 | [PC](round-37/pc-r37-cull-jump-field-ahead.jpg) |
| r3 A04 · Bus Cabin | PC light | 471,803 / 521,193 | 151,342 | 0 | 0 / 392 | [PC](round-37/pc-r37-cull-bus-cabin-ahead.jpg) · [PC](round-37/pc-r37-cull-bus-cabin-reverse.jpg) |
| r3 A03 · Duck Pond Photo | iPad dark | 177,405 / 278,221 | 134,216 | 0 | 0 / 408 | [iPad](round-37/ipad-r37-cull-duck-pond-photo-ahead.jpg) · [iPad](round-37/ipad-r37-cull-duck-pond-photo-reverse.jpg) |
| r3 A03 · Cozy Park Photo | iPad dark | 256,282 / 378,294 | 155,500 | 0 | 0 / 440 | [iPad](round-37/ipad-r37-cull-cozy-park-photo-ahead.jpg) |
| r15 A01 · Dock Toward Town | iPad dark | 751,794 / 835,730 | 106,298 | 0 | 0 / 264 | [iPad](round-37/ipad-r37-cull-dock-toward-town-ahead.jpg) · [iPad](round-37/ipad-r37-cull-dock-toward-town-reverse.jpg) |
| r15 A01 · Dock Toward Lake | iPad dark | 82,755 / 167,985 | 127,094 | 0 | 0 / 248 | [iPad](round-37/ipad-r37-cull-dock-toward-lake-ahead.jpg) |
| r13 A02 · Tree Tower | iPad dark | 898,974 / 905,744 | 129,440 | 0 | 0 / 128 | [iPad](round-37/ipad-r37-cull-tree-tower-ahead.jpg) · [iPad](round-37/ipad-r37-cull-tree-tower-reverse.jpg) |
| r6 A02 · Stable Road | iPad dark | 73,171 / 142,827 | 100,732 | 0 | 0 / 136 | [iPad](round-37/ipad-r37-cull-stable-road-ahead.jpg) |
| r25 A03 · Jump Field | iPad dark | 69,201 / 117,333 | 78,636 | 0 | 0 / 40 | [iPad](round-37/ipad-r37-cull-jump-field-ahead.jpg) |
| r3 A04 · Bus Cabin | iPad dark | 454,139 / 491,717 | 135,762 | 0 | 0 / 392 | [iPad](round-37/ipad-r37-cull-bus-cabin-ahead.jpg) · [iPad](round-37/ipad-r37-cull-bus-cabin-reverse.jpg) |
| r3 A03 · Duck Pond Photo | Sideways iPhone dark | 197,099 / 312,726 | 124,380 | 0 | 0 / 408 | [Sideways iPhone](round-37/iphone-r37-cull-duck-pond-photo-ahead.jpg) · [Sideways iPhone](round-37/iphone-r37-cull-duck-pond-photo-reverse.jpg) |
| r3 A03 · Cozy Park Photo | Sideways iPhone dark | 293,884 / 399,612 | 140,332 | 0 | 0 / 440 | [Sideways iPhone](round-37/iphone-r37-cull-cozy-park-photo-ahead.jpg) |
| r15 A01 · Dock Toward Town | Sideways iPhone dark | 820,798 / 868,174 | 102,142 | 0 | 0 / 264 | [Sideways iPhone](round-37/iphone-r37-cull-dock-toward-town-ahead.jpg) · [Sideways iPhone](round-37/iphone-r37-cull-dock-toward-town-reverse.jpg) |
| r15 A01 · Dock Toward Lake | Sideways iPhone dark | 90,881 / 170,965 | 127,406 | 0 | 0 / 248 | [Sideways iPhone](round-37/iphone-r37-cull-dock-toward-lake-ahead.jpg) |
| r13 A02 · Tree Tower | Sideways iPhone dark | 906,250 / 907,628 | 140,918 | 0 | 0 / 128 | [Sideways iPhone](round-37/iphone-r37-cull-tree-tower-ahead.jpg) · [Sideways iPhone](round-37/iphone-r37-cull-tree-tower-reverse.jpg) |
| r6 A02 · Stable Road | Sideways iPhone dark | 82,051 / 149,015 | 95,262 | 0 | 0 / 136 | [Sideways iPhone](round-37/iphone-r37-cull-stable-road-ahead.jpg) |
| r25 A03 · Jump Field | Sideways iPhone dark | 70,001 / 117,357 | 83,866 | 0 | 0 / 40 | [Sideways iPhone](round-37/iphone-r37-cull-jump-field-ahead.jpg) |
| r3 A04 · Bus Cabin | Sideways iPhone dark | 347,858 / 475,562 | 146,486 | 0 | 0 / 392 | [Sideways iPhone](round-37/iphone-r37-cull-bus-cabin-ahead.jpg) · [Sideways iPhone](round-37/iphone-r37-cull-bus-cabin-reverse.jpg) |

**r4 A02 · Map.** Opened the phone Map, zoomed its live canvas and closed it from the same world pose.

| Profile | Open after backdrop capture | Zoom while open | Closed triangles | Live zoom and held backdrop | Evidence |
| --- | ---: | ---: | ---: | --- | --- |
| PC light | 0 | 0 | 323,849 | 6.988 → 11.181, backdrop unchanged | [PC](round-37/pc-r37-map-replay-open.jpg) · [PC](round-37/pc-r37-map-replay-zoom.jpg) · [PC](round-37/pc-r37-map-replay-resumed.jpg) |
| iPad dark | 0 | 0 | 296,387 | 7.351 → 11.762, backdrop unchanged | [iPad](round-37/ipad-r37-map-replay-open.jpg) · [iPad](round-37/ipad-r37-map-replay-zoom.jpg) · [iPad](round-37/ipad-r37-map-replay-resumed.jpg) |
| Sideways iPhone dark | 0 | 0 | 356,495 | 3.294 → 5.271, backdrop unchanged | [Sideways iPhone](round-37/iphone-r37-map-replay-open.jpg) · [Sideways iPhone](round-37/iphone-r37-map-replay-zoom.jpg) · [Sideways iPhone](round-37/iphone-r37-map-replay-resumed.jpg) |

## Six-client play and field checks

The photo, player and watcher clients shared the same isolated presence room as the three Mafia clients. All six were online together, and each saw five peers. [iPad](round-37/ipad-r37-door31-player.jpg) · [PC](round-37/pc-r37-walk-xmas-square-gate-day.jpg)

The Mafia team entered door 31 in the Apartments by the park and joined four regulars. All phases used the real timers. The test selected reproducible deals for role coverage. **21/21** recorded taps on a character’s body chose that character. [iPad](round-37/ipad-r37-mafia-Fern-g1-vote-body.jpg) · [Sideways iPhone](round-37/iphone-r37-mafia-Pip-g1-eyes.jpg) · [Sideways iPhone](round-37/iphone-r37-mafia-Ash-g2-night-body.jpg)

**Mafia game 1.** Mafia won in round 3. Fern as Mafia · Pip as Townsfolk · Ash as Mafia. Round 1, night — Mama Mozzare… was caught. Round 2, night — Lucky Lucia was caught. Round 3, night — Nonna Rosa was caught. [iPad](round-37/ipad-r37-mafia-Fern-g1-end.jpg) · [Sideways iPhone](round-37/iphone-r37-mafia-Pip-g1-end.jpg) · [iPad](round-37/ipad-r37-mafia-rematch-lobby-1.jpg)

**Mafia game 2.** Mafia won in round 3. Fern as Doctor · Pip as Townsfolk · Ash as Detective. Round 1, night — Mama Mozzare… was caught. Round 2, night — Fern was caught. Round 2, vote — Vinny Cannoli voted out (Mafia!). Round 3, night — Ash was caught. Round 3, vote — Lucky Lucia voted out (not Mafia). [iPad](round-37/ipad-r37-mafia-Fern-g2-end.jpg) · [Sideways iPhone](round-37/iphone-r37-mafia-Pip-g2-end.jpg) · [iPad](round-37/ipad-r37-mafia-rematch-lobby-2.jpg)

The sampled ghost banner read **The others vote** and **You watch from the shadows**. The Townsfolk received the closed-eyes view, while the active night roles saw their own action prompts.

**Mafia look-around.** Fern (iPad) turned 0.41 rad during vote and returned to the original view. Ash (sideways iPhone) turned 0.41 rad during night and returned to the original view. [iPad](round-37/ipad-r37-mafia-Fern-g1-vote-body.jpg) · [Sideways iPhone](round-37/iphone-r37-mafia-Ash-g2-night-body.jpg)

**Side-on walk.** The watcher saw alternating arm and leg swing with peaks of 0.42 rad and 0.52 rad from rest, 3.5 cm of body-height change and a 0.36 rad turn while walking. [View](round-37/side-player-continuous.webm) · [iPad](round-37/ipad-r37-side-player-continuous-02.jpg)

**Christmas square.** Santa paid 232 coins at the first chat and 0 at the repeat chat. The watcher stayed near the garden and gift displays. [Sideways iPhone](round-37/iphone-r37-santa-first.jpg) · [iPad](round-37/ipad-r37-santa-watches.jpg) · [Sideways iPhone](round-37/iphone-r37-xmas-winter-garden.jpg)

**Duck Dock.** Walked to the end of the pier, fed the ducks with bread by day and night, and checked the answering birds and player pose from the watcher’s view. [Sideways iPhone](round-37/iphone-r37-Player-dock-tip-1-feeding.jpg) · [iPad](round-37/ipad-r37-Watcher-dock-tip-1-watch-feeding.jpg) · [iPad](round-37/ipad-r37-Watcher-dock-tip-2-watch-feeding.jpg)

**Playground.** Used the swing and slide controls and captured both from the watcher’s side. [Sideways iPhone](round-37/iphone-r37-playground-swing-action.jpg) · [iPad](round-37/ipad-r37-playground-swing-watcher.jpg) · [iPad](round-37/ipad-r37-playground-slide-watcher.jpg)

**Tree Park.** Completed the Easy route using the normal PC keyboard controls and rode the zip line to the landing for a 20-coin finish reward. The first sideways iPhone course attempt returned to the starting pad. [Sideways iPhone](round-37/iphone-r37-tree-entrance-walk.jpg) · [Sideways iPhone](round-37/iphone-easy-retry-miss-00.jpg) · [PC](round-37/pc-r37-obby-pc-platform-4.jpg) · [PC](round-37/pc-r37-obby-pc-finish.jpg) · [PC](round-37/pc-r37-obby-pc-zip.jpg) · [PC](round-37/pc-r37-obby-pc-zip-land.jpg)

**Winter garden.** Bought winter seeds, planted and watered the beds, advanced the growth clock, then harvested through the usual actions. The final inventory included 2 kale, 2 brussels, and the potted snowdrops went to My stuff. [Sideways iPhone](round-37/iphone-r37-garden-winter-seed-box.jpg) · [Sideways iPhone](round-37/iphone-r37-garden-water-0.jpg) · [iPad](round-37/ipad-r37-garden-watcher.jpg) · [Sideways iPhone](round-37/iphone-r37-garden-ripe-three.jpg) · [Sideways iPhone](round-37/iphone-r37-garden-harvested.jpg)

**Flower Shop and home.** The fern and tulips cost 90 coins total. The test placed the fern, moved it and used Put away. The same item ID returned to My stuff. [PC](round-37/pc-r37-flower-shop-fern-bought.jpg) · [PC](round-37/pc-r37-decor-fern-placed.jpg) · [PC](round-37/pc-r37-decor-fern-moved.jpg) · [PC](round-37/pc-r37-decor-fern-away.jpg) · [Sideways iPhone](round-37/iphone-r37-decor-flower-quest-after-move.jpg)

**Home shop.** Bought an armchair for 150 coins, placed it, moved it, then recovered it in My stuff by its saved item id. [iPad](round-37/ipad-r37-home-shop-chair-placed.jpg) · [iPad](round-37/ipad-r37-home-shop-chair-moved.jpg) · [iPad](round-37/ipad-r37-home-shop-chair-away.jpg)

**Pizza job.** Collected a shift order, checked the box from the watcher’s view and delivered it for 40 coins. [Sideways iPhone](round-37/iphone-r37-pizza-picked-up.jpg) · [iPad](round-37/ipad-r37-pizza-held-watcher.jpg) · [Sideways iPhone](round-37/iphone-r37-pizza-wallet-after.jpg)

**Darts.** Completed a separate nine-throw control with the lane clear. The three sideways iPhone round scores were 22, 18, 18 for 58. The iPad watcher received the score. [Sideways iPhone](round-37/iphone-r37-darts-coolmath-finish.jpg) · [iPad](round-37/ipad-r37-darts-coolmath-watcher.jpg)

**Dance, pet and phone.** Played dance practice through its result with a house visitor, then used the pet care card and phone apps. [Sideways iPhone](round-37/iphone-r37-newest-dance-practice-done.jpg) · [iPad](round-37/ipad-r37-newest-dance-practice-observer.jpg) · [Sideways iPhone](round-37/iphone-r37-pet-care.jpg) · [Sideways iPhone](round-37/iphone-r37-phone-job.jpg) · [Sideways iPhone](round-37/iphone-r37-phone-map.jpg)

The six-client run recorded zero page errors, browser console errors or failed HTTP requests.

## Confirmed new findings

Severity 1 is minor presentation or feedback, 2 affects ordinary play, and 3 blocks play or loses progress.

| ID | Kind | Severity | Where | What happened | Evidence |
| --- | --- | ---: | --- | --- | --- |
| B01 | Scuff | 1 | Tree Park Easy course, first stump `(97.59, −37.50)` and later platform `(111.20, −38.70)` | After a normal jump onto the first stump, the owner’s dog stays at ground height while the watcher sees the dog walk in mid-air at the owner’s height, 0.65 m. A stationary replay on a later platform produced a 1.35 m gap between the owner’s and watcher’s pet heights. Both clients put the dog back at ground height after leaving the platforms. | [Watcher after the jump](round-37/iphone-r37-obby-pet-watch-pc-pc-actual-1.jpg), [iPad replay at the later platform](round-37/ipad-r37-obby-clean-observer-5.jpg), [Same instant from the owner’s side](round-37/iphone-r37-obby-clean-owner-5.jpg), [Ground control](round-37/pc-r37-obby-pet-pc-pc-return.jpg) |
| C01 | Not working | 2 | Playground, west swing at `(−29.80, 37.40)` | The second player can use the same swing after the first is already seated. Both clients get ride controls. The iPad watcher sees two seated avatars at the same swing index, sometimes overlapping and sometimes swinging at different angles around one seat. Swapping the order of the PC and iPhone riders reproduced it. Moving the second rider to the other seat puts the two avatars back on separate swings. | [PC joined first](round-37/ipad-r37-playground-seat-1-same-seat-view.jpg), [iPhone joined first](round-37/ipad-r37-playground-seat-2-same-seat-view.jpg), [Separate swing control](round-37/ipad-r37-playground-seat-2-separate-control.jpg) |
| C02 | Not working | 2 | Own home, ground floor, fern moved from `(1.75, −1.75)` to `(3.00, −1.75)` | Flower house asks for two plants. Buying two and placing only the fern sets the placement step to 1/2. Moving that same fern sets the step to 2/2 and makes the 80-coin reward available while the tulip pot is still in My stuff. The PC and sideways iPhone both reproduced it. The move also awards 4 gardening XP again. Putting the fern away leaves the quest claimable with neither plant in the room. | [Fern placed once](round-37/pc-r37-decor-fern-placed.jpg), [Same fern moved](round-37/pc-r37-decor-fern-moved.jpg), [PC quest reward after putting it away](round-37/pc-r37-decor-flower-quest-after-move.jpg), [iPhone repeat](round-37/iphone-r37-decor-flower-quest-after-move.jpg) |
| B02 | Scuff | 1 | Tree Park, approach to the Easy start pad at `(92.20, −38.22)` | Walking straight toward the green start pad brings the Easy sign across the centre of the first-person view. At the closest measured approach the board covered 45% of sampled view rays on PC and 39% on the sideways iPhone. The character can walk through the board and the course reappears abruptly. Approaching slightly to one side keeps the centre of the view clear. | [PC approach](round-37/pc-r37-tree-sign-walk-2.jpg), [Sideways iPhone repeat](round-37/iphone-r37-tree-sign-walk-2.jpg), [Past the board](round-37/pc-r37-tree-sign-walk-3.jpg), [Side approach control](round-37/pc-r37-tree-sign-clear-control-0.jpg) |
| C03 | Not working | 1 | Velvet Room darts lanes at local `(7.55, −7.12)` and `(10.05, −7.12)` | Chef Blaze’s end-of-shift call can cover the aim view after a delivery. The next tap leaves the dart in the sideways sway phase. Dismissing the call restores aiming on the following tap. The team hit it after a paid delivery, and the same pending callback reproduced it on sideways iPhone and iPad. | [iPhone call over the lane](round-37/iphone-r37-darts-call-1-blocked.jpg), [iPad repeat](round-37/ipad-r37-darts-call-2-blocked.jpg), [Aiming resumes](round-37/iphone-r37-darts-call-1-resumed.jpg) |

## Suggested fix order

| Order | Finding | Likely cause and change |
| ---: | --- | --- |
| 1 | C02 · Flower house counts one plant twice | In `js/03-game.js`, `decoPlace` awards `placeflower` and gardening XP for every home placement, including the completion of `decoMove`. Keep placement credit tied to distinct furniture item IDs for this quest. Decide when an item earns its initial gardening XP, then preserve that across moves and storage. |
| 2 | C01 · Two riders on one swing | The swing targets in `js/02-world.js` call `startSwing` in `js/03-game.js` with no occupancy check. Use the existing presence swing index to reserve the seat, relabel a taken seat, and settle simultaneous claims consistently. |
| 3 | C03 · Pizza shift-end call interrupts darts | `dlAfter` in `js/06-jobs.js` waits for several busy states and then calls `dlShut`, which opens a modal. Include active darts in that guard or use a nonblocking notice during a game. |
| 4 | B01 · Watcher sees a pet float on the obby | In `js/03-game.js`, `mpPetsTick` adds the owner's `a.cy` to the remote pet. Use the pet’s own support height in town, while preserving the cases that intentionally use multi-floor ledges or the vet table. |
| 5 | B02 · Easy path sign crosses the first-person camera | Move the start sign higher or to the side of the direct walk line in `js/09-mainloop.js`, `buildTreePark`. Recheck readability from the gate and the start pad. |

## Self-review

- **C01.** Swapped which rider joined first and repeated the same-seat trial with the iPad watcher. Used the second seat as a control in both trials.
- **C02.** Repeated the purchase and move in fresh PC and sideways iPhone saves. Tracked the fern’s item ID and the unmoved tulip pot, along with the quest step, available reward and skill-level change.
- **B01.** Reproduced the obby pet height on an actual PC jump, then repeated at stationary checkpoints with the sideways iPhone as owner and iPad as watcher. The owner’s pet stood at ground height in both replays. The ground control returned the remote pet to ground height.
- A negative root coordinate during the seated part of the slide is consistent with the body rig’s raised legs. The side view shows the rider on the chute at that point. [Slide check](round-37/iphone-r37-playground-slide-clean-pc-3-92.jpg)
- The first Map probe produced a black backdrop because the screenshot harness skipped the initial draw. With the normal renderer active, all three profiles kept a populated backdrop as expected. The school, Map and outdoor runs use renderer readbacks, which account for Chromium's Canvas2D performance warnings.
- **B02.** Walked the same route with PC keys and the sideways iPhone joystick. Both approaches brought the sign across the centre of the view, and both cleared beyond the board. The offset approach stayed readable.
- Nearby Christmas tree boughs filled the close-up when the camera looked straight at the tree. The side path and wider views stayed legible, so the close-up remains gallery evidence.
- **C03.** After the team saw the shift-end card overlay darts following a real delivery, re-created the pending delivery callback at closing in fresh iPhone and iPad sessions. In both tests the swing meter stayed active without accepting the first aim tap, then accepted the next tap after the call closed. A clean three-round darts control finished with 58 points.

## Lag and geometry

Each FPS window counted rendered requestAnimationFrame callbacks for at least 5 seconds. Chromium used SwiftShader at pixel ratio 1 on a shared host. Triangles and draws below come from the ranked main-camera frame. Textures are the renderer’s loaded count. Recording and game clients shared four CPU cores during the timing pass, so device-sized FPS should be read as a software-renderer measurement. The sample frame counts show where a repeat on hardware would be most informative. Lights, shadow casters and transparent effects are listed for each view.

| View | Profile | FPS | Sample seconds | Frames | Triangles | Draws | Textures | Evidence |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Xmas Square Gate | PC | 0.39 | 7.78 | 3 | 298,075 | 181 | 35 | [View](round-37/pc-perf-r37-xmas-square-gate.jpg) |
| Xmas Square Gate | Sideways iPhone | 0.19 | 5.18 | 1 | 330,667 | 200 | 35 | [View](round-37/iphone-perf-r37-xmas-square-gate.jpg) |
| Xmas Santa Front | PC | 0.23 | 8.73 | 2 | 288,997 | 191 | 35 | [View](round-37/pc-perf-r37-xmas-santa-front.jpg) |
| Xmas Garden Path | PC | 0.19 | 5.38 | 1 | 249,821 | 142 | 35 | [View](round-37/pc-perf-r37-xmas-garden-path.jpg) |
| Dock Approach | PC | 0.55 | 5.47 | 3 | 100,837 | 43 | 36 | [View](round-37/pc-perf-r37-dock-approach.jpg) |
| Dock Tip Ducks | PC | 0.23 | 8.78 | 2 | 79,559 | 36 | 36 | [View](round-37/pc-perf-r37-dock-tip-ducks.jpg) |
| Dock Tip Town | PC | 0.09 | 10.53 | 1 | 821,026 | 626 | 75 | [View](round-37/pc-perf-r37-dock-tip-town.jpg) |
| Dock Tip Town | Sideways iPhone | 0.12 | 8.05 | 1 | 856,077 | 645 | 76 | [View](round-37/iphone-perf-r37-dock-tip-town.jpg) |
| Dock Toward Lake | PC | 0.37 | 8.10 | 3 | 87,921 | 39 | 75 | [View](round-37/pc-perf-r37-dock-toward-lake.jpg) |
| Playground Swing | PC | 0.32 | 9.43 | 3 | 168,744 | 79 | 78 | [View](round-37/pc-perf-r37-playground-swing.jpg) |
| Playground Slide | PC | 0.39 | 5.15 | 2 | 614,983 | 476 | 81 | [View](round-37/pc-perf-r37-playground-slide.jpg) |
| Playground Slide | iPad | 0.09 | 10.60 | 1 | 592,099 | 462 | 83 | [View](round-37/ipad-perf-r37-playground-slide.jpg) |
| Tree Gate | PC | 0.51 | 5.87 | 3 | 102,806 | 44 | 81 | [View](round-37/pc-perf-r37-tree-gate.jpg) |
| Tree Easy First | PC | 0.41 | 7.23 | 3 | 102,312 | 43 | 81 | [View](round-37/pc-perf-r37-tree-easy-first.jpg) |
| Tree Easy First | Sideways iPhone | 1.1 | 5.47 | 6 | 102,570 | 43 | 79 | [View](round-37/iphone-perf-r37-tree-easy-first.jpg) |
| Tree Tower | PC | 0.1 | 9.63 | 1 | 942,340 | 665 | 81 | [View](round-37/pc-perf-r37-tree-tower.jpg) |
| Tree Tower | iPad | 0.09 | 22.00 | 2 | 927,776 | 643 | 83 | [View](round-37/ipad-perf-r37-tree-tower.jpg) |
| Tree East Exit | PC | 0.53 | 5.67 | 3 | 83,191 | 22 | 81 | [View](round-37/pc-perf-r37-tree-east-exit.jpg) |
| Garden Front | PC | 0.16 | 12.55 | 2 | 220,841 | 136 | 81 | [View](round-37/pc-perf-r37-garden-front.jpg) |
| Garden Gate | PC | 0.25 | 8.07 | 2 | 200,807 | 101 | 81 | [View](round-37/pc-perf-r37-garden-gate.jpg) |
| Garden Front Beds | PC | 0.35 | 8.48 | 3 | 160,357 | 98 | 81 | [View](round-37/pc-perf-r37-garden-front-beds.jpg) |
| Garden Front Beds | Sideways iPhone | 0.45 | 6.63 | 3 | 169,923 | 107 | 79 | [View](round-37/iphone-perf-r37-garden-front-beds.jpg) |
| Garden Rear Beds | PC | 0.3 | 6.73 | 2 | 173,423 | 117 | 81 | [View](round-37/pc-perf-r37-garden-rear-beds.jpg) |
| Home Entry | PC | 1.42 | 6.35 | 9 | 3,292 | 12 | 83 | [View](round-37/pc-perf-r37-home-entry.jpg) |
| Home Entry | Sideways iPhone | 0.05 | 20.38 | 1 | 3,298 | 13 | 81 | [View](round-37/iphone-perf-r37-home-entry.jpg) |
| Home Upper Landing | PC | 1.58 | 5.07 | 8 | 3,448 | 12 | 83 | [View](round-37/pc-perf-r37-home-upper-landing.jpg) |
| Flowers Entry | PC | 1.16 | 5.18 | 6 | 51,382 | 40 | 85 | [View](round-37/pc-perf-r37-flowers-entry.jpg) |
| Flowers Entry | Sideways iPhone | 1.38 | 5.07 | 7 | 54,336 | 48 | 84 | [View](round-37/iphone-perf-r37-flowers-entry.jpg) |
| Flowers Display West | PC | 0.58 | 5.17 | 3 | 50,896 | 27 | 85 | [View](round-37/pc-perf-r37-flowers-display-west.jpg) |
| Flowers Display East | PC | 0.82 | 7.32 | 6 | 49,620 | 41 | 86 | [View](round-37/pc-perf-r37-flowers-display-east.jpg) |
| Flowers Exit | PC | 0.63 | 6.30 | 4 | 48,108 | 14 | 86 | [View](round-37/pc-perf-r37-flowers-exit.jpg) |
| Club Table | PC | 0.24 | 8.38 | 2 | 40,168 | 410 | 102 | [View](round-37/pc-perf-r37-club-table.jpg) |
| Club Table | iPad | 0.51 | 5.87 | 3 | 36,062 | 372 | 96 | [View](round-37/ipad-perf-r37-club-table.jpg) |
| Club Darts | PC | 0.91 | 5.48 | 5 | 2,376 | 20 | 102 | [View](round-37/pc-perf-r37-club-darts.jpg) |
| Club Darts | Sideways iPhone | 2.67 | 5.25 | 14 | 2,400 | 22 | 88 | [View](round-37/iphone-perf-r37-club-darts.jpg) |
| Xmas Tree Gifts Side | iPad | 0.07 | 14.82 | 1 | 449,661 | 283 | 54 | [View](round-37/ipad-perf-r37-xmas-tree-gifts-side.jpg) |
| Dock Toward Town | iPad | 0.07 | 15.15 | 1 | 813,758 | 751 | 83 | [View](round-37/ipad-perf-r37-dock-toward-town.jpg) |
| Garden Pots | iPad | 0.56 | 5.40 | 3 | 127,577 | 67 | 83 | [View](round-37/ipad-perf-r37-garden-pots.jpg) |
| Flowers Counter | iPad | 1.33 | 5.27 | 7 | 48,224 | 15 | 85 | [View](round-37/ipad-perf-r37-flowers-counter.jpg) |
| Vet lobby | PC | 0.77 | 5.18 | 4 | 11,480 | 31 | 30 | [View](round-37/pc-perf-r37-vet-lobby.jpg) |
| Vet upstairs | PC | 1.14 | 5.28 | 6 | 15,104 | 50 | 34 | [View](round-37/pc-perf-r37-vet-upper.jpg) |
| Apt Hall | PC | 1.62 | 5.57 | 9 | 4,992 | 102 | 41 | [View](round-37/pc-perf-r37-apt-hall.jpg) |
| English classroom | PC | 1.38 | 5.82 | 8 | 4,660 | 18 | 46 | [View](round-37/pc-perf-r37-classroom.jpg) |
| Toy Store Claw | PC | 1.03 | 5.85 | 6 | 11,170 | 58 | 50 | [View](round-37/pc-perf-r37-toy-store-claw.jpg) |
| Pet Shop Ramp | PC | 0.87 | 5.77 | 5 | 68,700 | 178 | 50 | [View](round-37/pc-perf-r37-pet-shop-ramp.jpg) |
| Pizzeria Job | PC | 1.68 | 5.37 | 9 | 5,650 | 29 | 54 | [View](round-37/pc-perf-r37-pizzeria-job.jpg) |
| Duck Pond Photo | PC | 0.35 | 5.78 | 2 | 186,527 | 119 | 56 | [View](round-37/pc-perf-r37-duck-pond-photo.jpg) |
| Cozy Park Photo | PC | 0.33 | 9.05 | 3 | 283,992 | 219 | 66 | [View](round-37/pc-perf-r37-cozy-park-photo.jpg) |
| Stable Road | PC | 0.29 | 6.87 | 2 | 71,227 | 352 | 67 | [View](round-37/pc-perf-r37-stable-road.jpg) |
| Jump Field | PC | 1.03 | 5.82 | 6 | 65,161 | 26 | 67 | [View](round-37/pc-perf-r37-jump-field.jpg) |
| Bus Cabin | PC | 0.26 | 11.63 | 3 | 475,413 | 376 | 98 | [View](round-37/pc-perf-r37-bus-cabin.jpg) |

The largest camera sample was **Tree Tower** on PC, with **942,340 triangles and 665 draws**. [Heaviest view](round-37/pc-perf-r37-tree-tower.jpg)

The three slowest software-rendered samples were Home Entry (Sideways iPhone, 0.05 FPS), Xmas Tree Gifts Side (iPad, 0.07 FPS), Dock Toward Town (iPad, 0.07 FPS). The figures reflect this shared SwiftShader host and are useful alongside the draw counts.

### Known r34 A01 · Farm instance batches in town

The same farm batches that were reported at Tree Park also submit triangles at the playground and Duck Dock approach. This follow-up compares the same frozen scene with the farm static group and farm instances temporarily hidden in the test page. Shadows stayed enabled. Santa’s views changed pixels, so those views need bounds that preserve far visible objects.

| Camera view | Profile | Triangles with farm / diagnostic without farm | Draws removed | Changed pixels, 384 × 216 | Evidence |
| --- | --- | ---: | ---: | ---: | --- |
| Xmas Square Gate | PC | 295,257 / 237,888 | 19 | 5 | [Normal view](round-37/pc-r37-farm-submit-xmas-square-gate.jpg) |
| Xmas Santa Front | PC | 286,215 / 225,248 | 19 | 31 | [Normal view](round-37/pc-r37-farm-submit-xmas-santa-front.jpg) |
| Playground Swing | PC | 169,244 / 135,839 | 9 | 0 | [Normal view](round-37/pc-r37-farm-submit-playground-swing.jpg) |
| Playground Fountain | PC | 412,506 / 352,927 | 17 | 4 | [Normal view](round-37/pc-r37-farm-submit-playground-fountain.jpg) |
| Dock Approach | PC | 100,837 / 67,432 | 9 | 0 | [Normal view](round-37/pc-r37-farm-submit-dock-approach.jpg) |
| Tree Gate | PC | 102,302 / 68,897 | 9 | 0 | [Normal view](round-37/pc-r37-farm-submit-tree-gate.jpg) |
| Xmas Square Gate | Sideways iPhone | 332,215 / 271,920 | 19 | 7 | [Normal view](round-37/iphone-r37-farm-submit-xmas-square-gate.jpg) |
| Xmas Santa Front | Sideways iPhone | 316,923 / 254,788 | 19 | 24 | [Normal view](round-37/iphone-r37-farm-submit-xmas-santa-front.jpg) |
| Playground Swing | Sideways iPhone | 194,812 / 161,407 | 9 | 0 | [Normal view](round-37/iphone-r37-farm-submit-playground-swing.jpg) |
| Playground Fountain | Sideways iPhone | 406,366 / 344,283 | 17 | 14 | [Normal view](round-37/iphone-r37-farm-submit-playground-fountain.jpg) |
| Dock Approach | Sideways iPhone | 104,313 / 70,908 | 9 | 0 | [Normal view](round-37/iphone-r37-farm-submit-dock-approach.jpg) |
| Tree Gate | Sideways iPhone | 104,996 / 71,591 | 9 | 0 | [Normal view](round-37/iphone-r37-farm-submit-tree-gate.jpg) |

### Geometry candidates

- **Christmas Square and town.** Separate the distant static terrain from shop frontage by view bounds. Keep Santa’s outline, gift silhouettes and visible light bulbs. Fewer segments on distant greenery and small ornaments are good candidates for screenshot comparisons.
- **Duck Dock and Tree Park.** Group planks and rail parts by section so hidden sections can be culled. Use fewer segments for small caps, pegs and far treetops while keeping close obstacles and hit areas readable.
- **Garden and Flower Shop.** Test lower segment counts on tiny leaves, flower centres and the underside of display pots. Keep the ripe plant silhouettes and the few parts that identify each seedling or shop item. Separate the two sides of the Flower Shop if a view can cull one side without dropping shadows.
- **Home and club.** Remove concealed faces under furniture and behind trim. Compare active lights and outline draws before adjusting the table, darts boards or other close props.

### Ten largest meshes submitted in each view

Copy counts match submitted geometry and include instancing. Shadow-caster triangles are an estimate from the main frustum. The ranking lists main-camera submissions.

<details>
<summary>Xmas Square Gate · PC · 298,075 triangles</summary>

View `city` (-19.35, -8.40) at 21:18. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 194,695 shadow-caster triangles. 4 transparent or glow meshes with 754 triangles. [Screenshot](round-37/pc-perf-r37-xmas-square-gate.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 11,311 | 1 | 11,311 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 11,311 | 1 | 11,311 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 11,234 | 1 | 11,234 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 9,438 | 1 | 9,438 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 8.77 × 29.21 | 8,976 | 1 | 8,976 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 8,838 | 1 | 8,838 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 8,832 | 1 | 8,832 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 8,798 | 1 | 8,798 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Xmas Square Gate · Sideways iPhone · 330,667 triangles</summary>

View `city` (-19.35, -8.40) at 21:18. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 204,375 shadow-caster triangles. 3 transparent or glow meshes with 742 triangles. [Screenshot](round-37/iphone-perf-r37-xmas-square-gate.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 11,311 | 1 | 11,311 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 11,311 | 1 | 11,311 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 11,234 | 1 | 11,234 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 9,438 | 1 | 9,438 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 8.77 × 29.21 | 8,976 | 1 | 8,976 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 8,838 | 1 | 8,838 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 8,832 | 1 | 8,832 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 8,798 | 1 | 8,798 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Xmas Santa Front · PC · 288,997 triangles</summary>

View `city` (-16.05, -10.65) at 21:18. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 168,393 shadow-caster triangles. 4 transparent or glow meshes with 754 triangles. [Screenshot](round-37/pc-perf-r37-xmas-santa-front.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 11,311 | 1 | 11,311 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 11,311 | 1 | 11,311 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 11,234 | 1 | 11,234 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 9,438 | 1 | 9,438 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 8.77 × 29.21 | 8,976 | 1 | 8,976 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 8,832 | 1 | 8,832 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 8,798 | 1 | 8,798 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 7,998 | 1 | 7,998 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Xmas Garden Path · PC · 249,821 triangles</summary>

View `city` (-15.80, -19.38) at 21:18. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 152,574 shadow-caster triangles. 4 transparent or glow meshes with 754 triangles. [Screenshot](round-37/pc-perf-r37-xmas-garden-path.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 12,140 | 1 | 12,140 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 12,140 | 1 | 12,140 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 9,336 | 1 | 9,336 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 8,832 | 1 | 8,832 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 8,798 | 1 | 8,798 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 42.74 × 8.77 × 29.21 | 8,706 | 1 | 8,706 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 31.89 × 7.38 × 30.71 | 7,664 | 1 | 7,664 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 7,496 | 1 | 7,496 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Dock Approach · PC · 100,837 triangles</summary>

View `city` (58.80, 58.80) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 45,728 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-37/pc-perf-r37-dock-approach.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 12,434 | 1 | 12,434 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 12,434 | 1 | 12,434 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 4 | buildCity, batch 0 · baked mesh outline | 31.37 × 4.93 × 30.04 | 5,736 | 1 | 5,736 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 31.33 × 4.88 × 30.01 | 5,514 | 1 | 5,514 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildCity, batch 42 · baked mesh | 92.30 × 8.33 × 84.33 | 4,070 | 1 | 4,070 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 17.22 × 5.71 × 19.43 | 4,020 | 1 | 4,020 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Dock Tip Ducks · PC · 79,559 triangles</summary>

View `city` (67.50, 67.54) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 30,500 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-37/pc-perf-r37-dock-tip-ducks.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 10,257 | 1 | 10,257 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 10,257 | 1 | 10,257 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 4 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildCity, batch 42 · baked mesh | 92.30 × 8.33 × 84.33 | 4,070 | 1 | 4,070 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 100 | 39 (39 instanced here) | 3,900 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildCity, batch 0 · baked mesh | 17.22 × 5.71 × 19.43 | 3,392 | 1 | 3,392 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 15.53 × 5.75 × 17.74 | 2,796 | 1 | 2,796 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Dock Tip Town · PC · 821,026 triangles</summary>

View `city` (67.40, 67.42) at 21:18. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 399,919 shadow-caster triangles. 24 transparent or glow meshes with 1,786 triangles. [Screenshot](round-37/pc-perf-r37-dock-tip-town.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 16,948 | 1 | 16,948 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 16,948 | 1 | 16,948 | Use fewer segments on far hill and tree silhouettes. |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Dock Tip Town · Sideways iPhone · 856,077 triangles</summary>

View `city` (67.40, 67.42) at 21:18. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 408,199 shadow-caster triangles. 28 transparent or glow meshes with 1,794 triangles. [Screenshot](round-37/iphone-perf-r37-dock-tip-town.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 17,272 | 1 | 17,272 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 17,272 | 1 | 17,272 | Use fewer segments on far hill and tree silhouettes. |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Dock Toward Lake · PC · 87,921 triangles</summary>

View `city` (65.10, 65.20) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 38,280 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-37/pc-perf-r37-dock-toward-lake.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 12,434 | 1 | 12,434 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 12,434 | 1 | 12,434 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 4 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildCity, batch 42 · baked mesh | 92.30 × 8.33 × 84.33 | 4,070 | 1 | 4,070 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 17.22 × 5.71 × 19.43 | 4,020 | 1 | 4,020 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 100 | 39 (39 instanced here) | 3,900 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildCity, batch 0 · baked mesh outline | 15.53 × 5.75 × 17.74 | 3,316 | 1 | 3,316 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Playground Swing · PC · 168,744 triangles</summary>

View `city` (-29.80, 34.03) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 119,147 shadow-caster triangles. 6 transparent or glow meshes with 12 triangles. [Screenshot](round-37/pc-perf-r37-playground-swing.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 4 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 9,594 | 1 | 9,594 | Use fewer segments on far hill and tree silhouettes. |
| 5 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 9,594 | 1 | 9,594 | Use fewer segments on far hill and tree silhouettes. |
| 6 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 7,068 | 1 | 7,068 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 34.99 × 9.65 × 32.70 | 6,544 | 1 | 6,544 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 16.23 × 5.53 × 17.39 | 6,528 | 1 | 6,528 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 16.17 × 5.47 × 17.33 | 6,528 | 1 | 6,528 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 26.12 × 4.79 × 30.04 | 6,464 | 1 | 6,464 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Playground Slide · PC · 614,983 triangles</summary>

View `city` (-40.90, 34.42) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 301,303 shadow-caster triangles. 16 transparent or glow meshes with 898 triangles. [Screenshot](round-37/pc-perf-r37-playground-slide.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 23,078 | 1 | 23,078 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 23,078 | 1 | 23,078 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 17,584 | 1 | 17,584 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 13,488 | 1 | 13,488 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 10,910 | 1 | 10,910 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Playground Slide · iPad · 592,099 triangles</summary>

View `city` (-40.90, 34.42) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 284,187 shadow-caster triangles. 14 transparent or glow meshes with 820 triangles. [Screenshot](round-37/ipad-perf-r37-playground-slide.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 23,078 | 1 | 23,078 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 23,078 | 1 | 23,078 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 17,584 | 1 | 17,584 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,694 | 1 | 16,694 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 14,984 | 1 | 14,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 13,488 | 1 | 13,488 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildCity, batch 0 · baked mesh outline | 42.63 × 8.85 × 33.35 | 9,984 | 1 | 9,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Tree Gate · PC · 102,806 triangles</summary>

View `city` (91.72, -38.20) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 12,938 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-37/pc-perf-r37-tree-gate.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 21,782 | 1 | 21,782 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 21,782 | 1 | 21,782 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,246 | 1 | 10,246 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildTreePark · baked mesh outline | 48.24 × 13.64 × 25.15 | 6,054 | 1 | 6,054 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 100 | 39 (39 instanced here) | 3,900 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildFarm / static instance · baked mesh | 2.59 × 4.20 × 1.89 | 68 | 36 (36 instanced here) | 2,448 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |

</details>

<details>
<summary>Tree Easy First · PC · 102,312 triangles</summary>

View `city` (94.02, -38.20) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 12,950 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-37/pc-perf-r37-tree-easy-first.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 21,782 | 1 | 21,782 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 21,782 | 1 | 21,782 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,246 | 1 | 10,246 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildTreePark · baked mesh outline | 48.24 × 13.64 × 25.15 | 6,054 | 1 | 6,054 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 100 | 39 (39 instanced here) | 3,900 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildFarm / static instance · baked mesh | 2.59 × 4.20 × 1.89 | 68 | 36 (36 instanced here) | 2,448 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |

</details>

<details>
<summary>Tree Easy First · Sideways iPhone · 102,570 triangles</summary>

View `city` (94.02, -38.20) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 12,950 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-37/iphone-perf-r37-tree-easy-first.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 21,782 | 1 | 21,782 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 21,782 | 1 | 21,782 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,246 | 1 | 10,246 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildTreePark · baked mesh outline | 48.24 × 13.64 × 25.15 | 6,054 | 1 | 6,054 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 100 | 39 (39 instanced here) | 3,900 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildFarm / static instance · baked mesh | 2.59 × 4.20 × 1.89 | 68 | 36 (36 instanced here) | 2,448 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |

</details>

<details>
<summary>Tree Tower · PC · 942,340 triangles</summary>

View `city` (129.95, -54.30) at 21:18. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 409,625 shadow-caster triangles. 28 transparent or glow meshes with 1,774 triangles. [Screenshot](round-37/pc-perf-r37-tree-tower.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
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
<summary>Tree Tower · iPad · 927,776 triangles</summary>

View `city` (129.95, -54.30) at 21:18. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 403,463 shadow-caster triangles. 24 transparent or glow meshes with 1,682 triangles. [Screenshot](round-37/ipad-perf-r37-tree-tower.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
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
<summary>Tree East Exit · PC · 83,191 triangles</summary>

View `city` (131.42, -35.80) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 11,704 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-37/pc-perf-r37-tree-east-exit.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 20,055 | 1 | 20,055 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 20,055 | 1 | 20,055 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 4 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 5,578 | 1 | 5,578 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 100 | 39 (39 instanced here) | 3,900 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildFarm / static instance · baked mesh | 2.59 × 4.20 × 1.89 | 68 | 36 (36 instanced here) | 2,448 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildFarm / static instance · baked mesh | 2.42 × 4.60 × 1.90 | 178 | 13 (13 instanced here) | 2,314 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |

</details>

<details>
<summary>Garden Front · PC · 220,841 triangles</summary>

View `city` (-111.00, -8.00) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 103,782 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-37/pc-perf-r37-garden-front.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 12,140 | 1 | 12,140 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 12,140 | 1 | 12,140 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 8,784 | 1 | 8,784 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 8,678 | 1 | 8,678 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | garden crop / buildWinterCrop · baked mesh | 1.47 × 0.18 × 1.05 | 6,800 | 1 | 6,800 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | garden crop / buildWinterCrop · baked mesh outline | 1.48 × 0.19 × 1.06 | 6,512 | 1 | 6,512 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,948 | 1 | 5,948 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildYard interior · baked mesh outline | 12.64 × 1.35 × 10.64 | 5,840 | 1 | 5,840 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Garden Gate · PC · 200,807 triangles</summary>

View `city` (-105.45, -16.20) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 91,704 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-37/pc-perf-r37-garden-gate.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 12,140 | 1 | 12,140 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 12,140 | 1 | 12,140 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 8,784 | 1 | 8,784 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 8,678 | 1 | 8,678 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,948 | 1 | 5,948 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildYard interior · baked mesh outline | 12.64 × 1.35 × 10.64 | 5,840 | 1 | 5,840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildCity, batch 0 · baked mesh outline | 15.66 × 5.21 × 15.51 | 5,656 | 1 | 5,656 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 15.60 × 5.15 × 15.45 | 5,656 | 1 | 5,656 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Garden Front Beds · PC · 160,357 triangles</summary>

View `city` (-112.30, -19.58) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 42,658 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-37/pc-perf-r37-garden-front-beds.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 16,948 | 1 | 16,948 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 16,948 | 1 | 16,948 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 15,750 | 1 | 15,750 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | garden crop / buildWinterCrop · baked mesh | 1.47 × 0.18 × 1.05 | 6,800 | 1 | 6,800 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | garden crop / buildWinterCrop · baked mesh outline | 1.48 × 0.19 × 1.06 | 6,512 | 1 | 6,512 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildYard interior · baked mesh outline | 12.64 × 1.35 × 10.64 | 5,840 | 1 | 5,840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildYard interior · baked mesh | 12.60 × 1.32 × 10.60 | 5,592 | 1 | 5,592 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 5,134 | 1 | 5,134 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,052 | 1 | 5,052 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Garden Front Beds · Sideways iPhone · 169,923 triangles</summary>

View `city` (-112.30, -19.58) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 42,906 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-37/iphone-perf-r37-garden-front-beds.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 17,272 | 1 | 17,272 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 17,272 | 1 | 17,272 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 17,250 | 1 | 17,250 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | garden crop / buildWinterCrop · baked mesh | 1.47 × 0.18 × 1.05 | 6,800 | 1 | 6,800 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | garden crop / buildWinterCrop · baked mesh outline | 1.48 × 0.19 × 1.06 | 6,512 | 1 | 6,512 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,948 | 1 | 5,948 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildYard interior · baked mesh outline | 12.64 × 1.35 × 10.64 | 5,840 | 1 | 5,840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildYard interior · baked mesh | 12.60 × 1.32 × 10.60 | 5,592 | 1 | 5,592 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 5,134 | 1 | 5,134 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Garden Rear Beds · PC · 173,423 triangles</summary>

View `city` (-108.55, -26.00) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 24,636 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-37/pc-perf-r37-garden-rear-beds.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 21,782 | 1 | 21,782 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 21,782 | 1 | 21,782 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 4 | garden crop / buildWinterCrop · baked mesh | 1.47 × 0.18 × 1.05 | 6,800 | 1 | 6,800 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | garden crop / buildWinterCrop · baked mesh outline | 1.48 × 0.19 × 1.06 | 6,512 | 1 | 6,512 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildCity, batch 42 · baked mesh | 96.92 × 20.14 × 57.63 | 5,992 | 1 | 5,992 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildYard interior · baked mesh outline | 12.64 × 1.35 × 10.64 | 5,840 | 1 | 5,840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildYard interior · baked mesh | 12.60 × 1.32 × 10.60 | 5,592 | 1 | 5,592 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildCity, batch 42 · baked mesh | 92.57 × 25.06 × 55.29 | 5,106 | 1 | 5,106 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |

</details>

<details>
<summary>Home Entry · PC · 3,292 triangles</summary>

View `home` (0.00, 2.80) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 72 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-37/pc-perf-r37-home-entry.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildHome / buildFurn, batch 3 · baked mesh | 17.84 × 5.86 × 10.12 | 1,608 | 1 | 1,608 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildHome / buildFurn, batch 3 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,344 | 1 | 1,344 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildHome / buildFurn, batch 3 · baked mesh | 18.20 × 6.40 × 10.60 | 180 | 1 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildHome / buildFurn, batch 3 · baked mesh | 12.06 × 1.30 × 10.06 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Home Entry · Sideways iPhone · 3,298 triangles</summary>

View `home` (0.00, 2.80) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 72 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-37/iphone-perf-r37-home-entry.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildHome / buildFurn, batch 3 · baked mesh | 17.84 × 5.86 × 10.12 | 1,608 | 1 | 1,608 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildHome / buildFurn, batch 3 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,344 | 1 | 1,344 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildHome / buildFurn, batch 3 · baked mesh | 18.20 × 6.40 × 10.60 | 180 | 1 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildHome / buildFurn, batch 3 · baked mesh | 12.06 × 1.30 × 10.06 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Home Upper Landing · PC · 3,448 triangles</summary>

View `home` (-2.40, 40.44) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 72 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-37/pc-perf-r37-home-upper-landing.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildHome / buildFurn, batch 3 · baked mesh | 17.84 × 9.10 × 10.08 | 1,704 | 1 | 1,704 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildHome / buildFurn, batch 3 · baked mesh outline | 16.29 × 7.40 × 10.10 | 1,248 | 1 | 1,248 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildHome / buildFurn, batch 3 · baked mesh | 18.20 × 9.60 × 10.60 | 300 | 1 | 300 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildHome / buildFurn, batch 3 · baked mesh | 12.06 × 1.30 × 10.06 | 120 | 1 | 120 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Flowers Entry · PC · 51,382 triangles</summary>

View `flowers` (0.00, 3.35) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 25,440 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-37/pc-perf-r37-flowers-entry.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFlowerShop / flowerStand, batch 1 · baked mesh | 11.33 × 3.30 × 8.44 | 23,720 | 1 | 23,720 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildFlowerShop / flowerStand, batch 1 · baked mesh outline | 11.39 × 2.84 × 8.48 | 23,560 | 1 | 23,560 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildFlowerShop / flowerStand scene group · baked mesh | 0.66 × 0.63 × 0.60 | 1,276 | 1 | 1,276 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFlowerShop / flowerStand scene group · baked mesh outline | 0.72 × 0.69 × 0.65 | 1,180 | 1 | 1,180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildFlowerShop / flowerStand, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFlowerShop / flowerStand, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildFlowerShop / flowerStand, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildFlowerShop / flowerStand scene group · baked mesh | 0.60 × 0.51 × 0.54 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildFlowerShop / flowerStand scene group · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildFlowerShop / flowerStand scene group · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 4 | 24 | Already low polygon. |

</details>

<details>
<summary>Flowers Entry · Sideways iPhone · 54,336 triangles</summary>

View `flowers` (0.00, 3.35) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 26,952 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-37/iphone-perf-r37-flowers-entry.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFlowerShop / flowerStand, batch 1 · baked mesh | 11.33 × 3.30 × 8.44 | 23,720 | 1 | 23,720 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildFlowerShop / flowerStand, batch 1 · baked mesh outline | 11.39 × 2.84 × 8.48 | 23,560 | 1 | 23,560 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildFlowerShop / flowerStand scene group · baked mesh | 0.66 × 0.63 × 0.60 | 1,276 | 1 | 1,276 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFlowerShop / flowerStand scene group · baked mesh outline | 0.72 × 0.69 × 0.65 | 1,180 | 1 | 1,180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildFlowerShop / flowerStand scene group · baked mesh | 0.96 × 0.51 × 0.54 | 1,164 | 1 | 1,164 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFlowerShop / flowerStand scene group · baked mesh outline | 1.02 × 0.57 × 0.59 | 1,068 | 1 | 1,068 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildFlowerShop / flowerStand, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Ms. Petal / buildActors · baked mesh | 0.62 × 0.73 × 0.54 | 408 | 1 | 408 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Ms. Petal / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildFlowerShop / flowerStand, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Flowers Display West · PC · 50,896 triangles</summary>

View `flowers` (-2.93, -0.90) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 25,304 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-37/pc-perf-r37-flowers-display-west.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFlowerShop / flowerStand, batch 1 · baked mesh | 11.33 × 3.30 × 8.44 | 23,720 | 1 | 23,720 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildFlowerShop / flowerStand, batch 1 · baked mesh outline | 11.39 × 2.84 × 8.48 | 23,560 | 1 | 23,560 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildFlowerShop / flowerStand scene group · baked mesh | 0.66 × 0.63 × 0.60 | 1,276 | 1 | 1,276 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFlowerShop / flowerStand scene group · baked mesh outline | 0.72 × 0.69 × 0.65 | 1,180 | 1 | 1,180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildFlowerShop / flowerStand, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFlowerShop / flowerStand, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildFlowerShop / flowerStand scene group · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |
| 10 | buildFlowerShop / flowerStand scene group · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Flowers Display East · PC · 49,620 triangles</summary>

View `flowers` (2.40, 1.09) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 24,712 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-37/pc-perf-r37-flowers-display-east.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFlowerShop / flowerStand, batch 1 · baked mesh | 11.33 × 3.30 × 8.44 | 23,720 | 1 | 23,720 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildFlowerShop / flowerStand, batch 1 · baked mesh outline | 11.39 × 2.84 × 8.48 | 23,560 | 1 | 23,560 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildFlowerShop / flowerStand, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Ms. Petal / buildActors · baked mesh | 0.62 × 0.73 × 0.54 | 408 | 1 | 408 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Ms. Petal / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFlowerShop / flowerStand, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildFlowerShop / flowerStand scene group · baked mesh | 0.60 × 0.51 × 0.54 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildFlowerShop / flowerStand scene group · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Flowers Exit · PC · 48,108 triangles</summary>

View `flowers` (0.65, 2.80) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 23,792 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-37/pc-perf-r37-flowers-exit.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFlowerShop / flowerStand, batch 1 · baked mesh | 11.33 × 3.30 × 8.44 | 23,720 | 1 | 23,720 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildFlowerShop / flowerStand, batch 1 · baked mesh outline | 11.39 × 2.84 × 8.48 | 23,560 | 1 | 23,560 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildFlowerShop / flowerStand, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFlowerShop / flowerStand, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildFlowerShop / flowerStand, batch 0 · baked mesh | 12.06 × 1.30 × 3.50 | 24 | 1 | 24 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Club Table · PC · 40,168 triangles</summary>

View `mafia` (0.01, 2.27) at 21:18. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 13,384 shadow-caster triangles. 10 transparent or glow meshes with 66 triangles. [Screenshot](round-37/pc-perf-r37-club-table.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 5,372 | 1 | 5,372 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | mfBuildRooms / mfNpcs, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 4,520 | 1 | 4,520 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | 2,048 | 1 | 2,048 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | mfBuildRooms / mfNpcs, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 620 | 1 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | 432 | 1 | 432 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | mfNpcs regular · baked mesh | 0.64 × 0.81 × 0.55 | 404 | 1 | 404 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | mfBuildRooms / mfNpcs, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | mfBuildRooms / mfNpcs, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Club Table · iPad · 36,062 triangles</summary>

View `mafia` (0.01, 2.27) at 21:18. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 12,656 shadow-caster triangles. 10 transparent or glow meshes with 66 triangles. [Screenshot](round-37/ipad-perf-r37-club-table.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 5,372 | 1 | 5,372 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | mfBuildRooms / mfNpcs, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 4,520 | 1 | 4,520 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | 2,048 | 1 | 2,048 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | mfBuildRooms / mfNpcs, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | 432 | 1 | 432 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | mfNpcs regular · baked mesh | 0.64 × 0.81 × 0.55 | 404 | 1 | 404 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | mfBuildRooms / mfNpcs, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 3 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | mfBuildRooms / mfNpcs, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 3 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | mfBuildRooms / mfNpcs, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 3 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Club Darts · PC · 2,376 triangles</summary>

View `mafia` (8.80, -7.12) at 21:18. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 11,464 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-37/pc-perf-r37-club-darts.jpg)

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
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Club Darts · Sideways iPhone · 2,400 triangles</summary>

View `mafia` (8.80, -7.12) at 21:18. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 11,488 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-37/iphone-perf-r37-club-darts.jpg)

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
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Xmas Tree Gifts Side · iPad · 449,661 triangles</summary>

View `city` (-21.92, -13.10) at 21:18. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 211,873 shadow-caster triangles. 4 transparent or glow meshes with 754 triangles. [Screenshot](round-37/ipad-perf-r37-xmas-tree-gifts-side.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 23,402 | 1 | 23,402 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 23,402 | 1 | 23,402 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 15,012 | 1 | 15,012 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 13,480 | 1 | 13,480 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.63 × 8.85 × 33.35 | 9,984 | 1 | 9,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 9,894 | 1 | 9,894 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildCity, batch 0 · baked mesh | 34.65 × 9.62 × 46.25 | 9,638 | 1 | 9,638 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Dock Toward Town · iPad · 813,758 triangles</summary>

View `city` (61.45, 61.40) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 385,085 shadow-caster triangles. 22 transparent or glow meshes with 912 triangles. [Screenshot](round-37/ipad-perf-r37-dock-toward-town.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 23,078 | 1 | 23,078 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 23,078 | 1 | 23,078 | Use fewer segments on far hill and tree silhouettes. |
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
<summary>Garden Pots · iPad · 127,577 triangles</summary>

View `city` (-106.40, -20.60) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 54,820 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-37/ipad-perf-r37-garden-pots.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 11,311 | 1 | 11,311 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 11,311 | 1 | 11,311 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,948 | 1 | 5,948 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildYard interior · baked mesh outline | 12.64 × 1.35 × 10.64 | 5,840 | 1 | 5,840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildYard interior · baked mesh | 12.60 × 1.32 × 10.60 | 5,592 | 1 | 5,592 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 5,134 | 1 | 5,134 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |

</details>

<details>
<summary>Flowers Counter · iPad · 48,224 triangles</summary>

View `flowers` (-3.68, -2.10) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 23,920 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-37/ipad-perf-r37-flowers-counter.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFlowerShop / flowerStand, batch 1 · baked mesh | 11.33 × 3.30 × 8.44 | 23,720 | 1 | 23,720 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildFlowerShop / flowerStand, batch 1 · baked mesh outline | 11.39 × 2.84 × 8.48 | 23,560 | 1 | 23,560 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildFlowerShop / flowerStand, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFlowerShop / flowerStand, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildFlowerShop / flowerStand, batch 0 · baked mesh | 12.06 × 1.30 × 3.50 | 24 | 1 | 24 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Vet lobby · PC · 11,480 triangles</summary>

View `vet` (0.00, 2.40) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 8,130 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-37/pc-perf-r37-vet-lobby.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | scene builder, batch 0 · baked mesh | 8.58 × 2.80 × 7.45 | 4,234 | 1 | 4,234 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | scene builder, batch 0 · baked mesh outline | 8.60 × 2.87 × 7.49 | 2,644 | 1 | 2,644 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | scene builder, batch 0 · baked mesh | 17.20 × 6.40 × 8.60 | 1,004 | 1 | 1,004 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Nurse Penny / buildActors · baked mesh | 0.47 × 0.86 × 0.34 | 924 | 1 | 924 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Nurse Penny / buildActors · baked mesh outline | 0.49 × 0.88 × 0.35 | 748 | 1 | 748 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | scene builder, batch 0 · baked mesh outline | 15.29 × 4.22 × 8.09 | 540 | 1 | 540 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Nurse Penny / buildActors · baked mesh | 0.62 × 0.56 × 0.71 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Nurse Penny / buildActors · baked mesh outline | 0.68 × 0.63 × 0.77 | 324 | 1 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | scene builder, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Nurse Penny / buildActors · baked mesh | 0.30 × 0.72 × 0.24 | 96 | 1 | 96 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Vet upstairs · PC · 15,104 triangles</summary>

View `vet` (-1.50, 40.50) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,512 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-37/pc-perf-r37-vet-upper.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | scene builder, batch 0 · baked mesh | 9.45 × 2.88 × 7.78 | 2,316 | 1 | 2,316 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | Vet nurse Leo / buildActors · baked mesh | 0.44 × 0.53 × 0.32 | 1,580 | 1 | 1,580 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | scene builder, batch 0 · baked mesh outline | 9.49 × 2.90 × 7.80 | 1,336 | 1 | 1,336 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Vet nurse Leo / buildActors · baked mesh | 0.66 × 0.63 × 0.60 | 1,276 | 1 | 1,276 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Vet nurse Leo / buildActors · baked mesh outline | 0.72 × 0.69 × 0.65 | 1,180 | 1 | 1,180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | scene builder, batch 0 · baked mesh | 17.20 × 6.54 × 8.60 | 956 | 1 | 956 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Dr. Rūta / buildActors · baked mesh | 0.47 × 0.86 × 0.34 | 924 | 1 | 924 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Dr. Rūta / buildActors · baked mesh | 0.62 × 0.73 × 0.55 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Dr. Rūta / buildActors · baked mesh outline | 0.49 × 0.88 × 0.35 | 748 | 1 | 748 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Vet nurse Leo / buildActors · baked mesh outline | 0.38 × 0.40 × 0.19 | 712 | 1 | 712 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Apt Hall · PC · 4,992 triangles</summary>

View `apt3` (5.00, 1.40) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 72 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-37/pc-perf-r37-apt-hall.jpg)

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
| 9 | scene builder, batch 0 · Sphere | 0.44 × 0.44 × 0.44 | 168 | 3 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | scene builder, batch 0 · Sphere | 0.44 × 0.44 × 0.44 | 168 | 3 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>English classroom · PC · 4,660 triangles</summary>

View `cl_english` (0.00, 2.20) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,232 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-37/pc-perf-r37-classroom.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | scene builder, batch 1 · baked mesh | 8.57 × 2.70 × 7.08 | 1,920 | 1 | 1,920 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | scene builder, batch 1 · baked mesh outline | 8.64 × 2.76 × 7.14 | 1,748 | 1 | 1,748 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | scene builder, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | scene builder, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | scene builder, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | scene builder, batch 0 · baked mesh | 0.10 × 1.30 × 4.80 | 24 | 1 | 24 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Toy Store Claw · PC · 11,170 triangles</summary>

View `toys` (-3.63, -1.69) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,418 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-37/pc-perf-r37-toy-store-claw.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | scene builder, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 2,442 | 1 | 2,442 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | scene builder, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 1,390 | 1 | 1,390 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | Mr. Toby / buildActors · baked mesh outline | 0.74 × 0.57 × 0.61 | 620 | 1 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | capsule / clawAdd · baked mesh | 0.19 × 0.26 × 0.19 | 400 | 2 | 400 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | capsule / clawAdd · baked mesh | 0.19 × 0.26 × 0.19 | 400 | 2 | 400 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 12 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 7 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 12 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 8 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 12 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 9 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 12 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 10 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 12 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |

</details>

<details>
<summary>Pet Shop Ramp · PC · 68,700 triangles</summary>

View `pets` (-5.96, 0.60) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 29,066 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-37/pc-perf-r37-pet-shop-ramp.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | scene builder, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 19,730 | 1 | 19,730 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | scene builder, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 8,792 | 1 | 8,792 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | scene builder, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 4,610 | 1 | 4,610 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | scene builder, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 2,862 | 1 | 2,862 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Pizzeria Job · PC · 5,650 triangles</summary>

View `pizza` (0.00, 3.20) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 3,072 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-37/pc-perf-r37-pizzeria-job.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | scene builder, batch 1 · baked mesh | 11.10 × 3.10 × 6.75 | 2,488 | 1 | 2,488 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | scene builder, batch 1 · baked mesh outline | 11.16 × 3.16 × 6.81 | 1,336 | 1 | 1,336 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | Chef Blaze / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 404 | 1 | 404 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | scene builder, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Chef Blaze / buildActors · baked mesh outline | 0.63 × 0.56 × 0.61 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Chef Blaze / buildActors · baked mesh | 0.60 × 0.54 × 0.58 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | scene builder, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | scene builder, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Chef Blaze / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Chef Blaze / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Duck Pond Photo · PC · 186,527 triangles</summary>

View `city` (34.60, -31.40) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 99,719 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-37/pc-perf-r37-duck-pond-photo.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 11,818 | 1 | 11,818 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 11,818 | 1 | 11,818 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 4 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 8,786 | 1 | 8,786 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 33.27 × 11.94 × 33.72 | 8,682 | 1 | 8,682 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.73 × 5.52 × 30.04 | 8,309 | 1 | 8,309 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 32.67 × 5.47 × 30.01 | 8,099 | 1 | 8,099 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 7,740 | 1 | 7,740 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 36.47 × 9.74 × 30.01 | 7,482 | 1 | 7,482 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 18.06 × 5.48 × 15.83 | 7,048 | 1 | 7,048 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Cozy Park Photo · PC · 283,992 triangles</summary>

View `city` (-22.00, 11.60) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 151,197 shadow-caster triangles. 21 transparent or glow meshes with 888 triangles. [Screenshot](round-37/pc-perf-r37-cozy-park-photo.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 14,108 | 1 | 14,108 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 10,914 | 1 | 10,914 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 10,805 | 1 | 10,805 | Use fewer segments on far hill and tree silhouettes. |
| 6 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 10,805 | 1 | 10,805 | Use fewer segments on far hill and tree silhouettes. |
| 7 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,300 | 1 | 10,300 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildCity, batch 0 · baked mesh | 34.99 × 9.65 × 32.70 | 9,624 | 1 | 9,624 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Stable Road · PC · 71,227 triangles</summary>

View `city` (-112.00, -102.10) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 26,834 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-37/pc-perf-r37-stable-road.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 2 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 5,440 | 1 | 5,440 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,376 | 1 | 5,376 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 100 | 39 (39 instanced here) | 3,900 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildFarm / static instance · baked mesh | 2.59 × 4.20 × 1.89 | 68 | 36 (36 instanced here) | 2,448 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildFarm / static instance · baked mesh | 2.42 × 4.60 × 1.90 | 178 | 13 (13 instanced here) | 2,314 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | farm static · baked mesh outline | 71.39 × 5.23 × 27.92 | 2,280 | 1 | 2,280 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Jump Field · PC · 65,161 triangles</summary>

View `city` (-178.00, -102.00) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 5,194 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-37/pc-perf-r37-jump-field.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 7,858 | 1 | 7,858 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 7,858 | 1 | 7,858 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 100 | 39 (39 instanced here) | 3,900 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildCity, batch 42 · baked mesh | 98.41 × 20.52 × 52.77 | 3,774 | 1 | 3,774 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 2,926 | 1 | 2,926 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildFarm / static instance · baked mesh | 2.59 × 4.20 × 1.89 | 68 | 36 (36 instanced here) | 2,448 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |

</details>

<details>
<summary>Bus Cabin · PC · 475,413 triangles</summary>

View `city` (-17.75, 2.78) at 10:45. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 224,887 shadow-caster triangles. 1 transparent or glow meshes with 22 triangles. [Screenshot](round-37/pc-perf-r37-bus-cabin.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 22,754 | 1 | 22,754 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 22,754 | 1 | 22,754 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 15,012 | 1 | 15,012 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 13,480 | 1 | 13,480 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.63 × 8.85 × 33.35 | 9,984 | 1 | 9,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 9,894 | 1 | 9,894 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildCity, batch 0 · baked mesh | 34.65 × 9.62 × 46.25 | 9,638 | 1 | 9,638 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

## Photographer’s patrol

| View | Day | Winter night |
| --- | --- | --- |
| Club Darts | [Day](round-37/pc-r37-walk-club-darts-day.jpg) | [Night](round-37/pc-r37-walk-club-darts-night.jpg) |
| Club Table | [Day](round-37/pc-r37-walk-club-table-day.jpg) | [Night](round-37/pc-r37-walk-club-table-night.jpg) |
| Dock Approach | [Day](round-37/pc-r37-walk-dock-approach-day.jpg) | [Night](round-37/pc-r37-walk-dock-approach-night.jpg) |
| Dock Bank Side | [Day](round-37/pc-r37-walk-dock-bank-side-day.jpg) | [Night](round-37/pc-r37-walk-dock-bank-side-night.jpg) |
| Dock First Boards | [Day](round-37/pc-r37-walk-dock-first-boards-day.jpg) | [Night](round-37/pc-r37-walk-dock-first-boards-night.jpg) |
| Dock Lake Side | [Day](round-37/pc-r37-walk-dock-lake-side-day.jpg) | [Night](round-37/pc-r37-walk-dock-lake-side-night.jpg) |
| Dock Tip Ducks | [Day](round-37/pc-r37-walk-dock-tip-ducks-day.jpg) | [Night](round-37/pc-r37-walk-dock-tip-ducks-night.jpg) |
| Dock Tip Town | [Day](round-37/pc-r37-walk-dock-tip-town-day.jpg) | [Night](round-37/pc-r37-walk-dock-tip-town-night.jpg) |
| Flowers Counter | [Day](round-37/pc-r37-walk-flowers-counter-day.jpg) | [Night](round-37/pc-r37-walk-flowers-counter-night.jpg) |
| Flowers Display East | [Day](round-37/pc-r37-walk-flowers-display-east-day.jpg) | [Night](round-37/pc-r37-walk-flowers-display-east-night.jpg) |
| Flowers Display West | [Day](round-37/pc-r37-walk-flowers-display-west-day.jpg) | [Night](round-37/pc-r37-walk-flowers-display-west-night.jpg) |
| Flowers Entry | [Day](round-37/pc-r37-walk-flowers-entry-day.jpg) | [Night](round-37/pc-r37-walk-flowers-entry-night.jpg) |
| Flowers Exit | [Day](round-37/pc-r37-walk-flowers-exit-day.jpg) | [Night](round-37/pc-r37-walk-flowers-exit-night.jpg) |
| Flowers Window | [Day](round-37/pc-r37-walk-flowers-window-day.jpg) | [Night](round-37/pc-r37-walk-flowers-window-night.jpg) |
| Garden Back Fence | [Day](round-37/pc-r37-walk-garden-back-fence-day.jpg) | [Night](round-37/pc-r37-walk-garden-back-fence-night.jpg) |
| Garden Front Beds | [Day](round-37/pc-r37-walk-garden-front-beds-day.jpg) | [Night](round-37/pc-r37-walk-garden-front-beds-night.jpg) |
| Garden Front | [Day](round-37/pc-r37-walk-garden-front-day.jpg) | [Night](round-37/pc-r37-walk-garden-front-night.jpg) |
| Garden Gate | [Day](round-37/pc-r37-walk-garden-gate-day.jpg) | [Night](round-37/pc-r37-walk-garden-gate-night.jpg) |
| Garden Pots | [Day](round-37/pc-r37-walk-garden-pots-day.jpg) | [Night](round-37/pc-r37-walk-garden-pots-night.jpg) |
| Garden Rear Beds | [Day](round-37/pc-r37-walk-garden-rear-beds-day.jpg) | [Night](round-37/pc-r37-walk-garden-rear-beds-night.jpg) |
| Home Entry | [Day](round-37/pc-r37-walk-home-entry-day.jpg) | [Night](round-37/pc-r37-walk-home-entry-night.jpg) |
| Home Front Window | [Day](round-37/pc-r37-walk-home-front-window-day.jpg) | [Night](round-37/pc-r37-walk-home-front-window-night.jpg) |
| Home Upper Landing | [Day](round-37/pc-r37-walk-home-upper-landing-day.jpg) | [Night](round-37/pc-r37-walk-home-upper-landing-night.jpg) |
| Playground Fountain | [Day](round-37/pc-r37-walk-playground-fountain-day.jpg) | [Night](round-37/pc-r37-walk-playground-fountain-night.jpg) |
| Playground Slide | [Day](round-37/pc-r37-walk-playground-slide-day.jpg) | [Night](round-37/pc-r37-walk-playground-slide-night.jpg) |
| Playground Swing | [Day](round-37/pc-r37-walk-playground-swing-day.jpg) | [Night](round-37/pc-r37-walk-playground-swing-night.jpg) |
| Tree East Exit | [Day](round-37/pc-r37-walk-tree-east-exit-day.jpg) | [Night](round-37/pc-r37-walk-tree-east-exit-night.jpg) |
| Tree Easy First | [Day](round-37/pc-r37-walk-tree-easy-first-day.jpg) | [Night](round-37/pc-r37-walk-tree-easy-first-night.jpg) |
| Tree Gate | [Day](round-37/pc-r37-walk-tree-gate-day.jpg) | [Night](round-37/pc-r37-walk-tree-gate-night.jpg) |
| Tree Hard First | [Day](round-37/pc-r37-walk-tree-hard-first-day.jpg) | [Night](round-37/pc-r37-walk-tree-hard-first-night.jpg) |
| Tree Lateral Logs | [Day](round-37/pc-r37-walk-tree-lateral-logs-day.jpg) | [Night](round-37/pc-r37-walk-tree-lateral-logs-night.jpg) |
| Tree Medium First | [Day](round-37/pc-r37-walk-tree-medium-first-day.jpg) | [Night](round-37/pc-r37-walk-tree-medium-first-night.jpg) |
| Tree Tower Ground | [Day](round-37/pc-r37-walk-tree-tower-ground-day.jpg) | [Night](round-37/pc-r37-walk-tree-tower-ground-night.jpg) |
| Xmas Garden Path | [Day](round-37/pc-r37-walk-xmas-garden-path-day.jpg) | [Night](round-37/pc-r37-walk-xmas-garden-path-night.jpg) |
| Xmas Garden Sculpture | [Day](round-37/pc-r37-walk-xmas-garden-sculpture-day.jpg) | [Night](round-37/pc-r37-walk-xmas-garden-sculpture-night.jpg) |
| Xmas Santa Front | [Day](round-37/pc-r37-walk-xmas-santa-front-day.jpg) | [Night](round-37/pc-r37-walk-xmas-santa-front-night.jpg) |
| Xmas Santa Side | [Day](round-37/pc-r37-walk-xmas-santa-side-day.jpg) | [Night](round-37/pc-r37-walk-xmas-santa-side-night.jpg) |
| Xmas Square Gate | [Day](round-37/pc-r37-walk-xmas-square-gate-day.jpg) | [Night](round-37/pc-r37-walk-xmas-square-gate-night.jpg) |
| Xmas Tree East | [Day](round-37/pc-r37-walk-xmas-tree-east-day.jpg) | [Night](round-37/pc-r37-walk-xmas-tree-east-night.jpg) |
| Xmas Tree Gifts Side | [Day](round-37/pc-r37-walk-xmas-tree-gifts-side-day.jpg) | [Night](round-37/pc-r37-walk-xmas-tree-gifts-side-night.jpg) |
| Xmas Tree North | [Day](round-37/pc-r37-walk-xmas-tree-north-day.jpg) | [Night](round-37/pc-r37-walk-xmas-tree-north-night.jpg) |
| Xmas Tree South | [Day](round-37/pc-r37-walk-xmas-tree-south-day.jpg) | [Night](round-37/pc-r37-walk-xmas-tree-south-night.jpg) |
