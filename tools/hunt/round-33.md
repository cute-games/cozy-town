# Cozy Town bug hunt · Round 33

Tested **`f64fd5c44e0c9d000ae27cdfd9e09ce145a607de`**, build **2026120614**, from `claude/hunt-fixes`. This version includes Mafia v3 and Darts 2. The report and evidence are on `claude/hunt-codex`.

Playwright Chromium ran PC **1366×768**, iPad **1180×820** with touch, and sideways iPhone **844×390** with touch. Captures include light and dark browser themes, winter daylight, and snowy night. The six separate saves exchanged live presence through a local game relay. Test fixtures established booked work, time of day, and starting locations. The two Mafia games used real elapsed phase times. Local coordinates are x,z. Severity **1** affects feedback, presentation or resources, **2** disrupts an ordinary activity, and **3** blocks play or causes lasting loss.

## Fix and Mafia v3 rechecks

| Original | Outcome | Observation | Evidence |
| --- | --- | --- | --- |
| R31 C01 · Simultaneous Back Bar stool | **Pass** | The two pages first occupied the same coordinates before either saw the other’s claim. After presence caught up, the smaller peer ID kept the stool. The other player stood up in 3 of 3 controlled races. The notice was **Taken by** on the displaced player’s page during the replay. | [PC](round-33/pc-r33-fixed-stool-0.jpg), [iPad](round-33/ipad-r33-fixed-stool-0.jpg), [iPhone](round-33/iphone-r33-fixed-stool-1.jpg), [pc-r33-fixed-stool-toast-0](round-33/pc-r33-fixed-stool-toast-0.jpg) |
| R31 B01 · Host rug edit flicker | **Pass** | After putting away rug A, overlapping rugs B and C remained at 0.0004 m and 0.0008 m on both host and visitor. The test used the normal Decorate controls. | [ipad-r33-rugs-after-guest-1](round-33/ipad-r33-rugs-after-guest-1.jpg), [iphone-r33-rugs-after-host-1](round-33/iphone-r33-rugs-after-host-1.jpg), [pc-r33-rugs-after-guest-1](round-33/pc-r33-rugs-after-guest-1.jpg), [pc-r33-rugs-after-host-1](round-33/pc-r33-rugs-after-host-1.jpg) |
| R32 C02 · Tent with sleeping guest | **Pass** | The guest’s tent stayed visible through the builder’s disconnect and the guest could wake normally. | [ipad-r33-camp-after-builder-exit-2](round-33/ipad-r33-camp-after-builder-exit-2.jpg), [iphone-r33-camp-after-builder-exit-1](round-33/iphone-r33-camp-after-builder-exit-1.jpg) |
| R32 C03 · Third camper at a full tent | **Pass** | The third camper stayed out of both occupied berths and received **Tent is full**. | [ipad-r33-camp-order-1-2](round-33/ipad-r33-camp-order-1-2.jpg), [pc-r33-camp-order-2-2](round-33/pc-r33-camp-order-2-2.jpg) |
| R32 C04 · Pizza carrier using door 31 | **Pass** | A carrier with a pizza for another address entered the Velvet Room through door 31 and kept the active order. | [ipad-r33-pizza-still-carried-in-club](round-33/ipad-r33-pizza-still-carried-in-club.jpg), [iphone-r33-pizza-still-carried-in-club](round-33/iphone-r33-pizza-still-carried-in-club.jpg), [pc-r33-pizza-still-carried-in-club](round-33/pc-r33-pizza-still-carried-in-club.jpg) |
| R20 C01 · Tap bare Mafia felt | **Pass** | 7 touches used screen points where the ray hit no character. The vote stayed unchanged before the eligible-body control. | [ipad-r33-mafia-Fern-g1-vote-1-bare-felt](round-33/ipad-r33-mafia-Fern-g1-vote-1-bare-felt.jpg), [ipad-r33-mafia-SeatCheck-fixture-bare-felt](round-33/ipad-r33-mafia-SeatCheck-fixture-bare-felt.jpg), [ipad-r33-mafia-SeatCheck-fixture-vote-bare-felt](round-33/ipad-r33-mafia-SeatCheck-fixture-vote-bare-felt.jpg), [iphone-r33-mafia-Ash-g1-vote-1-bare-felt](round-33/iphone-r33-mafia-Ash-g1-vote-1-bare-felt.jpg) |
| R30 C01 · Tap ineligible Mafia body | **Pass** | 7 ineligible character touches left the pick unchanged. The follow-up hit an eligible body directly. | [ipad-r33-mafia-Fern-g1-vote-1-unpickable](round-33/ipad-r33-mafia-Fern-g1-vote-1-unpickable.jpg), [ipad-r33-mafia-SeatCheck-fixture-unpickable](round-33/ipad-r33-mafia-SeatCheck-fixture-unpickable.jpg), [ipad-r33-mafia-SeatCheck-fixture-vote-unpickable](round-33/ipad-r33-mafia-SeatCheck-fixture-vote-unpickable.jpg), [iphone-r33-mafia-Ash-g1-vote-1-unpickable](round-33/iphone-r33-mafia-Ash-g1-vote-1-unpickable.jpg) |
| R21 C02 · Stop icon confirmation | **Pass** | One tap changed **End game** to **Sure? Tap again** and preserved the match. The regular timed game continued. | [ipad-r33-mafia-Fern-g1-night-1-stop-confirm](round-33/ipad-r33-mafia-Fern-g1-night-1-stop-confirm.jpg) |
| R26 B04 · Ghost voting prompt | **Partial** | The ghost still sees **Vote time!**. The subtitle explicitly says to watch from the shadows, the HUD reads **Ghost: watch**, and voting controls are unavailable on both touch layouts. | [ipad-r33-mafia-SeatCheck-fixture-ghost-vote](round-33/ipad-r33-mafia-SeatCheck-fixture-ghost-vote.jpg), [iphone-r33-mafia-SeatCheck-fixture-ghost-vote](round-33/iphone-r33-mafia-SeatCheck-fixture-ghost-vote.jpg) |
| R22 C04 · Split Mafia night picks | **Still reproduces** | Two 1–1 night choices swapped which Mafia backed each target. Both resolved to the earlier seat, and dawn used the normal catch message without a tie explanation. | [iphone-r33-mafia-tie-fixture-dawn-0](round-33/iphone-r33-mafia-tie-fixture-dawn-0.jpg), [iphone-r33-mafia-tie-fixture-dawn-1](round-33/iphone-r33-mafia-tie-fixture-dawn-1.jpg) |

## Six-client playthrough

All six clients were online in a shared room with five peers each. Team A was Camera (PC light), Player (iPhone dark), and Watcher (iPad light). Team B was Fern (iPad light), Pip (iPhone dark), and Ash (iPhone light). Team B used apartment door 31 to reach the table while Team A covered the town. The role fixture held the roster and roles steady for the targeted comparisons.

- **Photographer.** 84 new patrol views in daylight and snow after dark. [patrol 12 cafe 0](round-33/pc-r33-patrol-12-cafe-0.jpg), [patrol 22 bakery 3](round-33/pc-r33-patrol-22-bakery-3.jpg), [patrol 12 icecream 4](round-33/pc-r33-patrol-12-icecream-4.jpg), [patrol 22 market 0](round-33/pc-r33-patrol-22-market-0.jpg), [patrol 22 street market 0](round-33/pc-r33-patrol-22-street-market-0.jpg), [patrol 12 toys 3](round-33/pc-r33-patrol-12-toys-3.jpg), [patrol 22 beach 2](round-33/pc-r33-patrol-22-beach-2.jpg).

- **Café row and Market.** Café paid 14 coins, Bakery paid 20 coins, Ice Cream Shop paid 18 coins, Market paid 35 coins. The public counters sell food and groceries. The current Jobs app lists pizza delivery, interiors, teaching, hair and photography. The stove produced three cookies and two hot cocoas from the purchased ingredients. [town cafe receipt](round-33/iphone-r33-town-cafe-receipt.jpg), [town bakery receipt](round-33/iphone-r33-town-bakery-receipt.jpg), [town icecream explicit receipt](round-33/iphone-r33-town-icecream-explicit-receipt.jpg), [town market explicit receipt](round-33/iphone-r33-town-market-explicit-receipt.jpg), [town cafe sitting watcher](round-33/ipad-r33-town-cafe-sitting-watcher.jpg), [town stove cookies](round-33/iphone-r33-town-stove-cookies.jpg), [town food row job app](round-33/iphone-r33-town-food-row-job-app.jpg).

- **Train and castle.** Checked the moving shop train, purchased the toy castle and checked the home placements. Added the nearby outdoor approaches and beach sandcastle views. The train’s known corner overlap remains in R19 B01. [town train phase 20](round-33/pc-r33-town-train-phase-20.jpg), [town castle plinth front](round-33/iphone-r33-town-castle-plinth-front.jpg), [town home train and castle](round-33/pc-r33-town-home-train-and-castle.jpg), [town sandcastle stage 5](round-33/pc-r33-town-sandcastle-stage-5.jpg), [town sandcastle reset](round-33/pc-r33-town-sandcastle-reset.jpg).

- **Friends Lane.** Entered after a real knock and host acceptance. The host saw the guest sit, the guest had no Decorate control, and the guest returned to the street. [town friends player decorate rights](round-33/ipad-r33-town-friends-player-decorate-rights.jpg), [town friends homeowner sees guest seated](round-33/pc-r33-town-friends-homeowner-sees-guest-seated.jpg), [town friends guest exited](round-33/ipad-r33-town-friends-guest-exited.jpg).

- **Darts 2.** Played the three rounds of three darts with a watcher at the gallery, then used Again. [town darts end](round-33/iphone-r33-town-darts-end.jpg), [town darts watch end](round-33/ipad-r33-town-darts-watch-end.jpg), [town darts watch rematch before throw](round-33/ipad-r33-town-darts-watch-rematch-before-throw.jpg).

- **Pets and phone.** Used the pet controls and opened Quests. Home disco practice reached its result. [town phone quests](round-33/iphone-r33-town-phone-quests.jpg), [iphone-r33-newest-dance-practice-done](round-33/iphone-r33-newest-dance-practice-done.jpg).

- **Market farm sales.** The player bought groceries and sold a staged basket of eggs and milk through the normal Market card. [iphone-r33-market-farm-sale](round-33/iphone-r33-market-farm-sale.jpg), [pc-r33-market-farm-sale](round-33/pc-r33-market-farm-sale.jpg).

### Mafia at the table

- **Match 1 · Mafia won.** Fern as Mafia, Pip as Mafia, Ash as Townsfolk. 3 verified body selections. 👻 Round 1, night: Vinny Cannoli was caught · 🗳️ Round 1, vote: Pip voted out (Mafia!) · 👻 Round 2, night: Gina Gelato was caught · 🗳️ Round 2, vote: Mama Mozzare… voted out (not Mafia) · 👻 Round 3, night: Ash was caught. [ipad-r33-mafia-Fern-g1-end](round-33/ipad-r33-mafia-Fern-g1-end.jpg), [iphone-r33-mafia-Ash-g1-end](round-33/iphone-r33-mafia-Ash-g1-end.jpg), [iphone-r33-mafia-Pip-g1-end](round-33/iphone-r33-mafia-Pip-g1-end.jpg).

- **Match 2 · Mafia won.** Fern as Townsfolk, Pip as Detective, Ash as Townsfolk. 4 verified body selections. 👻 Round 1, night: Nonna Rosa was caught · 🗳️ Round 1, vote: Tony Meatball voted out (not Mafia) · 👻 Round 2, night: Ash was caught. [ipad-r33-mafia-Fern-g2-end](round-33/ipad-r33-mafia-Fern-g2-end.jpg), [iphone-r33-mafia-Ash-g2-end](round-33/iphone-r33-mafia-Ash-g2-end.jpg), [iphone-r33-mafia-Pip-g2-end](round-33/iphone-r33-mafia-Pip-g2-end.jpg).

Mafia saw teammate hints and the Detective could pick a character while awake. The Townsfolk saw closed eyes and could tap the sheep while they waited. Eliminations and role reveals were compared across the three pages. [ipad-r33-mafia-Fern-g1-night-1-body](round-33/ipad-r33-mafia-Fern-g1-night-1-body.jpg), [iphone-r33-mafia-Pip-g2-night-1-body](round-33/iphone-r33-mafia-Pip-g2-night-1-body.jpg).

The targeted Doctor replay stayed awake, protected the tapped character, and received the save message at dawn. [mafia SeatCheck doctor night](round-33/ipad-r33-mafia-SeatCheck-doctor-night.jpg), [mafia SeatCheck doctor dawn](round-33/ipad-r33-mafia-SeatCheck-doctor-dawn.jpg).

**Console.** No game errors or HTTP failures were logged on the six pages.

## Owner’s stair and side-on walking checks

Player-eye views cover the last steps, the top, and arrival. Apartments by the park uses the shared apartment stairs model. Door 31 enters the Velvet Room through its apartment hallway. The school hallway and classroom doors are on one playable level.

| Stair flight | PC player’s eyes | iPad player’s eyes |
| --- | --- | --- |
| Home 2 | [last steps](round-33/pc-r33-stairs-home-2-last-steps.jpg), [top](round-33/pc-r33-stairs-home-2-top.jpg), [arrival](round-33/pc-r33-stairs-home-2-arrival.jpg) | [last steps](round-33/ipad-r33-stairs-home-2-last-steps.jpg), [top](round-33/ipad-r33-stairs-home-2-top.jpg), [arrival](round-33/ipad-r33-stairs-home-2-arrival.jpg) |
| Home 3 | [last steps](round-33/pc-r33-stairs-home-3-last-steps.jpg), [top](round-33/pc-r33-stairs-home-3-top.jpg), [arrival](round-33/pc-r33-stairs-home-3-arrival.jpg) | [last steps](round-33/ipad-r33-stairs-home-3-last-steps.jpg), [top](round-33/ipad-r33-stairs-home-3-top.jpg), [arrival](round-33/ipad-r33-stairs-home-3-arrival.jpg) |
| Home 4 | [last steps](round-33/pc-r33-stairs-home-4-last-steps.jpg), [top](round-33/pc-r33-stairs-home-4-top.jpg), [arrival](round-33/pc-r33-stairs-home-4-arrival.jpg) | [last steps](round-33/ipad-r33-stairs-home-4-last-steps.jpg), [top](round-33/ipad-r33-stairs-home-4-top.jpg), [arrival](round-33/ipad-r33-stairs-home-4-arrival.jpg) |
| Home 5 | [last steps](round-33/pc-r33-stairs-home-5-last-steps.jpg), [top](round-33/pc-r33-stairs-home-5-top.jpg), [arrival](round-33/pc-r33-stairs-home-5-arrival.jpg) | [last steps](round-33/ipad-r33-stairs-home-5-last-steps.jpg), [top](round-33/ipad-r33-stairs-home-5-top.jpg), [arrival](round-33/ipad-r33-stairs-home-5-arrival.jpg) |
| Home 6 | [last steps](round-33/pc-r33-stairs-home-6-last-steps.jpg), [top](round-33/pc-r33-stairs-home-6-top.jpg), [arrival](round-33/pc-r33-stairs-home-6-arrival.jpg) | [last steps](round-33/ipad-r33-stairs-home-6-last-steps.jpg), [top](round-33/ipad-r33-stairs-home-6-top.jpg), [arrival](round-33/ipad-r33-stairs-home-6-arrival.jpg) |
| Friends Lane home 2 | [last steps](round-33/pc-r33-stairs-guest-home-2-last-steps.jpg), [top](round-33/pc-r33-stairs-guest-home-2-top.jpg), [arrival](round-33/pc-r33-stairs-guest-home-2-arrival.jpg) | [last steps](round-33/ipad-r33-stairs-guest-home-2-last-steps.jpg), [top](round-33/ipad-r33-stairs-guest-home-2-top.jpg), [arrival](round-33/ipad-r33-stairs-guest-home-2-arrival.jpg) |
| Friends Lane home 3 | [last steps](round-33/pc-r33-stairs-guest-home-3-last-steps.jpg), [top](round-33/pc-r33-stairs-guest-home-3-top.jpg), [arrival](round-33/pc-r33-stairs-guest-home-3-arrival.jpg) | [last steps](round-33/ipad-r33-stairs-guest-home-3-last-steps.jpg), [top](round-33/ipad-r33-stairs-guest-home-3-top.jpg), [arrival](round-33/ipad-r33-stairs-guest-home-3-arrival.jpg) |
| Park Apartments 2 | [last steps](round-33/pc-r33-stairs-apartments-2-last-steps.jpg), [top](round-33/pc-r33-stairs-apartments-2-top.jpg), [arrival](round-33/pc-r33-stairs-apartments-2-arrival.jpg) | [last steps](round-33/ipad-r33-stairs-apartments-2-last-steps.jpg), [top](round-33/ipad-r33-stairs-apartments-2-top.jpg), [arrival](round-33/ipad-r33-stairs-apartments-2-arrival.jpg) |
| Park Apartments 3 | [last steps](round-33/pc-r33-stairs-apartments-3-last-steps.jpg), [top](round-33/pc-r33-stairs-apartments-3-top.jpg), [arrival](round-33/pc-r33-stairs-apartments-3-arrival.jpg) | [last steps](round-33/ipad-r33-stairs-apartments-3-last-steps.jpg), [top](round-33/ipad-r33-stairs-apartments-3-top.jpg), [arrival](round-33/ipad-r33-stairs-apartments-3-arrival.jpg) |
| Vet 2 | [last steps](round-33/pc-r33-stairs-vet-2-last-steps.jpg), [top](round-33/pc-r33-stairs-vet-2-top.jpg), [arrival](round-33/pc-r33-stairs-vet-2-arrival.jpg) | [last steps](round-33/ipad-r33-stairs-vet-2-last-steps.jpg), [top](round-33/ipad-r33-stairs-vet-2-top.jpg), [arrival](round-33/ipad-r33-stairs-vet-2-arrival.jpg) |
| Pet Shop 2 | [last steps](round-33/pc-r33-stairs-pet-shop-2-last-steps.jpg), [top](round-33/pc-r33-stairs-pet-shop-2-top.jpg), [arrival](round-33/pc-r33-stairs-pet-shop-2-arrival.jpg) | [last steps](round-33/ipad-r33-stairs-pet-shop-2-last-steps.jpg), [top](round-33/ipad-r33-stairs-pet-shop-2-top.jpg), [arrival](round-33/ipad-r33-stairs-pet-shop-2-arrival.jpg) |
| Pet Shop 3 | [last steps](round-33/pc-r33-stairs-pet-shop-3-last-steps.jpg), [top](round-33/pc-r33-stairs-pet-shop-3-top.jpg), [arrival](round-33/pc-r33-stairs-pet-shop-3-arrival.jpg) | [last steps](round-33/ipad-r33-stairs-pet-shop-3-last-steps.jpg), [top](round-33/ipad-r33-stairs-pet-shop-3-top.jpg), [arrival](round-33/ipad-r33-stairs-pet-shop-3-arrival.jpg) |

**Open at the top** on both Pet Shop stair flights. Home floors 2–6, the Park Apartments flights and the Vet landing show a window and wall ahead before the fade. Each destination is open after the fade. This is the existing R23 stair sightline issue. [stairs school hall](round-33/pc-r33-stairs-school-hall.jpg), [stairs school history](round-33/ipad-r33-stairs-school-history.jpg), [apartment door 31](round-33/pc-r33-apartment-door-31.jpg), [velvet door 31 arrival](round-33/ipad-r33-velvet-door-31-arrival.jpg).

**Side-on walking.** The outside view showed alternating arm and leg swing and torso bob. Arms swung from -0.44 to 0.44 rad and legs from -0.55 to 0.55 rad, with 3.4 cm of torso bob. The follow camera recorded the remote body turn by 80°. [Walk and turn](round-33/gait-close-W.webm), [Sidestep](round-33/gait-close-D.webm), [Sprint](round-33/gait-close-run.webm).

- **Club regular.** Arm swing ranged from -0.44 to 0.44 rad and leg swing from -0.55 to 0.55 rad. Torso bob spanned 3.2 cm in the captured stride. [Side-on film](round-33/side-club-regular.webm).

- **Town pedestrian.** Arm swing ranged from -0.44 to 0.44 rad and leg swing from -0.55 to 0.55 rad. Torso bob spanned 3.3 cm in the captured stride. [Side-on film](round-33/side-townsfolk.webm).

- **Town friend.** Arm swing ranged from -0.44 to 0.44 rad and leg swing from -0.55 to 0.55 rad. Torso bob spanned 3.5 cm in the captured stride. [Side-on film](round-33/side-town-friend.webm).

## Confirmed new findings

| ID | Severity | Where | Reproduction and follow-up | Screenshot |
| --- | ---: | --- | --- | --- |
| A01 | 1 | Market, facing the exit from `(0.10, 1.80)` and the other shop exits at the same local position | The baked fixture batch submitted 31,808 triangles in the PC exit sample. All 31,808 were fully outside the main camera’s clip volume across PC and phone. Turning back toward the counter put part of the same batch in view. Shared-batch repeats sent 12,132 offscreen triangles at the Café, 5,868 offscreen triangles at the Bakery, 4,472 offscreen triangles at the Ice Cream Shop. | [frustum market door](round-33/pc-r33-frustum-market-door.jpg), [frustum market door](round-33/iphone-r33-frustum-market-door.jpg), [frustum market counter](round-33/pc-r33-frustum-market-counter.jpg), [frustum cafe door](round-33/pc-r33-frustum-cafe-door.jpg), [frustum bakery door](round-33/pc-r33-frustum-bakery-door.jpg), [frustum icecream door](round-33/pc-r33-frustum-icecream-door.jpg) |
| B01 | 1 | Bakery, left wall near `(−5.70, −1.00)` | The wall bread display is a plain brown slab. All 12 ray samples hit its solid face before the bread geometry. The modeled rolls and their outlines are entirely inside the slab. The face starts at x −5.45 m and the roll geometry stays behind x −5.52 m. The result matched at noon and after dark on PC and sideways iPhone. | [town bakery shelf front 0](round-33/pc-r33-town-bakery-shelf-front-0.jpg), [town bakery shelf oblique 1](round-33/iphone-r33-town-bakery-shelf-oblique-1.jpg) |
| B02 | 1 | Velvet Room card room, watcher seats near `(11.00, −5.00)` | When a new player takes a just-used lane, the gallery shows the prior player’s dart with the new name and a score of zero. The active player and shared state have an empty history. After **Again**, the gallery cache also kept the previous game’s hits until a fresh throw. | [ipad-r33-town-darts-new-player-before-throw-1](round-33/ipad-r33-town-darts-new-player-before-throw-1.jpg), [pc-r33-town-darts-new-player-before-throw-2](round-33/pc-r33-town-darts-new-player-before-throw-2.jpg) |
| B03 | 1 | Velvet Room Mafia table, Townsfolk seat `(0.00, −1.87)` | Start a new match on the same page as Townsfolk. The sheep counter starts at zero stars. The first tap restores stars from the previous match even though the new match has fewer than five taps. Reproduced by tapping the moving sheep in the regular night view on both touch layouts. | [sheep repeat new match](round-33/iphone-r33-sheep-repeat-new-match.jpg), [sheep repeat after one](round-33/iphone-r33-sheep-repeat-after-one.jpg), [sheep repeat new match](round-33/ipad-r33-sheep-repeat-new-match.jpg), [sheep repeat after one](round-33/ipad-r33-sheep-repeat-after-one.jpg) |
| C01 | 2 | Velvet Room card room, left board lane `(7.55, −7.12)` | Two friends press **Play darts** while the left board looks free. Both keep playing from that board after presence catches up. Each page names its own player on lane one. The observer sees one name. A sequential claim reports the occupied lane and starting on the other board works. | [ipad-r33-town-darts-race-1-Bea](round-33/ipad-r33-town-darts-race-1-Bea.jpg), [ipad-r33-town-darts-race-2-Bea](round-33/ipad-r33-town-darts-race-2-Bea.jpg), [iphone-r33-town-darts-race-1-Rae](round-33/iphone-r33-town-darts-race-1-Rae.jpg), [iphone-r33-town-darts-race-2-Rae](round-33/iphone-r33-town-darts-race-2-Rae.jpg), [pc-r33-town-darts-race-1-Milo](round-33/pc-r33-town-darts-race-1-Milo.jpg), [pc-r33-town-darts-race-2-Milo](round-33/pc-r33-town-darts-race-2-Milo.jpg), [ipad-r33-town-darts-two-boards-control-1](round-33/ipad-r33-town-darts-two-boards-control-1.jpg), [pc-r33-town-darts-two-boards-control-2](round-33/pc-r33-town-darts-two-boards-control-2.jpg) |
| C02 | 2 | Beach campsite, first berth `(−25.75, 6.47)` | Two guests enter an empty tent during the same presence interval. Both choose the first berth and stay at identical coordinates after presence catches up. The owner remains awake. Repeating the same inputs one at a time put the guests in different berths. The sequential third-camper recheck passed. | [camp race 0 Mo](round-33/pc-r33-camp-race-0-Mo.jpg), [camp race 1 Mo](round-33/pc-r33-camp-race-1-Mo.jpg), [camp race sequential control](round-33/pc-r33-camp-race-sequential-control.jpg) |

**Confirmed new findings** A 1 · B 3 · C 2.

## Suggested fix order

| Priority | ID | Likely cause and change |
| ---: | --- | --- |
| 1 | C01 | `js/09-mainloop.js` · `dtStart`, `dtTaken`, `dtLanes`. Resolve simultaneous lane claims after presence updates. Keep the two-board sequential control. |
| 2 | C02 | `js/02-world.js` · `tentSleep`, and the tent occupancy path in `js/03-game.js` · `mpTick`. Reconcile simultaneous claims when the peer’s sleeping position arrives. Move the later camper to the remaining free berth. |
| 3 | B02 | `js/09-mainloop.js` · `dtPip`, `dtLanes`. Scope its retained darts to the player and game generation, preserving the intended pause between rounds. |
| 4 | A01 | `js/02-world.js` · `buildMarket / shelfUnit`, `buildCafe`, `buildBakery`, `buildIceCream`. Give the front, back and side displays separate bounds so a player walking out can cull most fixtures. |
| 5 | B01 | `js/02-world.js` · `buildBakery`. Use a recessed or open shelf, or move the rolls in front of the solid display face. |
| 6 | B03 | `js/09-mainloop.js` · `mfPlay` and `mfEndGame`. Reset `MF.sheep` when starting a new match, or initialize the HUD to its persistent value if lifetime stars are intentional. |

## Self-review

Every retained new finding has an independent repeat or a differential control. I checked the older train overlap, the home and apartment stair sightlines, and the five old Mafia rows separately. The Ice Pop actionability timeout cleared on replay, and the normal touch purchase charged the listed six coins. For the two simultaneous-claim reproductions, I delayed only the relay’s presence publication until both normal button presses arrived. The sequential controls used immediate publication. The off-camera triangle count uses whole triangles excluded by a common clip plane. FPS and geometry estimates were kept with their actual device profile and render setup.

## Lag and geometry

Each window ran for at least 5 seconds and counted only `requestAnimationFrame` callbacks that drew the main camera. The renderer used SwiftShader at device-pixel ratio 1. Six-player and other test sessions shared this machine during PC captures, so the numbers describe this software-rendering setup at the three viewport sizes. Triangles and draws below come from the ranked main-camera frame, and textures are loaded resources.

| Scene | Profile | FPS | Seconds | Frames | Triangles | Draws | Textures | Screenshot |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Café counter | PC | 0.49 ✓ | 6.15 | 3 | 16,132 | 42 | 32 | [View](round-33/pc-perf-r33-cafe-counter.jpg) |
| Café counter · sideways iPhone | iPhone | 0.35 ✓ | 5.77 | 2 | 14,116 | 42 | 32 | [View](round-33/iphone-perf-r33-cafe-counter-iphone.jpg) |
| Café exit view | PC | 1.29 ✓ | 5.43 | 7 | 12,948 | 14 | 32 | [View](round-33/pc-perf-r33-cafe-door.jpg) |
| Café exit view · sideways iPhone | iPhone | 1.82 ✓ | 5.50 | 10 | 13,404 | 27 | 32 | [View](round-33/iphone-perf-r33-cafe-door-iphone.jpg) |
| Café side tables | PC | 1.13 ✓ | 5.33 | 6 | 13,076 | 16 | 32 | [View](round-33/pc-perf-r33-cafe-side.jpg) |
| Bakery counter | PC | 0.71 ✓ | 5.63 | 4 | 9,280 | 51 | 35 | [View](round-33/pc-perf-r33-bakery-counter.jpg) |
| Bakery counter · iPad | iPad | 0.66 ✓ | 6.08 | 4 | 13,400 | 53 | 30 | [View](round-33/ipad-perf-r33-bakery-counter-ipad.jpg) |
| Bakery west bread display | PC | 0.91 ✓ | 5.48 | 5 | 6,324 | 12 | 35 | [View](round-33/pc-perf-r33-bakery-side.jpg) |
| Bakery exit view | PC | 0.76 ✓ | 5.27 | 4 | 6,324 | 12 | 35 | [View](round-33/pc-perf-r33-bakery-door.jpg) |
| Bakery exit view · sideways iPhone | iPhone | 1.56 ✓ | 5.12 | 8 | 6,648 | 14 | 33 | [View](round-33/iphone-perf-r33-bakery-door-iphone.jpg) |
| Ice Cream Shop counter | PC | 0.83 ✓ | 6.05 | 5 | 6,696 | 45 | 38 | [View](round-33/pc-perf-r33-icecream-counter.jpg) |
| Ice Cream Shop counter · iPad | iPad | 0.99 ✓ | 5.05 | 5 | 6,336 | 50 | 33 | [View](round-33/ipad-perf-r33-icecream-counter-ipad.jpg) |
| Ice Cream Shop exit view | PC | 0.99 ✓ | 5.07 | 5 | 4,928 | 12 | 38 | [View](round-33/pc-perf-r33-icecream-door.jpg) |
| Ice Cream Shop exit view · sideways iPhone | iPhone | 2.58 ✓ | 5.03 | 13 | 4,940 | 13 | 34 | [View](round-33/iphone-perf-r33-icecream-door-iphone.jpg) |
| Market register | PC | 0.77 ✓ | 5.18 | 4 | 33,394 | 25 | 40 | [View](round-33/pc-perf-r33-market-counter.jpg) |
| Market register · sideways iPhone | iPhone | 1.71 ✓ | 5.27 | 9 | 33,394 | 25 | 36 | [View](round-33/iphone-perf-r33-market-counter-iphone.jpg) |
| Market produce and shelves | PC | 0.70 ✓ | 5.72 | 4 | 36,142 | 45 | 41 | [View](round-33/pc-perf-r33-market-shelves.jpg) |
| Market exit view | PC | 0.63 ✓ | 6.40 | 4 | 32,432 | 12 | 41 | [View](round-33/pc-perf-r33-market-door.jpg) |
| Market exit view · sideways iPhone | iPhone | 2.52 ✓ | 5.15 | 13 | 34,844 | 23 | 36 | [View](round-33/iphone-perf-r33-market-door-iphone.jpg) |
| Market Street pavement | PC | 0.15 ✓ | 6.72 | 1 | 428,233 | 212 | 49 | [View](round-33/pc-perf-r33-market-street.jpg) |
| Market Street crossroads | PC | 0.17 ✓ | 17.83 | 3 | 374,752 | 197 | 62 | [View](round-33/pc-perf-r33-market-crosswalk.jpg) |
| Toy Store train | PC | 0.94 ✓ | 5.32 | 5 | 18,880 | 46 | 63 | [View](round-33/pc-perf-r33-toy-train.jpg) |
| Toy Store train · iPad | iPad | 1.07 ✓ | 5.60 | 6 | 16,992 | 25 | 34 | [View](round-33/ipad-perf-r33-toy-train-ipad.jpg) |
| Toy Store castle plinth | PC | 0.55 ✓ | 7.28 | 4 | 22,630 | 49 | 66 | [View](round-33/pc-perf-r33-toy-castle.jpg) |
| Beach sandcastle | PC | 0.70 ✓ | 5.75 | 4 | 46,758 | 71 | 66 | [View](round-33/pc-perf-r33-beach-castle.jpg) |
| Beach sandcastle · iPad | iPad | 0.69 ✓ | 5.83 | 4 | 39,012 | 68 | 34 | [View](round-33/ipad-perf-r33-beach-castle-ipad.jpg) |
| Friends Lane house layout | PC | 0.94 ✓ | 5.32 | 5 | 3,336 | 61 | 67 | [View](round-33/pc-perf-r33-friend-house.jpg) |
| Friends Lane house layout · iPad | iPad | 0.94 ✓ | 6.37 | 6 | 3,264 | 58 | 36 | [View](round-33/ipad-perf-r33-friend-house-ipad.jpg) |
| Friends Lane guest room while visiting · iPad | iPad | 0.97 ✓ | 5.17 | 5 | 3,356 | 13 | 36 | [View](round-33/ipad-perf-r33-friends-guest-live-ipad.jpg) |
| Friends Lane street | PC | 0.17 ✓ | 11.63 | 2 | 351,928 | 116 | 71 | [View](round-33/pc-perf-r33-friends-lane.jpg) |
| Velvet Room table | PC | 0.29 ✓ | 10.27 | 3 | 49,504 | 402 | 89 | [View](round-33/pc-perf-r33-club-mafia.jpg) |
| Darts 2 boards | PC | 0.80 ✓ | 5.02 | 4 | 21,348 | 22 | 89 | [View](round-33/pc-perf-r33-club-darts.jpg) |
| Darts 2 boards · sideways iPhone | iPhone | 1.28 ✓ | 5.45 | 7 | 21,360 | 23 | 42 | [View](round-33/iphone-perf-r33-club-darts-iphone.jpg) |

The slowest measured window was **Market Street pavement** at **0.15 rendered FPS** (1 frames over 6.72 seconds).

The highest triangle sample was **Market Street pavement** with **428,233 triangles** and **212 draws**. Its largest single submission was buildSky, distant hills and trees · baked mesh outline at **25,670 triangles**. The camera frustum contained about **190,483 triangles** on shadow casters and **0** transparent or glow meshes, with 1 HemisphereLight, 1 DirectionalLight shadow. The frustum counts describe geometry and effects in view. Individual light timings would need a separate GPU profile.

**Geometry candidates**

- **Café row.** Give seating, display cases and back-room fittings independent bounds. Check hidden faces behind cabinets and under food trays. Lower segment counts for small toppings at normal viewing distance. Keep the signs legible.
- **Market.** Preserve shelf and fruit silhouettes. Give the produce island, each shelf bay and the counter their own bounds so looking at the door can cull them. Test lower fruit segment counts at normal viewing distance.
- **Market Street and Friends Lane.** Chunk distant ground and roofs by location. Keep readable gate and door markers. Try fewer segments on far trees, small lamps and landscaping. Trim buried house joins.
- **Train and castles.** Keep the moving train separate from the table. Preserve wheel and tower silhouettes. Check hidden faces at the train’s table contact and between the sandcastle towers and wall. The beach batch is already tracked in R24 A01.
- **Velvet Room.** Preserve the nearby faces and readout textures. Separate the card room batches. Lower the segment count on rings used only in the distance or at small screen sizes.

**Ten largest submitted meshes at each sample**

Each ranking is a single main-camera frame adjacent to the timing window, ordered by submitted triangles. The table shows every submission when the frame has fewer than ten. It excludes shadow-camera draws and includes instanced submissions. Home upper-floor samples retain the 40 m floor offset. A copy count compares the submitted vertex-array shape, triangle count and face side, so it includes matching visible instances and independently built matching parts. Colour variants can share a shape. Unnamed baked meshes are identified by their builder and batch. Their sizes and centres distinguish rows with the same label. Baked meshes often store vertices offset from the object's origin, so the position column is the mesh origin, and some batches share it.

<details>
<summary>Café counter · 16,132 triangles in the ranked frame</summary>

View `cafe (0.25, 1.90)` at 12:12. Sources include `js/02-world.js buildCafe / foodModel`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 8,390 triangles on visible shadow casters. Largest estimated groups were cafe (13,058 triangles), Group (3,002 triangles), player body (72 triangles). [Screenshot](round-33/pc-perf-r33-cafe-counter.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCafe / foodModel, batch 1 · baked mesh | 11.56 × 3.30 × 8.52 | 0.00, 0.00, 0.00 | 6,302 | 1 | 6,302 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildCafe / foodModel, batch 1 · baked mesh outline | 11.66 × 2.80 × 8.59 | 0.00, 0.00, 0.00 | 5,410 | 1 | 5,410 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildCafe / foodModel scene group · baked mesh | 0.96 × 0.51 × 0.54 | -3.30, 1.17, -2.15 | 1,164 | 1 | 1,164 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCafe / foodModel scene group · baked mesh outline | 1.02 × 0.57 × 0.59 | -3.30, 1.17, -2.15 | 1,068 | 1 | 1,068 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCafe / foodModel, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildCafe / foodModel, batch 1 · baked mesh | 5.40 × 0.20 × 3.79 | 0.00, 0.00, 0.00 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildCafe / foodModel, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildCafe / foodModel, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Mr. Mocha / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 0.30, 1.10, -4.00 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildCafe / foodModel scene group · baked mesh outline | 0.78 × 0.78 × 0.78 | -3.30, 0.00, -2.15 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Café counter · sideways iPhone · 14,116 triangles in the ranked frame</summary>

View `cafe (0.25, 1.90)` at 12:12. Sources include `js/02-world.js buildCafe / foodModel`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 7,382 triangles on visible shadow casters. Largest estimated groups were cafe (13,058 triangles), Group (986 triangles), player body (72 triangles). [Screenshot](round-33/iphone-perf-r33-cafe-counter-iphone.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCafe / foodModel, batch 1 · baked mesh | 11.56 × 3.30 × 8.52 | 0.00, 0.00, 0.00 | 6,302 | 1 | 6,302 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildCafe / foodModel, batch 1 · baked mesh outline | 11.66 × 2.80 × 8.59 | 0.00, 0.00, 0.00 | 5,410 | 1 | 5,410 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildCafe / foodModel, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCafe / foodModel, batch 1 · baked mesh | 5.40 × 0.20 × 3.79 | 0.00, 0.00, 0.00 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCafe / foodModel, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildCafe / foodModel, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildCafe / foodModel scene group · baked mesh | 0.60 × 0.51 × 0.54 | -2.42, 1.04, -1.41 | 156 | 2 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Mr. Mocha / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 0.30, 1.10, -4.00 | 156 | 2 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildCafe / foodModel scene group · baked mesh outline | 0.66 × 0.57 × 0.59 | -2.42, 1.04, -1.41 | 60 | 2 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildCafe / foodModel scene group · baked mesh outline | 0.78 × 0.78 × 0.78 | -2.42, 0.02, -1.41 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Café exit view · 12,948 triangles in the ranked frame</summary>

View `cafe (0.10, 1.80)` at 12:12. Sources include `js/02-world.js buildCafe`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 6,782 triangles on visible shadow casters. Largest estimated groups were cafe (12,888 triangles), player body (60 triangles). [Screenshot](round-33/pc-perf-r33-cafe-door.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCafe, batch 1 · baked mesh | 11.56 × 3.30 × 8.52 | 0.00, 0.00, 0.00 | 6,302 | 1 | 6,302 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildCafe, batch 1 · baked mesh outline | 11.66 × 2.80 × 8.59 | 0.00, 0.00, 0.00 | 5,410 | 1 | 5,410 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildCafe, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCafe, batch 1 · baked mesh | 5.40 × 0.20 × 3.79 | 0.00, 0.00, 0.00 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCafe, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildCafe, batch 0 · baked mesh | 12.06 × 1.30 × 3.00 | 0.00, 0.00, 0.00 | 24 | 1 | 24 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | -0.00, 1.45, 1.88 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 0.23, 1.48, 1.89 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 0.37, 1.34, 1.66 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 0.09, 1.54, 1.67 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Café exit view · sideways iPhone · 13,404 triangles in the ranked frame</summary>

View `cafe (0.10, 1.80)` at 12:12. Sources include `js/02-world.js buildCafe`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 7,070 triangles on visible shadow casters. Largest estimated groups were cafe (12,888 triangles), Group (444 triangles), player body (72 triangles). [Screenshot](round-33/iphone-perf-r33-cafe-door-iphone.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCafe, batch 1 · baked mesh | 11.56 × 3.30 × 8.52 | 0.00, 0.00, 0.00 | 6,302 | 1 | 6,302 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildCafe, batch 1 · baked mesh outline | 11.66 × 2.80 × 8.59 | 0.00, 0.00, 0.00 | 5,410 | 1 | 5,410 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildCafe, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCafe, batch 1 · baked mesh | 5.40 × 0.20 × 3.79 | 0.00, 0.00, 0.00 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCafe, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildCafe scene group · baked mesh | 0.62 × 0.51 × 0.54 | 1.13, 1.29, 2.89 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildCafe scene group · baked mesh outline | 0.68 × 0.57 × 0.59 | 1.13, 1.29, 2.89 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildCafe scene group · baked mesh outline | 0.19 × 0.57 × 0.21 | 1.16, 1.23, 2.56 | 24 | 2 | 24 | Already low polygon. |
| 9 | buildCafe scene group · baked mesh outline | 0.25 × 0.68 × 0.33 | 1.14, 0.73, 2.77 | 24 | 2 | 24 | Already low polygon. |
| 10 | buildCafe scene group · baked mesh outline | 0.25 × 0.68 × 0.33 | 1.12, 0.73, 3.02 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Café side tables · 13,076 triangles in the ranked frame</summary>

View `cafe (-3.15, -0.06)` at 12:12. Sources include `js/02-world.js buildCafe`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 6,922 triangles on visible shadow casters. Largest estimated groups were cafe (12,876 triangles), player body (200 triangles). [Screenshot](round-33/pc-perf-r33-cafe-side.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCafe, batch 1 · baked mesh | 11.56 × 3.30 × 8.52 | 0.00, 0.00, 0.00 | 6,302 | 1 | 6,302 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildCafe, batch 1 · baked mesh outline | 11.66 × 2.80 × 8.59 | 0.00, 0.00, 0.00 | 5,410 | 1 | 5,410 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildCafe, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCafe, batch 1 · baked mesh | 5.40 × 0.20 × 3.79 | 0.00, 0.00, 0.00 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCafe, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | -3.29, 1.33, -0.04 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | -3.10, 1.33, 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildCafe, batch 0 · baked mesh | 12.06 × 1.30 × 3.00 | 0.00, 0.00, 0.00 | 24 | 1 | 24 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -3.07, 1.47, 0.10 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | -3.26, 1.45, -0.03 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Bakery counter · 9,280 triangles in the ranked frame</summary>

View `bakery (0.25, 1.85)` at 12:12. Sources include `js/02-world.js buildBakery / glassCase`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 4,836 triangles on visible shadow casters. Largest estimated groups were bakery (6,434 triangles), Group (2,774 triangles), player body (72 triangles). [Screenshot](round-33/pc-perf-r33-bakery-counter.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBakery / glassCase, batch 1 · baked mesh | 11.35 × 1.80 × 6.70 | 0.00, 0.00, 0.00 | 3,492 | 1 | 3,492 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBakery / glassCase, batch 1 · baked mesh outline | 11.41 × 1.86 × 6.76 | 0.00, 0.00, 0.00 | 2,376 | 1 | 2,376 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBakery / glassCase scene group · baked mesh | 0.62 × 0.73 × 0.54 | -0.27, 1.23, -1.95 | 408 | 1 | 408 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Mrs. Crumb / buildActors · baked mesh | 0.62 × 0.51 × 0.70 | 2.00, 1.30, -4.20 | 408 | 1 | 408 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBakery / glassCase scene group · baked mesh outline | 0.68 × 0.79 × 0.59 | -0.27, 1.23, -1.95 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Mrs. Crumb / buildActors · baked mesh outline | 0.68 × 0.57 × 0.75 | 2.00, 1.30, -4.20 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildBakery / glassCase, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Mrs. Crumb / buildActors · baked mesh outline | 0.63 × 0.56 × 0.61 | 2.00, 1.37, -4.20 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Mrs. Crumb / buildActors · baked mesh | 0.60 × 0.54 × 0.58 | 2.00, 1.37, -4.20 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBakery / glassCase scene group · baked mesh | 0.62 × 0.51 × 0.54 | -0.03, 1.28, 1.12 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Bakery counter · iPad · 13,400 triangles in the ranked frame</summary>

View `bakery (0.25, 1.85)` at 12:12. Sources include `js/02-world.js buildBakery / glassCase`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 6,896 triangles on visible shadow casters. Largest estimated groups were Group (6,906 triangles), bakery (6,434 triangles), player body (60 triangles). [Screenshot](round-33/ipad-perf-r33-bakery-counter-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBakery / glassCase, batch 1 · baked mesh | 11.35 × 1.80 × 6.70 | 0.00, 0.00, 0.00 | 3,492 | 1 | 3,492 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBakery / glassCase, batch 1 · baked mesh outline | 11.41 × 1.86 × 6.76 | 0.00, 0.00, 0.00 | 2,376 | 1 | 2,376 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBakery / glassCase scene group · baked mesh | 0.66 × 0.63 × 0.60 | 1.04, 1.27, -0.37 | 1,276 | 2 | 1,276 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildBakery / glassCase scene group · baked mesh | 0.66 × 0.63 × 0.60 | -2.55, 1.18, -2.07 | 1,276 | 2 | 1,276 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBakery / glassCase scene group · baked mesh outline | 0.72 × 0.69 × 0.65 | 1.04, 1.27, -0.37 | 1,180 | 2 | 1,180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildBakery / glassCase scene group · baked mesh outline | 0.72 × 0.69 × 0.65 | -2.55, 1.18, -2.07 | 1,180 | 2 | 1,180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Mrs. Crumb / buildActors · baked mesh | 0.62 × 0.51 × 0.70 | 2.00, 1.30, -4.20 | 408 | 1 | 408 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Mrs. Crumb / buildActors · baked mesh outline | 0.68 × 0.57 × 0.75 | 2.00, 1.30, -4.20 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildBakery / glassCase, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Mrs. Crumb / buildActors · baked mesh outline | 0.63 × 0.56 × 0.61 | 2.00, 1.37, -4.20 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Bakery west bread display · 6,324 triangles in the ranked frame</summary>

View `bakery (-3.10, -0.90)` at 12:12. Sources include `js/02-world.js buildBakery`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 3,564 triangles on visible shadow casters. Largest estimated groups were bakery (6,252 triangles), player body (72 triangles). [Screenshot](round-33/pc-perf-r33-bakery-side.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBakery, batch 1 · baked mesh | 11.35 × 1.80 × 6.70 | 0.00, 0.00, 0.00 | 3,492 | 1 | 3,492 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBakery, batch 1 · baked mesh outline | 11.41 × 1.86 × 6.76 | 0.00, 0.00, 0.00 | 2,376 | 1 | 2,376 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBakery, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildBakery, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 0.00, 0.00, 0.00 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -3.21, 1.48, -0.77 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | -3.17, 1.45, -1.00 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | -2.97, 1.54, -0.88 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -2.91, 1.33, -1.14 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -2.99, 1.33, -0.61 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | -2.97, 1.33, -0.88 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Bakery exit view · 6,324 triangles in the ranked frame</summary>

View `bakery (0.10, 1.80)` at 12:12. Sources include `js/02-world.js buildBakery`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 3,552 triangles on visible shadow casters. Largest estimated groups were bakery (6,264 triangles), player body (60 triangles). [Screenshot](round-33/pc-perf-r33-bakery-door.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBakery, batch 1 · baked mesh | 11.35 × 1.80 × 6.70 | 0.00, 0.00, 0.00 | 3,492 | 1 | 3,492 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBakery, batch 1 · baked mesh outline | 11.41 × 1.86 × 6.76 | 0.00, 0.00, 0.00 | 2,376 | 1 | 2,376 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBakery, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildBakery, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 0.00, 0.00, 0.00 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 0.02, 1.45, 1.88 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 0.25, 1.47, 1.89 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -0.16, 1.34, 1.64 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 0.11, 1.33, 1.67 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 0.12, 1.54, 1.67 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildBakery, batch 0 · baked mesh | 1.24 × 2.26 × 0.16 | 0.00, 0.00, 0.00 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Bakery exit view · sideways iPhone · 6,648 triangles in the ranked frame</summary>

View `bakery (0.10, 1.80)` at 12:12. Sources include `js/02-world.js buildBakery`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 3,564 triangles on visible shadow casters. Largest estimated groups were bakery (6,264 triangles), Group (312 triangles), player body (72 triangles). [Screenshot](round-33/iphone-perf-r33-bakery-door-iphone.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBakery, batch 1 · baked mesh | 11.35 × 1.80 × 6.70 | 0.00, 0.00, 0.00 | 3,492 | 1 | 3,492 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBakery, batch 1 · baked mesh outline | 11.41 × 1.86 × 6.76 | 0.00, 0.00, 0.00 | 2,376 | 1 | 2,376 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBakery scene group · baked mesh outline | 0.68 × 0.79 × 0.59 | 0.06, 1.28, 1.26 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildBakery, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBakery, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 0.00, 0.00, 0.00 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 0.01, 1.45, 1.88 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 0.25, 1.48, 1.89 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -0.16, 1.34, 1.64 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 0.38, 1.32, 1.66 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 0.11, 1.33, 1.67 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Ice Cream Shop counter · 6,696 triangles in the ranked frame</summary>

View `icecream (1.25, 1.12)` at 12:12. Sources include `js/02-world.js buildIceCream / glassCase`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 3,914 triangles on visible shadow casters. Largest estimated groups were icecream (4,870 triangles), Group (1,754 triangles), player body (72 triangles). [Screenshot](round-33/pc-perf-r33-icecream-counter.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildIceCream / glassCase, batch 1 · baked mesh | 10.13 × 3.02 × 6.60 | 0.00, 0.00, 0.00 | 2,822 | 1 | 2,822 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildIceCream / glassCase, batch 1 · baked mesh outline | 10.20 × 3.08 × 6.66 | 0.00, 0.00, 0.00 | 1,650 | 1 | 1,650 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildIceCream / glassCase scene group · baked mesh | 0.62 × 0.73 × 0.54 | 0.05, 1.02, 0.92 | 408 | 1 | 408 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildIceCream / glassCase scene group · baked mesh outline | 0.68 × 0.79 × 0.59 | 0.05, 1.02, 0.92 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildIceCream / glassCase, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildIceCream / glassCase scene group · baked mesh | 0.64 × 0.81 × 0.55 | -0.29, 1.03, -2.50 | 192 | 1 | 192 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Mr. Sprinkles / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 2.10, 1.30, -4.20 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildIceCream / glassCase scene group · baked mesh outline | 0.70 × 0.87 × 0.60 | -0.29, 1.03, -2.50 | 96 | 1 | 96 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildIceCream / glassCase, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 0.00, 0.00, 0.00 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Mr. Sprinkles / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | 2.10, 1.30, -4.20 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Ice Cream Shop counter · iPad · 6,336 triangles in the ranked frame</summary>

View `icecream (1.25, 1.12)` at 12:12. Sources include `js/02-world.js buildIceCream / glassCase`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 3,734 triangles on visible shadow casters. Largest estimated groups were icecream (4,870 triangles), Group (1,406 triangles), player body (60 triangles). [Screenshot](round-33/ipad-perf-r33-icecream-counter-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildIceCream / glassCase, batch 1 · baked mesh | 10.13 × 3.02 × 6.60 | 0.00, 0.00, 0.00 | 2,822 | 1 | 2,822 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildIceCream / glassCase, batch 1 · baked mesh outline | 10.20 × 3.08 × 6.66 | 0.00, 0.00, 0.00 | 1,650 | 1 | 1,650 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildIceCream / glassCase, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildIceCream / glassCase scene group · baked mesh | 0.64 × 0.81 × 0.55 | -0.33, 1.18, -0.39 | 192 | 1 | 192 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildIceCream / glassCase scene group · baked mesh | 0.62 × 0.51 × 0.54 | 0.52, 1.30, -2.53 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Mr. Sprinkles / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 2.10, 1.30, -4.20 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildIceCream / glassCase scene group · baked mesh outline | 0.70 × 0.87 × 0.60 | -0.33, 1.18, -0.39 | 96 | 1 | 96 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildIceCream / glassCase, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 0.00, 0.00, 0.00 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildIceCream / glassCase scene group · baked mesh outline | 0.68 × 0.57 × 0.59 | 0.52, 1.30, -2.53 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Mr. Sprinkles / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | 2.10, 1.30, -4.20 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Ice Cream Shop exit view · 4,928 triangles in the ranked frame</summary>

View `icecream (0.10, 1.80)` at 22:11. Sources include `js/02-world.js buildIceCream`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 2,882 triangles on visible shadow casters. Largest estimated groups were icecream (4,868 triangles), player body (60 triangles). [Screenshot](round-33/pc-perf-r33-icecream-door.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildIceCream, batch 1 · baked mesh | 10.13 × 3.02 × 6.60 | 0.00, 0.00, 0.00 | 2,822 | 1 | 2,822 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildIceCream, batch 1 · baked mesh outline | 10.20 × 3.08 × 6.66 | 0.00, 0.00, 0.00 | 1,650 | 1 | 1,650 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildIceCream, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildIceCream, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 0.00, 0.00, 0.00 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 0.02, 1.45, 1.88 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 0.25, 1.48, 1.89 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -0.16, 1.34, 1.64 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 0.12, 1.54, 1.67 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 0.11, 1.33, 1.67 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildIceCream, batch 0 · baked mesh | 1.24 × 2.26 × 0.16 | 0.00, 0.00, 0.00 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Ice Cream Shop exit view · sideways iPhone · 4,940 triangles in the ranked frame</summary>

View `icecream (0.10, 1.80)` at 22:11. Sources include `js/02-world.js buildIceCream`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 2,894 triangles on visible shadow casters. Largest estimated groups were icecream (4,868 triangles), player body (72 triangles). [Screenshot](round-33/iphone-perf-r33-icecream-door-iphone.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildIceCream, batch 1 · baked mesh | 10.13 × 3.02 × 6.60 | 0.00, 0.00, 0.00 | 2,822 | 1 | 2,822 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildIceCream, batch 1 · baked mesh outline | 10.20 × 3.08 × 6.66 | 0.00, 0.00, 0.00 | 1,650 | 1 | 1,650 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildIceCream, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildIceCream, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 0.00, 0.00, 0.00 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 0.00, 1.45, 1.88 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 0.23, 1.48, 1.89 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -0.17, 1.32, 1.64 | 12 | 2 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 0.37, 1.33, 1.66 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 0.10, 1.33, 1.67 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 0.10, 1.54, 1.67 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Market register · 33,394 triangles in the ranked frame</summary>

View `market (3.30, 1.65)` at 12:12. Sources include `js/02-world.js buildMarket`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 19,868 triangles on visible shadow casters. Largest estimated groups were market (32,360 triangles), Group (962 triangles), player body (72 triangles). [Screenshot](round-33/pc-perf-r33-market-counter.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMarket, batch 1 · baked mesh | 13.80 × 2.05 × 7.35 | 0.00, 0.00, 0.00 | 19,268 | 1 | 19,268 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMarket, batch 1 · baked mesh outline | 13.86 × 2.11 × 7.41 | 0.00, 0.00, 0.00 | 12,540 | 1 | 12,540 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | Mr. Bun / buildActors · baked mesh | 0.62 × 0.73 × 0.54 | 4.90, 1.10, 0.95 | 408 | 1 | 408 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildMarket, batch 0 · baked mesh | 14.60 × 3.40 × 10.60 | 0.00, 0.00, 0.00 | 392 | 1 | 392 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Mr. Bun / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 4.90, 1.10, 0.95 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildMarket, batch 0 · baked mesh outline | 14.07 × 2.60 × 10.09 | 0.00, 0.00, 0.00 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Mr. Bun / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 4.71, 1.05, 0.73 | 24 | 2 | 24 | Already low polygon. |
| 8 | Mr. Bun / buildActors · baked mesh outline | 0.25 × 0.68 × 0.33 | 4.83, 0.62, 0.87 | 24 | 2 | 24 | Already low polygon. |
| 9 | Mr. Bun / buildActors · baked mesh outline | 0.25 × 0.68 × 0.33 | 4.97, 0.62, 1.03 | 24 | 2 | 24 | Already low polygon. |
| 10 | Mr. Bun / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 5.09, 1.05, 1.17 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Market register · sideways iPhone · 33,394 triangles in the ranked frame</summary>

View `market (3.30, 1.65)` at 12:12. Sources include `js/02-world.js buildMarket`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 19,868 triangles on visible shadow casters. Largest estimated groups were market (32,360 triangles), Group (962 triangles), player body (72 triangles). [Screenshot](round-33/iphone-perf-r33-market-counter-iphone.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMarket, batch 1 · baked mesh | 13.80 × 2.05 × 7.35 | 0.00, 0.00, 0.00 | 19,268 | 1 | 19,268 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMarket, batch 1 · baked mesh outline | 13.86 × 2.11 × 7.41 | 0.00, 0.00, 0.00 | 12,540 | 1 | 12,540 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | Mr. Bun / buildActors · baked mesh | 0.62 × 0.73 × 0.54 | 4.90, 1.10, 0.95 | 408 | 1 | 408 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildMarket, batch 0 · baked mesh | 14.60 × 3.40 × 10.60 | 0.00, 0.00, 0.00 | 392 | 1 | 392 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Mr. Bun / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 4.90, 1.10, 0.95 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildMarket, batch 0 · baked mesh outline | 14.07 × 2.60 × 10.09 | 0.00, 0.00, 0.00 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Mr. Bun / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 4.72, 1.05, 0.72 | 24 | 2 | 24 | Already low polygon. |
| 8 | Mr. Bun / buildActors · baked mesh outline | 0.25 × 0.68 × 0.33 | 4.84, 0.62, 0.87 | 24 | 2 | 24 | Already low polygon. |
| 9 | Mr. Bun / buildActors · baked mesh outline | 0.25 × 0.68 × 0.33 | 4.96, 0.62, 1.03 | 24 | 2 | 24 | Already low polygon. |
| 10 | Mr. Bun / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 5.08, 1.05, 1.18 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Market produce and shelves · 36,142 triangles in the ranked frame</summary>

View `market (-0.32, 3.55)` at 12:12. Sources include `js/02-world.js buildMarket / shelfUnit`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 21,248 triangles on visible shadow casters. Largest estimated groups were market (32,542 triangles), Group (3,528 triangles), player body (72 triangles). [Screenshot](round-33/pc-perf-r33-market-shelves.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMarket / shelfUnit, batch 1 · baked mesh | 13.80 × 2.05 × 7.35 | 0.00, 0.00, 0.00 | 19,268 | 1 | 19,268 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMarket / shelfUnit, batch 1 · baked mesh outline | 13.86 × 2.11 × 7.41 | 0.00, 0.00, 0.00 | 12,540 | 1 | 12,540 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMarket / shelfUnit scene group · baked mesh | 0.96 × 0.51 × 0.54 | 0.07, 1.24, 2.85 | 1,164 | 1 | 1,164 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildMarket / shelfUnit scene group · baked mesh outline | 1.02 × 0.57 × 0.59 | 0.07, 1.24, 2.85 | 1,068 | 1 | 1,068 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildMarket / shelfUnit, batch 0 · baked mesh | 14.60 × 3.40 × 10.60 | 0.00, 0.00, 0.00 | 392 | 1 | 392 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildMarket / shelfUnit scene group · baked mesh | 0.64 × 0.81 × 0.55 | -2.67, 1.21, -2.32 | 192 | 1 | 192 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildMarket / shelfUnit, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildMarket / shelfUnit, batch 0 · baked mesh outline | 14.07 × 2.60 × 10.09 | 0.00, 0.00, 0.00 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildMarket / shelfUnit scene group · baked mesh | 0.60 × 0.51 × 0.54 | -4.31, 1.03, -3.30 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildMarket / shelfUnit scene group · baked mesh outline | 0.70 × 0.87 × 0.60 | -2.67, 1.21, -2.32 | 96 | 1 | 96 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Market exit view · 32,432 triangles in the ranked frame</summary>

View `market (0.10, 1.80)` at 12:12. Sources include `js/02-world.js buildMarket`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 19,328 triangles on visible shadow casters. Largest estimated groups were market (32,372 triangles), player body (60 triangles). [Screenshot](round-33/pc-perf-r33-market-door.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMarket, batch 1 · baked mesh | 13.80 × 2.05 × 7.35 | 0.00, 0.00, 0.00 | 19,268 | 1 | 19,268 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMarket, batch 1 · baked mesh outline | 13.86 × 2.11 × 7.41 | 0.00, 0.00, 0.00 | 12,540 | 1 | 12,540 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMarket, batch 0 · baked mesh | 14.60 × 3.40 × 10.60 | 0.00, 0.00, 0.00 | 392 | 1 | 392 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildMarket, batch 0 · baked mesh outline | 14.07 × 2.60 × 10.09 | 0.00, 0.00, 0.00 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 0.25, 1.47, 1.89 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 0.02, 1.45, 1.88 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -0.16, 1.34, 1.64 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 0.11, 1.33, 1.67 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 0.12, 1.54, 1.67 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildMarket, batch 0 · baked mesh | 1.24 × 2.26 × 0.16 | 0.00, 0.00, 0.00 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Market exit view · sideways iPhone · 34,844 triangles in the ranked frame</summary>

View `market (0.10, 1.80)` at 12:12. Sources include `js/02-world.js buildMarket`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 20,588 triangles on visible shadow casters. Largest estimated groups were market (32,372 triangles), Group (2,400 triangles), player body (72 triangles). [Screenshot](round-33/iphone-perf-r33-market-door-iphone.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMarket, batch 1 · baked mesh | 13.80 × 2.05 × 7.35 | 0.00, 0.00, 0.00 | 19,268 | 1 | 19,268 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMarket, batch 1 · baked mesh outline | 13.86 × 2.11 × 7.41 | 0.00, 0.00, 0.00 | 12,540 | 1 | 12,540 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMarket scene group · baked mesh | 0.96 × 0.51 × 0.54 | 2.14, 1.18, 3.05 | 1,164 | 1 | 1,164 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildMarket scene group · baked mesh outline | 1.02 × 0.57 × 0.59 | 2.14, 1.18, 3.05 | 1,068 | 1 | 1,068 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildMarket, batch 0 · baked mesh | 14.60 × 3.40 × 10.60 | 0.00, 0.00, 0.00 | 392 | 1 | 392 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildMarket, batch 0 · baked mesh outline | 14.07 × 2.60 × 10.09 | 0.00, 0.00, 0.00 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildMarket scene group · baked mesh outline | 0.25 × 0.68 × 0.33 | 2.15, 0.66, 2.94 | 24 | 2 | 24 | Already low polygon. |
| 8 | buildMarket scene group · baked mesh outline | 0.25 × 0.68 × 0.33 | 2.13, 0.66, 3.17 | 24 | 2 | 24 | Already low polygon. |
| 9 | buildMarket scene group · baked mesh outline | 0.19 × 0.57 × 0.21 | 2.12, 1.13, 3.36 | 24 | 1 | 24 | Already low polygon. |
| 10 | buildMarket scene group · baked mesh | 0.19 × 0.62 × 0.27 | 2.15, 0.66, 2.94 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Market Street pavement · 428,233 triangles in the ranked frame</summary>

View `city (18.00, -8.70)` at 12:12. Sources include `js/02-world.js buildCity`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 190,483 triangles on visible shadow casters. Largest estimated groups were city (318,783 triangles), hills and far trees (55,540 triangles), farm static (23,596 triangles). [Screenshot](round-33/pc-perf-r33-market-street.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 0.00, 0.00, 0.00 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 0.00, 0.00, 0.00 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 0.00, 0.00, 0.00 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 0.00, 0.00, 0.00 | 9,512 | 1 | 9,512 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 0.00, 0.00, 0.00 | 9,438 | 1 | 9,438 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Market Street crossroads · 374,752 triangles in the ranked frame</summary>

View `city (10.00, -2.40)` at 22:11. Sources include `js/02-world.js buildCity`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 4 glow or transparent meshes and 149,576 triangles on visible shadow casters. Largest estimated groups were city (283,732 triangles), hills and far trees (53,860 triangles), Tree Park (18,788 triangles). [Screenshot](round-33/pc-perf-r33-market-crosswalk.jpg)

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
<summary>Toy Store train · 18,880 triangles in the ranked frame</summary>

View `toys (4.80, 0.72)` at 12:12. Sources include `js/02-world.js buildToyStore`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 10,610 triangles on visible shadow casters. Largest estimated groups were toys (16,624 triangles), Group (1,888 triangles), player body (368 triangles). [Screenshot](round-33/pc-perf-r33-toy-train.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 0.00, 0.00, 0.00 | 9,834 | 1 | 9,834 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 0.00, 0.00, 0.00 | 6,274 | 1 | 6,274 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildToyStore scene group · baked mesh outline | 0.72 × 0.69 × 0.65 | 2.29, 1.17, 0.25 | 1,180 | 1 | 1,180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildToyStore, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 4.74, 1.22, 0.80 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildToyStore scene group · baked mesh | 0.62 × 0.51 × 0.54 | -2.36, 1.03, 1.78 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildToyStore, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 0.00, 0.00, 0.00 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 4.66, 1.33, 0.73 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 4.83, 1.33, 0.87 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildToyStore scene group · baked mesh outline | 0.68 × 0.57 × 0.59 | -2.36, 1.03, 1.78 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Toy Store train · iPad · 16,992 triangles in the ranked frame</summary>

View `toys (4.80, 0.72)` at 12:12. Sources include `js/02-world.js buildToyStore`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 10,202 triangles on visible shadow casters. Largest estimated groups were toys (16,624 triangles), player body (368 triangles). [Screenshot](round-33/ipad-perf-r33-toy-train-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 0.00, 0.00, 0.00 | 9,834 | 1 | 9,834 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 0.00, 0.00, 0.00 | 6,274 | 1 | 6,274 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildToyStore, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 4.74, 1.22, 0.79 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildToyStore, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 0.00, 0.00, 0.00 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 4.66, 1.33, 0.73 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 4.83, 1.33, 0.86 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Toy Store display train / buildToyStore · Cylinder | 0.05 × 0.10 × 0.06 | 4.08, 0.78, 2.67 | 24 | 1 | 24 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 4.86, 1.48, 0.88 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 4.68, 1.45, 0.73 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Toy Store castle plinth · 22,630 triangles in the ranked frame</summary>

View `toys (1.70, 0.45)` at 12:12. Sources include `js/02-world.js buildToyStore / castle`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 12,054 triangles on visible shadow casters. Largest estimated groups were toys (19,254 triangles), Group (3,176 triangles), player body (200 triangles). [Screenshot](round-33/pc-perf-r33-toy-castle.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / castle, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 0.00, 0.00, 0.00 | 9,834 | 1 | 9,834 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / castle, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 0.00, 0.00, 0.00 | 6,274 | 1 | 6,274 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildToyStore / castle scene group · baked mesh | 0.66 × 0.63 × 0.60 | 1.07, 1.20, -0.37 | 1,276 | 1 | 1,276 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildToyStore / castle scene group · baked mesh outline | 0.72 × 0.69 × 0.65 | 1.07, 1.20, -0.37 | 1,180 | 1 | 1,180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | capsule / clawAdd · baked mesh | 0.19 × 0.26 × 0.19 | -5.11, 1.10, -1.82 | 400 | 1 | 400 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | -4.83, 1.10, -1.86 | 392 | 5 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 7 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | -4.93, 1.10, -2.05 | 392 | 5 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 8 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | -5.19, 1.10, -2.11 | 392 | 5 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 9 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | -5.38, 1.10, -2.08 | 392 | 5 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 10 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | -5.56, 1.10, -2.16 | 392 | 5 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |

</details>

<details>
<summary>Beach sandcastle · 46,758 triangles in the ranked frame</summary>

View `beach (-4.10, 5.25)` at 22:11. Sources include `js/02-world.js buildBeach`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 1 glow or transparent meshes and 16,554 triangles on visible shadow casters. Largest estimated groups were beach (45,998 triangles), Mesh (624 triangles), player body (136 triangles). [Screenshot](round-33/pc-perf-r33-beach-castle.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach, batch 4 · baked mesh outline | 163.41 × 45.37 × 469.31 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach, batch 4 · baked mesh | 162.49 × 44.47 × 467.54 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 0.00, 0.00, 0.00 | 5,276 | 1 | 5,276 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildBeach, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 0.00, 0.00, 0.00 | 5,256 | 1 | 5,256 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | buildBeach, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 0.00, 0.00, 0.00 | 3,436 | 1 | 3,436 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 6 | buildBeach, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 0.00, 0.00, 0.00 | 3,302 | 1 | 3,302 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 7 | buildBeach, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 0.00, 0.00, 0.00 | 2,880 | 1 | 2,880 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 8 | buildBeach, batch 0 · baked mesh outline | 29.30 × 6.27 × 23.21 | 0.00, 0.00, 0.00 | 2,792 | 1 | 2,792 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 9 | buildBeach, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 0.00, 0.00, 0.00 | 1,462 | 1 | 1,462 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBeach, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 0.00, 0.00, 0.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Beach sandcastle · iPad · 39,012 triangles in the ranked frame</summary>

View `beach (-4.10, 5.25)` at 22:11. Sources include `js/02-world.js buildBeach`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 1 glow or transparent meshes and 13,252 triangles on visible shadow casters. Largest estimated groups were beach (38,252 triangles), Mesh (624 triangles), player body (136 triangles). [Screenshot](round-33/ipad-perf-r33-beach-castle-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach, batch 4 · baked mesh outline | 169.70 × 49.37 × 466.89 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach, batch 4 · baked mesh | 168.79 × 48.47 × 465.11 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 0.00, 0.00, 0.00 | 5,276 | 1 | 5,276 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildBeach, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 0.00, 0.00, 0.00 | 5,256 | 1 | 5,256 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | buildBeach, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 0.00, 0.00, 0.00 | 2,880 | 1 | 2,880 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 6 | buildBeach, batch 0 · baked mesh outline | 29.30 × 6.27 × 23.21 | 0.00, 0.00, 0.00 | 2,792 | 1 | 2,792 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 7 | buildBeach, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 0.00, 0.00, 0.00 | 1,462 | 1 | 1,462 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBeach, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 0.00, 0.00, 0.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildBeach, batch 0 · baked mesh outline | 33.34 × 3.17 × 15.03 | 0.00, 0.00, 0.00 | 1,024 | 1 | 1,024 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBeach, batch 9 · baked mesh | 34.40 × 11.44 × 16.81 | 255.94, 75.00, -53.27 | 672 | 1 | 672 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Friends Lane house layout · 3,336 triangles in the ranked frame</summary>

View `home (0.00, 2.40)` at 22:11. Sources include `js/02-world.js homeBuild / buildFurn`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 904 triangles on visible shadow casters. Largest estimated groups were home (2,020 triangles), home items (1,256 triangles), player body (60 triangles). [Screenshot](round-33/pc-perf-r33-friend-house.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | homeBuild / buildFurn, batch 1 · baked mesh | 12.08 × 2.55 × 10.12 | 0.00, 0.00, 0.00 | 1,032 | 1 | 1,032 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | homeBuild / buildFurn, batch 1 · baked mesh outline | 12.10 × 2.60 × 10.18 | 0.00, 0.00, 0.00 | 888 | 1 | 888 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | toytrain / buildFurn · Torus | 0.96 × 0.96 × 0.05 | -1.60, 0.02, -1.70 | 288 | 1 | 288 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | homeBuild / buildFurn, batch 1 · baked mesh | 12.06 × 1.30 × 5.73 | 0.00, 0.00, 0.00 | 48 | 1 | 48 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | homeBuild / buildFurn, batch 1 · baked mesh | 12.60 × 3.20 × 10.60 | 0.00, 0.00, 0.00 | 48 | 1 | 48 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | castle / buildFurn · Cylinder outline | 0.25 × 0.76 × 0.26 | 1.78, 0.35, -1.42 | 40 | 4 | 40 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | castle / buildFurn · Cylinder outline | 0.25 × 0.76 × 0.26 | 1.02, 0.35, -1.42 | 40 | 4 | 40 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | castle / buildFurn · Cylinder outline | 0.25 × 0.76 × 0.26 | 1.78, 0.35, -1.98 | 40 | 4 | 40 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | castle / buildFurn · Cylinder outline | 0.25 × 0.76 × 0.26 | 1.02, 0.35, -1.98 | 40 | 4 | 40 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | castle / buildFurn · Cylinder | 0.19 × 0.70 × 0.20 | 1.78, 0.35, -1.42 | 40 | 4 | 40 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Friends Lane house layout · iPad · 3,264 triangles in the ranked frame</summary>

View `home (0.00, 2.40)` at 22:11. Sources include `js/02-world.js homeBuild / buildFurn`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 862 triangles on visible shadow casters. Largest estimated groups were home (2,020 triangles), home items (1,196 triangles), player body (48 triangles). [Screenshot](round-33/ipad-perf-r33-friend-house-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | homeBuild / buildFurn, batch 1 · baked mesh | 12.08 × 2.55 × 10.12 | 0.00, 0.00, 0.00 | 1,032 | 1 | 1,032 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | homeBuild / buildFurn, batch 1 · baked mesh outline | 12.10 × 2.60 × 10.18 | 0.00, 0.00, 0.00 | 888 | 1 | 888 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | toytrain / buildFurn · Torus | 0.96 × 0.96 × 0.05 | -1.60, 0.02, -1.70 | 288 | 1 | 288 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | homeBuild / buildFurn, batch 1 · baked mesh | 12.06 × 1.30 × 5.73 | 0.00, 0.00, 0.00 | 48 | 1 | 48 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | homeBuild / buildFurn, batch 1 · baked mesh | 12.60 × 3.20 × 10.60 | 0.00, 0.00, 0.00 | 48 | 1 | 48 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | castle / buildFurn · Cylinder outline | 0.25 × 0.76 × 0.26 | 1.78, 0.35, -1.42 | 40 | 4 | 40 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | castle / buildFurn · Cylinder outline | 0.25 × 0.76 × 0.26 | 1.02, 0.35, -1.42 | 40 | 4 | 40 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | castle / buildFurn · Cylinder outline | 0.25 × 0.76 × 0.26 | 1.78, 0.35, -1.98 | 40 | 4 | 40 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | castle / buildFurn · Cylinder outline | 0.25 × 0.76 × 0.26 | 1.02, 0.35, -1.98 | 40 | 4 | 40 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | castle / buildFurn · Cylinder | 0.19 × 0.70 × 0.20 | 1.78, 0.35, -1.42 | 40 | 4 | 40 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Friends Lane guest room while visiting · iPad · 3,356 triangles in the ranked frame</summary>

View `visit (0.55, 2.10)` at 13:28. Sources include `js/03-game.js visitRefresh / buildFurn`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 136 triangles on visible shadow casters. Largest estimated groups were visit (3,220 triangles), player body (136 triangles). [Screenshot](round-33/ipad-perf-r33-friends-guest-live-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | visitRefresh / buildFurn, batch 3 · baked mesh | 17.84 × 5.86 × 10.12 | 0.00, 0.00, 0.00 | 1,608 | 1 | 1,608 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | visitRefresh / buildFurn, batch 3 · baked mesh outline | 16.29 × 4.22 × 10.18 | 0.00, 0.00, 0.00 | 1,344 | 1 | 1,344 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | visitRefresh / buildFurn, batch 3 · baked mesh | 18.20 × 6.40 × 10.60 | 0.00, 0.00, 0.00 | 180 | 1 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | visitRefresh / buildFurn, batch 3 · baked mesh | 12.06 × 1.30 × 10.06 | 0.00, 0.00, 0.00 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 0.43, 1.33, 2.16 | 64 | 1 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 0.67, 1.47, 2.23 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 0.45, 1.45, 2.16 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 0.61, 1.54, 1.98 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 0.35, 1.34, 1.88 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 0.86, 1.32, 2.04 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Friends Lane street · 351,928 triangles in the ranked frame</summary>

View `city (-98.40, -8.00)` at 22:11. Sources include `js/02-world.js buildCity / laneRefresh`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 7 glow or transparent meshes and 126,811 triangles on visible shadow casters. Largest estimated groups were city (296,267 triangles), hills and far trees (53,524 triangles), holiday decorations and Santa (1,441 triangles). [Screenshot](round-33/pc-perf-r33-friends-lane.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 0.00, 0.00, 0.00 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 0.00, 0.00, 0.00 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 0.00, 0.00, 0.00 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 0.00, 0.00, 0.00 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 0.00, 0.00, 0.00 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 0.00, 0.00, 0.00 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 0.00, 0.00, 0.00 | 10,576 | 1 | 10,576 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Velvet Room table · 49,504 triangles in the ranked frame</summary>

View `mafia (0.05, 3.05)` at 22:11. Sources include `js/09-mainloop.js buildMafia / mfNpcs`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. The frustum estimate included 11 glow or transparent meshes and 12,872 triangles on visible shadow casters. Largest estimated groups were mafia (40,754 triangles), mafia items (8,678 triangles), player body (72 triangles). [Screenshot](round-33/pc-perf-r33-club-mafia.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfNpcs, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 0.00, 0.00, 0.00 | 11,416 | 1 | 11,416 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia / mfNpcs, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 0.00, 0.00, 0.00 | 8,988 | 1 | 8,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMafia / mfNpcs, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | -4.80, 1.26, -2.12 | 2,048 | 1 | 2,048 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildMafia / mfNpcs, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | -4.60, 0.00, -2.10 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | buildMafia / mfNpcs, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | -4.60, 0.00, -2.10 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 3.15, 1.10, -2.55 | 620 | 1 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildMafia / mfNpcs, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | -3.60, 0.00, -3.58 | 432 | 1 | 432 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildMafia / mfNpcs, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | -1.60, 1.72, -3.79 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | buildMafia / mfNpcs, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | -1.60, 1.72, -3.79 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildMafia / mfNpcs, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 1.50, 1.72, -3.79 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Darts 2 boards · 21,348 triangles in the ranked frame</summary>

View `mafia (8.80, -7.12)` at 22:11. Sources include `js/09-mainloop.js mfBuildRooms / mfMDart`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. The frustum estimate included 1 glow or transparent meshes and 11,464 triangles on visible shadow casters. Largest estimated groups were mafia (21,298 triangles), player body (48 triangles), mafia items (2 triangles). [Screenshot](round-33/pc-perf-r33-club-darts.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfMDart, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 0.00, 0.00, 0.00 | 11,416 | 1 | 11,416 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | mfBuildRooms / mfMDart, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 0.00, 0.00, 0.00 | 8,988 | 1 | 8,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | mfBuildRooms / mfMDart, batch 0 · Cylinder outline | 0.56 × 0.07 × 0.56 | 7.55, 1.75, -10.29 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | mfBuildRooms / mfMDart, batch 0 · Cylinder outline | 0.56 × 0.07 × 0.56 | 10.05, 1.75, -10.29 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | mfBuildRooms / mfMDart, batch 0 · Cylinder | 0.54 × 0.05 × 0.54 | 7.55, 1.75, -10.29 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | mfBuildRooms / mfMDart, batch 0 · Cylinder | 0.54 × 0.05 × 0.54 | 10.05, 1.75, -10.29 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | mfBuildRooms / mfMDart, batch 0 · Extrude | 0.77 × 0.67 × 0.06 | 8.80, 1.95, -10.27 | 128 | 1 | 128 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | mfBuildRooms / mfMDart, batch 0 · Circle | 0.50 × 0.50 × 0.00 | 7.55, 1.75, -10.23 | 40 | 2 | 40 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | mfBuildRooms / mfMDart, batch 0 · Circle | 0.50 × 0.50 × 0.00 | 10.05, 1.75, -10.23 | 40 | 2 | 40 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 8.89, 1.45, -7.21 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Darts 2 boards · sideways iPhone · 21,360 triangles in the ranked frame</summary>

View `mafia (8.80, -7.12)` at 22:11. Sources include `js/09-mainloop.js mfBuildRooms / mfMDart`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. The frustum estimate included 1 glow or transparent meshes and 11,476 triangles on visible shadow casters. Largest estimated groups were mafia (21,298 triangles), player body (60 triangles), mafia items (2 triangles). [Screenshot](round-33/iphone-perf-r33-club-darts-iphone.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfMDart, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 0.00, 0.00, 0.00 | 11,416 | 1 | 11,416 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | mfBuildRooms / mfMDart, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 0.00, 0.00, 0.00 | 8,988 | 1 | 8,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | mfBuildRooms / mfMDart, batch 0 · Cylinder outline | 0.56 × 0.07 × 0.56 | 7.55, 1.75, -10.29 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | mfBuildRooms / mfMDart, batch 0 · Cylinder outline | 0.56 × 0.07 × 0.56 | 10.05, 1.75, -10.29 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | mfBuildRooms / mfMDart, batch 0 · Cylinder | 0.54 × 0.05 × 0.54 | 7.55, 1.75, -10.29 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | mfBuildRooms / mfMDart, batch 0 · Cylinder | 0.54 × 0.05 × 0.54 | 10.05, 1.75, -10.29 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | mfBuildRooms / mfMDart, batch 0 · Extrude | 0.77 × 0.67 × 0.06 | 8.80, 1.95, -10.27 | 128 | 1 | 128 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | mfBuildRooms / mfMDart, batch 0 · Circle | 0.50 × 0.50 × 0.00 | 7.55, 1.75, -10.23 | 40 | 2 | 40 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | mfBuildRooms / mfMDart, batch 0 · Circle | 0.50 × 0.50 × 0.00 | 10.05, 1.75, -10.23 | 40 | 2 | 40 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 8.90, 1.45, -7.21 | 12 | 1 | 12 | Already low polygon. |

</details>
