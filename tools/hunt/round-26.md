# Cozy Town bug hunt · Round 26

The initial world routes and six-player pass used `ecf678e` on `claude/hunt-fixes`, with game build **2026120603**. The first fetch of `origin/main` resolved to `d80b5aa` with build **2026120516**. Each game checkout was detached and served locally over Python HTTP.

Build **2026120604** (`6b5c4f5`) arrived after those passes began. The game delta filters pet interaction targets by storey. The duet was replayed on this build. The newest commit and `tools/hunt/HANDLED.md` were checked for round 25 changes.

The later fetched tip was `7c29db6` (build **2026120605**). Its `HANDLED.md` lists round 25 C01–C03 as fixed. The game changes and Chromium results for those cases are covered below.

The duet pairings on the current build were iPad light with iPhone dark, PC light with iPhone dark, PC dark with iPhone light, iPad dark with iPhone light.

Playwright Chromium ran PC **1366×768**, iPad **1180×820** with touch, and landscape iPhone **844×390** with touch, in light and dark themes. Six independent profiles used an isolated local relay. Position, weather, day, and save fixtures prepared the scenarios. Movement, actions, and votes used keyboard, mouse or touch. Severity **1** means minor, **2** disrupts play or gives a wrong outcome with a workaround, and **3** blocks core play or causes lasting loss.

## Rechecks first

| Earlier ID | Result on newest played build | Evidence |
| --- | --- | --- |
| R24 B01 · Duet note on sideways iPhone | **Still open** on 2026120605. In all 8 landscape iPhone results, the note starts at y=81 and the buttons span y=326–382. The visible note sits above the action row on the landscape iPhone. The actions are fixed to the bottom by `css/style-1.css`, so moving the note after them in `dnEnd()` only changes its position inside the heading. | [ipad pairing · iphone match 1](round-26/iphone-r26-0605-ipad-duet-1-result-Poppy.jpg), [ipad pairing · iphone match 2](round-26/iphone-r26-0605-ipad-duet-2-result-Poppy.jpg), [iphone held result](round-26/iphone-r26-0605-ipad-duet-2-result-held-Poppy.jpg), [pc pairing · iphone match 1](round-26/iphone-r26-0605-pc-light-duet-1-result-Poppy.jpg), [pc pairing · iphone match 2](round-26/iphone-r26-0605-pc-light-duet-2-result-Poppy.jpg), [pc pairing · iphone match 1](round-26/iphone-r26-0605-pc-duet-1-result-Poppy.jpg), [pc pairing · iphone match 2](round-26/iphone-r26-0605-pc-duet-2-result-Poppy.jpg), [ipad pairing · iphone match 1](round-26/iphone-r26-0605-ipad-dark-delay-duet-1-result-Poppy.jpg), [ipad pairing · iphone match 2](round-26/iphone-r26-0605-ipad-dark-delay-duet-2-result-Poppy.jpg), [iphone held result](round-26/iphone-r26-0605-ipad-dark-delay-duet-2-result-held-Poppy.jpg) |
| R24 B02 · Same stars after normal play and rematch | **Partial** on 2026120605. 7 of 8 completed scorecard pairs showed matching ratings for both dancers. In the iPad-dark replay the final peer update for the rematch arrived 3.8 seconds late. After seven seconds, Poppy still had a blank rating on the friend’s screen and 1 on their own at 5 points. The result card is built once in `dnEnd()`. A late stars update does not redraw it. | [ipad pairing · ipad match 1](round-26/ipad-r26-0605-ipad-duet-1-result-Biscuit.jpg), [ipad pairing · iphone match 1](round-26/iphone-r26-0605-ipad-duet-1-result-Poppy.jpg), [ipad pairing · ipad match 2](round-26/ipad-r26-0605-ipad-duet-2-result-Biscuit.jpg), [ipad held result](round-26/ipad-r26-0605-ipad-duet-2-result-held-Biscuit.jpg), [ipad pairing · iphone match 2](round-26/iphone-r26-0605-ipad-duet-2-result-Poppy.jpg), [iphone held result](round-26/iphone-r26-0605-ipad-duet-2-result-held-Poppy.jpg), [pc pairing · pc match 1](round-26/pc-r26-0605-pc-light-duet-1-result-Biscuit.jpg), [pc pairing · iphone match 1](round-26/iphone-r26-0605-pc-light-duet-1-result-Poppy.jpg), [pc pairing · pc match 2](round-26/pc-r26-0605-pc-light-duet-2-result-Biscuit.jpg), [pc pairing · iphone match 2](round-26/iphone-r26-0605-pc-light-duet-2-result-Poppy.jpg), [pc pairing · pc match 1](round-26/pc-r26-0605-pc-duet-1-result-Biscuit.jpg), [pc pairing · iphone match 1](round-26/iphone-r26-0605-pc-duet-1-result-Poppy.jpg), [pc pairing · pc match 2](round-26/pc-r26-0605-pc-duet-2-result-Biscuit.jpg), [pc pairing · iphone match 2](round-26/iphone-r26-0605-pc-duet-2-result-Poppy.jpg), [ipad pairing · ipad match 1](round-26/ipad-r26-0605-ipad-dark-delay-duet-1-result-Biscuit.jpg), [ipad pairing · iphone match 1](round-26/iphone-r26-0605-ipad-dark-delay-duet-1-result-Poppy.jpg), [ipad pairing · ipad match 2](round-26/ipad-r26-0605-ipad-dark-delay-duet-2-result-Biscuit.jpg), [ipad held result](round-26/ipad-r26-0605-ipad-dark-delay-duet-2-result-held-Biscuit.jpg), [ipad pairing · iphone match 2](round-26/iphone-r26-0605-ipad-dark-delay-duet-2-result-Poppy.jpg), [iphone held result](round-26/iphone-r26-0605-ipad-dark-delay-duet-2-result-held-Poppy.jpg) |
| R25 C01 · Welcome Bus fourth service day | **Pass** on 2026120605. iPhone showed Monday, Today, Wednesday, Saturday at both stops. iPad showed Monday, Today, Friday, Sunday at both stops. | [iPhone park timetable](round-26/iphone-r26-r25-fixed-park-table.jpg), [iPhone beach timetable](round-26/iphone-r26-r25-fixed-beach-table.jpg), [iPad park timetable](round-26/ipad-r26-r25-fixed-park-table.jpg), [iPad beach timetable](round-26/ipad-r26-r25-fixed-beach-table.jpg), [iPhone park fourth row](round-26/iphone-r26-r25-fixed-park-table-fourth-row.jpg), [iPhone beach fourth row](round-26/iphone-r26-r25-fixed-beach-table-fourth-row.jpg) |
| R25 C02 · Driver Dot’s actual return cutoff | **Pass** on 2026120605. The greetings matched the scheduled cutoff at 14:10 on iPhone and 17:30 on iPad. The free return boarded after 12:00 with the same coin balance on arrival. | [iPhone greeting](round-26/iphone-r26-r25-fixed-welcome-greeting.jpg), [iPhone return](round-26/iphone-r26-r25-fixed-welcome-return.jpg), [iPad greeting](round-26/ipad-r26-r25-fixed-welcome-greeting.jpg), [iPad return](round-26/ipad-r26-r25-fixed-welcome-return.jpg) |
| R25 C03 · Chef call during the dance | **Pass** on 2026120605. At 21:00 the live shift left the arrows tappable. The result card stayed open and Chef Blaze’s call appeared after Done on iPhone and iPad. | [iPhone during the song](round-26/iphone-r26-r25-fixed-chef-after-closing.jpg), [iPhone result](round-26/iphone-r26-r25-fixed-chef-result.jpg), [iPhone after Done](round-26/iphone-r26-r25-fixed-chef-call-after-done.jpg), [iPad during the song](round-26/ipad-r26-r25-fixed-chef-after-closing.jpg), [iPad result](round-26/ipad-r26-r25-fixed-chef-result.jpg), [iPad after Done](round-26/ipad-r26-r25-fixed-chef-call-after-done.jpg) |

## Six players and route coverage

Team A used a PC photographer, iPhone player and iPad watcher. Team B entered through Park Apartments door 31 on an iPad and two sideways iPhones and played with the regulars.
- **Initial six-player pass, build 2026120603.** Each of the six pages saw the other five on the same relay.
  - Match 1 ended with a mafia win, with **6** confirmed body picks or votes. 👻 Round 1, night: Vinny Cannoli was caught. 🗳️ Round 1, vote: Big Sal voted out (not Mafia). 👻 Round 2, night: Ash was caught.
  - Match 2 ended with a mafia win, with **4** confirmed body picks or votes. 👻 Round 1, night: Ash was caught. 👻 Round 2, night: Fern was caught. 👻 Round 3, night: Pip was caught.
  - The ray hit a character torso and the pointer event went to the game surface. Human role views captured across the run were Doctor, Mafia, Townsfolk. The phase log distinguishes the living players whose eyes closed from open-eyed pickers and eliminated players. [Fern body tap](round-26/ipad-team-b-Fern-r26-g1-night-1-Fern-body.jpg), [Pip body tap](round-26/iphone-team-b-Pip-r26-g1-night-2-Pip-body.jpg), [Ash body tap](round-26/iphone-team-b-Ash-r26-g1-vote-1-Ash-body.jpg), [Fern result](round-26/ipad-team-b-Fern-r26-ghost-g2-result.jpg), [Pip result](round-26/iphone-team-b-Pip-r26-ghost-g2-result.jpg), [Ash result](round-26/iphone-team-b-Ash-r26-ghost-g2-result.jpg).
  - Team A confirmed player darts 72 from three throws, the pizza handoff route reached a paid result. [Darts player](round-26/iphone-r26-town-player-dart-3.jpg), [Darts watcher](round-26/ipad-r26-town-observer-dart-3.jpg), [Delivery](round-26/iphone-r26-town-player-pizza-after.jpg).
- **Second six-player pass, build 2026120604.** Each of the six pages saw the other five on the same relay.
  - Match 1 ended with a mafia win, with **2** confirmed body picks or votes. 👻 Round 1, night: Pip was caught. 🗳️ Round 1, vote: Ash voted out (not Mafia). 👻 Round 2, night: Lucky Lucia was caught.
  - Match 2 ended with a mafia win, with **6** confirmed body picks or votes. 👻 Round 1, night: Fern was caught. 🗳️ Round 1, vote: Pip voted out (not Mafia). 👻 Round 2, night: Tony Meatball was caught.
  - The ray hit a character torso and the pointer event went to the game surface. Human role views captured across the run were Detective, Doctor, Mafia, Townsfolk. The phase log distinguishes the living players whose eyes closed from open-eyed pickers and eliminated players. [Fern body tap](round-26/ipad-team-b-Fern-r26-latest-g1-vote-1-Fern-body.jpg), [Ash body tap](round-26/iphone-team-b-Ash-r26-latest-g1-vote-1-Ash-body.jpg), [Fern result](round-26/ipad-team-b-Fern-r26-latest-g2-result.jpg), [Pip result](round-26/iphone-team-b-Pip-r26-latest-g2-result.jpg), [Ash result](round-26/iphone-team-b-Ash-r26-latest-g2-result.jpg).
  - Team A confirmed player darts 64 from three throws, the pizza handoff route reached a paid result. [Darts player](round-26/iphone-r26-latest-town-player-dart-3.jpg), [Darts watcher](round-26/ipad-r26-latest-town-observer-dart-3.jpg), [Delivery](round-26/iphone-r26-latest-town-player-pizza-after.jpg).
  - The iPhone player completed Alley Cat practice and the iPad guest could see the player and the floor lighting during the song. The watcher also checked market, Pet Shop and playground presentation. [Practice result](round-26/iphone-r26-dance-practice-done.jpg), [Watcher during the song](round-26/ipad-r26-dance-practice-observer.jpg), [Market watcher](round-26/ipad-r26-latest-town-observer-market.jpg), [Pet Shop watcher](round-26/ipad-r26-latest-town-observer-pet-food.jpg), [Swing watcher](round-26/ipad-r26-latest-town-observer-swing.jpg).
- **Newest six-player pass, build 2026120605.** Each of the six pages saw the other five on the same relay.
  - Match 1 ended with a mafia win, with **5** confirmed body picks or votes. 👻 Round 1, night: Nonna Rosa was caught. 🗳️ Round 1, vote: Fern voted out (not Mafia). 👻 Round 2, night: Gina Gelato was caught.
  - Match 2 ended with a mafia win, with **6** confirmed body picks or votes. 👻 Round 1, night: Fern was caught. 🗳️ Round 1, vote: Paulie Pasta voted out (Mafia!). 👻 Round 2, night: Pip was caught. 🗳️ Round 2, vote: Lucky Lucia voted out (not Mafia). 👻 Round 3, night: Vinny Cannoli was caught.
  - The ray hit a character torso and the pointer event went to the game surface. Human role views captured across the run were Doctor, Mafia, Townsfolk. The phase log distinguishes the living players whose eyes closed from open-eyed pickers and eliminated players. [Fern body tap](round-26/ipad-team-b-Fern-r26-newest-g1-night-1-Fern-body.jpg), [Pip body tap](round-26/iphone-team-b-Pip-r26-newest-g1-night-2-Pip-body.jpg), [Ash body tap](round-26/iphone-team-b-Ash-r26-newest-g1-vote-1-Ash-body.jpg), [Fern result](round-26/ipad-team-b-Fern-r26-newest-g2-result.jpg), [Pip result](round-26/iphone-team-b-Pip-r26-newest-g2-result.jpg), [Ash result](round-26/iphone-team-b-Ash-r26-newest-g2-result.jpg).
  - Team A confirmed player darts 44 from three throws, the pizza handoff route reached a paid result. [Darts player](round-26/iphone-r26-newest-town-player-dart-3.jpg), [Darts watcher](round-26/ipad-r26-newest-town-observer-dart-3.jpg), [Delivery](round-26/iphone-r26-newest-town-player-pizza-after.jpg).

The Doctor and Mafia saw their night pick prompts. Living Townsfolk saw closed eyes until dawn. The iPad Detective received the green check on Vinny after tapping him. Eliminated players kept their view at night and could watch without choosing targets. The end screens showed who was caught or voted out and revealed the winning side. Each test client’s staged clock can shift the displayed countdown.

## Scene and interaction coverage

- **Beach and sea.** Boarded the Beach Bus, checked the pier angles, kiosk, sandcastle and approach to the water. Going east near Shore `(8.8, 5.3)` stopped at x=11.30 by day and night. **Look out to sea** is the available sea interaction. The tested coast has no swim, fishing or boat controls. [Beach arrival](round-26/pc-r26-beach-gate.jpg), [Day water boundary](round-26/pc-r26-beach-water-boundary-12.jpg), [Night water boundary](round-26/pc-r26-beach-water-boundary-21.jpg), [Kiosk purchase](round-26/pc-r26-beach-kiosk-purchase.jpg), [Sandcastle](round-26/pc-r26-beach-sandcastle.jpg).
- **Town at night and in rain.** Walkthrough cameras covered the crossroads, Market, Cozy Park, school, apartments, Friends Lane, Duck Dock and the Library, with clear daylight and after-dark rain angles. [Clear crossroads](round-26/pc-r26-town-night-clear-crossroads.jpg), [Rainy crossroads](round-26/pc-r26-town-night-rain-crossroads.jpg), [Market windows](round-26/pc-r26-town-night-rain-market.jpg), [Friends Lane](round-26/pc-r26-town-night-rain-friends-lane.jpg), [Duck Dock in rain](round-26/pc-r26-town-night-rain-duck-dock.jpg).

### Every phone app

| App | Controls and view checked | Evidence |
| --- | --- | --- |
| Messages | Chats, Rosie thread, back and scroll | [pc](round-26/pc-r26-phone-msg.jpg), [ipad](round-26/ipad-r26-phone-msg.jpg), [iphone](round-26/iphone-r26-phone-msg.jpg) |
| Quest | Daily and Hard tabs plus scrolling | [pc](round-26/pc-r26-phone-quest.jpg), [ipad](round-26/ipad-r26-phone-quest.jpg), [iphone](round-26/iphone-r26-phone-quest.jpg) |
| Skills | Skill list, progress and bottom of the list | [pc](round-26/pc-r26-phone-skills.jpg), [ipad](round-26/ipad-r26-phone-skills.jpg), [iphone](round-26/iphone-r26-phone-skills.jpg) |
| Pets | Pet mood and Vet schedule | [pc](round-26/pc-r26-phone-pets.jpg), [ipad](round-26/ipad-r26-phone-pets.jpg), [iphone](round-26/iphone-r26-phone-pets.jpg) |
| Map | Zoom, Me, Places and the Beach route | [pc](round-26/pc-r26-phone-map.jpg), [ipad](round-26/ipad-r26-phone-map.jpg), [iphone](round-26/iphone-r26-phone-map.jpg) |
| Friends | Roster and World chat where the relay was connected | [pc](round-26/pc-r26-phone-mp.jpg), [ipad](round-26/ipad-r26-phone-mp.jpg), [iphone](round-26/iphone-r26-phone-mp.jpg) |
| Job | Job card, status and scroll | [pc](round-26/pc-r26-phone-job.jpg), [ipad](round-26/ipad-r26-phone-job.jpg), [iphone](round-26/iphone-r26-phone-job.jpg) |
| Furniture | Furniture screen and its available catalog action | [pc](round-26/pc-r26-phone-furn.jpg), [ipad](round-26/ipad-r26-phone-furn.jpg), [iphone](round-26/iphone-r26-phone-furn.jpg) |
| Calendar | Week tiles, Pet Show and closing / day-change rechecks | [pc](round-26/pc-r26-phone-cal.jpg), [ipad](round-26/ipad-r26-phone-cal.jpg), [iphone](round-26/iphone-r26-phone-cal.jpg) |

Two profiles sent and received private and World messages. Furniture opened the Home shop from the phone; Settings was available from the HUD. [Friend request accepted](round-26/iphone-r26-phone-actions-friends-accepted.jpg), [iPhone private reply view](round-26/iphone-r26-phone-actions-message.jpg), [PC received reply](round-26/pc-r26-phone-actions-reply.jpg), [World chat received](round-26/iphone-r26-phone-actions-world.jpg), [Home shop from Furniture](round-26/iphone-r26-phone-actions-catalog.jpg), [Settings HUD](round-26/pc-r26-phone-hud-settings.jpg).

### Home floors and owner’s checklist

| Floor | Decoration input | Last steps and arrival |
| --- | --- | --- |
| 2 | Placed a stool using My stuff on ipad, iphone, pc. [pc placement](round-26/pc-r26-deco-2-put.jpg), [ipad placement](round-26/ipad-r26-deco-2-put.jpg), [iphone placement](round-26/iphone-r26-deco-2-put.jpg) | [pc last-steps](round-26/pc-r26-stairs-home-2-last-steps.jpg), [pc top](round-26/pc-r26-stairs-home-2-top.jpg), [pc arrival](round-26/pc-r26-stairs-home-2-arrival.jpg), [ipad last-steps](round-26/ipad-r26-stairs-home-2-last-steps.jpg), [ipad top](round-26/ipad-r26-stairs-home-2-top.jpg), [ipad arrival](round-26/ipad-r26-stairs-home-2-arrival.jpg), [iphone last-steps](round-26/iphone-r26-stairs-home-2-last-steps.jpg), [iphone top](round-26/iphone-r26-stairs-home-2-top.jpg), [iphone arrival](round-26/iphone-r26-stairs-home-2-arrival.jpg) |
| 3 | Placed a stool using My stuff on ipad, iphone, pc. [pc placement](round-26/pc-r26-deco-3-put.jpg), [ipad placement](round-26/ipad-r26-deco-3-put.jpg), [iphone placement](round-26/iphone-r26-deco-3-put.jpg) | [pc last-steps](round-26/pc-r26-stairs-home-3-last-steps.jpg), [pc top](round-26/pc-r26-stairs-home-3-top.jpg), [pc arrival](round-26/pc-r26-stairs-home-3-arrival.jpg), [ipad last-steps](round-26/ipad-r26-stairs-home-3-last-steps.jpg), [ipad top](round-26/ipad-r26-stairs-home-3-top.jpg), [ipad arrival](round-26/ipad-r26-stairs-home-3-arrival.jpg), [iphone last-steps](round-26/iphone-r26-stairs-home-3-last-steps.jpg), [iphone top](round-26/iphone-r26-stairs-home-3-top.jpg), [iphone arrival](round-26/iphone-r26-stairs-home-3-arrival.jpg) |
| 4 | Placed a stool using My stuff on ipad, iphone, pc. [pc placement](round-26/pc-r26-deco-4-put.jpg), [ipad placement](round-26/ipad-r26-deco-4-put.jpg), [iphone placement](round-26/iphone-r26-deco-4-put.jpg) | [pc last-steps](round-26/pc-r26-stairs-home-4-last-steps.jpg), [pc top](round-26/pc-r26-stairs-home-4-top.jpg), [pc arrival](round-26/pc-r26-stairs-home-4-arrival.jpg), [ipad last-steps](round-26/ipad-r26-stairs-home-4-last-steps.jpg), [ipad top](round-26/ipad-r26-stairs-home-4-top.jpg), [ipad arrival](round-26/ipad-r26-stairs-home-4-arrival.jpg), [iphone last-steps](round-26/iphone-r26-stairs-home-4-last-steps.jpg), [iphone top](round-26/iphone-r26-stairs-home-4-top.jpg), [iphone arrival](round-26/iphone-r26-stairs-home-4-arrival.jpg) |
| 5 | Placed a stool using My stuff on ipad, iphone, pc. [pc placement](round-26/pc-r26-deco-5-put.jpg), [ipad placement](round-26/ipad-r26-deco-5-put.jpg), [iphone placement](round-26/iphone-r26-deco-5-put.jpg) | [pc last-steps](round-26/pc-r26-stairs-home-5-last-steps.jpg), [pc top](round-26/pc-r26-stairs-home-5-top.jpg), [pc arrival](round-26/pc-r26-stairs-home-5-arrival.jpg), [ipad last-steps](round-26/ipad-r26-stairs-home-5-last-steps.jpg), [ipad top](round-26/ipad-r26-stairs-home-5-top.jpg), [ipad arrival](round-26/ipad-r26-stairs-home-5-arrival.jpg), [iphone last-steps](round-26/iphone-r26-stairs-home-5-last-steps.jpg), [iphone top](round-26/iphone-r26-stairs-home-5-top.jpg), [iphone arrival](round-26/iphone-r26-stairs-home-5-arrival.jpg) |
| 6 | Placed a stool using My stuff on ipad, iphone, pc. [pc placement](round-26/pc-r26-deco-6-put.jpg), [ipad placement](round-26/ipad-r26-deco-6-put.jpg), [iphone placement](round-26/iphone-r26-deco-6-put.jpg) | [pc last-steps](round-26/pc-r26-stairs-home-6-last-steps.jpg), [pc top](round-26/pc-r26-stairs-home-6-top.jpg), [pc arrival](round-26/pc-r26-stairs-home-6-arrival.jpg), [ipad last-steps](round-26/ipad-r26-stairs-home-6-last-steps.jpg), [ipad top](round-26/ipad-r26-stairs-home-6-top.jpg), [ipad arrival](round-26/ipad-r26-stairs-home-6-arrival.jpg), [iphone last-steps](round-26/iphone-r26-stairs-home-6-last-steps.jpg), [iphone top](round-26/iphone-r26-stairs-home-6-top.jpg), [iphone arrival](round-26/iphone-r26-stairs-home-6-arrival.jpg) |

Floor and piece IDs persisted across reload on ipad, iphone, pc. [ipad reload](round-26/ipad-r26-deco-reloaded.jpg), [iphone reload](round-26/iphone-r26-deco-reloaded.jpg), [pc reload](round-26/pc-r26-deco-reloaded.jpg).

On iphone, pc, Move it returned the stool to the same floor at a different grid slot. [pc floor 4](round-26/pc-r26-deco-4-moved.jpg), [pc floor 6](round-26/pc-r26-deco-6-moved.jpg), [iphone floor 4](round-26/iphone-r26-deco-4-moved.jpg), [iphone floor 6](round-26/iphone-r26-deco-6-moved.jpg).

Each landing photo is from the player’s eyes. Separate top frames show the view before the floor transition.

- **Park Apartments floor 2.** [pc last-steps](round-26/pc-r26-stairs-apartments-2-last-steps.jpg), [pc top](round-26/pc-r26-stairs-apartments-2-top.jpg), [pc arrival](round-26/pc-r26-stairs-apartments-2-arrival.jpg), [ipad last-steps](round-26/ipad-r26-stairs-apartments-2-last-steps.jpg), [ipad top](round-26/ipad-r26-stairs-apartments-2-top.jpg), [ipad arrival](round-26/ipad-r26-stairs-apartments-2-arrival.jpg).

- **Park Apartments floor 3 / door 31.** [pc last-steps](round-26/pc-r26-stairs-apartments-3-last-steps.jpg), [pc top](round-26/pc-r26-stairs-apartments-3-top.jpg), [pc arrival](round-26/pc-r26-stairs-apartments-3-arrival.jpg), [ipad last-steps](round-26/ipad-r26-stairs-apartments-3-last-steps.jpg), [ipad top](round-26/ipad-r26-stairs-apartments-3-top.jpg), [ipad arrival](round-26/ipad-r26-stairs-apartments-3-arrival.jpg).

- **Vet upper floor.** [pc last-steps](round-26/pc-r26-stairs-vet-2-last-steps.jpg), [pc top](round-26/pc-r26-stairs-vet-2-top.jpg), [pc arrival](round-26/pc-r26-stairs-vet-2-arrival.jpg), [ipad last-steps](round-26/ipad-r26-stairs-vet-2-last-steps.jpg), [ipad top](round-26/ipad-r26-stairs-vet-2-top.jpg), [ipad arrival](round-26/ipad-r26-stairs-vet-2-arrival.jpg).

- **Pet Shop floor 2.** [pc last-steps](round-26/pc-r26-stairs-pet-shop-2-last-steps.jpg), [pc top](round-26/pc-r26-stairs-pet-shop-2-top.jpg), [pc arrival](round-26/pc-r26-stairs-pet-shop-2-arrival.jpg), [ipad last-steps](round-26/ipad-r26-stairs-pet-shop-2-last-steps.jpg), [ipad top](round-26/ipad-r26-stairs-pet-shop-2-top.jpg), [ipad arrival](round-26/ipad-r26-stairs-pet-shop-2-arrival.jpg).

- **Pet Shop floor 3.** [pc last-steps](round-26/pc-r26-stairs-pet-shop-3-last-steps.jpg), [pc top](round-26/pc-r26-stairs-pet-shop-3-top.jpg), [pc arrival](round-26/pc-r26-stairs-pet-shop-3-arrival.jpg), [ipad last-steps](round-26/ipad-r26-stairs-pet-shop-3-last-steps.jpg), [ipad top](round-26/ipad-r26-stairs-pet-shop-3-top.jpg), [ipad arrival](round-26/ipad-r26-stairs-pet-shop-3-arrival.jpg).

The Pet Shop stairs open directly into the next storey. The home, vet and apartment tops face a short window landing beyond the opening, with the actual next floor visible after the transition. The school hall and History classroom were on one playable level. Eleven shop and station controls showed their available floor actions. The Velvet Room route through the apartment door stays level. [School hall](round-26/pc-r26-stairs-school-hall.jpg), [History classroom](round-26/ipad-r26-stairs-school-history.jpg), [Apartment door 31](round-26/pc-r26-apartment-door-31.jpg), [Velvet Room arrival](round-26/ipad-r26-velvet-door-31-arrival.jpg), [Market](round-26/ipad-r26-stairs-control-market.jpg), [Fire Station pole](round-26/pc-r26-stairs-control-fire.jpg).

**Side-on gait.** The iPad watcher saw alternating player arm pitch of -0.44 to 0.42 rad, alternating leg pitch of -0.53 to 0.55 rad, and torso bob of 0.04 to 3.48 cm. The final frames eased through a 80° turn. The club regular swung arms (-0.42 to 0.44 rad) and legs (-0.55 to 0.53 rad) with 0.17 to 3.48 cm of torso lift. The townsfolk sample swung arms (-0.44 to 0.44 rad) and legs (-0.54 to 0.55 rad) with 0.15 to 3.49 cm of torso lift. The town friend swung arms (-0.44 to 0.44 rad) and legs (-0.55 to 0.55 rad) with 0.25 to 3.50 cm of torso lift. The sidestep and sprint films are controls for R23 B05 and B06. [gait close D](round-26/gait-close-D.webm), [gait close W](round-26/gait-close-W.webm), [gait close run](round-26/gait-close-run.webm), [side club regular](round-26/side-club-regular.webm), [side town friend fresh](round-26/side-town-friend-fresh.webm), [side townsfolk](round-26/side-townsfolk.webm).

## Confirmed new findings

| ID | Severity | Where | Reproduction and repeat check | Screenshot |
| --- | --- | --- | --- | --- |
| C01 | 2 | Phone → Calendar, Park sidewalk `(−15.50, 9.30)` | Leave Saturday Calendar open as the Pet Show closes at 20:00. At 20:10 it still says it is show day and invites you to bring a pet. After midnight it marks Saturday as today while the time chip shows 0:00. Returning to the phone grid and reopening switches to “the show is over” and then Sunday with the next show in six days. Repeated on iPhone and iPad over two Saturdays each on builds 2026120604 and 2026120605. If you leave the phone grid open instead, its promoted Calendar tile keeps the exclamation mark after closing and still says SAT after midnight, even as the main date says Sunday. | [Stale closing](round-26/iphone-r26-calendar-0-stale-at-closing.jpg), [Reopened after closing](round-26/iphone-r26-calendar-0-refresh-closing.jpg), [Stale Sunday](round-26/ipad-r26-calendar-1-stale-sunday.jpg), [Reopened Sunday](round-26/ipad-r26-calendar-1-refresh-sunday.jpg), [Stale grid tile](round-26/iphone-r26-grid-0-after-midnight.jpg), [Reopened grid](round-26/iphone-r26-grid-0-reopened.jpg) |
| B01 | 1 | Phone → Map, Park sidewalk `(−15.50, 9.30)` | In dark mode the Places toggle uses pale pink #fff1f8 text on white while closed and on yellow #ffd45c while open. Its text contrast is 1.09:1 closed and 1.29:1 open. The tap opens and closes the list, but the label is hard to read. Reproduced through two fresh opens on both iPad and sideways iPhone. The iPhone light-mode control showed legible dark purple text. The same colors were measured on 2026120605. | [iPhone dark closed](round-26/iphone-r26-places-dark-0-closed.jpg), [iPhone dark open](round-26/iphone-r26-places-dark-1-open.jpg), [iPad dark closed](round-26/ipad-r26-places-dark-1-closed.jpg), [iPhone light control](round-26/iphone-r26-places-light-0-closed.jpg) |
| B04 | 1 | Velvet Room Mafia table, iPad seat `(0.00, −3.31)`, iPhone seat `(−2.59, −2.07)` | After being eliminated, the player still sees the same “Vote time! Who is the Mafia?” prompt as a living voter. Their HUD shows a ghost and has no selectable character or Skip button. The prompt appeared after elimination in the multiplayer games and again in a targeted vote replay on iPad and iPhone. The live voter control had seven eligible controls across the table and HUD. | [Eliminated on iPad](round-26/ipad-team-b-Fern-r26-newest-g2-vote-1-Fern-ghost-vote.jpg), [Eliminated on iPhone](round-26/iphone-team-b-Pip-r26-newest-g2-vote-2-Pip-ghost-vote.jpg), [Living voter control](round-26/ipad-team-b-Fern-r26-ghost-framed-live-control.jpg) |
| A01 | 1 | Market street `(14.30, −7.20)` and Friends Lane `(−57.50, −4.70)`, night rain | The same two city meshes, each 168 m wide, submitted 20,590 triangles together. Conservative per-triangle clipping excluded 20,589 at Market street and 20,588 on Friends Lane. A third 168 m city batch added another 8,946 fully clipped triangles on Friends Lane. These are town static batches. The independently reported distant hills and their outlines were left out of these totals. Both views reproduced the exact clipped triangle counts on 2026120605. | [Market street](round-26/pc-r26-town-mesh-market.jpg), [Friends Lane](round-26/pc-r26-town-mesh-friends-lane.jpg), [Market street repeat](round-26/pc-r26-town-fresh-market.jpg), [Friends Lane repeat](round-26/pc-r26-town-fresh-friends-lane.jpg) |
| B03 | 1 | Beach pier deck, near `(13.55, −14.00)` and `(19.26, −14.00)` | Another player’s shoes disappear into the planks at both points along the beach pier. The deck is 0.14 m above the sand, yet their standing origin stays at y=0. On sand the same watcher can see the shoes. The beach pier observations were repeated on 2026120604 and 2026120605. R22 B03 covers the similar Duck Dock issue. | [Pier near end](round-26/ipad-r26-pier-peer-0-1.jpg), [Pier farther out](round-26/ipad-r26-pier-peer-1-0.jpg), [Sand control](round-26/ipad-r26-pier-peer-2-0.jpg) |
| B02 | 1 | Beach boardwalk tip `(23.20, −14.00)` | The “Look out to sea” interaction announces a dolphin jump by day and silver fish under the pier at night. The game never draws either event. The action only picks a toast and plays the generic pop while the waves and seagulls continue. The daylight and night actions both reproduced the mismatch. The repeats on 2026120604 and 2026120605 also announced a sailboat while the horizon stayed empty. | [Dolphin, day](round-26/pc-r26-beach-pier-look-12-3.jpg), [Fish, night](round-26/pc-r26-beach-pier-look-21-0.jpg), [Sailboat on 2026120605](round-26/pc-r26-pier-horizon-repeat-7.jpg) |

## Suggested fix order

| Order | ID | Likely cause and scope |
| --- | --- | --- |
| 1 | C01 | `js/05-map.js` · `phClock()` refreshes the header time. `js/07-designer.js` · `calBody()` reads the weekday and Pet Show phase only when drawn. Refresh the Calendar body on a day or show-phase change, keeping the scroll position. Update the grid’s Calendar weekday and badge at the same boundaries. |
| 2 | B01 | `css/style-1.css` · the shared `.mpl` class lets the furniture rule set the map toggle to `var(--ink)`. Scope the selectors or apply the map controls’ dark foreground to `.mp-hd .mpl` in both states. The markup is in `js/05-map.js` · `openMap()`. |
| 3 | B04 | `js/09-mainloop.js` · `mfPhaseFx()` uses the vote announcement for every seated player. Show a short watch-only prompt when the local player is a ghost, as the same function already does at night. |
| 4 | A01 | `js/02-world.js` · `buildCity()` and `js/00-core.js` · `bake()`. Split the full-width road spans along the bake boundaries so their bounds do not keep unrelated geometry in the same material bucket visible from across town. Compare the extra draws with the triangle savings. |
| 5 | B03 | `js/02-world.js` · `buildBeach()` sets the deck top at 0.14 m. Its walkable bounds need a matching height for the local player, remote avatars and pets. Reuse the walkable surface height for rendering on both clients. |
| 6 | B02 | `js/02-world.js` · `buildBeach()` pier interaction. Match the messages to the rendered waves, gulls and crabs, or attach a small visual event to the named message. |

## Self-review

Replayed the new findings and kept the control screenshots. I dropped the park-gate close-up as a camera placement artifact. I kept earlier reports in their original rounds. The duet results appear in the recheck table.

All six console monitors in the multiplayer rerun were clear. The phone, duet, timetable and closing-call passes also finished with clear console logs.

## Lag and geometry

Browser `requestAnimationFrame` intervals were counted for at least 5 seconds at each spot. The software renderer was SwiftShader at device-pixel ratio 1. Several browser passes overlapped, including the six-player route. These measurements describe the shared SwiftShader machine. The lowest samples include windows with very few software-rendered frames. Frame rates on physical devices require separate measurements. Frame totals below are medians from `renderer.info`. Textures are loaded resources.

| Scene | Profile | FPS | Seconds | Triangles | Draws | Textures | Screenshot |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| Home floor 2, decorating · pc | PC | 47.84 | 5.02 | 3,848 | 23 | 42 | [View](round-26/pc-perf-r26-deco-2-pc.jpg) |
| Home floor 4, decorating · pc | PC | 44.65 | 5.02 | 3,850 | 24 | 52 | [View](round-26/pc-perf-r26-deco-4-pc.jpg) |
| Home floor 6, decorating · pc | PC | 56.41 | 5.02 | 3,200 | 23 | 59 | [View](round-26/pc-perf-r26-deco-6-pc.jpg) |
| Phone grid by the park · pc | PC | 0.78 | 5.15 | 394,262 | 294 | 38 | [View](round-26/pc-perf-r26-phone-pc.jpg) |
| Apartments 3 · pc | PC | 58.01 | 5.02 | 4,992 | 102 | 43 | [View](round-26/pc-perf-r26-apartments-3-pc.jpg) |
| Velvet · pc | PC | 57.41 | 5.02 | 44,442 | 317 | 52 | [View](round-26/pc-perf-r26-velvet-pc.jpg) |
| Vet · pc | PC | 47.44 | 5.02 | 17,656 | 46 | 59 | [View](round-26/pc-perf-r26-vet-pc.jpg) |
| Petshop 2 · pc | PC | 46.05 | 5.02 | 65,796 | 59 | 59 | [View](round-26/pc-perf-r26-petshop-2-pc.jpg) |
| Petshop 3 · pc | PC | 57.41 | 5.02 | 42,096 | 17 | 60 | [View](round-26/pc-perf-r26-petshop-3-pc.jpg) |
| History · pc | PC | 58.41 | 5.02 | 3,714 | 17 | 70 | [View](round-26/pc-perf-r26-history-pc.jpg) |
| Home floor 2, decorating · ipad | iPad | 51.43 | 5.02 | 3,848 | 23 | 42 | [View](round-26/ipad-perf-r26-deco-2-ipad.jpg) |
| Home floor 4, decorating · ipad | iPad | 59.80 | 5.02 | 3,848 | 23 | 51 | [View](round-26/ipad-perf-r26-deco-4-ipad.jpg) |
| Home floor 6, decorating · ipad | iPad | 53.23 | 5.02 | 3,200 | 23 | 59 | [View](round-26/ipad-perf-r26-deco-6-ipad.jpg) |
| Apartments 3 · ipad | iPad | 54.02 | 5.02 | 4,942 | 97 | 42 | [View](round-26/ipad-perf-r26-apartments-3-ipad.jpg) |
| Velvet · ipad | iPad | 49.67 | 5.03 | 42,566 | 275 | 49 | [View](round-26/ipad-perf-r26-velvet-ipad.jpg) |
| Vet · ipad | iPad | 50.83 | 5.02 | 17,644 | 45 | 55 | [View](round-26/ipad-perf-r26-vet-ipad.jpg) |
| Petshop 2 · ipad | iPad | 43.57 | 5.23 | 65,924 | 61 | 55 | [View](round-26/ipad-perf-r26-petshop-2-ipad.jpg) |
| Petshop 3 · ipad | iPad | 55.22 | 5.02 | 41,704 | 15 | 56 | [View](round-26/ipad-perf-r26-petshop-3-ipad.jpg) |
| History · ipad | iPad | 52.43 | 5.02 | 3,702 | 16 | 65 | [View](round-26/ipad-perf-r26-history-ipad.jpg) |
| Home floor 2, decorating · iphone | iPhone | 56.41 | 5.02 | 3,576 | 15 | 46 | [View](round-26/iphone-perf-r26-deco-2-iphone.jpg) |
| Home floor 4, decorating · iphone | iPhone | 54.84 | 5.03 | 3,576 | 15 | 55 | [View](round-26/iphone-perf-r26-deco-4-iphone.jpg) |
| Home floor 6, decorating · iphone | iPhone | 57.21 | 5.02 | 2,928 | 15 | 63 | [View](round-26/iphone-perf-r26-deco-6-iphone.jpg) |
| Phone grid by the park · iphone | iPhone | 0.38 | 7.82 | 429,610 | 264 | 42 | [View](round-26/iphone-perf-r26-phone-iphone.jpg) |
| Beach Gate, day | PC | 2.08 | 5.30 | 50,782 | 81 | 67 | [View](round-26/pc-perf-r26-beach-12-0.jpg) |
| Beach Mid-pier, day | PC | 1.39 | 5.03 | 22,614 | 36 | 70 | [View](round-26/pc-perf-r26-beach-12-5.jpg) |
| Beach Pier tip, day | PC | 1.39 | 5.77 | 22,196 | 35 | 70 | [View](round-26/pc-perf-r26-beach-12-6.jpg) |
| Beach Gate, night rain | PC | 1.74 | 5.18 | 50,770 | 80 | 70 | [View](round-26/pc-perf-r26-beach-21-0.jpg) |
| Beach Mid-pier, night rain | PC | 1.12 | 6.27 | 22,650 | 39 | 70 | [View](round-26/pc-perf-r26-beach-21-5.jpg) |
| Beach Pier tip, night rain | PC | 1.09 | 5.48 | 21,964 | 27 | 70 | [View](round-26/pc-perf-r26-beach-21-6.jpg) |
| Crossroads, night rain | PC | 0.50 | 6.02 | 429,304 | 221 | 89 | [View](round-26/pc-perf-r26-town-night-rain-crossroads.jpg) |
| Park, night rain | PC | 0.25 | 12.05 | 388,562 | 168 | 89 | [View](round-26/pc-perf-r26-town-night-rain-park.jpg) |
| Friends Lane, night rain | PC | 0.69 | 5.80 | 284,139 | 132 | 89 | [View](round-26/pc-perf-r26-town-night-rain-friends-lane.jpg) |
| Duck Dock, night rain | PC | 0.78 | 6.42 | 179,087 | 47 | 89 | [View](round-26/pc-perf-r26-town-night-rain-duck-dock.jpg) |
| Beach mid-pier, rain · isolated PC | PC | 1.13 | 6.18 | 24,526 | 47 | 27 | [View](round-26/pc-perf-r26-iso-beach-pier.jpg) |
| Crossroads, rain · isolated PC | PC | 0.33 | 5.98 | 416,986 | 199 | 48 | [View](round-26/pc-perf-r26-iso-town-crossroads.jpg) |
| Friends Lane, rain · isolated PC | PC | 1.62 | 5.55 | 281,309 | 136 | 56 | [View](round-26/pc-perf-r26-iso-friends-lane.jpg) |
| Market interior · isolated PC | PC | 2.35 | 5.10 | 35,342 | 56 | 61 | [View](round-26/pc-perf-r26-iso-market-interior.jpg) |
| Pet Shop counter · isolated PC | PC | 1.86 | 5.37 | 50,698 | 180 | 63 | [View](round-26/pc-perf-r26-iso-pet-shop-counter.jpg) |
| Velvet Room darts line · isolated PC | PC | 3.39 | 5.32 | 20,948 | 15 | 65 | [View](round-26/pc-perf-r26-iso-darts-line.jpg) |
| Pizzeria interior · isolated PC | PC | 4.33 | 5.32 | 6,022 | 30 | 69 | [View](round-26/pc-perf-r26-iso-pizzeria.jpg) |
| Playground · isolated PC | PC | 1.27 | 5.53 | 495,016 | 281 | 70 | [View](round-26/pc-perf-r26-iso-playground.jpg) |
| Phone over the town scene · isolated PC | PC | 0.71 | 5.67 | 389,596 | 313 | 74 | [View](round-26/pc-perf-r26-iso-phone.jpg) |
| Home duet during song | iPad | 1.58 | 5.68 | 7,170 | 96 | 42 | [View](round-26/ipad-perf-r26-new-duet.jpg) |
| Home duet during song · duet26-0603-pc | PC | 1.39 | 5.05 | 7,174 | 98 | 47 | [View](round-26/pc-perf-r26-new-duet.jpg) |
| Home duet during song · duet26-0604-ipad | iPad | 1.27 | 5.53 | 7,170 | 96 | 42 | [View](round-26/ipad-perf-r26-new-duet.jpg) |
| Home duet during song · duet26-0604-pc-retry | PC | 1.00 | 5.02 | 7,172 | 97 | 48 | [View](round-26/pc-perf-r26-new-duet.jpg) |
| Home duet during song · duet26-0605-ipad | iPad | 0.70 | 5.73 | 7,170 | 96 | 43 | [View](round-26/ipad-perf-r26-new-duet.jpg) |
| Home duet during song · duet26-0605-pc-light | PC | 0.61 | 9.77 | 7,170 | 96 | 47 | [View](round-26/pc-perf-r26-new-duet.jpg) |
| Home duet during song · duet26-0605-pc | PC | 0.47 | 8.50 | 7,172 | 97 | 47 | [View](round-26/pc-perf-r26-new-duet.jpg) |
| Home duet during song · slowduet26 | iPad | 1.19 | 5.05 | 7,170 | 96 | 32 | [View](round-26/ipad-perf-r26-new-duet.jpg) |

The highest triangle sample was **Playground · isolated PC** with **495,016 triangles** and **281 draws**. Its largest single submission was buildSky, distant hills and trees · baked mesh outline at **25,670 triangles**. The camera frustum contained about **208,113 triangles** on shadow casters and **1** transparent or glow meshes, with 1 HemisphereLight, 1 DirectionalLight shadow. The frustum counts describe geometry and effects in view. Individual light timings would need a separate GPU profile.

The PC effects check sampled the same scene with sun shadows disabled and additive meshes hidden separately, bracketed by baseline windows. All four columns report software-rendered FPS.

| Rainy scene | First baseline | Sun shadow off | Additive glow off | Final baseline | Rain line segments | Evidence |
| --- | ---: | ---: | ---: | ---: | ---: | --- |
| Beach Pier | 1.29 | 1.29 | 1.29 | 2.00 | 700 | [View](round-26/pc-r26-isolated-effects-beach-pier.jpg) |
| Town Crossroads | 0.94 | 1.17 | 1.19 | 1.22 | 700 | [View](round-26/pc-r26-isolated-effects-town-crossroads.jpg) |
| Friends Lane | 1.55 | 1.79 | 1.62 | 1.45 | 700 | [View](round-26/pc-r26-isolated-effects-friends-lane.jpg) |

**Geometry candidates**

- **Beach and sea.** Keep the ripple plane, surf and rail silhouettes. Partition the sand props and pier parts by viewpoint, and remove hidden mating faces in the sand, rail posts and deck. Distant hills and rolled canopy shapes can use fewer segments at their screen size.
- **Town at night in rain.** Split visible silhouettes from window trim and lamp housings. Keep nearby lamp globes, road markings and legible signs. Reduce radial segments on distant globes and rounded trim and cull paired outline chunks together. Preserve individually animated rain and characters.
- **Home floors 2–6.** Keep the treads, doorway openings and selected piece geometry. Cull furniture and decorative shadow meshes on other floors. Reuse shared geometry for repeated round stool and handle parts and remove fully covered feet or joints.
- **Phone.** The app overlays a live scene. Geometry and draw counts belong to the camera behind it, and interface costs require a separate profile. Retain the backdrop and reduce distant city draw work through the same culling as in the town play view.
- **Club.** Retain the tap hit surfaces and granular character animation. Reduce segments on distant chair bends, floor trim and decorative lights while preserving their silhouettes.

**Ten largest submitted meshes at each sample**

Each ranking is a single main-camera frame adjacent to the timing window, ordered by submitted triangles. The table shows every submission when the frame has fewer than ten. It excludes shadow-camera draws and includes instanced submissions. Home upper-floor samples retain the 40 m floor offset. A copy count compares the submitted vertex-array shape, triangle count and face side, so it includes matching visible instances and independently built matching parts. Colour variants can share a shape. Unnamed baked meshes are identified by their builder and batch. Their sizes and centres distinguish rows with the same label. Baked meshes often store vertices offset from the object's origin, so the position column is the mesh origin, and some batches share it.

<details>
<summary>Home floor 2, decorating · pc · 3,848 triangles in the ranked frame</summary>

View `home (-0.35, 42.55)` at 12:11. Sources include `js/02-world.js homeShell, houseFloors; js/03-game.js decoStart`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 336 triangles on visible shadow casters. [Screenshot](round-26/pc-perf-r26-deco-2-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | homeShell, batch 6 · baked mesh | 17.84 × 9.10 × 10.08 | 0.00, 0.00, 40.00 | 1,704 | 1 | 1,704 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | homeShell, batch 6 · baked mesh outline | 16.29 × 7.40 × 10.10 | 0.00, 0.00, 40.00 | 1,248 | 1 | 1,248 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | homeShell, batch 6 · baked mesh | 18.20 × 9.60 × 10.60 | 0.00, 0.00, 40.00 | 300 | 1 | 300 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | homeShell, batch 6 · baked mesh | 12.06 × 1.30 × 10.06 | 0.00, 0.00, 40.00 | 120 | 1 | 120 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | -0.21, 1.33, 42.54 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | -0.38, 1.33, 42.41 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | stool / buildFurn · Cylinder outline | 0.50 × 0.12 × 0.50 | 1.75, 0.45, 39.75 | 64 | 1 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | stool / buildFurn · Cylinder | 0.44 × 0.06 × 0.44 | 1.75, 0.45, 39.75 | 64 | 1 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | stool / buildFurn · Cylinder outline | 0.07 × 0.44 × 0.08 | 1.62, 0.21, 39.83 | 24 | 3 | 24 | Already low polygon. |
| 10 | stool / buildFurn · Cylinder outline | 0.07 × 0.44 × 0.08 | 1.88, 0.21, 39.83 | 24 | 3 | 24 | Already low polygon. |

</details>

<details>
<summary>Home floor 4, decorating · pc · 3,850 triangles in the ranked frame</summary>

View `home (-0.35, 122.55)` at 12:08. Sources include `js/02-world.js homeShell, houseFloors; js/03-game.js decoStart`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 336 triangles on visible shadow casters. [Screenshot](round-26/pc-perf-r26-deco-4-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | homeShell, batch 6 · baked mesh | 17.84 × 9.10 × 10.08 | 0.00, 0.00, 120.00 | 1,704 | 1 | 1,704 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | homeShell, batch 6 · baked mesh outline | 16.29 × 7.40 × 10.10 | 0.00, 0.00, 120.00 | 1,248 | 1 | 1,248 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | homeShell, batch 6 · baked mesh | 18.20 × 9.60 × 10.60 | 0.00, 0.00, 120.00 | 300 | 1 | 300 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | homeShell, batch 6 · baked mesh | 12.06 × 1.30 × 10.06 | 0.00, 0.00, 120.00 | 120 | 1 | 120 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | -0.21, 1.33, 122.52 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | -0.40, 1.33, 122.41 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | stool / buildFurn · Cylinder outline | 0.50 × 0.12 × 0.50 | 1.75, 0.45, 118.50 | 64 | 1 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | stool / buildFurn · Cylinder | 0.44 × 0.06 × 0.44 | 1.75, 0.45, 118.50 | 64 | 1 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | stool / buildFurn · Cylinder outline | 0.07 × 0.44 × 0.08 | 1.82, 0.21, 118.63 | 24 | 3 | 24 | Already low polygon. |
| 10 | stool / buildFurn · Cylinder outline | 0.07 × 0.44 × 0.08 | 1.60, 0.21, 118.50 | 24 | 3 | 24 | Already low polygon. |

</details>

<details>
<summary>Home floor 6, decorating · pc · 3,200 triangles in the ranked frame</summary>

View `home (-0.35, 202.55)` at 12:08. Sources include `js/02-world.js homeShell, houseFloors; js/03-game.js decoStart`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 336 triangles on visible shadow casters. [Screenshot](round-26/pc-perf-r26-deco-6-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | homeShell, batch 6 · baked mesh | 17.84 × 6.54 × 10.08 | 0.00, 0.00, 200.00 | 1,416 | 1 | 1,416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | homeShell, batch 6 · baked mesh outline | 16.29 × 5.93 × 10.10 | 0.00, 0.00, 200.00 | 1,008 | 1 | 1,008 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | homeShell, batch 6 · baked mesh | 18.20 × 6.40 × 10.60 | 0.00, 0.00, 200.00 | 180 | 1 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | homeShell, batch 6 · baked mesh | 12.06 × 1.30 × 10.06 | 0.00, 0.00, 200.00 | 120 | 1 | 120 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | -0.40, 1.33, 202.42 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | -0.21, 1.33, 202.52 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | stool / buildFurn · Cylinder outline | 0.50 × 0.12 × 0.50 | 1.75, 0.45, 198.50 | 64 | 1 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | stool / buildFurn · Cylinder | 0.44 × 0.06 × 0.44 | 1.75, 0.45, 198.50 | 64 | 1 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | stool / buildFurn · Cylinder outline | 0.07 × 0.44 × 0.08 | 1.82, 0.21, 198.63 | 24 | 3 | 24 | Already low polygon. |
| 10 | stool / buildFurn · Cylinder outline | 0.07 × 0.44 × 0.08 | 1.60, 0.21, 198.50 | 24 | 3 | 24 | Already low polygon. |

</details>

<details>
<summary>Phone grid by the park · pc · 394,374 triangles in the ranked frame</summary>

View `city (-15.50, 9.30)` at 12:05. Sources include `js/02-world.js buildCity; js/05-map.js renderPhone`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 18 glow or transparent meshes and 149,695 triangles on visible shadow casters. [Screenshot](round-26/pc-perf-r26-phone-pc.jpg)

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
<summary>Apartments 3 · pc · 4,992 triangles in the ranked frame</summary>

View `apt3 (5.00, 1.40)` at 21:20. Sources include `buildAptFloor`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 72 triangles on visible shadow casters. [Screenshot](round-26/pc-perf-r26-apartments-3-pc.jpg)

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
<summary>Velvet · pc · 44,442 triangles in the ranked frame</summary>

View `mafia (-0.90, 2.70)` at 21:20. Sources include `buildMafia and mfNpcs`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. The frustum estimate included 8 glow or transparent meshes and 12,884 triangles on visible shadow casters. [Screenshot](round-26/pc-perf-r26-velvet-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 0.00, 0.00, 0.00 | 11,404 | 1 | 11,404 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 0.00, 0.00, 0.00 | 8,988 | 1 | 8,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMafia, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | -4.80, 1.26, -2.12 | 2,048 | 1 | 2,048 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildMafia, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | -4.60, 0.00, -2.10 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | buildMafia, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | -4.60, 0.00, -2.10 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | -1.34, 1.12, -2.37 | 620 | 1 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildMafia, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | -3.60, 0.00, -3.58 | 432 | 1 | 432 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | mfNpcs regular · baked mesh | 0.64 × 0.81 × 0.55 | -4.22, 1.03, 0.80 | 404 | 1 | 404 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildMafia, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | -4.79, 1.72, -0.10 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildMafia, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | -4.79, 1.72, -0.10 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Vet · pc · 17,656 triangles in the ranked frame</summary>

View `vet (-2.90, 40.00)` at 13:07. Sources include `buildVet and stairsIn`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 9,692 triangles on visible shadow casters. [Screenshot](round-26/pc-perf-r26-vet-pc.jpg)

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
<summary>Petshop 2 · pc · 65,796 triangles in the ranked frame</summary>

View `pets (-5.96, -0.24)` at 12:10. Sources include `buildPetShop`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 28,756 triangles on visible shadow casters. [Screenshot](round-26/pc-perf-r26-petshop-2-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 0.00, -0.08, 0.00 | 23,916 | 1 | 23,916 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 0.00, -0.08, 0.00 | 9,956 | 1 | 9,956 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 0.00, 0.00, 0.00 | 4,610 | 1 | 4,610 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 0.00, 0.00, 0.00 | 2,862 | 1 | 2,862 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.38, 3.94, -2.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.53, 4.09, -3.09 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.36, 4.08, -3.16 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.66, 3.53, -3.13 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.65, 3.38, -3.12 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.42, 3.53, -3.29 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Petshop 3 · pc · 42,096 triangles in the ranked frame</summary>

View `pets (5.96, -0.24)` at 12:16. Sources include `buildPetShop`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 28,882 triangles on visible shadow casters. [Screenshot](round-26/pc-perf-r26-petshop-3-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 0.00, -0.08, 0.00 | 23,916 | 1 | 23,916 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 0.00, -0.08, 0.00 | 9,956 | 1 | 9,956 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 0.00, 0.00, 0.00 | 4,610 | 1 | 4,610 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 0.00, 0.00, 0.00 | 2,862 | 1 | 2,862 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | seal / buildActors · Sphere outline | 0.26 × 0.26 × 0.26 | 1.52, 6.94, -3.39 | 196 | 1 | 196 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | seal / buildActors · Sphere | 0.24 × 0.24 × 0.23 | 1.52, 6.94, -3.39 | 196 | 1 | 196 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPetShop, batch 1 · baked mesh | 12.23 × 7.84 × 9.86 | 0.00, 0.00, 0.00 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 6.06, 7.91, -0.34 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 5.84, 7.90, -0.34 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 5.81, 8.05, -0.33 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>History · pc · 3,714 triangles in the ranked frame</summary>

View `cl_history (0.00, 3.40)` at 12:08. Sources include `buildClassrooms`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 1,650 triangles on visible shadow casters. [Screenshot](round-26/pc-perf-r26-history-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClassrooms, batch 1 · baked mesh | 8.58 × 2.70 × 8.30 | 0.00, 0.00, 0.00 | 1,590 | 1 | 1,590 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClassrooms, batch 1 · baked mesh outline | 8.62 × 2.76 × 8.34 | 0.00, 0.00, 0.00 | 1,134 | 1 | 1,134 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClassrooms, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClassrooms, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildClassrooms, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildClassrooms, batch 0 · baked mesh | 0.10 × 1.30 × 4.80 | 0.00, 0.00, 0.00 | 24 | 1 | 24 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 0.08, 1.45, 3.31 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -0.15, 1.47, 3.31 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 0.26, 1.34, 3.55 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | -0.01, 1.33, 3.53 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Home floor 2, decorating · ipad · 3,848 triangles in the ranked frame</summary>

View `home (-0.35, 42.55)` at 12:08. Sources include `js/02-world.js homeShell, houseFloors; js/03-game.js decoStart`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 336 triangles on visible shadow casters. [Screenshot](round-26/ipad-perf-r26-deco-2-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | homeShell, batch 6 · baked mesh | 17.84 × 9.10 × 10.08 | 0.00, 0.00, 40.00 | 1,704 | 1 | 1,704 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | homeShell, batch 6 · baked mesh outline | 16.29 × 7.40 × 10.10 | 0.00, 0.00, 40.00 | 1,248 | 1 | 1,248 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | homeShell, batch 6 · baked mesh | 18.20 × 9.60 × 10.60 | 0.00, 0.00, 40.00 | 300 | 1 | 300 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | homeShell, batch 6 · baked mesh | 12.06 × 1.30 × 10.06 | 0.00, 0.00, 40.00 | 120 | 1 | 120 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | -0.21, 1.33, 42.54 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | -0.39, 1.33, 42.40 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | stool / buildFurn · Cylinder outline | 0.50 × 0.12 × 0.50 | 1.75, 0.45, 39.75 | 64 | 1 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | stool / buildFurn · Cylinder | 0.44 × 0.06 × 0.44 | 1.75, 0.45, 39.75 | 64 | 1 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | stool / buildFurn · Cylinder outline | 0.07 × 0.44 × 0.08 | 1.62, 0.21, 39.83 | 24 | 3 | 24 | Already low polygon. |
| 10 | stool / buildFurn · Cylinder outline | 0.07 × 0.44 × 0.08 | 1.88, 0.21, 39.83 | 24 | 3 | 24 | Already low polygon. |

</details>

<details>
<summary>Home floor 4, decorating · ipad · 3,848 triangles in the ranked frame</summary>

View `home (-0.35, 122.55)` at 12:07. Sources include `js/02-world.js homeShell, houseFloors; js/03-game.js decoStart`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 336 triangles on visible shadow casters. [Screenshot](round-26/ipad-perf-r26-deco-4-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | homeShell, batch 6 · baked mesh | 17.84 × 9.10 × 10.08 | 0.00, 0.00, 120.00 | 1,704 | 1 | 1,704 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | homeShell, batch 6 · baked mesh outline | 16.29 × 7.40 × 10.10 | 0.00, 0.00, 120.00 | 1,248 | 1 | 1,248 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | homeShell, batch 6 · baked mesh | 18.20 × 9.60 × 10.60 | 0.00, 0.00, 120.00 | 300 | 1 | 300 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | homeShell, batch 6 · baked mesh | 12.06 × 1.30 × 10.06 | 0.00, 0.00, 120.00 | 120 | 1 | 120 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | -0.21, 1.33, 122.54 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | -0.39, 1.33, 122.41 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | stool / buildFurn · Cylinder outline | 0.50 × 0.12 × 0.50 | 1.75, 0.45, 119.75 | 64 | 1 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | stool / buildFurn · Cylinder | 0.44 × 0.06 × 0.44 | 1.75, 0.45, 119.75 | 64 | 1 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | stool / buildFurn · Cylinder outline | 0.07 × 0.44 × 0.08 | 1.62, 0.21, 119.83 | 24 | 3 | 24 | Already low polygon. |
| 10 | stool / buildFurn · Cylinder outline | 0.07 × 0.44 × 0.08 | 1.88, 0.21, 119.83 | 24 | 3 | 24 | Already low polygon. |

</details>

<details>
<summary>Home floor 6, decorating · ipad · 3,200 triangles in the ranked frame</summary>

View `home (-0.35, 202.55)` at 12:07. Sources include `js/02-world.js homeShell, houseFloors; js/03-game.js decoStart`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 336 triangles on visible shadow casters. [Screenshot](round-26/ipad-perf-r26-deco-6-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | homeShell, batch 6 · baked mesh | 17.84 × 6.54 × 10.08 | 0.00, 0.00, 200.00 | 1,416 | 1 | 1,416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | homeShell, batch 6 · baked mesh outline | 16.29 × 5.93 × 10.10 | 0.00, 0.00, 200.00 | 1,008 | 1 | 1,008 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | homeShell, batch 6 · baked mesh | 18.20 × 6.40 × 10.60 | 0.00, 0.00, 200.00 | 180 | 1 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | homeShell, batch 6 · baked mesh | 12.06 × 1.30 × 10.06 | 0.00, 0.00, 200.00 | 120 | 1 | 120 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | -0.37, 1.33, 202.41 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | -0.20, 1.33, 202.55 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | stool / buildFurn · Cylinder outline | 0.50 × 0.12 × 0.50 | 1.75, 0.45, 199.75 | 64 | 1 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | stool / buildFurn · Cylinder | 0.44 × 0.06 × 0.44 | 1.75, 0.45, 199.75 | 64 | 1 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | stool / buildFurn · Cylinder outline | 0.07 × 0.44 × 0.08 | 1.62, 0.21, 199.82 | 24 | 3 | 24 | Already low polygon. |
| 10 | stool / buildFurn · Cylinder outline | 0.07 × 0.44 × 0.08 | 1.88, 0.21, 199.82 | 24 | 3 | 24 | Already low polygon. |

</details>

<details>
<summary>Apartments 3 · ipad · 4,942 triangles in the ranked frame</summary>

View `apt3 (5.00, 1.40)` at 21:20. Sources include `buildAptFloor`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 48 triangles on visible shadow casters. [Screenshot](round-26/ipad-perf-r26-apartments-3-ipad.jpg)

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
<summary>Velvet · ipad · 42,566 triangles in the ranked frame</summary>

View `mafia (-0.90, 2.70)` at 21:20. Sources include `buildMafia and mfNpcs`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. The frustum estimate included 6 glow or transparent meshes and 13,072 triangles on visible shadow casters. [Screenshot](round-26/ipad-perf-r26-velvet-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 0.00, 0.00, 0.00 | 11,404 | 1 | 11,404 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 0.00, 0.00, 0.00 | 8,988 | 1 | 8,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMafia, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | -4.80, 1.26, -2.12 | 2,048 | 1 | 2,048 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildMafia, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | -4.60, 0.00, -2.10 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | buildMafia, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | -4.60, 0.00, -2.10 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | buildMafia, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | -3.60, 0.00, -3.58 | 432 | 1 | 432 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | mfNpcs regular · baked mesh | 0.64 × 0.81 × 0.55 | -3.75, 1.10, -1.55 | 404 | 1 | 404 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildMafia, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | -4.79, 1.72, -0.10 | 400 | 3 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | buildMafia, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | -4.79, 1.72, -0.10 | 400 | 3 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildMafia, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | -1.60, 1.72, -3.79 | 400 | 3 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Vet · ipad · 17,644 triangles in the ranked frame</summary>

View `vet (-2.90, 40.00)` at 13:08. Sources include `buildVet and stairsIn`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 9,680 triangles on visible shadow casters. [Screenshot](round-26/ipad-perf-r26-vet-ipad.jpg)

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
<summary>Petshop 2 · ipad · 65,924 triangles in the ranked frame</summary>

View `pets (-5.96, -0.16)` at 12:12. Sources include `buildPetShop`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 28,884 triangles on visible shadow casters. [Screenshot](round-26/ipad-perf-r26-petshop-2-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 0.00, -0.08, 0.00 | 23,916 | 1 | 23,916 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 0.00, -0.08, 0.00 | 9,956 | 1 | 9,956 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 0.00, 0.00, 0.00 | 4,610 | 1 | 4,610 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 0.00, 0.00, 0.00 | 2,862 | 1 | 2,862 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.38, 3.94, -2.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.52, 4.09, -3.10 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.34, 4.08, -3.16 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.66, 3.53, -3.13 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.65, 3.38, -3.12 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.42, 3.53, -3.29 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Petshop 3 · ipad · 41,704 triangles in the ranked frame</summary>

View `pets (5.96, -0.18)` at 12:22. Sources include `buildPetShop`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 28,882 triangles on visible shadow casters. [Screenshot](round-26/ipad-perf-r26-petshop-3-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 0.00, -0.08, 0.00 | 23,916 | 1 | 23,916 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 0.00, -0.08, 0.00 | 9,956 | 1 | 9,956 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 0.00, 0.00, 0.00 | 4,610 | 1 | 4,610 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 0.00, 0.00, 0.00 | 2,862 | 1 | 2,862 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | buildPetShop, batch 1 · baked mesh | 12.23 × 7.84 × 9.86 | 0.00, 0.00, 0.00 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 5.86, 7.91, -0.27 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 6.08, 7.91, -0.27 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 5.83, 8.06, -0.26 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 6.06, 8.03, -0.26 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 5.97, 8.12, -0.05 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>History · ipad · 3,702 triangles in the ranked frame</summary>

View `cl_history (0.00, 3.40)` at 12:08. Sources include `buildClassrooms`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 1,638 triangles on visible shadow casters. [Screenshot](round-26/ipad-perf-r26-history-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClassrooms, batch 1 · baked mesh | 8.58 × 2.70 × 8.30 | 0.00, 0.00, 0.00 | 1,590 | 1 | 1,590 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClassrooms, batch 1 · baked mesh outline | 8.62 × 2.76 × 8.34 | 0.00, 0.00, 0.00 | 1,134 | 1 | 1,134 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClassrooms, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClassrooms, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildClassrooms, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildClassrooms, batch 0 · baked mesh | 0.10 × 1.30 × 4.80 | 0.00, 0.00, 0.00 | 24 | 1 | 24 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 0.08, 1.45, 3.31 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -0.15, 1.47, 3.31 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | -0.01, 1.33, 3.53 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | -0.02, 1.54, 3.53 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Home floor 2, decorating · iphone · 3,576 triangles in the ranked frame</summary>

View `home (-0.35, 42.55)` at 12:08. Sources include `js/02-world.js homeShell, houseFloors; js/03-game.js decoStart`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 200 triangles on visible shadow casters. [Screenshot](round-26/iphone-perf-r26-deco-2-iphone.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | homeShell, batch 6 · baked mesh | 17.84 × 9.10 × 10.08 | 0.00, 0.00, 40.00 | 1,704 | 1 | 1,704 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | homeShell, batch 6 · baked mesh outline | 16.29 × 7.40 × 10.10 | 0.00, 0.00, 40.00 | 1,248 | 1 | 1,248 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | homeShell, batch 6 · baked mesh | 18.20 × 9.60 × 10.60 | 0.00, 0.00, 40.00 | 300 | 1 | 300 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | homeShell, batch 6 · baked mesh | 12.06 × 1.30 × 10.06 | 0.00, 0.00, 40.00 | 120 | 1 | 120 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | -0.21, 1.33, 42.53 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | -0.40, 1.33, 42.41 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -0.43, 1.48, 42.40 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | -0.23, 1.45, 42.52 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | -0.42, 1.54, 42.66 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -0.20, 1.33, 42.82 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Home floor 4, decorating · iphone · 3,576 triangles in the ranked frame</summary>

View `home (-0.35, 122.55)` at 12:06. Sources include `js/02-world.js homeShell, houseFloors; js/03-game.js decoStart`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 200 triangles on visible shadow casters. [Screenshot](round-26/iphone-perf-r26-deco-4-iphone.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | homeShell, batch 6 · baked mesh | 17.84 × 9.10 × 10.08 | 0.00, 0.00, 120.00 | 1,704 | 1 | 1,704 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | homeShell, batch 6 · baked mesh outline | 16.29 × 7.40 × 10.10 | 0.00, 0.00, 120.00 | 1,248 | 1 | 1,248 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | homeShell, batch 6 · baked mesh | 18.20 × 9.60 × 10.60 | 0.00, 0.00, 120.00 | 300 | 1 | 300 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | homeShell, batch 6 · baked mesh | 12.06 × 1.30 × 10.06 | 0.00, 0.00, 120.00 | 120 | 1 | 120 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | -0.39, 1.33, 122.42 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | -0.20, 1.33, 122.53 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -0.42, 1.48, 122.41 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | -0.22, 1.45, 122.53 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | -0.41, 1.54, 122.67 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -0.65, 1.34, 122.54 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Home floor 6, decorating · iphone · 2,928 triangles in the ranked frame</summary>

View `home (-0.35, 202.55)` at 12:06. Sources include `js/02-world.js homeShell, houseFloors; js/03-game.js decoStart`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 200 triangles on visible shadow casters. [Screenshot](round-26/iphone-perf-r26-deco-6-iphone.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | homeShell, batch 6 · baked mesh | 17.84 × 6.54 × 10.08 | 0.00, 0.00, 200.00 | 1,416 | 1 | 1,416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | homeShell, batch 6 · baked mesh outline | 16.29 × 5.93 × 10.10 | 0.00, 0.00, 200.00 | 1,008 | 1 | 1,008 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | homeShell, batch 6 · baked mesh | 18.20 × 6.40 × 10.60 | 0.00, 0.00, 200.00 | 180 | 1 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | homeShell, batch 6 · baked mesh | 12.06 × 1.30 × 10.06 | 0.00, 0.00, 200.00 | 120 | 1 | 120 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | -0.39, 1.33, 202.42 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | -0.20, 1.33, 202.53 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -0.41, 1.49, 202.41 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | -0.22, 1.45, 202.53 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | -0.40, 1.54, 202.67 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -0.65, 1.34, 202.55 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Phone grid by the park · iphone · 429,610 triangles in the ranked frame</summary>

View `city (-15.50, 9.30)` at 21:18. Sources include `js/02-world.js buildCity; js/05-map.js renderPhone`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 25 glow or transparent meshes and 171,061 triangles on visible shadow casters. [Screenshot](round-26/iphone-perf-r26-phone-iphone.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 0.00, 0.00, 0.00 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 0.00, 0.00, 0.00 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 0.00, 0.00, 0.00 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 0.00, 0.00, 0.00 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 0.00, 0.00, 0.00 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 0.00, 0.00, 0.00 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 0.00, 0.00, 0.00 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Beach Gate, day · 50,782 triangles in the ranked frame</summary>

View `beach (-26.10, 2.40)` at 12:33. Sources include `js/02-world.js buildBeach`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 1 glow or transparent meshes and 17,766 triangles on visible shadow casters. [Screenshot](round-26/pc-perf-r26-beach-12-0.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach, batch 4 · baked mesh outline | 163.48 × 46.90 × 473.41 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach, batch 4 · baked mesh | 162.57 × 46.00 × 471.64 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 0.00, 0.00, 0.00 | 5,276 | 1 | 5,276 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildBeach, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 0.00, 0.00, 0.00 | 5,256 | 1 | 5,256 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | buildBeach, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 0.00, 0.00, 0.00 | 3,436 | 1 | 3,436 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 6 | buildBeach, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 0.00, 0.00, 0.00 | 3,302 | 1 | 3,302 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 7 | buildBeach, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 0.00, 0.00, 0.00 | 2,880 | 1 | 2,880 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 8 | buildBeach, batch 0 · baked mesh outline | 29.30 × 6.27 × 23.21 | 0.00, 0.00, 0.00 | 2,792 | 1 | 2,792 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 9 | buildBeach, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 0.00, 0.00, 0.00 | 1,462 | 1 | 1,462 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBeach, batch 0 · baked mesh outline | 43.11 × 4.96 × 23.46 | 0.00, 0.00, 0.00 | 1,284 | 1 | 1,284 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Beach Mid-pier, day · 22,614 triangles in the ranked frame</summary>

View `beach (16.00, -14.00)` at 12:33. Sources include `js/02-world.js buildBeach`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 1 glow or transparent meshes and 6,354 triangles on visible shadow casters. [Screenshot](round-26/pc-perf-r26-beach-12-5.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach, batch 4 · baked mesh outline | 163.48 × 46.90 × 473.41 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach, batch 4 · baked mesh | 162.57 × 46.00 × 471.64 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 0.00, 0.00, 0.00 | 2,880 | 1 | 2,880 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildBeach, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 0.00, 0.00, 0.00 | 1,462 | 1 | 1,462 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBeach, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 0.00, 0.00, 0.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildBeach, batch 0 · baked mesh outline | 33.34 × 3.17 × 15.03 | 0.00, 0.00, 0.00 | 1,024 | 1 | 1,024 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildBeach, batch 10 · baked mesh | 38.44 × 9.76 × 16.81 | 153.54, 70.46, -23.27 | 840 | 1 | 840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBeach, batch 9 · baked mesh | 32.86 × 11.18 × 17.21 | 134.06, 53.95, 109.38 | 672 | 1 | 672 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 16.00, 1.50, -14.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildBeach, batch 0 · baked mesh | 0.94 × 2.00 × 2.40 | 0.00, 0.00, 0.00 | 492 | 1 | 492 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Beach Pier tip, day · 22,196 triangles in the ranked frame</summary>

View `beach (23.10, -14.00)` at 12:33. Sources include `js/02-world.js buildBeach`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 1 glow or transparent meshes and 6,354 triangles on visible shadow casters. [Screenshot](round-26/pc-perf-r26-beach-12-6.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach, batch 4 · baked mesh outline | 163.48 × 46.90 × 473.41 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach, batch 4 · baked mesh | 162.57 × 46.00 × 471.64 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 0.00, 0.00, 0.00 | 2,880 | 1 | 2,880 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildBeach, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 0.00, 0.00, 0.00 | 1,462 | 1 | 1,462 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBeach, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 0.00, 0.00, 0.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildBeach, batch 0 · baked mesh outline | 33.34 × 3.17 × 15.03 | 0.00, 0.00, 0.00 | 1,024 | 1 | 1,024 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildBeach, batch 10 · baked mesh | 38.44 × 9.76 × 16.81 | 154.91, 70.46, -23.27 | 840 | 1 | 840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBeach, batch 9 · baked mesh | 32.86 × 11.18 × 17.21 | 134.86, 53.95, 109.38 | 672 | 1 | 672 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 23.10, 1.50, -14.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildBeach, batch 0 · baked mesh | 0.94 × 2.00 × 2.40 | 0.00, 0.00, 0.00 | 492 | 1 | 492 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Beach Gate, night rain · 50,770 triangles in the ranked frame</summary>

View `beach (-26.10, 2.40)` at 21:19. Sources include `js/02-world.js buildBeach`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 1 glow or transparent meshes and 17,766 triangles on visible shadow casters. [Screenshot](round-26/pc-perf-r26-beach-21-0.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach, batch 4 · baked mesh outline | 163.48 × 46.90 × 473.41 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach, batch 4 · baked mesh | 162.57 × 46.00 × 471.64 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 0.00, 0.00, 0.00 | 5,276 | 1 | 5,276 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildBeach, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 0.00, 0.00, 0.00 | 5,256 | 1 | 5,256 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | buildBeach, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 0.00, 0.00, 0.00 | 3,436 | 1 | 3,436 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 6 | buildBeach, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 0.00, 0.00, 0.00 | 3,302 | 1 | 3,302 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 7 | buildBeach, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 0.00, 0.00, 0.00 | 2,880 | 1 | 2,880 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 8 | buildBeach, batch 0 · baked mesh outline | 29.30 × 6.27 × 23.21 | 0.00, 0.00, 0.00 | 2,792 | 1 | 2,792 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 9 | buildBeach, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 0.00, 0.00, 0.00 | 1,462 | 1 | 1,462 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBeach, batch 0 · baked mesh outline | 43.11 × 4.96 × 23.46 | 0.00, 0.00, 0.00 | 1,284 | 1 | 1,284 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Beach Mid-pier, night rain · 22,834 triangles in the ranked frame</summary>

View `beach (16.00, -14.00)` at 21:19. Sources include `js/02-world.js buildBeach`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 1 glow or transparent meshes and 6,354 triangles on visible shadow casters. [Screenshot](round-26/pc-perf-r26-beach-21-5.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach, batch 4 · baked mesh outline | 163.48 × 46.90 × 473.41 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach, batch 4 · baked mesh | 162.57 × 46.00 × 471.64 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 0.00, 0.00, 0.00 | 2,880 | 1 | 2,880 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildBeach, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 0.00, 0.00, 0.00 | 1,462 | 1 | 1,462 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBeach, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 0.00, 0.00, 0.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildBeach, batch 0 · baked mesh outline | 33.34 × 3.17 × 15.03 | 0.00, 0.00, 0.00 | 1,024 | 1 | 1,024 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildBeach, batch 10 · baked mesh | 38.44 × 9.76 × 16.81 | 168.00, 70.46, -23.27 | 840 | 1 | 840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBeach, batch 9 · baked mesh | 32.86 × 11.18 × 17.21 | 142.52, 53.95, 109.38 | 672 | 1 | 672 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 16.00, 1.50, -14.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildBeach, batch 0 · baked mesh | 0.94 × 2.00 × 2.40 | 0.00, 0.00, 0.00 | 492 | 1 | 492 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Beach Pier tip, night rain · 21,964 triangles in the ranked frame</summary>

View `beach (23.10, -14.00)` at 21:19. Sources include `js/02-world.js buildBeach`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 1 glow or transparent meshes and 6,354 triangles on visible shadow casters. [Screenshot](round-26/pc-perf-r26-beach-21-6.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach, batch 4 · baked mesh outline | 163.48 × 46.90 × 473.41 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach, batch 4 · baked mesh | 162.57 × 46.00 × 471.64 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 0.00, 0.00, 0.00 | 2,880 | 1 | 2,880 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildBeach, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 0.00, 0.00, 0.00 | 1,462 | 1 | 1,462 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBeach, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 0.00, 0.00, 0.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildBeach, batch 0 · baked mesh outline | 33.34 × 3.17 × 15.03 | 0.00, 0.00, 0.00 | 1,024 | 1 | 1,024 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildBeach, batch 10 · baked mesh | 38.44 × 9.76 × 16.81 | 169.21, 70.46, -23.27 | 840 | 1 | 840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBeach, batch 9 · baked mesh | 32.86 × 11.18 × 17.21 | 143.22, 53.95, 109.38 | 672 | 1 | 672 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 23.10, 1.50, -14.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildBeach, batch 0 · baked mesh | 0.94 × 2.00 × 2.40 | 0.00, 0.00, 0.00 | 492 | 1 | 492 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Crossroads, night rain · 429,304 triangles in the ranked frame</summary>

View `city (1.45, 3.80)` at 21:30. Sources include `js/02-world.js buildCity and buildSky; js/03-game.js wxTick`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 6 glow or transparent meshes and 172,448 triangles on visible shadow casters. [Screenshot](round-26/pc-perf-r26-town-night-rain-crossroads.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 0.00, 0.00, 0.00 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, batch 0 · baked mesh outline | 42.63 × 8.85 × 33.35 | 0.00, 0.00, 0.00 | 9,984 | 1 | 9,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 0.00, 0.00, 0.00 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 8 | buildCity, batch 0 · baked mesh | 34.65 × 9.62 × 46.25 | 0.00, 0.00, 0.00 | 9,638 | 1 | 9,638 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 0.00, 0.00, 0.00 | 9,512 | 1 | 9,512 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 33.27 × 11.94 × 33.72 | 0.00, 0.00, 0.00 | 9,300 | 1 | 9,300 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Park, night rain · 388,618 triangles in the ranked frame</summary>

View `city (-19.80, 7.80)` at 21:30. Sources include `js/02-world.js buildCity and buildSky; js/03-game.js wxTick`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 25 glow or transparent meshes and 149,241 triangles on visible shadow casters. [Screenshot](round-26/pc-perf-r26-town-night-rain-park.jpg)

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
<summary>Friends Lane, night rain · 284,139 triangles in the ranked frame</summary>

View `city (-57.50, -4.70)` at 21:30. Sources include `js/02-world.js buildCity and buildSky; js/03-game.js wxTick`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 2 glow or transparent meshes and 109,650 triangles on visible shadow casters. [Screenshot](round-26/pc-perf-r26-town-night-rain-friends-lane.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 0.00, 0.00, 0.00 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 0.00, 0.00, 0.00 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 8 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 0.00, 0.00, 0.00 | 8,946 | 1 | 8,946 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 35.07 × 5.86 × 45.20 | 0.00, 0.00, 0.00 | 8,066 | 1 | 8,066 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 35.13 × 5.76 × 42.43 | 0.00, 0.00, 0.00 | 7,980 | 1 | 7,980 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Duck Dock, night rain · 179,087 triangles in the ranked frame</summary>

View `city (61.45, 60.90)` at 21:30. Sources include `js/02-world.js buildCity and buildSky; js/03-game.js wxTick`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 1 glow or transparent meshes and 45,728 triangles on visible shadow casters. [Screenshot](round-26/pc-perf-r26-town-night-rain-duck-dock.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 0.00, 0.00, 0.00 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 6 | buildCity, batch 0 · baked mesh outline | 30.04 × 5.77 × 32.34 | 0.00, 0.00, 0.00 | 7,884 | 1 | 7,884 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 30.01 × 5.72 × 32.30 | 0.00, 0.00, 0.00 | 7,768 | 1 | 7,768 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 32.67 × 8.75 × 33.40 | 0.00, 0.00, 0.00 | 7,676 | 1 | 7,676 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 33.65 × 8.84 × 34.10 | 0.00, 0.00, 0.00 | 7,448 | 1 | 7,448 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 31.37 × 4.93 × 30.04 | 0.00, 0.00, 0.00 | 5,900 | 1 | 5,900 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Beach mid-pier, rain · isolated PC · 24,526 triangles in the ranked frame</summary>

View `beach (16.00, -14.00)` at 21:20. Sources include `js/02-world.js buildBeach`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 1 glow or transparent meshes and 6,354 triangles on visible shadow casters. [Screenshot](round-26/pc-perf-r26-iso-beach-pier.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach, batch 4 · baked mesh outline | 173.32 × 48.36 × 484.92 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach, batch 4 · baked mesh | 172.41 × 47.46 × 483.15 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 0.00, 0.00, 0.00 | 2,880 | 1 | 2,880 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildBeach, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 0.00, 0.00, 0.00 | 1,462 | 1 | 1,462 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBeach, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 0.00, 0.00, 0.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildBeach, batch 0 · baked mesh outline | 33.34 × 3.17 × 15.03 | 0.00, 0.00, 0.00 | 1,024 | 1 | 1,024 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildBeach, batch 10 · baked mesh | 37.43 × 10.45 × 15.77 | 195.10, 68.32, 20.73 | 840 | 1 | 840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBeach, batch 6 · baked mesh | 34.06 × 12.07 × 17.00 | 247.81, 71.71, 161.11 | 672 | 1 | 672 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildBeach, batch 9 · baked mesh | 32.36 × 11.44 × 15.25 | 296.38, 72.09, 121.96 | 672 | 1 | 672 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 16.00, 1.50, -14.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Crossroads, rain · isolated PC · 416,938 triangles in the ranked frame</summary>

View `city (1.45, 3.80)` at 21:20. Sources include `js/02-world.js buildCity`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 4 glow or transparent meshes and 166,802 triangles on visible shadow casters. [Screenshot](round-26/pc-perf-r26-iso-town-crossroads.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 0.00, 0.00, 0.00 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, batch 0 · baked mesh outline | 42.63 × 8.85 × 33.35 | 0.00, 0.00, 0.00 | 9,984 | 1 | 9,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 0.00, 0.00, 0.00 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 8 | buildCity, batch 0 · baked mesh | 34.65 × 9.62 × 46.25 | 0.00, 0.00, 0.00 | 9,638 | 1 | 9,638 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 0.00, 0.00, 0.00 | 9,512 | 1 | 9,512 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 33.27 × 11.94 × 33.72 | 0.00, 0.00, 0.00 | 9,300 | 1 | 9,300 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Friends Lane, rain · isolated PC · 281,309 triangles in the ranked frame</summary>

View `city (-57.50, -4.70)` at 21:20. Sources include `js/02-world.js buildCity`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 2 glow or transparent meshes and 106,422 triangles on visible shadow casters. [Screenshot](round-26/pc-perf-r26-iso-friends-lane.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 0.00, 0.00, 0.00 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 0.00, 0.00, 0.00 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 8 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 0.00, 0.00, 0.00 | 8,946 | 1 | 8,946 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 35.07 × 5.86 × 45.20 | 0.00, 0.00, 0.00 | 8,066 | 1 | 8,066 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 35.13 × 5.76 × 42.43 | 0.00, 0.00, 0.00 | 7,980 | 1 | 7,980 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Market interior · isolated PC · 35,342 triangles in the ranked frame</summary>

View `market (5.50, 2.65)` at 12:05. Sources include `js/02-world.js buildMarket`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 20,864 triangles on visible shadow casters. [Screenshot](round-26/pc-perf-r26-iso-market-interior.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMarket, batch 1 · baked mesh | 13.80 × 2.05 × 7.35 | 0.00, 0.00, 0.00 | 19,268 | 1 | 19,268 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMarket, batch 1 · baked mesh outline | 13.86 × 2.11 × 7.41 | 0.00, 0.00, 0.00 | 12,540 | 1 | 12,540 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMarket scene group · baked mesh | 0.62 × 0.56 × 0.71 | 4.90, 1.02, 3.25 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Mr. Bun / buildActors · baked mesh | 0.62 × 0.73 × 0.54 | 4.90, 1.10, 0.95 | 408 | 1 | 408 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildMarket, batch 0 · baked mesh | 14.60 × 3.40 × 10.60 | 0.00, 0.00, 0.00 | 392 | 1 | 392 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildMarket scene group · baked mesh outline | 0.68 × 0.63 × 0.77 | 4.90, 1.02, 3.25 | 324 | 1 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Mr. Bun / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 4.90, 1.10, 0.95 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildMarket scene group · baked mesh | 0.64 × 0.81 × 0.55 | 1.94, 1.20, 1.58 | 192 | 2 | 192 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildMarket scene group · baked mesh | 0.64 × 0.81 × 0.55 | -3.71, 1.22, 0.93 | 192 | 2 | 192 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildMarket, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Pet Shop counter · isolated PC · 51,274 triangles in the ranked frame</summary>

View `pets (0.00, 4.10)` at 12:05. Sources include `js/02-world.js buildPetShop`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 29,570 triangles on visible shadow casters. [Screenshot](round-26/pc-perf-r26-iso-pet-shop-counter.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 0.00, -0.08, 0.00 | 23,916 | 1 | 23,916 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 0.00, -0.08, 0.00 | 9,956 | 1 | 9,956 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 0.00, 0.00, 0.00 | 4,610 | 1 | 4,610 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 0.00, 0.00, 0.00 | 2,862 | 1 | 2,862 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | Ms. Paws / buildActors · baked mesh | 0.62 × 0.56 × 0.71 | 6.25, 1.10, 2.40 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Ms. Paws / buildActors · baked mesh outline | 0.68 × 0.63 × 0.77 | 6.25, 1.10, 2.40 | 324 | 1 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | bunny / buildActors · Sphere outline | 0.36 × 0.36 × 0.35 | -0.97, 1.28, 0.65 | 252 | 3 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | hamster / buildActors · Sphere outline | 0.09 × 0.09 × 0.09 | 0.51, 1.14, 0.90 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | bunny / buildActors · Sphere outline | 0.18 × 0.18 × 0.18 | -0.48, 1.21, 0.08 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | hamster / buildActors · Sphere outline | 0.26 × 0.26 × 0.25 | 0.58, 1.06, 0.90 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Velvet Room darts line · isolated PC · 20,948 triangles in the ranked frame</summary>

View `mafia (8.80, -7.20)` at 21:18. Sources include `js/02-world.js buildMafia`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. The frustum estimate included 1 glow or transparent meshes and 11,452 triangles on visible shadow casters. [Screenshot](round-26/pc-perf-r26-iso-darts-line.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 0.00, 0.00, 0.00 | 11,404 | 1 | 11,404 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 0.00, 0.00, 0.00 | 8,988 | 1 | 8,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMafia, batch 0 · Cylinder outline | 0.56 × 0.07 × 0.56 | 8.80, 1.78, -10.29 | 160 | 1 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildMafia, batch 0 · Cylinder | 0.54 × 0.05 × 0.54 | 8.80, 1.78, -10.29 | 160 | 1 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildMafia, batch 0 · Extrude | 0.77 × 0.67 × 0.06 | 11.29, 1.60, -8.90 | 128 | 1 | 128 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildMafia, batch 0 · Circle | 0.50 × 0.50 × 0.00 | 8.80, 1.78, -10.23 | 40 | 1 | 40 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 8.88, 1.45, -7.29 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 8.65, 1.47, -7.29 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 8.79, 1.33, -7.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 8.78, 1.54, -7.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Pizzeria interior · isolated PC · 6,022 triangles in the ranked frame</summary>

View `pizza (0.00, 3.20)` at 12:05. Sources include `js/02-world.js buildPizzeria`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 3,324 triangles on visible shadow casters. [Screenshot](round-26/pc-perf-r26-iso-pizzeria.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPizzeria, batch 1 · baked mesh | 11.10 × 3.10 × 6.75 | 0.00, 0.00, 0.00 | 2,728 | 1 | 2,728 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPizzeria, batch 1 · baked mesh outline | 11.16 × 3.16 × 6.81 | 0.00, 0.00, 0.00 | 1,456 | 1 | 1,456 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | Chef Blaze / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 2.00, 1.10, -3.95 | 404 | 1 | 404 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPizzeria, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Chef Blaze / buildActors · baked mesh outline | 0.63 × 0.56 × 0.61 | 2.00, 1.17, -3.95 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Chef Blaze / buildActors · baked mesh | 0.60 × 0.54 × 0.58 | 2.00, 1.17, -3.95 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPizzeria, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPizzeria, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 0.00, 0.00, 0.00 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Chef Blaze / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | 2.00, 1.10, -3.95 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Chef Blaze / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 2.28, 1.05, -3.89 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Playground · isolated PC · 495,016 triangles in the ranked frame</summary>

View `city (-27.00, 36.10)` at 12:05. Sources include `js/02-world.js buildCity`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 1 glow or transparent meshes and 208,113 triangles on visible shadow casters. [Screenshot](round-26/pc-perf-r26-iso-playground.jpg)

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
<summary>Phone over the town scene · isolated PC · 389,596 triangles in the ranked frame</summary>

View `city (-15.50, 9.30)` at 12:05. Sources include `js/02-world.js buildCity`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 19 glow or transparent meshes and 145,769 triangles on visible shadow casters. [Screenshot](round-26/pc-perf-r26-iso-phone.jpg)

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
<summary>Home duet during song · 7,170 triangles in the ranked frame</summary>

View `home (0.00, 1.59)` at 21:59. Sources include `js/09-mainloop.js dnBegin and dnDiscoOn`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. The frustum estimate included 7 glow or transparent meshes and 3,114 triangles on visible shadow casters. [Screenshot](round-26/ipad-perf-r26-new-duet.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildHome, batch 1 · baked mesh | 12.08 × 2.55 × 10.12 | 0.00, 0.00, 0.00 | 1,032 | 1 | 1,032 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildHome, batch 1 · baked mesh outline | 12.10 × 2.60 × 10.18 | 0.00, 0.00, 0.00 | 888 | 1 | 888 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | discoball / buildFurn · Sphere outline | 0.79 × 0.79 × 0.78 | 0.00, 2.38, -1.60 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | discoball / buildFurn · Sphere | 0.76 × 0.76 × 0.75 | 0.00, 2.38, -1.60 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | dance avatar · baked mesh | 0.64 × 0.81 × 0.55 | -0.77, 1.07, -0.35 | 416 | 2 | 416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Poppy / peer avatar · baked mesh | 0.64 × 0.81 × 0.55 | 0.77, 1.10, -0.35 | 416 | 2 | 416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | -0.88, 0.62, -0.30 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | -0.66, 0.62, -0.30 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Poppy / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 0.66, 0.62, -0.35 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Poppy / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 0.88, 0.62, -0.35 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Home duet during song · duet26-0603-pc · 7,172 triangles in the ranked frame</summary>

View `home (0.00, 1.66)` at 21:57. Sources include `js/09-mainloop.js dnBegin and dnDiscoOn`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. The frustum estimate included 7 glow or transparent meshes and 3,114 triangles on visible shadow casters. [Screenshot](round-26/pc-perf-r26-new-duet.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildHome, batch 1 · baked mesh | 12.08 × 2.55 × 10.12 | 0.00, 0.00, 0.00 | 1,032 | 1 | 1,032 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildHome, batch 1 · baked mesh outline | 12.10 × 2.60 × 10.18 | 0.00, 0.00, 0.00 | 888 | 1 | 888 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | discoball / buildFurn · Sphere outline | 0.79 × 0.79 × 0.78 | 0.00, 2.38, -1.60 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | discoball / buildFurn · Sphere | 0.76 × 0.76 × 0.75 | 0.00, 2.38, -1.60 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | dance avatar · baked mesh | 0.64 × 0.81 × 0.55 | -0.86, 1.07, -0.35 | 416 | 2 | 416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Poppy / peer avatar · baked mesh | 0.64 × 0.81 × 0.55 | 0.91, 1.06, -0.35 | 416 | 2 | 416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Poppy / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 1.01, 0.62, -0.28 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | -0.97, 0.62, -0.28 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | -0.75, 0.62, -0.28 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Poppy / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 0.80, 0.62, -0.28 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Home duet during song · duet26-0604-ipad · 7,170 triangles in the ranked frame</summary>

View `home (0.00, 1.59)` at 22:08. Sources include `js/09-mainloop.js dnBegin and dnDiscoOn`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. The frustum estimate included 7 glow or transparent meshes and 3,114 triangles on visible shadow casters. [Screenshot](round-26/ipad-perf-r26-new-duet.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildHome, batch 1 · baked mesh | 12.08 × 2.55 × 10.12 | 0.00, 0.00, 0.00 | 1,032 | 1 | 1,032 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildHome, batch 1 · baked mesh outline | 12.10 × 2.60 × 10.18 | 0.00, 0.00, 0.00 | 888 | 1 | 888 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | discoball / buildFurn · Sphere outline | 0.79 × 0.79 × 0.78 | 0.00, 2.38, -1.60 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | discoball / buildFurn · Sphere | 0.76 × 0.76 × 0.75 | 0.00, 2.38, -1.60 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | dance avatar · baked mesh | 0.64 × 0.81 × 0.55 | -0.77, 1.08, -0.35 | 416 | 2 | 416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Poppy / peer avatar · baked mesh | 0.64 × 0.81 × 0.55 | 0.77, 1.08, -0.35 | 416 | 2 | 416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | -0.88, 0.62, -0.30 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | -0.66, 0.62, -0.30 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Poppy / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 0.66, 0.62, -0.32 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Poppy / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 0.88, 0.62, -0.32 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Home duet during song · duet26-0604-pc-retry · 7,172 triangles in the ranked frame</summary>

View `home (0.00, 1.66)` at 22:03. Sources include `js/09-mainloop.js dnBegin and dnDiscoOn`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. The frustum estimate included 7 glow or transparent meshes and 3,114 triangles on visible shadow casters. [Screenshot](round-26/pc-perf-r26-new-duet.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildHome, batch 1 · baked mesh | 12.08 × 2.55 × 10.12 | 0.00, 0.00, 0.00 | 1,032 | 1 | 1,032 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildHome, batch 1 · baked mesh outline | 12.10 × 2.60 × 10.18 | 0.00, 0.00, 0.00 | 888 | 1 | 888 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | discoball / buildFurn · Sphere outline | 0.79 × 0.79 × 0.78 | 0.00, 2.38, -1.60 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | discoball / buildFurn · Sphere | 0.76 × 0.76 × 0.75 | 0.00, 2.38, -1.60 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | dance avatar · baked mesh | 0.64 × 0.81 × 0.55 | -0.86, 1.11, -0.35 | 416 | 2 | 416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Poppy / peer avatar · baked mesh | 0.64 × 0.81 × 0.55 | 0.89, 1.08, -0.35 | 416 | 2 | 416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Poppy / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 0.99, 0.62, -0.31 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Poppy / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 0.78, 0.62, -0.31 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | -0.97, 0.62, -0.33 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | -0.75, 0.62, -0.33 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Home duet during song · duet26-0605-ipad · 7,170 triangles in the ranked frame</summary>

View `home (0.00, 1.59)` at 22:13. Sources include `js/09-mainloop.js dnBegin and dnDiscoOn`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. The frustum estimate included 7 glow or transparent meshes and 3,114 triangles on visible shadow casters. [Screenshot](round-26/ipad-perf-r26-new-duet.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildHome, batch 1 · baked mesh | 12.08 × 2.55 × 10.12 | 0.00, 0.00, 0.00 | 1,032 | 1 | 1,032 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildHome, batch 1 · baked mesh outline | 12.10 × 2.60 × 10.18 | 0.00, 0.00, 0.00 | 888 | 1 | 888 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | discoball / buildFurn · Sphere outline | 0.79 × 0.79 × 0.78 | 0.00, 2.38, -1.60 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | discoball / buildFurn · Sphere | 0.76 × 0.76 × 0.75 | 0.00, 2.38, -1.60 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | dance avatar · baked mesh | 0.64 × 0.81 × 0.55 | -0.77, 1.08, -0.35 | 416 | 2 | 416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Poppy / peer avatar · baked mesh | 0.64 × 0.81 × 0.55 | 0.77, 1.10, -0.35 | 416 | 2 | 416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | -0.88, 0.62, -0.29 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | -0.66, 0.62, -0.29 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Poppy / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 0.66, 0.62, -0.32 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Poppy / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 0.88, 0.62, -0.32 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Home duet during song · duet26-0605-pc-light · 7,172 triangles in the ranked frame</summary>

View `home (0.00, 1.66)` at 22:14. Sources include `js/09-mainloop.js dnBegin and dnDiscoOn`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. The frustum estimate included 7 glow or transparent meshes and 3,114 triangles on visible shadow casters. [Screenshot](round-26/pc-perf-r26-new-duet.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildHome, batch 1 · baked mesh | 12.08 × 2.55 × 10.12 | 0.00, 0.00, 0.00 | 1,032 | 1 | 1,032 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildHome, batch 1 · baked mesh outline | 12.10 × 2.60 × 10.18 | 0.00, 0.00, 0.00 | 888 | 1 | 888 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | discoball / buildFurn · Sphere outline | 0.79 × 0.79 × 0.78 | 0.00, 2.38, -1.60 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | discoball / buildFurn · Sphere | 0.76 × 0.76 × 0.75 | 0.00, 2.38, -1.60 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | dance avatar · baked mesh | 0.64 × 0.81 × 0.55 | -0.86, 1.09, -0.35 | 416 | 2 | 416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Poppy / peer avatar · baked mesh | 0.64 × 0.81 × 0.55 | 0.93, 1.08, -0.35 | 416 | 2 | 416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | -0.97, 0.62, -0.32 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | -0.75, 0.62, -0.32 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Poppy / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 1.03, 0.62, -0.32 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Poppy / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 0.82, 0.62, -0.32 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Home duet during song · duet26-0605-pc · 7,172 triangles in the ranked frame</summary>

View `home (0.00, 1.66)` at 22:21. Sources include `js/09-mainloop.js dnBegin and dnDiscoOn`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. The frustum estimate included 7 glow or transparent meshes and 3,114 triangles on visible shadow casters. [Screenshot](round-26/pc-perf-r26-new-duet.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildHome, batch 1 · baked mesh | 12.08 × 2.55 × 10.12 | 0.00, 0.00, 0.00 | 1,032 | 1 | 1,032 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildHome, batch 1 · baked mesh outline | 12.10 × 2.60 × 10.18 | 0.00, 0.00, 0.00 | 888 | 1 | 888 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | discoball / buildFurn · Sphere outline | 0.79 × 0.79 × 0.78 | 0.00, 2.38, -1.60 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | discoball / buildFurn · Sphere | 0.76 × 0.76 × 0.75 | 0.00, 2.38, -1.60 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | dance avatar · baked mesh | 0.64 × 0.81 × 0.55 | -0.86, 1.09, -0.35 | 416 | 2 | 416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Poppy / peer avatar · baked mesh | 0.64 × 0.81 × 0.55 | 0.93, 1.07, -0.35 | 416 | 2 | 416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Poppy / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 1.02, 0.61, -0.28 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Poppy / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 0.81, 0.62, -0.28 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | -0.97, 0.62, -0.34 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | -0.75, 0.62, -0.34 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Home duet during song · slowduet26 · 7,170 triangles in the ranked frame</summary>

View `home (0.00, 1.59)` at 22:04. Sources include `js/09-mainloop.js dnBegin and dnDiscoOn`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. The frustum estimate included 7 glow or transparent meshes and 3,114 triangles on visible shadow casters. [Screenshot](round-26/ipad-perf-r26-new-duet.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildHome, batch 1 · baked mesh | 12.08 × 2.55 × 10.12 | 0.00, 0.00, 0.00 | 1,032 | 1 | 1,032 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildHome, batch 1 · baked mesh outline | 12.10 × 2.60 × 10.18 | 0.00, 0.00, 0.00 | 888 | 1 | 888 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | discoball / buildFurn · Sphere outline | 0.79 × 0.79 × 0.78 | 0.00, 2.38, -1.60 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | discoball / buildFurn · Sphere | 0.76 × 0.76 × 0.75 | 0.00, 2.38, -1.60 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | dance avatar · baked mesh | 0.64 × 0.81 × 0.55 | -0.77, 1.07, -0.35 | 416 | 2 | 416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Poppy / peer avatar · baked mesh | 0.64 × 0.81 × 0.55 | 0.77, 1.10, -0.35 | 416 | 2 | 416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | -0.66, 0.62, -0.29 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | -0.87, 0.62, -0.29 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Poppy / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 0.66, 0.62, -0.34 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Poppy / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 0.88, 0.62, -0.34 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>
