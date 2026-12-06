# Cozy Town bug hunt · Round 28

Played `cad18afc6` from `origin/claude/hunt-fixes`, build **2026120607**. The first fetch of `origin/main` returned `d80b5aa` (2026120516). The build selection used the newest stamp, and the final branch check is recorded below.

The fetch before rechecks selected `2026120607`. The release manifest and `tools/hunt/HANDLED.md` list R27 C01 and 11 Codex batch 3 changes. They leave R27 B01 and B02 for batch 4 and R13 B01 awaiting a decision about save size. R26 C01 is still on the fix list. An earlier `2026120606` pass served as a baseline for reproduction. Recheck verdicts and performance figures use `2026120607`. [Fix handoff](https://github.com/cute-games/cozy-town/blob/cad18afc6397284cce895edaa827816a0aa9b65f/tools/hunt/HANDLED.md)

The final fetch on 6 December still returned `cad18af` for `claude/hunt-fixes` and `d80b5aa` for `main`.

Playwright Chromium ran PC **1366×768**, iPad **1180×820** with touch and sideways iPhone **844×390** with touch. Captures include light and dark themes, daylight and winter night. Six test profiles used one local presence relay for multiplayer testing. Saved fixtures, known viewpoints and the shared game clock staged repeatable scenarios. Purchases, controls and Mafia actions used mouse, keyboard or touch. Severity **1** is minor, **2** disrupts play or gives a wrong outcome with a workaround, and **3** blocks core play or causes lasting loss.

## Rechecks

| Earlier ID | Result | What was verified | Evidence |
| --- | --- | --- | --- |
| R26 C01 · Calendar tile after the show | Still reproducible | 8/9 trials cleared the unread mark on the open tile after 20:00. Trials included a settled tile and one opened shortly before the boundary. Profiles were iPad dark, iPhone light, PC light. | [iPad near closing](round-28/ipad-r28-calendar-grid-1-dark.jpg), [iPhone near closing](round-28/iphone-r28-calendar-grid-1-light.jpg), [PC near closing](round-28/pc-r28-calendar-grid-1-light.jpg) |
| R27 C01 · Simultaneous vet slots | Pass | Both profiles pressed the same slot together. The number of retained bookings after the peer updates was 1, 1. A staggered booking acted as the control. | [PC after](round-28/pc-r28-vet-booking-race-0-pc.jpg), [iPhone after](round-28/iphone-r28-vet-booking-race-0-touch.jpg), [Sequential control](round-28/iphone-r28-vet-booking-race-sequential-control.jpg) |
| R27 B01 · Guest on moved sofa | Still reproducible | The guest remained seated at the old coordinates after 2/2 sofa moves. Both pages showed the updated placement. | [Guest](round-28/iphone-r28-home-guest-after-move-0.jpg), [Host view at old position](round-28/pc-r28-home-owner-after-move-0.jpg), [Repeat](round-28/iphone-r28-home-guest-after-move-1.jpg) |
| R27 B02 · Cows, hens and pigs shared feeding | Still reproducible | Cow · watcher saw the feeding event 0/2 times, max same-animal position difference 17.18 m. Hen · watcher saw the feeding event 0/2 times, max same-animal position difference 2.85 m. Pig · watcher saw the feeding event 0/2 times, max same-animal position difference 6.41 m. | [Cow watcher](round-28/ipad-r28-farm-feed-proof-cow-1-watcher.jpg), [Hen watcher](round-28/ipad-r28-farm-feed-proof-chicken-1-watcher.jpg), [Pig watcher](round-28/ipad-r28-farm-feed-proof-pig-1-watcher.jpg) |

### Codex batch 3

| Earlier ID | Result | What was verified | Evidence |
| --- | --- | --- | --- |
| R2 B01 · Salon styling card | Pass | iPhone kept all sampled head vertices clear of the card and screen edge in 4/4 changes. PC kept all sampled head vertices clear of the card and screen edge in 4/4 changes. On iPhone the greatest overlap with the card was 0 sampled vertices. | [Sideways iPhone](round-28/iphone-r28-salon-dye-2.jpg), [PC](round-28/pc-r28-salon-dye-2.jpg) |
| R2 A01 · Retired dye meshes | Pass | iPhone released 216/216 tracked retired geometries. PC released 152/152 tracked retired geometries. | [iPhone fourth change](round-28/iphone-r28-salon-dye-3.jpg), [PC fourth change](round-28/pc-r28-salon-dye-3.jpg) |
| R3 B01 · Pet Dress up card | Still reproducible | iPad kept all sampled head vertices clear of the card and screen edge in 0/4 changes. iPhone kept all sampled head vertices clear of the card and screen edge in 0/4 changes. On iPhone the greatest overlap with the card was 30 sampled vertices. The side card leaves more of the model visible. Close to Waffles, the screenshot still clips the head against the card and the bottom edge. `pdressLook()` checks a single point on the head before aiming, so the model can extend outside the free view. | [Sideways iPhone](round-28/iphone-r28-dress-swap-2.jpg), [iPad](round-28/ipad-r28-dress-swap-2.jpg) |
| R3 A01 · Pet hat swaps | Pass | iPad kept 1 pet root(s) across the swaps and freed 9/9 retired head geometries. iPhone kept 1 pet root(s) across the swaps and freed 9/9 retired head geometries. | [iPhone swap](round-28/iphone-r28-dress-swap-3.jpg), [iPad swap](round-28/ipad-r28-dress-swap-3.jpg) |
| R3 A02 · Guest lamp rebuild | Pass | 4 lamp toggles reached the guest. The guest kept the same furniture root and logged no disposal of its geometry. Rendered geometry counts after each change were 664, 664, 664, 664. | [One state](round-28/iphone-r28-guest-lamp-0.jpg), [Other state](round-28/iphone-r28-guest-lamp-1.jpg) |
| R5 A01 · Students and paper planes | Pass | 2 class cleanups released 174/174 student geometries and 10/10 plane geometries. | [First classroom](round-28/ipad-school-1-student-cleanup.jpg), [Second classroom](round-28/ipad-school-2-student-cleanup.jpg) |
| R5 A02 · Designer furniture and review models | Pass | Review cleanup freed 86/86 tracked geometries. Move/Cancel freed 18/18 across 3 checks. | [Move cancel](round-28/pc-design-1-move-cancel-3.jpg), [Review cleanup](round-28/pc-design-1-after.jpg) |
| R5 A03 · Old Pet Show rivals | Pass | 2 roster turnovers freed 341/341 rival mesh geometries and 6/6 name textures. The labels reuse Three.js’s shared Sprite geometry. | [Old roster](round-28/ipad-r28-pet-show-rivals-live-0.jpg), [After turnover](round-28/ipad-r28-pet-show-rivals-cleared-1.jpg) |
| R6 A01 · Furniture thumbnails | Pass | The catalog freed 330/330 transient mesh allocations across 29 thumbnail renders. Opening the cached categories again did not regenerate them. | [Kitchen](round-28/pc-home-thumb-kitchen-1.jpg), [Decor reopened](round-28/pc-home-thumb-decor-2.jpg) |
| R8 A01 · Mirror preview | Pass | Four outfit changes and Cancel released 209/209 preview-only mesh geometries. The name tag was reused across changes and its texture was released on exit. | [Fourth style](round-28/ipad-r28-mirror-switch-3.jpg), [After Cancel](round-28/ipad-r28-mirror-closed.jpg) |
| R12 B01 · Live shop hours | Pass | Checked market, icecream. Closing and reopening were observed on one open menu per shop. The test recorded the notice and exact purchase balance before and after the boundary. | [Market closed](round-28/iphone-r28-hours-market-1.jpg), [Market reopened](round-28/iphone-r28-hours-market-2.jpg), [Ice Cream reopened](round-28/iphone-r28-hours-icecream-2.jpg) |
| R13 B01 · Older Photos attachments | Still reproducible | Stored images / visible photo attachments after each job count were 4: 4/4, 5: 4/4, 6: 4/4. After reloading there were 4 attached images. | [Four photos](round-28/ipad-r28-photo-chat-4.jpg), [Six photos](round-28/ipad-r28-photo-chat-6.jpg), [Reloaded archive](round-28/ipad-r28-photo-chat-reload.jpg) |

## Six-player patrol and owner’s checklist

Team A used PC photographer, iPhone player and iPad watcher. Team B used one iPad and two sideways iPhones. All six profiles saw their other five peers on the same relay.

- Game 1 finished with a Mafia win and **5** confirmed body selections. 👻 Round 1, night · Tony Meatball was caught. 🗳️ Round 1, vote · Big Sal voted out (town). 👻 Round 2, night · Pip was caught.
- Game 2 finished with a Mafia win and **10** confirmed body selections. 👻 Round 1, night · Pip was caught. 🗳️ Round 1, vote · Nonna Rosa voted out (Mafia!). 🩺 Round 2, night · the Doctor saved someone. 🗳️ Round 2, vote · Gina Gelato voted out (town). 👻 Round 3, night · Ash was caught. 🩺 Round 4, night · the Doctor saved someone. 🗳️ Round 4, vote · Fern voted out (town).
- Game 1 roles were Fern as Doctor, Pip as Townsfolk, Ash as Mafia.
- Game 2 roles were Fern as Doctor, Pip as Townsfolk, Ash as Townsfolk.
- The game surface received the touch where the ray crossed a character’s torso. Townsfolk closed their eyes at night and eligible special roles could pick. The result screen showed how the round ended. [Body touch](round-28/ipad-team-b-Fern-r28-newest-g1-night-1-Fern-body.jpg), [Body touch](round-28/ipad-team-b-Fern-r28-newest-g1-night-2-Fern-body.jpg), [Body touch](round-28/ipad-team-b-Fern-r28-newest-g1-vote-1-Fern-body.jpg), [Body touch](round-28/ipad-team-b-Fern-r28-newest-g2-night-1-Fern-body.jpg), [Eyes](round-28/iphone-team-b-Ash-r28-newest-g2-night-1-Ash-eyes.jpg), [Eyes](round-28/iphone-team-b-Ash-r28-newest-g2-night-2-Ash-eyes.jpg), [Result](round-28/iphone-team-b-Ash-r28-newest-g2-result.jpg), [Result](round-28/iphone-team-b-Pip-r28-newest-g1-result.jpg), [Result](round-28/iphone-team-b-Pip-r28-newest-g2-result.jpg).
- In a separate seeded iPhone run, the Detective tapped Mama Mozzarella’s body at night. Dawn showed the private clue that she was town. [Detective view](round-28/iphone-team-b-Clover-r28-detective-night.jpg), [Private clue](round-28/iphone-team-b-Clover-r28-detective-result.jpg).
- The ghost’s Vote time banner reproduced R26 B04. It remains in the earlier report. [Ghost view](round-28/iphone-team-b-Ash-r28-newest-g2-vote-4-Ash-ghost-vote.jpg).
- Per-profile dusk staging affected the visible countdowns. Phase outcomes were checked against the host state and the body selections accepted by the game.
- A separate iPad/iPhone check used a shared clock. Remaining time at each synchronized sample was roles 9s / 9s, night 26s / 26s. [iPad](round-28/ipad-team-b-Wren-r28-mafia-clock-night.jpg), [iPhone](round-28/iphone-team-b-Milo-r28-mafia-clock-night.jpg).
- Three darts totalled **18**. [Darts](round-28/iphone-r28-newest-town-player-dart-3.jpg), [Watcher](round-28/ipad-r28-newest-town-observer-dart-3.jpg).
- The pizza delivery reached the paid handoff. [Delivery](round-28/iphone-r28-newest-town-player-pizza-after.jpg).
- The dance practice reached its scorecard on the paired retry. The separate watcher could see the dancer on the home disco floor. The concurrent pass had paused the practice frame loop when Team B ticked outside-room clients. [Practice result](round-28/iphone-r28-practice-retry-dance-practice-done.jpg), [Watcher](round-28/ipad-r28-practice-retry-dance-practice-observer.jpg).
- The paired pizza pass checked the held box on the carrier and watcher screens, including peer carry state after leaving the Pizzeria. [Carrier](round-28/iphone-r28-held-pizza-player.jpg), [Counter watcher](round-28/ipad-r28-held-pizza-watcher.jpg), [Pavement watcher](round-28/ipad-r28-held-pizza-pavement-0.jpg).
- Photographer captured **52** views in daylight and winter darkness. [12-city-0](round-28/pc-r28-newest-photo-12-city-0.jpg), [12-city-5](round-28/pc-r28-newest-photo-12-city-5.jpg), [12-clothes-0](round-28/pc-r28-newest-photo-12-clothes-0.jpg), [12-market-1](round-28/pc-r28-newest-photo-12-market-1.jpg), [12-salon-2](round-28/pc-r28-newest-photo-12-salon-2.jpg), [12-toys-3](round-28/pc-r28-newest-photo-12-toys-3.jpg), [21-city-4](round-28/pc-r28-newest-photo-21-city-4.jpg), [21-city-9](round-28/pc-r28-newest-photo-21-city-9.jpg), [21-market-0](round-28/pc-r28-newest-photo-21-market-0.jpg), [21-salon-1](round-28/pc-r28-newest-photo-21-salon-1.jpg), [21-toys-2](round-28/pc-r28-newest-photo-21-toys-2.jpg).

- **Clothes Shop and Hair Salon.** Tested hat and glasses purchases, fitting-room preview and saved outfit, plus salon dye, comb, cut, payment and customer departure. The watcher used a separate profile in the same room. [Fitting room](round-28/iphone-r28-clothes-fitting-before-save.jpg), [Salon result](round-28/iphone-r28-salon-paid.jpg)
- **Market and Market Street.** Apple, bread and milk cost 19 coins in total. Selling a farm egg and milk added 20 coins, taking the balance from 8,000 to 8,001 after all four transactions. The photographer covered the frontage and surrounding paths in daylight and snow. [Sale](round-28/ipad-r28-market-farm-sale.jpg), [Street](round-28/ipad-r28-market-street-2.jpg)
- **Train and castle.** Walked the Toy Store’s train and castle displays from both sides, checked the uphill shop approach, bought the castle and placed a castle and a train at home. The playable castle comparison used the Beach sandcastle. [Train](round-28/pc-r28-toy-detail-1.jpg), [Castle display](round-28/pc-r28-toy-detail-3.jpg), [Uphill approach](round-28/pc-r28-toy-hill-shop-approach.jpg), [Train at home](round-28/pc-r28-toy-home-placed-toytrain.jpg), [Castle at home](round-28/pc-r28-toy-home-placed-castle.jpg)
- **Photographer job.** Checked the background change, viewfinder framing, poses, zoom, saved image and result card. Backgrounds included the school flag, Duck Pond, Flower Corner and Cozy Park. Used birthday groups and pet bookings. [School flag setup](round-28/iphone-r28-photo-school-flag-setup.jpg), [Saved picture](round-28/pc-r28-photo-intersection-0-result.jpg)

### Owner’s stair and walk checks

The apartment buildings share the same floor and stair geometry. Park Apartments represents that design, and the club is reached from door 31 on floor 3. The school classrooms and the surveyed one-storey shops open from their entrance floor. The stair captures below follow the ascent from eye level. In the house the last tread looks into an open, shallow recess with an Upstairs sign and a window on its far wall. The destination room comes into view after the fade. This is the same transition documented in round 25. The Vet uses that recessed-landing layout too. The Park Apartments landings are much dimmer at night. The Pet Shop’s continuous stairs show the tub and windows on the upper floors before the player reaches the top. The Friends Lane guest used the door on PC and the Friends phone app on iPad. Both visits reached floors 2 and 3 and returned downstairs.

| Stair flight | PC player’s eyes | iPad player’s eyes |
| --- | --- | --- |
| Apartments 2 | [last steps](round-28/pc-r28-stairs-apartments-2-last-steps.jpg), [top](round-28/pc-r28-stairs-apartments-2-top.jpg), [arrival](round-28/pc-r28-stairs-apartments-2-arrival.jpg) | [last steps](round-28/ipad-r28-stairs-apartments-2-last-steps.jpg), [top](round-28/ipad-r28-stairs-apartments-2-top.jpg), [arrival](round-28/ipad-r28-stairs-apartments-2-arrival.jpg) |
| Apartments 3 | [last steps](round-28/pc-r28-stairs-apartments-3-last-steps.jpg), [top](round-28/pc-r28-stairs-apartments-3-top.jpg), [arrival](round-28/pc-r28-stairs-apartments-3-arrival.jpg) | [last steps](round-28/ipad-r28-stairs-apartments-3-last-steps.jpg), [top](round-28/ipad-r28-stairs-apartments-3-top.jpg), [arrival](round-28/ipad-r28-stairs-apartments-3-arrival.jpg) |
| Vet 2 | [last steps](round-28/pc-r28-stairs-vet-2-last-steps.jpg), [top](round-28/pc-r28-stairs-vet-2-top.jpg), [arrival](round-28/pc-r28-stairs-vet-2-arrival.jpg) | [last steps](round-28/ipad-r28-stairs-vet-2-last-steps.jpg), [top](round-28/ipad-r28-stairs-vet-2-top.jpg), [arrival](round-28/ipad-r28-stairs-vet-2-arrival.jpg) |
| Pet Shop 2 | [last steps](round-28/pc-r28-stairs-pet-shop-2-last-steps.jpg), [top](round-28/pc-r28-stairs-pet-shop-2-top.jpg), [arrival](round-28/pc-r28-stairs-pet-shop-2-arrival.jpg) | [last steps](round-28/ipad-r28-stairs-pet-shop-2-last-steps.jpg), [top](round-28/ipad-r28-stairs-pet-shop-2-top.jpg), [arrival](round-28/ipad-r28-stairs-pet-shop-2-arrival.jpg) |
| Pet Shop 3 | [last steps](round-28/pc-r28-stairs-pet-shop-3-last-steps.jpg), [top](round-28/pc-r28-stairs-pet-shop-3-top.jpg), [arrival](round-28/pc-r28-stairs-pet-shop-3-arrival.jpg) | [last steps](round-28/ipad-r28-stairs-pet-shop-3-last-steps.jpg), [top](round-28/ipad-r28-stairs-pet-shop-3-top.jpg), [arrival](round-28/ipad-r28-stairs-pet-shop-3-arrival.jpg) |
| Guest Home 2 | [last steps](round-28/pc-r28-stairs-guest-home-2-last-steps.jpg), [top](round-28/pc-r28-stairs-guest-home-2-top.jpg), [arrival](round-28/pc-r28-stairs-guest-home-2-arrival.jpg) | [last steps](round-28/ipad-r28-stairs-guest-home-2-last-steps.jpg), [top](round-28/ipad-r28-stairs-guest-home-2-top.jpg), [arrival](round-28/ipad-r28-stairs-guest-home-2-arrival.jpg) |
| Guest Home 3 | [last steps](round-28/pc-r28-stairs-guest-home-3-last-steps.jpg), [top](round-28/pc-r28-stairs-guest-home-3-top.jpg), [arrival](round-28/pc-r28-stairs-guest-home-3-arrival.jpg) | [last steps](round-28/ipad-r28-stairs-guest-home-3-last-steps.jpg), [top](round-28/ipad-r28-stairs-guest-home-3-top.jpg), [arrival](round-28/ipad-r28-stairs-guest-home-3-arrival.jpg) |
| Guest Down 2 | [last steps](round-28/pc-r28-stairs-guest-down-2-last-steps.jpg), [top](round-28/pc-r28-stairs-guest-down-2-top.jpg), [arrival](round-28/pc-r28-stairs-guest-down-2-arrival.jpg) | [last steps](round-28/ipad-r28-stairs-guest-down-2-last-steps.jpg), [top](round-28/ipad-r28-stairs-guest-down-2-top.jpg), [arrival](round-28/ipad-r28-stairs-guest-down-2-arrival.jpg) |
| Guest Down 1 | [last steps](round-28/pc-r28-stairs-guest-down-1-last-steps.jpg), [top](round-28/pc-r28-stairs-guest-down-1-top.jpg), [arrival](round-28/pc-r28-stairs-guest-down-1-arrival.jpg) | [last steps](round-28/ipad-r28-stairs-guest-down-1-last-steps.jpg), [top](round-28/ipad-r28-stairs-guest-down-1-top.jpg), [arrival](round-28/ipad-r28-stairs-guest-down-1-arrival.jpg) |
| Home 2 | [last steps](round-28/pc-r28-stairs-home-2-last-steps.jpg), [top](round-28/pc-r28-stairs-home-2-top.jpg), [arrival](round-28/pc-r28-stairs-home-2-arrival.jpg) | [last steps](round-28/ipad-r28-stairs-home-2-last-steps.jpg), [top](round-28/ipad-r28-stairs-home-2-top.jpg), [arrival](round-28/ipad-r28-stairs-home-2-arrival.jpg) |
| Home 3 | [last steps](round-28/pc-r28-stairs-home-3-last-steps.jpg), [top](round-28/pc-r28-stairs-home-3-top.jpg), [arrival](round-28/pc-r28-stairs-home-3-arrival.jpg) | [last steps](round-28/ipad-r28-stairs-home-3-last-steps.jpg), [top](round-28/ipad-r28-stairs-home-3-top.jpg), [arrival](round-28/ipad-r28-stairs-home-3-arrival.jpg) |
| Home 4 | [last steps](round-28/pc-r28-stairs-home-4-last-steps.jpg), [top](round-28/pc-r28-stairs-home-4-top.jpg), [arrival](round-28/pc-r28-stairs-home-4-arrival.jpg) | [last steps](round-28/ipad-r28-stairs-home-4-last-steps.jpg), [top](round-28/ipad-r28-stairs-home-4-top.jpg), [arrival](round-28/ipad-r28-stairs-home-4-arrival.jpg) |
| Home 5 | [last steps](round-28/pc-r28-stairs-home-5-last-steps.jpg), [top](round-28/pc-r28-stairs-home-5-top.jpg), [arrival](round-28/pc-r28-stairs-home-5-arrival.jpg) | [last steps](round-28/ipad-r28-stairs-home-5-last-steps.jpg), [top](round-28/ipad-r28-stairs-home-5-top.jpg), [arrival](round-28/ipad-r28-stairs-home-5-arrival.jpg) |
| Home 6 | [last steps](round-28/pc-r28-stairs-home-6-last-steps.jpg), [top](round-28/pc-r28-stairs-home-6-top.jpg), [arrival](round-28/pc-r28-stairs-home-6-arrival.jpg) | [last steps](round-28/ipad-r28-stairs-home-6-last-steps.jpg), [top](round-28/ipad-r28-stairs-home-6-top.jpg), [arrival](round-28/ipad-r28-stairs-home-6-arrival.jpg) |

Forward walking alternated arm and leg swing, with torso bob visible while stepping. The clips show the side profile and, where captured, a change of heading.
- **Player.** Arm pitch -0.43 to 0.44 rad, leg pitch -0.55 to 0.54 rad and torso lift 0.41 to 3.50 cm. Heading changed during the clip. [Side-on film](round-28/gait-close-W.webm).
- **Club regular.** Arm pitch -0.44 to 0.44 rad, leg pitch -0.55 to 0.55 rad and torso lift 0.12 to 3.50 cm. Heading changed during the clip. [Side-on film](round-28/side-club-regular.webm).
- **Townsfolk.** Arm pitch -0.44 to 0.43 rad, leg pitch -0.54 to 0.55 rad and torso lift 0.45 to 3.50 cm. Heading stayed steady on this stretch. [Side-on film](round-28/side-townsfolk-market.webm).
- **Town friend.** Arm pitch -0.43 to 0.41 rad, leg pitch -0.52 to 0.53 rad and torso lift 0.82 to 3.35 cm. Heading stayed steady on this stretch. [Side-on film](round-28/side-town-friend.webm).

## Confirmed new findings

**7 new findings** · 2 lag · 3 scuff · 2 not working.

| ID | Severity | Where | Reproduction and repeat check | Screenshot |
| --- | --- | --- | --- | --- |
| C01 | 2 | Photographer at Cozy Park fountain, camera `(−22.00, 11.60)`, and school door `(−25.00, −53.20)` | With all clients posed, a friend walking across the foreground can completely cover the centre client in the saved picture. Their live name badge stays in the JPEG. The face and chest rays hit the friend, but the result still says the clients love it, grants five stars and pays 120 coins. The clear comparison had the same score. Repeated twice at the fountain and once at the school door. | [Fountain clear](round-28/pc-r28-photo-intersection-0-clear.jpg), [Friend in the saved photo](round-28/pc-r28-photo-intersection-0-result.jpg), [School repeat](round-28/pc-r28-photo-intersection-1-result.jpg) |
| A02 | 1 | Hair Salon, chair `(−2.40, −1.90)` and customer request card | Each new customer request portrait uploaded 32 geometries to the renderer. The two portraits fired no disposal events for any of their 92 tracked geometries. After each customer left the shop, total live renderer geometries rose from 603 to 635. | [Example request portrait](round-28/iphone-r28-salon-dye-2.jpg), [First client](round-28/iphone-r28-salon-customer-gone-0-owner.jpg), [After first departure](round-28/iphone-r28-salon-wish-cleanup-0.jpg), [After second departure](round-28/iphone-r28-salon-wish-cleanup-1.jpg) |
| C02 | 1 | Photographer at the school door, camera `(−25.00, −53.20)`, sideways iPhone | Set up a birthday group and choose Jump for the middle client. Snap near the top of the jump. The gold tip of the party hat is clipped in both saved pictures, while each result gives five stars and pays 120 coins. In the two repeats the live hat extended 10.1 and 6.1 px past the y=84 top of the viewfinder. Smile left the whole hat in the frame. | [Smile control](round-28/iphone-r28-photo-jump-0-smile.jpg), [Jump above frame](round-28/iphone-r28-photo-jump-0-frame.jpg), [First crop and score](round-28/iphone-r28-photo-jump-0-printed.jpg), [Second crop and score](round-28/iphone-r28-photo-jump-1-printed.jpg) |
| B03 | 1 | Town pavement outside the Pizzeria, carrier `(56.67, 8.60)` | After picking up a delivery and walking onto the pavement, the watcher sees the pizza box hovering in front of the player’s chest while both hands hang below it. The separation is visible from both sides with the carrier standing still. The box and carry flag are present. This is the pose after R20 B05’s missing box was fixed. | [One side](round-28/ipad-r28-held-pizza-pavement-0.jpg), [Opposite side](round-28/ipad-r28-held-pizza-pavement-1.jpg), [Carrier control](round-28/iphone-r28-held-pizza-lane-player.jpg) |
| B02 | 1 | Hair Salon, styling chair `(−2.40, −1.90)` and centre aisle, watched from `(−0.40, −0.45)` | After each of two finished haircuts, the stylist saw the customer stand and walk toward the door. The watcher’s model was removed as soon as the customer stopped sitting. With the local customer still crossing the aisle at z=1.66 and z=1.80, the watcher had no model for that customer and could still see the stylist. | [Observer sees seated customer](round-28/ipad-r28-salon-customer-gone-0-before.jpg), [Customer walking](round-28/iphone-r28-salon-customer-gone-0-owner.jpg), [Observer after standing](round-28/ipad-r28-salon-customer-gone-0-watcher.jpg), [Repeat](round-28/iphone-r28-salon-customer-gone-1-owner.jpg) |
| B01 | 1 | Beach, sandcastle patch `(−2.00, 3.00)` | The builder saw a completed castle. The other player in the same scene still saw flat sand. The watcher then walked through the castle to z=2.10, while the builder stopped at z=4.45. After reset the other player built two stages, and this time only that player could see them. | [Builder](round-28/ipad-r28-castle-shared-5-builder.jpg), [Watcher](round-28/pc-r28-castle-shared-5-watcher.jpg), [Walk through](round-28/pc-r28-castle-shared-walk.jpg), [Reverse roles](round-28/pc-r28-castle-shared-reverse.jpg) |
| A01 | 1 | Toy Store `(0.00, 3.45)` and Hair Salon `(0.00, 3.50)` facing the exit | Facing the Toy Store exit submits two fixtures batches with 16,108 wholly clipped triangles out of 16,640 submitted. The same view in the Salon submits 3,640 wholly clipped fixture triangles out of 4,596. Both repeated from a neighbouring position. Looking back in brings the groups into view. | [Toy Store exit](round-28/pc-r28-geometry-toys-0.jpg), [Toy Store repeat](round-28/pc-r28-geometry-toys-1.jpg), [Salon exit](round-28/pc-r28-geometry-salon-0.jpg), [Interior control](round-28/pc-r28-geometry-toys-2.jpg) |

## Suggested fix order

| Order | ID | Likely cause and scope |
| --- | --- | --- |
| 1 | C01 | `js/09-mainloop.js` · `ptHid()` and `ptView()` raycast the location group and the hired models. Remote avatars live under separate scene roots, outside those checks. Include visible peers in obstruction scoring and hide incidental name badges when capturing the photo. |
| 2 | A02 | `js/02-world.js` · `hsPic()` builds a temporary `makePerson()` for `offShot()`. Free the temporary geometry after the render, as `thumb()` does. Keep the cached image and shared materials. |
| 3 | C02 | `js/09-mainloop.js` · `ptPts()` uses fixed offsets from the model root, and `ptScore()` grades those points. Include the top of visible headwear and the current pose in the grading and framing bounds. |
| 4 | B03 | `js/03-game.js` · `mpPose()` places the box at a fixed root offset and rotates both shoulders independently. Derive the box transform and arm pose from the avatar’s carry grip so the hands contact its underside while standing and walking. |
| 5 | B02 | `js/02-world.js` · `hsTick()` keeps the departing customer walking locally. The `scut` packet built in `js/03-game.js` ends when the customer leaves the chair, and `hsPeer()` drops the watcher’s model. Send the departure state and progress so the watcher sees the walk out. |
| 6 | B01 | `js/02-world.js` · `castleTap()` changes `BEACH.stage` on the builder’s page. Broadcast the beach’s current stage and reset, then apply `castleShow()` with the same stage on each page so appearance and collision agree. |
| 7 | A01 | `js/02-world.js` · `buildToyStore()` and `buildSalon()` each bake the distant shelves and nearby stations into a shared draw group. Separate the back-shelf and display areas into groups with independent bounds. Compare the extra draws with the triangles culled from the exit. |

## Self-review

The photographer obstruction reproduced with the same two players at the park and the school. Clear views kept the same five-star score. The cropped hat needed a repeat at the top of the Jump animation. I kept it after inspecting both actual saved pictures, each alongside the Smile pose and the visible viewfinder edge.

The Salon’s watcher and customer-portrait checks used two consecutive customers and followed each departure to completion. The resource probe tracked the off-screen portrait separately from the seated model used in dye and cut. The exit geometry totals use a conservative six-plane triangle test, repeated from adjacent positions and compared with views into each shop.

The held-box pose was checked with the watcher on opposite sides of the player after a real pickup and again after walking out. The earlier missing-box defect is distinct. Both beach profiles built the castle in turn. The collision check compared ordinary movement through the exact same patch in the same scene. The existing Toy Store train spacing, large town batches, darts watcher’s seated pose (R20 B02), and ghost vote wording (R26 B04) remain in the earlier reports. Existing Calendar, dress-up, moved sofa, shared feeding and photo-archive cases appear in the recheck tables.

The six-profile team reported 0 captured console errors or warnings.

## Lag and geometry

Browser `requestAnimationFrame` intervals were counted for at least 5 seconds at each spot. The software renderer was SwiftShader at device-pixel ratio 1. Several browser passes overlapped, including the six-player route. These measurements describe the shared SwiftShader machine. The lowest samples include windows with very few software-rendered frames. Frame rates on physical devices require separate measurements. Frame totals below are medians from `renderer.info`. Textures are loaded resources.

| Scene | Profile | FPS | Seconds | Frames | Triangles | Draws | Textures | Screenshot |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Park Apartments floor 3 | PC | 47.84 | 5.02 | 240 | 4,980 | 101 | 43 | [View](round-28/pc-perf-r28-apartments-3-pc.jpg) |
| Velvet Room | PC | 49.04 | 5.02 | 246 | 45,298 | 330 | 52 | [View](round-28/pc-perf-r28-velvet-pc.jpg) |
| Vet Clinic floor 2 | PC | 50.43 | 5.02 | 253 | 17,656 | 46 | 59 | [View](round-28/pc-perf-r28-vet-pc.jpg) |
| Pet Shop floor 2 | PC | 55.02 | 5.02 | 276 | 65,924 | 61 | 59 | [View](round-28/pc-perf-r28-petshop-2-pc.jpg) |
| Pet Shop floor 3 | PC | 54.22 | 5.02 | 272 | 42,096 | 17 | 60 | [View](round-28/pc-perf-r28-petshop-3-pc.jpg) |
| Home floor 2 | PC | 52.23 | 5.02 | 262 | 3,448 | 12 | 30 | [View](round-28/pc-perf-r28-home-2-pc.jpg) |
| Home floor 6 | PC | 52.82 | 5.02 | 265 | 2,788 | 11 | 34 | [View](round-28/pc-perf-r28-home-6-pc.jpg) |
| History classroom | PC | 57.41 | 5.02 | 288 | 3,726 | 18 | 70 | [View](round-28/pc-perf-r28-history-pc.jpg) |
| Photographer · school flag | PC | 0.59 | 6.78 | 4 | 271,451 | 111 | 34 | [View](round-28/pc-perf-r28-photo-school-flag-pc.jpg) |
| Photographer · pond pond | PC | 0.46 | 8.73 | 4 | 338,437 | 190 | 37 | [View](round-28/pc-perf-r28-photo-pond-pond-pc.jpg) |
| Photographer · corner hedge | PC | 0.52 | 5.80 | 3 | 467,141 | 294 | 43 | [View](round-28/pc-perf-r28-photo-corner-hedge-pc.jpg) |
| Photographer · park stage | PC | 0.67 | 7.42 | 5 | 447,000 | 299 | 54 | [View](round-28/pc-perf-r28-photo-park-stage-pc.jpg) |
| Clothes · exit | PC | 1.12 | 5.37 | 6 | 3,272 | 15 | 29 | [View](round-28/pc-perf-r28-geometry-clothes-0-pc.jpg) |
| Clothes · facing in | PC | 1.88 | 5.32 | 10 | 6,862 | 51 | 30 | [View](round-28/pc-perf-r28-geometry-clothes-2-pc.jpg) |
| Salon · exit | PC | 0.93 | 5.38 | 5 | 4,532 | 15 | 32 | [View](round-28/pc-perf-r28-geometry-salon-0-pc.jpg) |
| Salon · facing in | PC | 1.36 | 5.13 | 7 | 5,278 | 17 | 33 | [View](round-28/pc-perf-r28-geometry-salon-2-pc.jpg) |
| Toys · exit | PC | 1.29 | 5.43 | 7 | 16,704 | 15 | 34 | [View](round-28/pc-perf-r28-geometry-toys-0-pc.jpg) |
| Toys · facing in | PC | 1.28 | 5.47 | 7 | 28,292 | 100 | 38 | [View](round-28/pc-perf-r28-geometry-toys-2-pc.jpg) |
| Park Apartments floor 3 | iPad | 58.21 | 5.02 | 292 | 4,942 | 97 | 40 | [View](round-28/ipad-perf-r28-apartments-3-ipad.jpg) |
| Velvet Room | iPad | 58.61 | 5.02 | 294 | 41,242 | 261 | 47 | [View](round-28/ipad-perf-r28-velvet-ipad.jpg) |
| Vet Clinic floor 2 | iPad | 52.83 | 5.02 | 265 | 17,644 | 45 | 53 | [View](round-28/ipad-perf-r28-vet-ipad.jpg) |
| Pet Shop floor 2 | iPad | 47.64 | 5.02 | 239 | 65,924 | 61 | 53 | [View](round-28/ipad-perf-r28-petshop-2-ipad.jpg) |
| Pet Shop floor 3 | iPad | 51.43 | 5.02 | 258 | 41,704 | 15 | 54 | [View](round-28/ipad-perf-r28-petshop-3-ipad.jpg) |
| Home floor 2 | iPad | 47.24 | 5.02 | 237 | 3,424 | 10 | 32 | [View](round-28/ipad-perf-r28-home-2-ipad.jpg) |
| Home floor 6 | iPad | 46.05 | 5.02 | 231 | 2,776 | 10 | 36 | [View](round-28/ipad-perf-r28-home-6-ipad.jpg) |
| History classroom | iPad | 52.83 | 5.02 | 265 | 3,702 | 16 | 63 | [View](round-28/ipad-perf-r28-history-ipad.jpg) |
| Photographer · live booking 1 | iPad | 0.33 | 9.10 | 3 | 219,505 | 105 | 36 | [View](round-28/ipad-perf-r28-photo-viewfinder-1-ipad.jpg) |
| Photographer · live booking 2 | iPad | 0.68 | 5.92 | 4 | 292,379 | 177 | 39 | [View](round-28/ipad-perf-r28-photo-viewfinder-2-ipad.jpg) |
| Photographer · school flag | iPhone | 0.69 | 7.28 | 5 | 282,337 | 117 | 36 | [View](round-28/iphone-perf-r28-photo-school-flag-iphone.jpg) |
| Photographer · pond pond | iPhone | 0.65 | 7.72 | 5 | 357,733 | 197 | 39 | [View](round-28/iphone-perf-r28-photo-pond-pond-iphone.jpg) |
| Photographer · corner hedge | iPhone | 0.53 | 5.70 | 3 | 470,703 | 317 | 44 | [View](round-28/iphone-perf-r28-photo-corner-hedge-iphone.jpg) |
| Photographer · park stage | iPhone | 0.34 | 8.82 | 3 | 464,558 | 259 | 54 | [View](round-28/iphone-perf-r28-photo-park-stage-iphone.jpg) |
| Pet yard splash tub | PC | 0.26 | 7.62 | 2 | 266,479 | 100 | 31 | [View](round-28/pc-perf-r28-pet-yard.jpg) |
| Farm stables yard | iPad | 0.29 | 10.20 | 3 | 324,253 | 448 | 29 | [View](round-28/ipad-perf-r28-stable-yard.jpg) |
| Friends Lane guest room | iPhone | 3.22 | 5.28 | 17 | 3,222 | 7 | 42 | [View](round-28/iphone-perf-r28-friends-home.jpg) |
| Market interior | iPad | 1.06 | 6.63 | 7 | 35,244 | 63 | 31 | [View](round-28/ipad-perf-r28-market-entry.jpg) |
| Market Street · frontage | iPad | 0.19 | 5.17 | 1 | 400,917 | 230 | 39 | [View](round-28/ipad-perf-r28-market-street-0.jpg) |
| Market Street · pavement | iPad | 0.29 | 10.22 | 3 | 348,132 | 237 | 51 | [View](round-28/ipad-perf-r28-market-street-2.jpg) |
| Clothes Shop fitting room | iPhone | 4.47 | 5.15 | 23 | 5,536 | 52 | 73 | [View](round-28/iphone-perf-r28-clothes-fitting.jpg) |
| Salon watcher · first customer | iPad | 23.83 | 5.75 | 137 | 9,220 | 72 | 89 | [View](round-28/ipad-perf-r28-salon-watcher-0.jpg) |
| Salon watcher · second customer | iPad | 6.18 | 5.02 | 31 | 8,632 | 63 | 89 | [View](round-28/ipad-perf-r28-salon-watcher-1.jpg) |
| Toy Store train | PC | 0.80 | 6.22 | 5 | 18,242 | 50 | 34 | [View](round-28/pc-perf-r28-toy-area-0.jpg) |
| Toy Store castle display | PC | 1.33 | 6.03 | 8 | 17,318 | 28 | 34 | [View](round-28/pc-perf-r28-toy-area-3.jpg) |
| Beach sandcastle | iPad | 0.90 | 5.57 | 5 | 39,086 | 68 | 33 | [View](round-28/ipad-perf-r28-beach-castle.jpg) |
| Toy Store exterior / woods approach | PC | 0.07 | 13.87 | 1 | 688,804 | 462 | 59 | [View](round-28/pc-perf-r28-toy-hill.jpg) |
| Friends Lane guest room upstairs · PC | PC | 60.00 | 5.02 | 301 | 2,800 | 12 | 38 | [View](round-28/pc-perf-r28-guest-upstairs-pc.jpg) |
| Friends Lane guest room upstairs · iPad | iPad | 60.00 | 5.02 | 301 | 2,776 | 10 | 38 | [View](round-28/ipad-perf-r28-guest-upstairs-ipad.jpg) |
| Farm trough | iPad | 0.80 | 5.02 | 4 | 163,301 | 147 | 29 | [View](round-28/ipad-perf-r28-farm-proof-cow.jpg) |
| Farm hen pen | iPad | 0.98 | 5.10 | 5 | 134,101 | 71 | 29 | [View](round-28/ipad-perf-r28-farm-proof-chicken.jpg) |
| Home catalog | PC | 1.41 | 5.67 | 8 | 2,622 | 43 | 31 | [View](round-28/pc-perf-home-thumbs-open.jpg) |
| Designer client 1 · empty | PC | 2.58 | 5.43 | 14 | 1,118 | 18 | 31 | [View](round-28/pc-perf-design-1-empty.jpg) |
| Designer client 1 · filled | PC | 1.58 | 5.05 | 8 | 2,182 | 55 | 32 | [View](round-28/pc-perf-design-1-filled.jpg) |
| Designer client 2 · empty | PC | 1.35 | 5.18 | 7 | 1,118 | 18 | 64 | [View](round-28/pc-perf-design-2-empty.jpg) |
| Designer client 2 · filled | PC | 1.57 | 5.08 | 8 | 1,026 | 19 | 64 | [View](round-28/pc-perf-design-2-filled.jpg) |

The highest triangle sample was **Toy Store exterior / woods approach** with **688,804 triangles** and **462 draws**. Its largest single submission was buildSky, distant hills and trees · baked mesh outline at **25,670 triangles**. The camera frustum contained about **298,106 triangles** on shadow casters and **17** transparent or glow meshes, with 1 HemisphereLight, 1 DirectionalLight shadow. The frustum counts describe geometry and effects in view. Individual light timings would need a separate GPU profile.

The round 27 hotspot repeats were **266,479** triangles at the splash tub on PC and **324,253** in the stable yard on iPad. Round 27 recorded **272,895** and **327,019**. Both current frames submitted two 25,670-triangle `buildSky` batches. In the stable yard the far sheep each also submitted 11,460 triangles for the solid mesh, with separate outline draws.

**Geometry candidates**

- **Pet yard splash tub and stables.** Keep nearby gear, pets and horses. Group distant trees and farm objects into smaller cullable chunks and use fewer round segments on miniature hardware. Preserve silhouettes. The round 27 reference frames were about 272k and 327k triangles respectively. The table shows fresh cuts with their own lens and actor counts.
- **Market, Salon, Clothes Shop and Toy Store.** Keep signs, counters and the visible outlines. Split back-shelf and display groups so their bounds can be tested independently. Remove faces where built-ins meet walls. Use fewer sides on tiny toy wheels or jar caps when viewed from ordinary standing distance.
- **Photographer.** Keep people, pets and the foreground props. Break wide town meshes into smaller sections. Distant trees and hill silhouettes can use fewer subdivisions. Nameplate or other overlay batches should leave the main camera when they are hidden.

**Ten largest submitted meshes at each sample**

Each ranking is a single main-camera frame adjacent to the timing window, ordered by submitted triangles. The table shows every submission when the frame has fewer than ten. It excludes shadow-camera draws and includes instanced submissions. Home upper-floor samples retain the 40 m floor offset. A copy count compares the submitted vertex-array shape, triangle count and face side, so it includes matching visible instances and independently built matching parts. Colour variants can share a shape. Unnamed baked meshes are identified by their builder and batch. Their sizes and centres distinguish rows with the same label. Baked meshes often store vertices offset from the object's origin, so the position column is the mesh origin, and some batches share it.

<details>
<summary>Park Apartments floor 3 · 4,980 triangles in the ranked frame</summary>

View `apt3 (5.00, 1.40)` at 21:20. Sources include `js/02-world.js buildAptFloor`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 60 triangles on visible shadow casters. Largest estimated groups were apt3 (4,920 triangles), player body (60 triangles). [Screenshot](round-28/pc-perf-r28-apartments-3-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | -0.17, 1.10, 2.10 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | -1.58, 1.10, -2.10 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | -4.67, 1.10, 2.10 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | -6.08, 1.10, -2.10 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | -0.17, 1.10, 2.10 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | -1.58, 1.10, -2.10 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | -4.67, 1.10, 2.10 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | -6.08, 1.10, -2.10 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildAptFloor, batch 0 · Sphere | 0.44 × 0.44 × 0.44 | 2.50, 2.80, 0.00 | 168 | 3 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildAptFloor, batch 0 · Sphere | 0.44 × 0.44 × 0.44 | -2.00, 2.80, 0.00 | 168 | 3 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Velvet Room · 45,298 triangles in the ranked frame</summary>

View `mafia (-0.90, 2.70)` at 21:20. Sources include `js/09-mainloop.js buildMafia`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. The frustum estimate included 8 glow or transparent meshes and 13,312 triangles on visible shadow casters. Largest estimated groups were mafia (37,936 triangles), mafia items (7,290 triangles), player body (72 triangles). [Screenshot](round-28/pc-perf-r28-velvet-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 0.00, 0.00, 0.00 | 11,404 | 1 | 11,404 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 0.00, 0.00, 0.00 | 8,988 | 1 | 8,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMafia, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | -4.80, 1.26, -2.12 | 2,048 | 1 | 2,048 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildMafia, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | -4.60, 0.00, -2.10 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | buildMafia, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | -4.60, 0.00, -2.10 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 3.15, 1.10, -2.55 | 620 | 1 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildMafia, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | -3.60, 0.00, -3.58 | 432 | 1 | 432 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildMafia, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | -4.79, 1.72, -0.10 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | buildMafia, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | -4.79, 1.72, -0.10 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildMafia, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | -1.60, 1.72, -3.79 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Vet Clinic floor 2 · 17,656 triangles in the ranked frame</summary>

View `vet (-2.90, 40.00)` at 13:08. Sources include `js/02-world.js buildVet`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 9,692 triangles on visible shadow casters. Largest estimated groups were vet (9,128 triangles), Group (8,468 triangles), player body (60 triangles). [Screenshot](round-28/pc-perf-r28-vet-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet, batch 0 · baked mesh | 9.45 × 2.88 × 7.78 | 0.00, 0.00, 40.00 | 4,472 | 1 | 4,472 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildVet, batch 0 · baked mesh outline | 9.49 × 2.90 × 7.80 | 0.00, 0.00, 40.00 | 2,744 | 1 | 2,744 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | Vet nurse Leo / buildActors · baked mesh | 0.44 × 0.53 × 0.32 | -1.00, 0.00, 38.50 | 1,580 | 1 | 1,580 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Vet nurse Leo / buildActors · baked mesh | 0.66 × 0.63 × 0.60 | -1.00, 1.21, 38.50 | 1,276 | 1 | 1,276 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Vet nurse Leo / buildActors · baked mesh outline | 0.72 × 0.69 × 0.65 | -1.00, 1.21, 38.50 | 1,180 | 1 | 1,180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Dr. Tomas / buildActors · baked mesh | 0.44 × 0.53 × 0.32 | 4.90, 0.00, 40.50 | 1,040 | 1 | 1,040 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildVet, batch 0 · baked mesh | 17.20 × 6.54 × 8.60 | 0.00, 0.00, 40.00 | 956 | 1 | 956 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Dr. Tomas / buildActors · baked mesh outline | 0.39 × 0.40 × 0.19 | 4.90, 0.00, 40.50 | 724 | 1 | 724 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Vet nurse Leo / buildActors · baked mesh outline | 0.38 × 0.40 × 0.19 | -1.00, 0.00, 38.50 | 712 | 1 | 712 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildVet, batch 0 · baked mesh outline | 15.29 × 5.93 × 8.07 | 0.00, 0.00, 40.00 | 492 | 1 | 492 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Pet Shop floor 2 · 65,924 triangles in the ranked frame</summary>

View `pets (-5.96, -0.24)` at 12:10. Sources include `js/02-world.js buildPetShop`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 28,884 triangles on visible shadow casters. Largest estimated groups were pets (41,664 triangles), Group (24,060 triangles), player body (200 triangles). [Screenshot](round-28/pc-perf-r28-petshop-2-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 0.00, -0.08, 0.00 | 23,916 | 1 | 23,916 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 0.00, -0.08, 0.00 | 9,956 | 1 | 9,956 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 0.00, 0.00, 0.00 | 4,610 | 1 | 4,610 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 0.00, 0.00, 0.00 | 2,862 | 1 | 2,862 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.38, 3.94, -2.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.55, 4.08, -3.05 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.41, 4.09, -3.16 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.66, 3.53, -3.13 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.65, 3.38, -3.12 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.42, 3.53, -3.29 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Pet Shop floor 3 · 42,096 triangles in the ranked frame</summary>

View `pets (5.96, -0.24)` at 12:16. Sources include `js/02-world.js buildPetShop`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 28,882 triangles on visible shadow casters. Largest estimated groups were pets (41,504 triangles), Group (392 triangles), player body (200 triangles). [Screenshot](round-28/pc-perf-r28-petshop-3-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 0.00, -0.08, 0.00 | 23,916 | 1 | 23,916 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 0.00, -0.08, 0.00 | 9,956 | 1 | 9,956 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 0.00, 0.00, 0.00 | 4,610 | 1 | 4,610 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 0.00, 0.00, 0.00 | 2,862 | 1 | 2,862 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | seal / buildActors · Sphere outline | 0.26 × 0.26 × 0.26 | 1.52, 6.94, -3.39 | 196 | 1 | 196 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | seal / buildActors · Sphere | 0.24 × 0.24 × 0.23 | 1.52, 6.94, -3.39 | 196 | 1 | 196 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPetShop, batch 1 · baked mesh | 12.23 × 7.84 × 9.86 | 0.00, 0.00, 0.00 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 6.07, 7.91, -0.34 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 5.85, 7.91, -0.34 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 5.81, 8.06, -0.33 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Home floor 2 · 3,448 triangles in the ranked frame</summary>

View `home (-3.40, 40.00)` at 12:08. Sources include `js/02-world.js houseFloors`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 72 triangles on visible shadow casters. Largest estimated groups were home (3,376 triangles), player body (72 triangles). [Screenshot](round-28/pc-perf-r28-home-2-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | houseFloors, batch 6 · baked mesh | 17.84 × 9.10 × 10.08 | 0.00, 0.00, 40.00 | 1,704 | 1 | 1,704 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | houseFloors, batch 6 · baked mesh outline | 16.29 × 7.40 × 10.10 | 0.00, 0.00, 40.00 | 1,248 | 1 | 1,248 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | houseFloors, batch 6 · baked mesh | 18.20 × 9.60 × 10.60 | 0.00, 0.00, 40.00 | 300 | 1 | 300 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | houseFloors, batch 6 · baked mesh | 12.06 × 1.30 × 10.06 | 0.00, 0.00, 40.00 | 120 | 1 | 120 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | -3.31, 1.45, 40.10 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -3.31, 1.48, 39.87 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -3.55, 1.32, 40.27 | 12 | 2 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -3.55, 1.34, 39.73 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | -3.53, 1.33, 40.00 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | -3.53, 1.54, 40.01 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Home floor 6 · 2,788 triangles in the ranked frame</summary>

View `home (-3.40, 200.00)` at 12:11. Sources include `js/02-world.js houseFloors`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 60 triangles on visible shadow casters. Largest estimated groups were home (2,728 triangles), player body (60 triangles). [Screenshot](round-28/pc-perf-r28-home-6-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | houseFloors, batch 6 · baked mesh | 17.84 × 6.54 × 10.08 | 0.00, 0.00, 200.00 | 1,416 | 1 | 1,416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | houseFloors, batch 6 · baked mesh outline | 16.29 × 5.93 × 10.10 | 0.00, 0.00, 200.00 | 1,008 | 1 | 1,008 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | houseFloors, batch 6 · baked mesh | 18.20 × 6.40 × 10.60 | 0.00, 0.00, 200.00 | 180 | 1 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | houseFloors, batch 6 · baked mesh | 12.06 × 1.30 × 10.06 | 0.00, 0.00, 200.00 | 120 | 1 | 120 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | -3.31, 1.45, 200.10 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -3.31, 1.48, 199.87 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -3.55, 1.34, 199.74 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | -3.53, 1.33, 200.01 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | -3.53, 1.54, 200.01 | 12 | 1 | 12 | Already low polygon. |
| 10 | houseFloors, batch 6 · Plane | 12.00 × 10.00 × 0.00 | 0.00, 0.00, 200.00 | 2 | 1 | 2 | Already low polygon. |

</details>

<details>
<summary>History classroom · 3,726 triangles in the ranked frame</summary>

View `cl_history (0.00, 3.40)` at 12:07. Sources include `js/02-world.js buildClassrooms`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 1,662 triangles on visible shadow casters. Largest estimated groups were cl_history (3,654 triangles), player body (72 triangles). [Screenshot](round-28/pc-perf-r28-history-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClassrooms, batch 1 · baked mesh | 8.58 × 2.70 × 8.30 | 0.00, 0.00, 0.00 | 1,590 | 1 | 1,590 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClassrooms, batch 1 · baked mesh outline | 8.62 × 2.76 × 8.34 | 0.00, 0.00, 0.00 | 1,134 | 1 | 1,134 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClassrooms, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClassrooms, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildClassrooms, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildClassrooms, batch 0 · baked mesh | 0.10 × 1.30 × 4.80 | 0.00, 0.00, 0.00 | 24 | 1 | 24 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 0.09, 1.45, 3.31 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -0.14, 1.48, 3.31 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 0.27, 1.33, 3.55 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -0.27, 1.33, 3.55 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Photographer · school flag · 271,451 triangles in the ranked frame</summary>

View `city (-23.04, -51.91)` at 12:06. Sources include `js/09-mainloop.js ptGroup and js/02-world.js buildCity`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 99,191 triangles on visible shadow casters. Largest estimated groups were city (183,829 triangles), hills and far trees (52,852 triangles), farm static (22,794 triangles). [Screenshot](round-28/pc-perf-r28-photo-school-flag-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 0.00, 0.00, 0.00 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 0.00, 0.00, 0.00 | 9,438 | 1 | 9,438 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 42.74 × 8.77 × 29.21 | 0.00, 0.00, 0.00 | 8,976 | 1 | 8,976 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 0.00, 0.00, 0.00 | 8,946 | 1 | 8,946 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 42.74 × 10.53 × 42.43 | 0.00, 0.00, 0.00 | 8,852 | 1 | 8,852 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Photographer · pond pond · 338,437 triangles in the ranked frame</summary>

View `city (36.20, -29.90)` at 12:23. Sources include `js/09-mainloop.js ptGroup and js/02-world.js buildCity`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 144,377 triangles on visible shadow casters. Largest estimated groups were city (236,533 triangles), hills and far trees (54,700 triangles), farm static (22,794 triangles). [Screenshot](round-28/pc-perf-r28-photo-pond-pond-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 0.00, 0.00, 0.00 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 0.00, 0.00, 0.00 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 0.00, 0.00, 0.00 | 9,512 | 1 | 9,512 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 0.00, 0.00, 0.00 | 9,438 | 1 | 9,438 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 33.27 × 11.94 × 33.72 | 0.00, 0.00, 0.00 | 9,300 | 1 | 9,300 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Photographer · corner hedge · 467,141 triangles in the ranked frame</summary>

View `city (-19.12, -2.67)` at 12:39. Sources include `js/09-mainloop.js ptGroup and js/02-world.js buildCity`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 204,119 triangles on visible shadow casters. Largest estimated groups were city (345,711 triangles), hills and far trees (55,540 triangles), farm static (28,730 triangles). [Screenshot](round-28/pc-perf-r28-photo-corner-hedge-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 0.00, 0.00, 0.00 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 0.00, 0.00, 0.00 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 0.00, 0.00, 0.00 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 0.00, 0.00, 0.00 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 0.00, 0.00, 0.00 | 9,512 | 1 | 9,512 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Photographer · park stage · 447,000 triangles in the ranked frame</summary>

View `city (-30.20, 19.40)` at 12:56. Sources include `js/09-mainloop.js ptGroup and js/02-world.js buildCity`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 1 glow or transparent meshes and 185,803 triangles on visible shadow casters. Largest estimated groups were city (350,739 triangles), hills and far trees (51,340 triangles), farm static (28,376 triangles). [Screenshot](round-28/pc-perf-r28-photo-park-stage-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 0.00, 0.00, 0.00 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 0.00, 0.00, 0.00 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 0.00, 0.00, 0.00 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 0.00, 0.00, 0.00 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 0.00, 0.00, 0.00 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 0.00, 0.00, 0.00 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Clothes · exit · 3,272 triangles in the ranked frame</summary>

View `clothes (0.00, 3.55)` at 12:05. Sources include `js/02-world.js buildClothesShop`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 656 triangles on visible shadow casters. Largest estimated groups were clothes (3,072 triangles), player body (200 triangles). [Screenshot](round-28/pc-perf-r28-geometry-clothes-0-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClothesShop, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 1,376 | 1 | 1,376 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClothesShop, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClothesShop, batch 1 · baked mesh | 12.51 × 2.20 × 5.26 | 0.00, 0.00, 0.00 | 456 | 1 | 456 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClothesShop, batch 1 · baked mesh outline | 12.45 × 2.26 × 5.30 | 0.00, 0.00, 0.00 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | -0.11, 1.33, 3.64 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 0.11, 1.33, 3.64 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 0.15, 1.48, 3.63 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | -0.08, 1.45, 3.63 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 0.01, 1.54, 3.42 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -0.27, 1.33, 3.40 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Clothes · facing in · 6,862 triangles in the ranked frame</summary>

View `clothes (0.00, 3.55)` at 12:05. Sources include `js/02-world.js buildClothesShop`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 2,256 triangles on visible shadow casters. Largest estimated groups were Group (3,550 triangles), clothes (3,240 triangles), player body (72 triangles). [Screenshot](round-28/pc-perf-r28-geometry-clothes-2-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClothesShop, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 1,376 | 1 | 1,376 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClothesShop, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | Ms. Stitch / buildActors · baked mesh | 0.62 × 0.73 × 0.55 | 3.60, 1.10, 1.25 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClothesShop, batch 1 · baked mesh | 12.51 × 2.20 × 5.26 | 0.00, 0.00, 0.00 | 456 | 1 | 456 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildClothesShop, batch 1 · baked mesh outline | 12.45 × 2.26 × 5.30 | 0.00, 0.00, 0.00 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildClothesShop scene group · baked mesh | 0.62 × 0.73 × 0.54 | -5.40, 1.26, -0.85 | 408 | 1 | 408 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildClothesShop scene group · baked mesh outline | 0.68 × 0.63 × 0.77 | 1.50, 1.20, 3.20 | 324 | 1 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Ms. Stitch / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 3.60, 1.10, 1.25 | 312 | 2 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildClothesShop scene group · baked mesh outline | 0.68 × 0.79 × 0.59 | -5.40, 1.26, -0.85 | 312 | 2 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildClothesShop scene group · baked mesh | 0.58 × 0.35 × 0.72 | 3.20, 1.16, 0.90 | 256 | 1 | 256 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Salon · exit · 4,532 triangles in the ranked frame</summary>

View `salon (0.00, 3.50)` at 12:05. Sources include `js/02-world.js buildSalon`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 2,064 triangles on visible shadow casters. Largest estimated groups were salon (4,396 triangles), player body (136 triangles). [Screenshot](round-28/pc-perf-r28-geometry-salon-0-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSalon, batch 1 · baked mesh | 10.87 × 2.18 × 8.06 | 0.00, 0.00, 0.00 | 1,928 | 1 | 1,928 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildSalon, batch 1 · baked mesh outline | 10.90 × 2.29 × 8.09 | 0.00, 0.00, 0.00 | 1,712 | 1 | 1,712 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildSalon, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildSalon, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 0.10, 1.33, 3.59 | 64 | 1 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildSalon, batch 0 · baked mesh | 12.06 × 1.30 × 4.30 | 0.00, 0.00, 0.00 | 24 | 1 | 24 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 0.12, 1.49, 3.58 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | -0.10, 1.45, 3.58 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | -0.02, 1.54, 3.37 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 0.26, 1.34, 3.35 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Salon · facing in · 5,278 triangles in the ranked frame</summary>

View `salon (0.00, 3.50)` at 12:05. Sources include `js/02-world.js buildSalon`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 2,640 triangles on visible shadow casters. Largest estimated groups were salon (5,206 triangles), player body (72 triangles). [Screenshot](round-28/pc-perf-r28-geometry-salon-2-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSalon, batch 1 · baked mesh | 10.87 × 2.18 × 8.06 | 0.00, 0.00, 0.00 | 1,928 | 1 | 1,928 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildSalon, batch 1 · baked mesh outline | 10.90 × 2.29 × 8.09 | 0.00, 0.00, 0.00 | 1,712 | 1 | 1,712 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildSalon, batch 1 · baked mesh | 5.79 × 0.09 × 0.09 | 0.00, 0.00, 0.00 | 640 | 1 | 640 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildSalon, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildSalon, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildSalon, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildSalon, batch 0 · baked mesh | 12.06 × 1.30 × 4.30 | 0.00, 0.00, 0.00 | 24 | 1 | 24 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -0.18, 1.47, 3.49 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 0.03, 1.45, 3.39 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 0.30, 1.34, 3.53 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Toys · exit · 16,640 triangles in the ranked frame</summary>

View `toys (0.00, 3.45)` at 12:05. Sources include `js/02-world.js buildToyStore`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 9,970 triangles on visible shadow casters. Largest estimated groups were toys (16,504 triangles), player body (136 triangles). [Screenshot](round-28/pc-perf-r28-geometry-toys-0-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 0.00, 0.00, 0.00 | 9,834 | 1 | 9,834 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 0.00, 0.00, 0.00 | 6,274 | 1 | 6,274 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildToyStore, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildToyStore, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 0.00, 0.00, 0.00 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 0.11, 1.33, 3.54 | 64 | 1 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 0.13, 1.48, 3.54 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | -0.10, 1.45, 3.54 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | -0.01, 1.54, 3.32 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 0.27, 1.34, 3.30 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -0.27, 1.32, 3.30 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Toys · facing in · 28,292 triangles in the ranked frame</summary>

View `toys (0.00, 3.45)` at 12:05. Sources include `js/02-world.js buildToyStore`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 12,990 triangles on visible shadow casters. Largest estimated groups were toys (22,654 triangles), Group (5,566 triangles), player body (72 triangles). [Screenshot](round-28/pc-perf-r28-geometry-toys-2-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 0.00, 0.00, 0.00 | 9,834 | 1 | 9,834 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 0.00, 0.00, 0.00 | 6,274 | 1 | 6,274 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildToyStore scene group · baked mesh | 0.66 × 0.63 × 0.60 | -1.31, 0.99, -0.38 | 1,276 | 1 | 1,276 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildToyStore scene group · baked mesh outline | 0.72 × 0.69 × 0.65 | -1.31, 0.99, -0.38 | 1,180 | 1 | 1,180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Mr. Toby / buildActors · baked mesh | 0.68 × 0.51 × 0.56 | -4.60, 1.10, 0.20 | 716 | 1 | 716 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Mr. Toby / buildActors · baked mesh outline | 0.74 × 0.57 × 0.61 | -4.60, 1.10, 0.20 | 620 | 1 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | capsule / clawAdd · baked mesh | 0.19 × 0.26 × 0.19 | -5.57, 1.10, -1.55 | 400 | 2 | 400 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | capsule / clawAdd · baked mesh | 0.19 × 0.26 × 0.19 | -5.34, 1.10, -1.74 | 400 | 2 | 400 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | -5.40, 1.10, -1.43 | 392 | 11 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 10 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | -5.21, 1.10, -1.46 | 392 | 11 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |

</details>

<details>
<summary>Park Apartments floor 3 · 4,942 triangles in the ranked frame</summary>

View `apt3 (5.00, 1.40)` at 21:20. Sources include `js/02-world.js buildAptFloor`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 48 triangles on visible shadow casters. Largest estimated groups were apt3 (4,894 triangles), player body (48 triangles). [Screenshot](round-28/ipad-perf-r28-apartments-3-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | -0.17, 1.10, 2.10 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | -1.58, 1.10, -2.10 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | -4.67, 1.10, 2.10 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | -6.08, 1.10, -2.10 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | -0.17, 1.10, 2.10 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | -1.58, 1.10, -2.10 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | -4.67, 1.10, 2.10 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | -6.08, 1.10, -2.10 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildAptFloor, batch 0 · Sphere | 0.44 × 0.44 × 0.44 | 2.50, 2.80, 0.00 | 168 | 3 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildAptFloor, batch 0 · Sphere | 0.44 × 0.44 × 0.44 | -2.00, 2.80, 0.00 | 168 | 3 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Velvet Room · 41,242 triangles in the ranked frame</summary>

View `mafia (-0.90, 2.70)` at 21:20. Sources include `js/09-mainloop.js buildMafia`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. The frustum estimate included 6 glow or transparent meshes and 12,560 triangles on visible shadow casters. Largest estimated groups were mafia (35,728 triangles), mafia items (5,466 triangles), player body (48 triangles). [Screenshot](round-28/ipad-perf-r28-velvet-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 0.00, 0.00, 0.00 | 11,404 | 1 | 11,404 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 0.00, 0.00, 0.00 | 8,988 | 1 | 8,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMafia, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | -4.80, 1.26, -2.12 | 2,048 | 1 | 2,048 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildMafia, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | -4.60, 0.00, -2.10 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | buildMafia, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | -4.60, 0.00, -2.10 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | buildMafia, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | -3.60, 0.00, -3.58 | 432 | 1 | 432 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildMafia, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | -4.79, 1.72, -0.10 | 400 | 3 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | buildMafia, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | -4.79, 1.72, -0.10 | 400 | 3 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | buildMafia, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | -1.60, 1.72, -3.79 | 400 | 3 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildMafia, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | -1.60, 1.72, -3.79 | 400 | 3 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Vet Clinic floor 2 · 17,644 triangles in the ranked frame</summary>

View `vet (-2.90, 40.00)` at 13:08. Sources include `js/02-world.js buildVet`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 9,680 triangles on visible shadow casters. Largest estimated groups were vet (9,128 triangles), Group (8,468 triangles), player body (48 triangles). [Screenshot](round-28/ipad-perf-r28-vet-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet, batch 0 · baked mesh | 9.45 × 2.88 × 7.78 | 0.00, 0.00, 40.00 | 4,472 | 1 | 4,472 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildVet, batch 0 · baked mesh outline | 9.49 × 2.90 × 7.80 | 0.00, 0.00, 40.00 | 2,744 | 1 | 2,744 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | Vet nurse Leo / buildActors · baked mesh | 0.44 × 0.53 × 0.32 | -1.00, 0.00, 38.50 | 1,580 | 1 | 1,580 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Vet nurse Leo / buildActors · baked mesh | 0.66 × 0.63 × 0.60 | -1.00, 1.21, 38.50 | 1,276 | 1 | 1,276 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Vet nurse Leo / buildActors · baked mesh outline | 0.72 × 0.69 × 0.65 | -1.00, 1.21, 38.50 | 1,180 | 1 | 1,180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Dr. Tomas / buildActors · baked mesh | 0.44 × 0.53 × 0.32 | 4.90, 0.00, 40.50 | 1,040 | 1 | 1,040 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildVet, batch 0 · baked mesh | 17.20 × 6.54 × 8.60 | 0.00, 0.00, 40.00 | 956 | 1 | 956 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Dr. Tomas / buildActors · baked mesh outline | 0.39 × 0.40 × 0.19 | 4.90, 0.00, 40.50 | 724 | 1 | 724 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Vet nurse Leo / buildActors · baked mesh outline | 0.38 × 0.40 × 0.19 | -1.00, 0.00, 38.50 | 712 | 1 | 712 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildVet, batch 0 · baked mesh outline | 15.29 × 5.93 × 8.07 | 0.00, 0.00, 40.00 | 492 | 1 | 492 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Pet Shop floor 2 · 65,924 triangles in the ranked frame</summary>

View `pets (-5.96, -0.16)` at 12:11. Sources include `js/02-world.js buildPetShop`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 28,884 triangles on visible shadow casters. Largest estimated groups were pets (41,664 triangles), Group (24,060 triangles), player body (200 triangles). [Screenshot](round-28/ipad-perf-r28-petshop-2-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 0.00, -0.08, 0.00 | 23,916 | 1 | 23,916 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 0.00, -0.08, 0.00 | 9,956 | 1 | 9,956 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 0.00, 0.00, 0.00 | 4,610 | 1 | 4,610 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 0.00, 0.00, 0.00 | 2,862 | 1 | 2,862 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.38, 3.94, -2.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.53, 4.09, -3.08 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.37, 4.08, -3.16 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.66, 3.53, -3.13 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.65, 3.38, -3.12 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.42, 3.53, -3.29 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Pet Shop floor 3 · 41,704 triangles in the ranked frame</summary>

View `pets (5.96, -0.18)` at 12:22. Sources include `js/02-world.js buildPetShop`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 28,882 triangles on visible shadow casters. Largest estimated groups were pets (41,504 triangles), player body (200 triangles). [Screenshot](round-28/ipad-perf-r28-petshop-3-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 0.00, -0.08, 0.00 | 23,916 | 1 | 23,916 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 0.00, -0.08, 0.00 | 9,956 | 1 | 9,956 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 0.00, 0.00, 0.00 | 4,610 | 1 | 4,610 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 0.00, 0.00, 0.00 | 2,862 | 1 | 2,862 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | buildPetShop, batch 1 · baked mesh | 12.23 × 7.84 × 9.86 | 0.00, 0.00, 0.00 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 6.07, 7.88, -0.27 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 5.85, 7.88, -0.27 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 5.81, 8.02, -0.26 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 6.04, 8.00, -0.26 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 5.95, 8.09, -0.05 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Home floor 2 · 3,424 triangles in the ranked frame</summary>

View `home (-3.40, 40.00)` at 12:07. Sources include `js/02-world.js houseFloors`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 48 triangles on visible shadow casters. Largest estimated groups were home (3,376 triangles), player body (48 triangles). [Screenshot](round-28/ipad-perf-r28-home-2-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | houseFloors, batch 6 · baked mesh | 17.84 × 9.10 × 10.08 | 0.00, 0.00, 40.00 | 1,704 | 1 | 1,704 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | houseFloors, batch 6 · baked mesh outline | 16.29 × 7.40 × 10.10 | 0.00, 0.00, 40.00 | 1,248 | 1 | 1,248 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | houseFloors, batch 6 · baked mesh | 18.20 × 9.60 × 10.60 | 0.00, 0.00, 40.00 | 300 | 1 | 300 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | houseFloors, batch 6 · baked mesh | 12.06 × 1.30 × 10.06 | 0.00, 0.00, 40.00 | 120 | 1 | 120 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | -3.31, 1.45, 40.10 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -3.31, 1.48, 39.87 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | -3.53, 1.33, 40.01 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | -3.53, 1.54, 40.01 | 12 | 1 | 12 | Already low polygon. |
| 9 | houseFloors, batch 6 · Plane | 12.00 × 10.00 × 0.00 | 0.00, 0.00, 40.00 | 2 | 1 | 2 | Already low polygon. |
| 10 | houseFloors, batch 6 · Plane | 12.40 × 10.40 × 0.00 | 0.00, 3.20, 40.00 | 2 | 1 | 2 | Already low polygon. |

</details>

<details>
<summary>Home floor 6 · 2,776 triangles in the ranked frame</summary>

View `home (-3.40, 200.00)` at 12:10. Sources include `js/02-world.js houseFloors`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 48 triangles on visible shadow casters. Largest estimated groups were home (2,728 triangles), player body (48 triangles). [Screenshot](round-28/ipad-perf-r28-home-6-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | houseFloors, batch 6 · baked mesh | 17.84 × 6.54 × 10.08 | 0.00, 0.00, 200.00 | 1,416 | 1 | 1,416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | houseFloors, batch 6 · baked mesh outline | 16.29 × 5.93 × 10.10 | 0.00, 0.00, 200.00 | 1,008 | 1 | 1,008 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | houseFloors, batch 6 · baked mesh | 18.20 × 6.40 × 10.60 | 0.00, 0.00, 200.00 | 180 | 1 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | houseFloors, batch 6 · baked mesh | 12.06 × 1.30 × 10.06 | 0.00, 0.00, 200.00 | 120 | 1 | 120 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | -3.31, 1.45, 200.10 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -3.31, 1.49, 199.87 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | -3.53, 1.33, 200.01 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | -3.53, 1.54, 200.02 | 12 | 1 | 12 | Already low polygon. |
| 9 | houseFloors, batch 6 · Plane | 12.00 × 10.00 × 0.00 | 0.00, 0.00, 200.00 | 2 | 1 | 2 | Already low polygon. |
| 10 | houseFloors, batch 6 · Plane | 12.40 × 10.40 × 0.00 | 0.00, 3.20, 200.00 | 2 | 1 | 2 | Already low polygon. |

</details>

<details>
<summary>History classroom · 3,702 triangles in the ranked frame</summary>

View `cl_history (0.00, 3.40)` at 12:08. Sources include `js/02-world.js buildClassrooms`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 1,638 triangles on visible shadow casters. Largest estimated groups were cl_history (3,654 triangles), player body (48 triangles). [Screenshot](round-28/ipad-perf-r28-history-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClassrooms, batch 1 · baked mesh | 8.58 × 2.70 × 8.30 | 0.00, 0.00, 0.00 | 1,590 | 1 | 1,590 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClassrooms, batch 1 · baked mesh outline | 8.62 × 2.76 × 8.34 | 0.00, 0.00, 0.00 | 1,134 | 1 | 1,134 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClassrooms, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClassrooms, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildClassrooms, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildClassrooms, batch 0 · baked mesh | 0.10 × 1.30 × 4.80 | 0.00, 0.00, 0.00 | 24 | 1 | 24 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 0.08, 1.45, 3.31 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -0.15, 1.48, 3.31 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | -0.01, 1.33, 3.53 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | -0.01, 1.54, 3.53 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Photographer · live booking 1 · 219,505 triangles in the ranked frame</summary>

View `city (-23.04, -51.91)` at 12:04. Sources include `js/09-mainloop.js ptGroup and js/02-world.js buildCity`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 70,674 triangles on visible shadow casters. Largest estimated groups were city (156,989 triangles), hills and far trees (52,012 triangles), Group (5,574 triangles). [Screenshot](round-28/ipad-perf-r28-photo-viewfinder-1-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 0.00, 0.00, 0.00 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 0.00, 0.00, 0.00 | 9,438 | 1 | 9,438 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 8.77 × 29.21 | 0.00, 0.00, 0.00 | 8,976 | 1 | 8,976 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 0.00, 0.00, 0.00 | 8,946 | 1 | 8,946 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 42.74 × 10.53 × 42.43 | 0.00, 0.00, 0.00 | 8,852 | 1 | 8,852 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 0.00, 0.00, 0.00 | 8,832 | 1 | 8,832 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Photographer · live booking 2 · 291,539 triangles in the ranked frame</summary>

View `city (36.20, -29.90)` at 12:17. Sources include `js/09-mainloop.js ptGroup and js/02-world.js buildCity`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 103,951 triangles on visible shadow casters. Largest estimated groups were city (224,203 triangles), hills and far trees (53,356 triangles), holiday decorations and Santa (5,108 triangles). [Screenshot](round-28/ipad-perf-r28-photo-viewfinder-2-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 0.00, 0.00, 0.00 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 0.00, 0.00, 0.00 | 9,512 | 1 | 9,512 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 33.27 × 11.94 × 33.72 | 0.00, 0.00, 0.00 | 9,300 | 1 | 9,300 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 38.38 × 12.66 × 42.43 | 0.00, 0.00, 0.00 | 9,084 | 1 | 9,084 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 38.30 × 12.61 × 45.20 | 0.00, 0.00, 0.00 | 8,998 | 1 | 8,998 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 0.00, 0.00, 0.00 | 8,946 | 1 | 8,946 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Photographer · school flag · 282,337 triangles in the ranked frame</summary>

View `city (-23.12, -51.62)` at 12:06. Sources include `js/09-mainloop.js ptGroup and js/02-world.js buildCity`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 106,683 triangles on visible shadow casters. Largest estimated groups were city (194,271 triangles), hills and far trees (53,356 triangles), farm static (22,798 triangles). [Screenshot](round-28/iphone-perf-r28-photo-school-flag-iphone.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 0.00, 0.00, 0.00 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 0.00, 0.00, 0.00 | 9,438 | 1 | 9,438 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 42.74 × 8.77 × 29.21 | 0.00, 0.00, 0.00 | 8,976 | 1 | 8,976 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 0.00, 0.00, 0.00 | 8,946 | 1 | 8,946 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 42.74 × 10.53 × 42.43 | 0.00, 0.00, 0.00 | 8,852 | 1 | 8,852 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Photographer · pond pond · 358,041 triangles in the ranked frame</summary>

View `city (36.20, -29.90)` at 12:23. Sources include `js/09-mainloop.js ptGroup and js/02-world.js buildCity`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 144,665 triangles on visible shadow casters. Largest estimated groups were city (255,927 triangles), hills and far trees (54,700 triangles), farm static (23,264 triangles). [Screenshot](round-28/iphone-perf-r28-photo-pond-pond-iphone.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 0.00, 0.00, 0.00 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 0.00, 0.00, 0.00 | 9,512 | 1 | 9,512 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 0.00, 0.00, 0.00 | 9,438 | 1 | 9,438 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 33.27 × 11.94 × 33.72 | 0.00, 0.00, 0.00 | 9,300 | 1 | 9,300 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 38.38 × 12.66 × 42.43 | 0.00, 0.00, 0.00 | 9,084 | 1 | 9,084 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Photographer · corner hedge · 470,703 triangles in the ranked frame</summary>

View `city (-19.12, -2.67)` at 12:39. Sources include `js/09-mainloop.js ptGroup and js/02-world.js buildCity`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 205,793 triangles on visible shadow casters. Largest estimated groups were city (349,697 triangles), hills and far trees (55,540 triangles), farm static (28,730 triangles). [Screenshot](round-28/iphone-perf-r28-photo-corner-hedge-iphone.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 0.00, 0.00, 0.00 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 0.00, 0.00, 0.00 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 0.00, 0.00, 0.00 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 0.00, 0.00, 0.00 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 0.00, 0.00, 0.00 | 9,512 | 1 | 9,512 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Photographer · park stage · 464,558 triangles in the ranked frame</summary>

View `city (-30.20, 19.40)` at 12:56. Sources include `js/09-mainloop.js ptGroup and js/02-world.js buildCity`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 1 glow or transparent meshes and 196,193 triangles on visible shadow casters. Largest estimated groups were city (372,367 triangles), hills and far trees (51,340 triangles), farm static (28,726 triangles). [Screenshot](round-28/iphone-perf-r28-photo-park-stage-iphone.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 0.00, 0.00, 0.00 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 0.00, 0.00, 0.00 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 0.00, 0.00, 0.00 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 0.00, 0.00, 0.00 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 0.00, 0.00, 0.00 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 0.00, 0.00, 0.00 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 0.00, 0.00, 0.00 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Pet yard splash tub · 266,479 triangles in the ranked frame</summary>

View `city (-92.85, -20.35)` at 13:14. Sources include `js/02-world.js buildYard`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 91,530 triangles on visible shadow casters. Largest estimated groups were city (177,919 triangles), hills and far trees (53,860 triangles), farm static (28,730 triangles). [Screenshot](round-28/pc-perf-r28-pet-yard.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 0.00, 0.00, 0.00 | 9,438 | 1 | 9,438 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 42.74 × 8.77 × 29.21 | 0.00, 0.00, 0.00 | 8,976 | 1 | 8,976 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 0.00, 0.00, 0.00 | 8,946 | 1 | 8,946 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 0.00, 0.00, 0.00 | 8,832 | 1 | 8,832 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 0.00, 0.00, 0.00 | 8,798 | 1 | 8,798 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 35.13 × 5.76 × 42.43 | 0.00, 0.00, 0.00 | 7,980 | 1 | 7,980 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Farm stables yard · 324,077 triangles in the ranked frame</summary>

View `city (-107.71, -108.97)` at 14:07. Sources include `js/02-world.js buildFarm`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 119,720 triangles on visible shadow casters. Largest estimated groups were farm animals and riders (177,588 triangles), city (65,727 triangles), hills and far trees (51,340 triangles). [Screenshot](round-28/ipad-perf-r28-stable-yard.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | fa.sheep.adult.1 / farmFar · baked mesh | 0.87 × 1.11 × 1.54 | -127.53, 0.00, -95.36 | 11,460 | 2 | 11,460 | Use lower-poly fleece and smaller outline sections for distant sheep. Keep the near model. |
| 5 | fa.sheep.baby.0 / farmFar · baked mesh | 0.92 × 1.10 × 1.47 | -128.67, 0.00, -98.15 | 11,460 | 3 | 11,460 | Use lower-poly fleece and smaller outline sections for distant sheep. Keep the near model. |
| 6 | fa.sheep.adult.1 / farmFar · baked mesh | 0.87 × 1.11 × 1.54 | -130.72, 0.00, -101.31 | 11,460 | 2 | 11,460 | Use lower-poly fleece and smaller outline sections for distant sheep. Keep the near model. |
| 7 | fa.sheep.baby.0 / farmFar · baked mesh | 0.92 × 1.10 × 1.47 | -131.91, 0.00, -98.16 | 11,460 | 3 | 11,460 | Use lower-poly fleece and smaller outline sections for distant sheep. Keep the near model. |
| 8 | fa.sheep.baby.0 / farmFar · baked mesh | 0.92 × 1.10 × 1.47 | -132.43, 0.00, -93.63 | 11,460 | 3 | 11,460 | Use lower-poly fleece and smaller outline sections for distant sheep. Keep the near model. |
| 9 | fa.sheep.adult.1 / farmFar · baked mesh outline | 0.90 × 1.12 × 1.54 | -127.53, 0.00, -95.36 | 10,224 | 2 | 10,224 | Use lower-poly fleece and smaller outline sections for distant sheep. Keep the near model. |
| 10 | fa.sheep.baby.0 / farmFar · baked mesh outline | 0.95 × 1.12 × 1.46 | -128.67, 0.00, -98.15 | 10,224 | 3 | 10,224 | Use lower-poly fleece and smaller outline sections for distant sheep. Keep the near model. |

</details>

<details>
<summary>Friends Lane guest room · 3,222 triangles in the ranked frame</summary>

View `visit (2.25, -2.25)` at 21:21. Sources include `js/03-game.js visFill`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. The frustum estimate included 1 glow or transparent meshes and 0 triangles on visible shadow casters. Largest estimated groups were visit (3,220 triangles), visit items (2 triangles). [Screenshot](round-28/iphone-perf-r28-friends-home.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | visFill, batch 2 · baked mesh | 17.84 × 5.86 × 10.12 | 0.00, 0.00, 0.00 | 1,608 | 1 | 1,608 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | visFill, batch 2 · baked mesh outline | 16.29 × 4.22 × 10.18 | 0.00, 0.00, 0.00 | 1,344 | 1 | 1,344 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | visFill, batch 2 · baked mesh | 18.20 × 6.40 × 10.60 | 0.00, 0.00, 0.00 | 180 | 1 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | visFill, batch 2 · baked mesh | 12.06 × 1.30 × 10.06 | 0.00, 0.00, 0.00 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | visFill, batch 2 · Plane | 12.00 × 10.00 × 0.00 | 0.00, 0.00, 0.00 | 2 | 1 | 2 | Already low polygon. |
| 6 | visFill, batch 2 · Plane | 12.40 × 10.40 × 0.00 | 0.00, 3.20, 0.00 | 2 | 1 | 2 | Already low polygon. |
| 7 | visit furniture · Plane | 1.00 × 1.00 × 0.00 | -2.00, 0.03, -1.50 | 2 | 1 | 2 | Already low polygon. |

</details>

<details>
<summary>Market interior · 35,244 triangles in the ranked frame</summary>

View `market (0.00, 3.34)` at 12:12. Sources include `js/02-world.js buildMarket`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 20,120 triangles on visible shadow casters. Largest estimated groups were market (32,542 triangles), Group (2,642 triangles), player body (60 triangles). [Screenshot](round-28/ipad-perf-r28-market-entry.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMarket, batch 1 · baked mesh | 13.80 × 2.05 × 7.35 | 0.00, 0.00, 0.00 | 19,268 | 1 | 19,268 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMarket, batch 1 · baked mesh outline | 13.86 × 2.11 × 7.41 | 0.00, 0.00, 0.00 | 12,540 | 1 | 12,540 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMarket scene group · baked mesh | 0.62 × 0.56 × 0.71 | -1.24, 1.18, -2.21 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildMarket, batch 0 · baked mesh | 14.60 × 3.40 × 10.60 | 0.00, 0.00, 0.00 | 392 | 1 | 392 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildMarket scene group · baked mesh outline | 0.68 × 0.63 × 0.77 | -1.24, 1.18, -2.21 | 324 | 1 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Puddle / makePet(duck) · Sphere outline | 0.30 × 0.30 × 0.29 | -1.27, 0.56, 1.12 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Puddle / makePet(duck) · Sphere outline | 0.40 × 0.40 × 0.39 | -1.41, 0.30, 1.10 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Puddle / makePet(duck) · Sphere | 0.24 × 0.24 × 0.23 | -1.27, 0.56, 1.12 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Puddle / makePet(duck) · Sphere | 0.34 × 0.34 × 0.33 | -1.41, 0.30, 1.10 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildMarket, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Market Street · frontage · 400,917 triangles in the ranked frame</summary>

View `city (18.00, -9.31)` at 12:12. Sources include `js/02-world.js buildCity`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 170,613 triangles on visible shadow casters. Largest estimated groups were city (302,917 triangles), hills and far trees (55,540 triangles), farm static (22,900 triangles). [Screenshot](round-28/ipad-perf-r28-market-street-0.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 0.00, 0.00, 0.00 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 0.00, 0.00, 0.00 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 0.00, 0.00, 0.00 | 9,512 | 1 | 9,512 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 0.00, 0.00, 0.00 | 9,438 | 1 | 9,438 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 33.27 × 11.94 × 33.72 | 0.00, 0.00, 0.00 | 9,300 | 1 | 9,300 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Market Street · pavement · 348,132 triangles in the ranked frame</summary>

View `city (10.46, -2.86)` at 12:12. Sources include `js/02-world.js buildCity`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 139,546 triangles on visible shadow casters. Largest estimated groups were city (261,028 triangles), hills and far trees (53,356 triangles), Tree Park (18,788 triangles). [Screenshot](round-28/ipad-perf-r28-market-street-2.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 0.00, 0.00, 0.00 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 0.00, 0.00, 0.00 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildCity, batch 0 · baked mesh | 34.65 × 9.62 × 46.25 | 0.00, 0.00, 0.00 | 9,638 | 1 | 9,638 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 0.00, 0.00, 0.00 | 9,512 | 1 | 9,512 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 33.27 × 11.94 × 33.72 | 0.00, 0.00, 0.00 | 9,300 | 1 | 9,300 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 38.38 × 12.66 × 42.43 | 0.00, 0.00, 0.00 | 9,084 | 1 | 9,084 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Clothes Shop fitting room · 5,536 triangles in the ranked frame</summary>

View `studio (205.00, 1.35)` at 12:25. Sources include `js/05-map.js openCreator`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 3,208 triangles on visible shadow casters. Largest estimated groups were studio (3,360 triangles), Group (2,176 triangles). [Screenshot](round-28/iphone-perf-r28-clothes-fitting.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | openCreator, batch 0 · baked mesh | 9.53 × 3.11 × 5.21 | 0.00, 0.00, 0.00 | 1,760 | 1 | 1,760 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | openCreator, batch 0 · baked mesh outline | 9.56 × 3.15 × 5.26 | 0.00, 0.00, 0.00 | 1,600 | 1 | 1,600 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | openCreator scene group · baked mesh | 0.58 × 0.35 × 0.72 | -0.00, 1.16, -0.00 | 256 | 1 | 256 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | openCreator scene group · baked mesh outline | 0.61 × 0.34 × 0.75 | -0.00, 1.16, -0.00 | 208 | 1 | 208 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | openCreator scene group · Sphere outline | 0.34 × 0.34 × 0.34 | 0.10, 0.06, 0.07 | 168 | 2 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | openCreator scene group · Sphere outline | 0.34 × 0.34 × 0.34 | -0.11, 0.06, 0.05 | 168 | 2 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | openCreator scene group · Torus | 0.15 × 0.08 × 0.02 | -0.03, 1.22, 0.22 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | openCreator scene group · Sphere | 0.28 × 0.28 × 0.28 | 0.10, 0.06, 0.07 | 168 | 2 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | openCreator scene group · Sphere | 0.28 × 0.28 × 0.28 | -0.11, 0.06, 0.05 | 168 | 2 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | openCreator scene group · Sphere | 0.08 × 0.08 × 0.08 | 0.10, 1.34, 0.26 | 80 | 4 | 80 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Salon watcher · first customer · 9,220 triangles in the ranked frame</summary>

View `salon (-0.40, -0.45)` at 12:49. Sources include `js/02-world.js buildSalon`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 3,936 triangles on visible shadow casters. Largest estimated groups were salon (5,026 triangles), Group (3,994 triangles), player body (200 triangles). [Screenshot](round-28/ipad-perf-r28-salon-watcher-0.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSalon, batch 1 · baked mesh | 10.87 × 2.18 × 8.06 | 0.00, 0.00, 0.00 | 1,928 | 1 | 1,928 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildSalon, batch 1 · baked mesh outline | 10.90 × 2.29 × 8.09 | 0.00, 0.00, 0.00 | 1,712 | 1 | 1,712 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | Player / peer avatar · baked mesh | 0.64 × 0.81 × 0.61 | -2.40, 1.10, 0.25 | 772 | 1 | 772 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildSalon, batch 1 · baked mesh | 5.79 × 0.09 × 0.09 | 0.00, 0.00, 0.00 | 640 | 1 | 640 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildSalon, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Player / peer avatar · baked mesh | 0.58 × 0.35 × 0.72 | -2.40, 1.16, 0.25 | 256 | 1 | 256 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildSalon scene group · Sphere outline | 0.17 × 0.17 × 0.17 | -2.40, 1.44, -2.21 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildSalon scene group · Sphere | 0.14 × 0.14 × 0.14 | -2.40, 1.44, -2.21 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildSalon, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Player / peer avatar · baked mesh outline | 0.61 × 0.34 × 0.75 | -2.40, 1.16, 0.25 | 208 | 1 | 208 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Salon watcher · second customer · 8,632 triangles in the ranked frame</summary>

View `salon (-0.40, -0.45)` at 12:49. Sources include `js/02-world.js buildSalon`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 3,936 triangles on visible shadow casters. Largest estimated groups were salon (5,026 triangles), Group (3,406 triangles), player body (200 triangles). [Screenshot](round-28/ipad-perf-r28-salon-watcher-1.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSalon, batch 1 · baked mesh | 10.87 × 2.18 × 8.06 | 0.00, 0.00, 0.00 | 1,928 | 1 | 1,928 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildSalon, batch 1 · baked mesh outline | 10.90 × 2.29 × 8.09 | 0.00, 0.00, 0.00 | 1,712 | 1 | 1,712 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | Player / peer avatar · baked mesh | 0.64 × 0.81 × 0.61 | -2.40, 1.10, 0.25 | 772 | 1 | 772 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildSalon, batch 1 · baked mesh | 5.79 × 0.09 × 0.09 | 0.00, 0.00, 0.00 | 640 | 1 | 640 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildSalon, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Player / peer avatar · baked mesh | 0.58 × 0.35 × 0.72 | -2.40, 1.16, 0.25 | 256 | 1 | 256 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildSalon, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Player / peer avatar · baked mesh outline | 0.61 × 0.34 × 0.75 | -2.40, 1.16, 0.25 | 208 | 1 | 208 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Player / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | -2.32, 0.62, 0.32 | 180 | 2 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Player / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | -2.48, 0.62, 0.18 | 180 | 2 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Toy Store train · 18,242 triangles in the ranked frame</summary>

View `toys (3.60, 0.65)` at 12:18. Sources include `js/02-world.js buildToyStore`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 10,202 triangles on visible shadow casters. Largest estimated groups were toys (16,624 triangles), Group (1,250 triangles), player body (368 triangles). [Screenshot](round-28/pc-perf-r28-toy-area-0.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 0.00, 0.00, 0.00 | 9,834 | 1 | 9,834 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 0.00, 0.00, 0.00 | 6,274 | 1 | 6,274 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildToyStore, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Puddle / makePet(duck) · Sphere outline | 0.30 × 0.30 × 0.29 | 2.05, 0.55, 3.13 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Puddle / makePet(duck) · Sphere outline | 0.40 × 0.40 × 0.39 | 2.00, 0.30, 3.26 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Puddle / makePet(duck) · Sphere | 0.24 × 0.24 × 0.23 | 2.05, 0.55, 3.13 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Puddle / makePet(duck) · Sphere | 0.34 × 0.34 × 0.33 | 2.00, 0.30, 3.26 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 3.60, 1.22, 0.74 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildToyStore, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 0.00, 0.00, 0.00 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 3.50, 1.33, 0.74 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Toy Store castle display · 17,402 triangles in the ranked frame</summary>

View `toys (1.00, 1.10)` at 12:18. Sources include `js/02-world.js buildToyStore`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 10,406 triangles on visible shadow casters. Largest estimated groups were toys (16,494 triangles), Group (708 triangles), player body (200 triangles). [Screenshot](round-28/pc-perf-r28-toy-area-3.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 0.00, 0.00, 0.00 | 9,834 | 1 | 9,834 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 0.00, 0.00, 0.00 | 6,274 | 1 | 6,274 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildToyStore, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildToyStore scene group · baked mesh | 0.64 × 0.81 × 0.55 | -0.19, 1.05, -3.30 | 192 | 1 | 192 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildToyStore scene group · baked mesh outline | 0.70 × 0.87 × 0.60 | -0.19, 1.05, -3.30 | 96 | 1 | 96 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildToyStore, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 0.00, 0.00, 0.00 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 0.90, 1.33, 1.01 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 1.12, 1.33, 1.01 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildToyStore scene group · baked mesh outline | 0.78 × 0.78 × 0.78 | -0.53, 0.03, 0.84 | 60 | 2 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildToyStore scene group · baked mesh outline | 0.78 × 0.78 × 0.78 | -0.19, 0.03, -3.30 | 60 | 2 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Beach sandcastle · 39,086 triangles in the ranked frame</summary>

View `beach (-4.10, 5.25)` at 21:18. Sources include `js/02-world.js buildBeach`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 1 glow or transparent meshes and 13,042 triangles on visible shadow casters. Largest estimated groups were beach (36,908 triangles), Group (1,354 triangles), Mesh (624 triangles). [Screenshot](round-28/ipad-perf-r28-beach-castle.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach, batch 4 · baked mesh outline | 174.79 × 47.25 × 475.77 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach, batch 4 · baked mesh | 173.88 × 46.35 × 474.00 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 0.00, 0.00, 0.00 | 5,276 | 1 | 5,276 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildBeach, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 0.00, 0.00, 0.00 | 5,256 | 1 | 5,256 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | buildBeach, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 0.00, 0.00, 0.00 | 2,880 | 1 | 2,880 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 6 | buildBeach, batch 0 · baked mesh outline | 29.30 × 6.27 × 23.21 | 0.00, 0.00, 0.00 | 2,792 | 1 | 2,792 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 7 | buildBeach, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 0.00, 0.00, 0.00 | 1,462 | 1 | 1,462 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBeach, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 0.00, 0.00, 0.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildBeach, batch 0 · baked mesh outline | 33.34 × 3.17 × 15.03 | 0.00, 0.00, 0.00 | 1,024 | 1 | 1,024 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBeach, batch 10 · baked mesh | 41.35 × 11.51 × 20.55 | 169.66, 52.67, 11.12 | 840 | 1 | 840 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Toy Store exterior / woods approach · 688,692 triangles in the ranked frame</summary>

View `city (61.40, -30.00)` at 21:18. Sources include `js/02-world.js buildCity`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 17 glow or transparent meshes and 298,106 triangles on visible shadow casters. Largest estimated groups were city (576,833 triangles), hills and far trees (56,716 triangles), farm static (28,730 triangles). [Screenshot](round-28/pc-perf-r28-toy-hill.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 0.00, 0.00, 0.00 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 0.00, 0.00, 0.00 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 0.00, 0.00, 0.00 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 0.00, 0.00, 0.00 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 0.00, 0.00, 0.00 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 0.00, 0.00, 0.00 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 0.00, 0.00, 0.00 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Friends Lane guest room upstairs · PC · 2,800 triangles in the ranked frame</summary>

View `visit (-3.40, 80.00)` at 22:30. Sources include `js/03-game.js visFill`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 72 triangles on visible shadow casters. Largest estimated groups were visit (2,728 triangles), player body (72 triangles). [Screenshot](round-28/pc-perf-r28-guest-upstairs-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | visFill, batch 3 · baked mesh | 17.84 × 6.54 × 10.08 | 0.00, 0.00, 80.00 | 1,416 | 1 | 1,416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | visFill, batch 3 · baked mesh outline | 16.29 × 5.93 × 10.10 | 0.00, 0.00, 80.00 | 1,008 | 1 | 1,008 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | visFill, batch 3 · baked mesh | 18.20 × 6.40 × 10.60 | 0.00, 0.00, 80.00 | 180 | 1 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | visFill, batch 3 · baked mesh | 12.06 × 1.30 × 10.06 | 0.00, 0.00, 80.00 | 120 | 1 | 120 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | -3.32, 1.45, 80.09 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -3.32, 1.48, 79.86 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -3.55, 1.33, 80.27 | 12 | 2 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -3.55, 1.33, 79.73 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | -3.53, 1.33, 80.00 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | -3.53, 1.54, 79.99 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Friends Lane guest room upstairs · iPad · 2,776 triangles in the ranked frame</summary>

View `visit (-3.40, 80.00)` at 12:07. Sources include `js/03-game.js visFill`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 48 triangles on visible shadow casters. Largest estimated groups were visit (2,728 triangles), player body (48 triangles). [Screenshot](round-28/ipad-perf-r28-guest-upstairs-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | visFill, batch 3 · baked mesh | 17.84 × 6.54 × 10.08 | 0.00, 0.00, 80.00 | 1,416 | 1 | 1,416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | visFill, batch 3 · baked mesh outline | 16.29 × 5.93 × 10.10 | 0.00, 0.00, 80.00 | 1,008 | 1 | 1,008 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | visFill, batch 3 · baked mesh | 18.20 × 6.40 × 10.60 | 0.00, 0.00, 80.00 | 180 | 1 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | visFill, batch 3 · baked mesh | 12.06 × 1.30 × 10.06 | 0.00, 0.00, 80.00 | 120 | 1 | 120 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | -3.32, 1.45, 80.10 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -3.32, 1.48, 79.87 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | -3.53, 1.33, 80.01 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | -3.53, 1.54, 80.01 | 12 | 1 | 12 | Already low polygon. |
| 9 | visFill, batch 3 · Plane | 12.00 × 10.00 × 0.00 | 0.00, 0.00, 80.00 | 2 | 1 | 2 | Already low polygon. |
| 10 | visFill, batch 3 · Plane | 12.40 × 10.40 × 0.00 | 0.00, 3.20, 80.00 | 2 | 1 | 2 | Already low polygon. |

</details>

<details>
<summary>Farm trough · 163,301 triangles in the ranked frame</summary>

View `city (-136.65, -102.15)` at 12:16. Sources include `js/02-world.js buildFarm`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 40,820 triangles on visible shadow casters. Largest estimated groups were city (55,597 triangles), hills and far trees (51,340 triangles), farm static (28,012 triangles). [Screenshot](round-28/ipad-perf-r28-farm-proof-cow.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | fa.sheep.adult.1 / farmModel · baked mesh outline | 0.90 × 0.70 × 1.23 | -136.39, 0.05, -102.89 | 6,000 | 1 | 6,000 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | fa.sheep.adult.1 / farmModel · baked mesh | 0.87 × 0.68 × 1.21 | -136.39, 0.05, -102.89 | 6,000 | 1 | 6,000 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 0.00, 0.00, 0.00 | 5,948 | 1 | 5,948 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 0.00, 0.00, 0.00 | 5,134 | 1 | 5,134 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 0.00, 0.00, 0.00 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 0.00, 0.00, 0.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |

</details>

<details>
<summary>Farm hen pen · 134,101 triangles in the ranked frame</summary>

View `city (-78.27, -105.93)` at 12:12. Sources include `js/02-world.js buildFarm`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 24,584 triangles on visible shadow casters. Largest estimated groups were hills and far trees (51,340 triangles), city (50,267 triangles), farm static (23,592 triangles). [Screenshot](round-28/ipad-perf-r28-farm-proof-chicken.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 0.00, 0.00, 0.00 | 5,948 | 1 | 5,948 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 0.00, 0.00, 0.00 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 0.00, 0.00, 0.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 0.00, 0.00, 0.00 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 0.00, 0.00, 0.00 | 100 | 39 (39 instanced here) | 3,900 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildCity, batch 42 · baked mesh | 98.79 × 8.32 × 49.75 | 0.00, 0.00, 0.00 | 3,404 | 1 | 3,404 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Home catalog · 2,622 triangles in the ranked frame</summary>

View `home (0.00, 2.40)` at 11:41. Sources include `js/07-designer.js thumb`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. The frustum estimate included 3 glow or transparent meshes and 364 triangles on visible shadow casters. Largest estimated groups were home (2,020 triangles), home items (528 triangles), player body (72 triangles). [Screenshot](round-28/pc-perf-home-thumbs-open.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | thumb, batch 1 · baked mesh | 12.08 × 2.55 × 10.12 | 0.00, 0.00, 0.00 | 1,032 | 1 | 1,032 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | thumb, batch 1 · baked mesh outline | 12.10 × 2.60 × 10.18 | 0.00, 0.00, 0.00 | 888 | 1 | 888 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | lamp / buildFurn · Cylinder outline | 0.58 × 0.38 × 0.60 | -2.60, 1.44, -2.35 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | lamp / buildFurn · Cylinder outline | 0.49 × 0.11 × 0.50 | -2.60, 0.03, -2.35 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | lamp / buildFurn · Cylinder | 0.43 × 0.05 × 0.44 | -2.60, 0.03, -2.35 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | lamp / buildFurn · Cylinder | 0.53 × 0.32 × 0.54 | -2.60, 1.44, -2.35 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | thumb, batch 1 · baked mesh | 12.06 × 1.30 × 5.73 | 0.00, 0.00, 0.00 | 48 | 1 | 48 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | thumb, batch 1 · baked mesh | 12.60 × 3.20 × 10.60 | 0.00, 0.00, 0.00 | 48 | 1 | 48 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | lamp / buildFurn · Cylinder outline | 0.07 × 1.38 × 0.08 | -2.60, 0.73, -2.35 | 24 | 1 | 24 | Already low polygon. |
| 10 | lamp / buildFurn · Cylinder | 0.04 × 1.35 × 0.05 | -2.60, 0.73, -2.35 | 24 | 1 | 24 | Already low polygon. |

</details>

<details>
<summary>Designer client 1 · empty · 1,118 triangles in the ranked frame</summary>

View `client (0.00, 1.80)` at 12:14. Sources include `js/02-world.js buildClientRoom and js/07-designer.js addClItem`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 200 triangles on visible shadow casters. Largest estimated groups were client (918 triangles), player body (200 triangles). [Screenshot](round-28/pc-perf-design-1-empty.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClientRoom / addClItem, batch 0 · baked mesh | 7.28 × 2.55 × 6.08 | 0.00, 0.00, 0.00 | 444 | 1 | 444 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClientRoom / addClItem, batch 0 · baked mesh outline | 7.30 × 2.60 × 6.12 | 0.00, 0.00, 0.00 | 348 | 1 | 348 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | -0.11, 1.33, 1.71 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 0.11, 1.33, 1.71 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildClientRoom / addClItem, batch 0 · baked mesh | 7.26 × 1.30 × 3.73 | 0.00, 0.00, 0.00 | 48 | 1 | 48 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildClientRoom / addClItem, batch 0 · baked mesh | 7.80 × 2.90 × 6.60 | 0.00, 0.00, 0.00 | 48 | 1 | 48 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -0.14, 1.48, 1.72 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 0.09, 1.45, 1.72 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 0.00, 1.54, 1.93 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -0.27, 1.33, 1.95 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Designer client 1 · filled · 2,118 triangles in the ranked frame</summary>

View `client (0.00, 2.25)` at 12:16. Sources include `js/02-world.js buildClientRoom and js/07-designer.js addClItem`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 1 glow or transparent meshes and 812 triangles on visible shadow casters. Largest estimated groups were client items (1,124 triangles), client (918 triangles), player body (72 triangles). [Screenshot](round-28/pc-perf-design-1-filled.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClientRoom / addClItem, batch 0 · baked mesh | 7.28 × 2.55 × 6.08 | 0.00, 0.00, 0.00 | 444 | 1 | 444 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClientRoom / addClItem, batch 0 · baked mesh outline | 7.30 × 2.60 × 6.12 | 0.00, 0.00, 0.00 | 348 | 1 | 348 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | client furniture · Cylinder outline | 2.24 × 0.06 × 2.24 | -2.48, 0.01, -1.75 | 128 | 1 | 128 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | client furniture · Cylinder | 2.20 × 0.03 × 2.20 | -2.48, 0.01, -1.75 | 128 | 1 | 128 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | client furniture · Cylinder | 1.44 × 0.03 × 1.44 | -2.48, 0.01, -1.75 | 128 | 1 | 128 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | client furniture · Cylinder outline | 0.58 × 0.38 × 0.60 | 0.00, 1.44, -2.73 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | client furniture · Cylinder outline | 0.49 × 0.11 × 0.50 | 0.00, 0.03, -2.73 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | client furniture · Cylinder | 0.43 × 0.05 × 0.44 | 0.00, 0.03, -2.73 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | client furniture · Cylinder | 0.53 × 0.32 × 0.54 | 0.00, 1.44, -2.73 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildClientRoom / addClItem, batch 0 · baked mesh | 7.26 × 1.30 × 3.73 | 0.00, 0.00, 0.00 | 48 | 1 | 48 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Designer client 2 · empty · 1,118 triangles in the ranked frame</summary>

View `client (0.00, 1.80)` at 13:26. Sources include `js/02-world.js buildClientRoom and js/07-designer.js addClItem`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 200 triangles on visible shadow casters. Largest estimated groups were client (918 triangles), player body (200 triangles). [Screenshot](round-28/pc-perf-design-2-empty.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClientRoom / addClItem, batch 0 · baked mesh | 7.28 × 2.55 × 6.08 | 0.00, 0.00, 0.00 | 444 | 1 | 444 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClientRoom / addClItem, batch 0 · baked mesh outline | 7.30 × 2.60 × 6.12 | 0.00, 0.00, 0.00 | 348 | 1 | 348 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 0.11, 1.33, 1.71 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | -0.11, 1.33, 1.71 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildClientRoom / addClItem, batch 0 · baked mesh | 7.26 × 1.30 × 3.73 | 0.00, 0.00, 0.00 | 48 | 1 | 48 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildClientRoom / addClItem, batch 0 · baked mesh | 7.80 × 2.90 × 6.60 | 0.00, 0.00, 0.00 | 48 | 1 | 48 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -0.14, 1.48, 1.72 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 0.09, 1.45, 1.72 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | -0.01, 1.54, 1.93 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 0.27, 1.33, 1.95 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Designer client 2 · filled · 1,026 triangles in the ranked frame</summary>

View `client (0.00, 2.25)` at 13:26. Sources include `js/02-world.js buildClientRoom and js/07-designer.js addClItem`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 96 triangles on visible shadow casters. Largest estimated groups were client (918 triangles), player body (72 triangles), client items (36 triangles). [Screenshot](round-28/pc-perf-design-2-filled.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClientRoom / addClItem, batch 0 · baked mesh | 7.28 × 2.55 × 6.08 | 0.00, 0.00, 0.00 | 444 | 1 | 444 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClientRoom / addClItem, batch 0 · baked mesh outline | 7.30 × 2.60 × 6.12 | 0.00, 0.00, 0.00 | 348 | 1 | 348 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClientRoom / addClItem, batch 0 · baked mesh | 7.26 × 1.30 × 3.73 | 0.00, 0.00, 0.00 | 48 | 1 | 48 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClientRoom / addClItem, batch 0 · baked mesh | 7.80 × 2.90 × 6.60 | 0.00, 0.00, 0.00 | 48 | 1 | 48 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -0.14, 1.48, 2.17 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 0.09, 1.45, 2.17 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 0.00, 1.54, 2.38 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -0.27, 1.33, 2.40 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 0.27, 1.33, 2.40 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 0.00, 1.33, 2.38 | 12 | 1 | 12 | Already low polygon. |

</details>
