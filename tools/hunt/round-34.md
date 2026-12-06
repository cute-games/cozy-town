# Cozy Town bug hunt · Round 34

Tested **build 2026120615** at `a7a43b2abfc8141219965ad3de310caa9ec05ebf` on `claude/hunt-fixes`. The branch also had a later report-only commit. I served the pinned checkout over local HTTP and used Playwright Chromium with PC **1366×768**, iPad touch **1180×820** and sideways iPhone touch **844×390**, with light and dark UI, daytime, nighttime, and winter snow. Builds, route fixtures, and browser instrumentation ran outside the report checkout.

The game’s actual multiplayer presence, rendering and input handlers ran in six isolated browser contexts. A local relay provided room transport. Fixture saves supplied money, pets and unlocked access. Navigation helpers positioned test cameras and started focused replays. Clicks, touch taps and movement controls executed the interactions. The Mafia run entered through door 31 in Apartments by the park, used seeded deals where needed to exercise roles, and let phases advance on elapsed wall time. Public server quality and physical-device frame rates were outside this test.

## Fix rechecks

| ID | Result | Replay | Evidence |
| --- | --- | --- | --- |
| r33 C02 tent berth race | **Fixed** | PC observed while iPhone and iPad entered in the same held presence interval. Both first chose (−25.75, 6.47). On release they ended on z = 6.47 and 5.53 in both repetitions. Sequential control used the same two spots. | [PC watcher](round-34/pc-r34-camp-race-0-Mo.jpg) · [iPhone berth](round-34/iphone-r34-camp-race-0-Rae.jpg) · [iPad berth](round-34/ipad-r34-camp-race-0-Bea.jpg) · [Sequential](round-34/pc-r34-camp-race-sequential-control.jpg) |
| r31 B02 watched zip grip | **Fixed** | The watcher saw both raised arms and connectors meeting the cable on the Easy route in all three profile rotations. The measured upper edge reached the cable. Additional route runs are linked in the area walk. | [ipad zip-grip-easy-iphone](round-34/ipad-r34-zip-grip-easy-iphone.jpg) · [ipad zip-grip-easy-pc](round-34/ipad-r34-zip-grip-easy-pc.jpg) · [iphone zip-grip-easy-ipad](round-34/iphone-r34-zip-grip-easy-ipad.jpg) · [pc zip-grip-easy-iphone](round-34/pc-r34-zip-grip-easy-iphone.jpg) |
| r31 B03 watched beach tennis | **Fixed** | All three profile rotations showed the friend’s racket, ball and Coach Sunny’s changing positions. Sampled two swings per pair. The watcher’s ball interpolates between presence samples. | [ipad tennis-rally-watcher-pc-0](round-34/ipad-r34-tennis-rally-watcher-pc-0.jpg) · [iphone tennis-rally-watcher-ipad-0](round-34/iphone-r34-tennis-rally-watcher-ipad-0.jpg) · [pc tennis-rally-watcher-iphone-0](round-34/pc-r34-tennis-rally-watcher-iphone-0.jpg) |
| r31 B04 Tony serves to visitors | **Fixed** | The buyer spent five coins and the standing observer got Tony’s two-arm serving pose in each profile rotation. | [ipad tony-serves-iphone](round-34/ipad-r34-tony-serves-iphone.jpg) · [ipad tony-serves-pc](round-34/ipad-r34-tony-serves-pc.jpg) · [iphone tony-serves-ipad](round-34/iphone-r34-tony-serves-ipad.jpg) · [pc tony-serves-iphone](round-34/pc-r34-tony-serves-iphone.jpg) |
| r31 B05 high bar stool | **Fixed** | The same seated pose included the 0.22 m lift after transmission, with a remote body origin of 0.15 m. Verified from PC, iPad and phone watchers. | [ipad high-stool-iphone](round-34/ipad-r34-high-stool-iphone.jpg) · [ipad high-stool-pc](round-34/ipad-r34-high-stool-pc.jpg) · [iphone high-stool-ipad](round-34/iphone-r34-high-stool-ipad.jpg) · [pc high-stool-iphone](round-34/pc-r34-high-stool-iphone.jpg) |
| r31 B06 foam and water | **Fixed** | Both ends of the wave animation overlap the water by 0.15 m in all three profiles, in day and night views. | [ipad shore-foam-0](round-34/ipad-r34-shore-foam-0.jpg) · [iphone shore-foam-0](round-34/iphone-r34-shore-foam-0.jpg) · [pc shore-foam-0](round-34/pc-r34-shore-foam-0.jpg) · [ipad shore-foam-1](round-34/ipad-r34-shore-foam-1.jpg) · [iphone shore-foam-1](round-34/iphone-r34-shore-foam-1.jpg) · [pc shore-foam-1](round-34/pc-r34-shore-foam-1.jpg) |
| r32 B01 fire engine windshield | **Fixed** | The cab’s blue front windshield is visible at each profile’s eye height. | [ipad fire-windscreen](round-34/ipad-r34-fire-windscreen.jpg) · [iphone fire-windscreen](round-34/iphone-r34-fire-windscreen.jpg) · [pc fire-windscreen](round-34/pc-r34-fire-windscreen.jpg) |
| r32 C01 fire pole wording | **Fixed** | The action says “Pretend to slide down the fire pole” and the response says “A pretend fire-pole slide!” The character remains upstairs. | [ipad fire-pole-after](round-34/ipad-r34-fire-pole-after.jpg) · [iphone fire-pole-after](round-34/iphone-r34-fire-pole-after.jpg) · [pc fire-pole-after](round-34/pc-r34-fire-pole-after.jpg) |
| r10 C06 haircut after reload | **Fixed** | Restored the same customer, wish and edits. Finishing paid once, and another reload kept the balance and cleared the old checkpoint. Completed on PC, iPad, iPhone. | [ipad reload-haircut-restored](round-34/ipad-r34-reload-haircut-restored.jpg) · [iphone reload-haircut-restored](round-34/iphone-r34-reload-haircut-restored.jpg) · [pc reload-haircut-restored](round-34/pc-r34-reload-haircut-restored.jpg) · [ipad reload-haircut-paid](round-34/ipad-r34-reload-haircut-paid.jpg) · [iphone reload-haircut-paid](round-34/iphone-r34-reload-haircut-paid.jpg) · [pc reload-haircut-paid](round-34/pc-r34-reload-haircut-paid.jpg) |
| r28 B01 shared castle stages | **Fixed** | Stages 1–5 and the reset arrived in lockstep for PC → iPad, iPad → iPhone. Successful stage exchanges also applied the same mesh mask and 1.15 m collision radius. | [ipad sandcastle-pc-3](round-34/ipad-r34-sandcastle-pc-3.jpg) · [iphone sandcastle-ipad-3](round-34/iphone-r34-sandcastle-ipad-3.jpg) · [pc sandcastle-iphone-3](round-34/pc-r34-sandcastle-iphone-3.jpg) · [ipad sandcastle-pc-6](round-34/ipad-r34-sandcastle-pc-6.jpg) · [iphone sandcastle-ipad-6](round-34/iphone-r34-sandcastle-ipad-6.jpg) · [pc sandcastle-iphone-6](round-34/pc-r34-sandcastle-iphone-6.jpg) |

## Six-client play and area coverage

Team A was **Camera** on PC light, **Player** on sideways iPhone dark, and **Watcher** on iPad dark. Team B was **Fern** on iPad light, **Pip** on sideways iPhone dark, and **Ash** on sideways iPhone light. All six were online in the same local room, with five peers in every roster before splitting roles.

- **Mafia game 1.** All three clients saw the mafia result after 4 round(s). Body taps landed on ipad, iphone. 👻 Round 1, night: Big Sal was caught 🗳️ Round 1, vote: Fern voted out (Mafia!) 👻 Round 2, night: Tony Meatball was caught 🩺 Round 3, night: the Doctor saved someone 👻 Round 4, night: Vinny Cannoli was caught 🗳️ Round 4, vote: Lucky Lucia voted out (not Mafia) [ipad mafia-Fern-lean-g1-end](round-34/ipad-r34-mafia-Fern-lean-g1-end.jpg) · [iphone mafia-Ash-lean-g1-end](round-34/iphone-r34-mafia-Ash-lean-g1-end.jpg) · [iphone mafia-Pip-lean-g1-end](round-34/iphone-r34-mafia-Pip-lean-g1-end.jpg) [ipad mafia-Fern-lean-g1-end](round-34/ipad-r34-mafia-Fern-lean-g1-end.jpg) · [iphone mafia-Ash-lean-g1-end](round-34/iphone-r34-mafia-Ash-lean-g1-end.jpg) · [iphone mafia-Pip-lean-g1-end](round-34/iphone-r34-mafia-Pip-lean-g1-end.jpg)

- **Mafia game 2.** All three clients saw the town result after 3 round(s). Body taps landed on ipad, iphone. 🩺 Round 1, night: the Doctor saved someone 🗳️ Round 1, vote: Nonna Rosa voted out (Mafia!) 👻 Round 2, night: Pip was caught 👻 Round 3, night: Vinny Cannoli was caught 🗳️ Round 3, vote: Gina Gelato voted out (Mafia!) [ipad mafia-Fern-lean-g2-end](round-34/ipad-r34-mafia-Fern-lean-g2-end.jpg) · [iphone mafia-Ash-lean-g2-end](round-34/iphone-r34-mafia-Ash-lean-g2-end.jpg) · [iphone mafia-Pip-lean-g2-end](round-34/iphone-r34-mafia-Pip-lean-g2-end.jpg) [ipad mafia-Fern-lean-g2-end](round-34/ipad-r34-mafia-Fern-lean-g2-end.jpg) · [iphone mafia-Ash-lean-g2-end](round-34/iphone-r34-mafia-Ash-lean-g2-end.jpg) · [iphone mafia-Pip-lean-g2-end](round-34/iphone-r34-mafia-Pip-lean-g2-end.jpg)

- In game 1 the iPhone screenshots show the preceding verdict. All three live states converged on the same ended table after that capture. Game 2 captured the reveal separately once each device reached the result.

- After the second role reveal cleared, the host’s Back to the table button returned all three seats to the lobby.

- **Night, eyes, and touch.** The match went through gather, roles, night, dawn, day, vote, verdict, end. The log records 30 successful body selections. Bare-felt and ineligible body taps were checked separately from successful character selections. [iPad night selection](round-34/ipad-r34-mafia-Fern-g1-night-1-body.jpg) · [iPhone night selection](round-34/iphone-r34-mafia-Pip-g1-night-2-body.jpg) · [iPad vote](round-34/ipad-r34-mafia-Fern-g1-vote-1-body.jpg) · [Felt control](round-34/ipad-r34-mafia-Fern-g1-vote-1-bare-felt.jpg) · [Ineligible body](round-34/iphone-r34-mafia-Pip-g1-night-1-unpickable.jpg) · [Stop confirmation](round-34/ipad-r34-mafia-Fern-g1-night-1-stop-confirm.jpg)

- **Roles and outcomes.** game 1 Fern as Mafia, Pip as , Ash as . game 2 Fern as Doctor, Pip as , Ash as . Townsfolk saw closed eyes during the night. The Mafia received a person-pick prompt. Dawn and verdict messages distinguished a catch, a save and the daytime tie. [iphone mafia-Ash-lean-g1-eyes](round-34/iphone-r34-mafia-Ash-lean-g1-eyes.jpg) · [iphone mafia-Pip-lean-g2-eyes](round-34/iphone-r34-mafia-Pip-lean-g2-eyes.jpg)

- **Known Mafia wording.** A ghost still gets the “Vote time!” heading, while the actual instruction says to watch and voting controls are unavailable. This matches the earlier report. [ipad mafia-Fern-lean-g1-ghost](round-34/ipad-r34-mafia-Fern-lean-g1-ghost.jpg) · [iphone mafia-Pip-lean-g2-ghost](round-34/iphone-r34-mafia-Pip-lean-g2-ghost.jpg)

- **Vet, lobby to floor 2.** Phone booking and Nurse Penny’s instructions led to a real check-up for Waffles. Watched the dog on the table from iPad and confirmed recovery and a 50 coin debit. The two booking edge cases are below. [Booked](round-34/iphone-r34-vet-booked.jpg) · [Reception](round-34/iphone-r34-vet-nurse-appointment.jpg) · [Watcher](round-34/ipad-r34-vet-checkup-watcher.jpg) · [Visit completed](round-34/iphone-r34-vet-visit-paid.jpg)

- **Library.** Read at the side shelves for Reading XP and checked the quest and chair controls. One east approach offered “Say hi” while a shopper stood in front of the bookcase. The interaction test moved to a clear shelf position. [iphone library-book-0](round-34/iphone-r34-library-book-0.jpg) · [iphone library-book-1](round-34/iphone-r34-library-book-1.jpg) · [iphone library-book-2](round-34/iphone-r34-library-book-2.jpg)

- **Clothes Shop and Salon.** Bought a red cap for 60 coins and reopened its swatch to verify ownership. Used the shop mirror. The Salon checkpoint runs used live client cards, style, dye, and length edits before reload. [Cap purchase](round-34/iphone-r34-clothes-cap-owned.jpg) · [Mirror](round-34/iphone-r34-clothes-cap-mirror.jpg) · [Watcher](round-34/ipad-r34-clothes-cap-watcher.jpg)

- **Riding approach.** Logged 5 mounted waypoints with the rider’s and watcher’s cameras, followed by a jump and a dismount. [ipad trail-watch-0](round-34/ipad-r34-trail-watch-0.jpg) · [ipad trail-watch-1](round-34/ipad-r34-trail-watch-1.jpg) · [ipad trail-watch-2](round-34/ipad-r34-trail-watch-2.jpg) · [ipad trail-watch-3](round-34/ipad-r34-trail-watch-3.jpg) · [ipad trail-watch-4](round-34/ipad-r34-trail-watch-4.jpg)

- **Riding trail.** Drove 5 of 5 nearby route waypoints on a mounted segment. The watcher’s camera followed the rider and horse. [ipad actual-trail-observer-1](round-34/ipad-r34-actual-trail-observer-1.jpg) · [ipad actual-trail-observer-3](round-34/ipad-r34-actual-trail-observer-3.jpg) · [ipad actual-trail-observer-5](round-34/ipad-r34-actual-trail-observer-5.jpg) · [iphone actual-trail-dismount](round-34/iphone-r34-actual-trail-dismount.jpg)

- **Tree Park.** The observer checks used the actual ride button from the finish platforms and followed the approach, part of the cable and the landing. The fixtures positioned the actors at the finish without supplying course completion. [ipad zip-landed-easy-iphone](round-34/ipad-r34-zip-landed-easy-iphone.jpg) · [ipad zip-landed-hard-iphone](round-34/ipad-r34-zip-landed-hard-iphone.jpg) · [ipad zip-landed-medium-iphone](round-34/ipad-r34-zip-landed-medium-iphone.jpg) · [iphone zip-landed-easy-ipad](round-34/iphone-r34-zip-landed-easy-ipad.jpg) · [iphone zip-landed-easy-pc](round-34/iphone-r34-zip-landed-easy-pc.jpg) · [iphone zip-landed-hard-ipad](round-34/iphone-r34-zip-landed-hard-ipad.jpg) · [iphone zip-landed-hard-pc](round-34/iphone-r34-zip-landed-hard-pc.jpg) · [iphone zip-landed-medium-ipad](round-34/iphone-r34-zip-landed-medium-ipad.jpg) · [iphone zip-landed-medium-pc](round-34/iphone-r34-zip-landed-medium-pc.jpg) · [pc zip-landed-easy-ipad](round-34/pc-r34-zip-landed-easy-ipad.jpg) · [pc zip-landed-hard-ipad](round-34/pc-r34-zip-landed-hard-ipad.jpg) · [pc zip-landed-medium-ipad](round-34/pc-r34-zip-landed-medium-ipad.jpg)

- **Supplemental play.** Opened Messages, Job, Quest, Skills, Pets, Calendar and Map. Played all nine Darts 2 throws across three rounds, fed a pet, and finished a dance practice with the iPad watcher present. [Phone Jobs](round-34/iphone-r34-phone-job.jpg) · [Darts results](round-34/iphone-r34-town-darts-end.jpg) · [Darts observer](round-34/ipad-r34-town-darts-watch-end.jpg) · [Dance result](round-34/iphone-r34-newest-dance-practice-done.jpg) · [Dance watcher](round-34/ipad-r34-newest-dance-practice-end-observer.jpg)

- **Photographer.** 78 fresh PC survey captures cover the Vet, Library, Salon, Clothes Shop, Tree Park, farm trail and club in day and night views. The evidence index below includes the full sweep.

## Owner’s stair and side-on walking checks

Player-eye captures cover the final steps, the last frame before transition, and arrivals. The apartments use shared stair geometry. The Velvet Room is entered through door 31 and has one playable floor. The School, Library, Salon and Clothes Shop have no playable staircase.

| Stair flight | PC player’s eyes | iPad player’s eyes |
| --- | --- | --- |
| Home floor 2 | [last steps](round-34/pc-r34-stairs-home-2-last-steps.jpg) · [top](round-34/pc-r34-stairs-home-2-top.jpg) · [arrival](round-34/pc-r34-stairs-home-2-arrival.jpg) | [last steps](round-34/ipad-r34-stairs-home-2-last-steps.jpg) · [top](round-34/ipad-r34-stairs-home-2-top.jpg) · [arrival](round-34/ipad-r34-stairs-home-2-arrival.jpg) |
| Home floor 3 | [last steps](round-34/pc-r34-stairs-home-3-last-steps.jpg) · [top](round-34/pc-r34-stairs-home-3-top.jpg) · [arrival](round-34/pc-r34-stairs-home-3-arrival.jpg) | [last steps](round-34/ipad-r34-stairs-home-3-last-steps.jpg) · [top](round-34/ipad-r34-stairs-home-3-top.jpg) · [arrival](round-34/ipad-r34-stairs-home-3-arrival.jpg) |
| Home floor 4 | [last steps](round-34/pc-r34-stairs-home-4-last-steps.jpg) · [top](round-34/pc-r34-stairs-home-4-top.jpg) · [arrival](round-34/pc-r34-stairs-home-4-arrival.jpg) | [last steps](round-34/ipad-r34-stairs-home-4-last-steps.jpg) · [top](round-34/ipad-r34-stairs-home-4-top.jpg) · [arrival](round-34/ipad-r34-stairs-home-4-arrival.jpg) |
| Home floor 5 | [last steps](round-34/pc-r34-stairs-home-5-last-steps.jpg) · [top](round-34/pc-r34-stairs-home-5-top.jpg) · [arrival](round-34/pc-r34-stairs-home-5-arrival.jpg) | [last steps](round-34/ipad-r34-stairs-home-5-last-steps.jpg) · [top](round-34/ipad-r34-stairs-home-5-top.jpg) · [arrival](round-34/ipad-r34-stairs-home-5-arrival.jpg) |
| Home floor 6 | [last steps](round-34/pc-r34-stairs-home-6-last-steps.jpg) · [top](round-34/pc-r34-stairs-home-6-top.jpg) · [arrival](round-34/pc-r34-stairs-home-6-arrival.jpg) | [last steps](round-34/ipad-r34-stairs-home-6-last-steps.jpg) · [top](round-34/ipad-r34-stairs-home-6-top.jpg) · [arrival](round-34/ipad-r34-stairs-home-6-arrival.jpg) |
| Apartments floor 2 | [last steps](round-34/pc-r34-stairs-apartments-2-last-steps.jpg) · [top](round-34/pc-r34-stairs-apartments-2-top.jpg) · [arrival](round-34/pc-r34-stairs-apartments-2-arrival.jpg) | [last steps](round-34/ipad-r34-stairs-apartments-2-last-steps.jpg) · [top](round-34/ipad-r34-stairs-apartments-2-top.jpg) · [arrival](round-34/ipad-r34-stairs-apartments-2-arrival.jpg) |
| Apartments floor 3 | [last steps](round-34/pc-r34-stairs-apartments-3-last-steps.jpg) · [top](round-34/pc-r34-stairs-apartments-3-top.jpg) | [last steps](round-34/ipad-r34-stairs-apartments-3-last-steps.jpg) · [top](round-34/ipad-r34-stairs-apartments-3-top.jpg) · [arrival](round-34/ipad-r34-stairs-apartments-3-arrival.jpg) |
| Vet floor 2 | [last steps](round-34/pc-r34-stairs-vet-2-last-steps.jpg) · [top](round-34/pc-r34-stairs-vet-2-top.jpg) · [arrival](round-34/pc-r34-stairs-vet-2-arrival.jpg) | [last steps](round-34/ipad-r34-stairs-vet-2-last-steps.jpg) · [top](round-34/ipad-r34-stairs-vet-2-top.jpg) · [arrival](round-34/ipad-r34-stairs-vet-2-arrival.jpg) |
| Pet Shop floor 2 | [last steps](round-34/pc-r34-stairs-pet-shop-2-last-steps.jpg) · [top](round-34/pc-r34-stairs-pet-shop-2-top.jpg) · [arrival](round-34/pc-r34-stairs-pet-shop-2-arrival.jpg) | [last steps](round-34/ipad-r34-stairs-pet-shop-2-last-steps.jpg) · [top](round-34/ipad-r34-stairs-pet-shop-2-top.jpg) · [arrival](round-34/ipad-r34-stairs-pet-shop-2-arrival.jpg) |
| Pet Shop floor 3 | [last steps](round-34/pc-r34-stairs-pet-shop-3-last-steps.jpg) · [top](round-34/pc-r34-stairs-pet-shop-3-top.jpg) · [arrival](round-34/pc-r34-stairs-pet-shop-3-arrival.jpg) | [last steps](round-34/ipad-r34-stairs-pet-shop-3-last-steps.jpg) · [top](round-34/ipad-r34-stairs-pet-shop-3-top.jpg) · [arrival](round-34/ipad-r34-stairs-pet-shop-3-arrival.jpg) |

**Pet Shop passes.** Both flights look into open upper-floor rooms on PC and iPad. **Home floors 2–6, Vet floor 2 and Apartments floors 2–3 still fail the owner’s visual check.** The final climb faces a wall with a blue square or window. The actual next hallway or room only appears after the fade. These are carried-over staircase findings, excluded from the new count.

The clips play captured game frames at 8 FPS. The reported joint angles and turn use the underlying pose values.

- **club regular34.** Arms -0.44 to +0.44 rad, legs -0.55 to +0.55 rad, torso bob 3.4 cm in 25 game frames. [Side-on clip](round-34/side-club-regular34.webm)

- **player continuous.** Arms -0.44 to +0.44 rad, legs -0.55 to +0.55 rad, torso bob 3.4 cm in 16 game frames. The actor’s heading turned about 90° while the watcher continued to see the walking cycle. [Side-on clip](round-34/side-player-continuous.webm)

- **player day.** Arms -0.18 to +0.18 rad, legs -0.22 to +0.22 rad, torso bob 1.8 cm in 18 game frames. The camera sampled short steps and stops in this clip. [Side-on clip](round-34/side-player-day.webm)

- **player winter night.** Arms -0.22 to +0.22 rad, legs -0.28 to +0.28 rad, torso bob 0.6 cm in 18 game frames. The camera sampled short steps and stops in this clip. [Side-on clip](round-34/side-player-winter-night.webm)

- **town friend.** Arms -0.44 to +0.44 rad, legs -0.55 to +0.55 rad, torso bob 3.4 cm in 16 game frames. [Side-on clip](round-34/side-town-friend.webm)

- **townsfolk.** Arms -0.44 to +0.44 rad, legs -0.55 to +0.55 rad, torso bob 3.5 cm in 16 game frames. [Side-on clip](round-34/side-townsfolk.webm)

## New confirmed scuff list

Severity 1 is minor, 2 interrupts a normal activity or creates a misleading transaction, and 3 blocks a core task or loses important progress.

| ID | Kind | Severity | Where | What and recheck | Screenshot |
| --- | --- | ---: | --- | --- | --- |
| C01 | Not working | 2 | Phone → Pets → Vet, Park sidewalk near (−15.00, 8.35) | A friend books 11:00–13:00 while my slot picker is open. My card still offers the time. Tapping the active button does nothing even though presence already knows the friend’s booking. Closing and reopening shows “taken.” Reproduced on iPad and sideways iPhone. | [Phone tap](round-34/iphone-r34-vet-stale-1-tap.jpg) · [Phone reopen](round-34/iphone-r34-vet-stale-1-reopen.jpg) · [iPad repeat](round-34/ipad-r34-vet-stale-2-tap.jpg) |
| C02 | Not working | 2 | Vet floor 2, Room 1 (−3.45, −0.25) | Tap the phone’s “Cancel” while Dr. Rūta is already examining a pet. The appointment is freed, but the original exam continues and takes 50 coins. The second player can book the same slot and start a concurrent check-up. Repeated with different device pairs. | [Cancel offered](round-34/pc-r34-vet-exam-cancel-1-available.jpg) · [Friend books](round-34/iphone-r34-vet-exam-cancel-1-guest-booked.jpg) · [Original debit](round-34/pc-r34-vet-exam-cancel-1-still-debited.jpg) · [Repeat exam](round-34/ipad-r34-vet-exam-cancel-2-guest-exam.jpg) |
| B01 | Scuff | 1 | Clothes Shop west folded-clothes shelf (−5.60, −1.60) | The west wall cuts through the shelf and hides the entire pink folded item. The pink geometry ends at x = −6.02, behind the x = −6.00 interior wall face. Three neighbouring colours remain visible. Confirmed from two lighting states and with rays into the display. | [PC daylight](round-34/pc-r34-clothes-folded-shelf-0.jpg) · [PC night](round-34/pc-r34-clothes-folded-shelf-1.jpg) · [Phone repeat](round-34/iphone-r34-clothes-folded-shelf-0.jpg) |
| B02 | Scuff | 1 | Library entrance-side east aisle (4.40, 3.75), beside Ms. Page’s desk | Using “Say hi” on the browsing NPC gives shopping or store dialogue inside the library. Repeated with separately requested greetings showing “Shopping is so fun!” and “Have you tried the new stuff?” Ms. Page gives library advice in the control. | [Shopping dialogue](round-34/pc-r34-library-shopping-chat-0.jpg) · [Second greeting](round-34/pc-r34-library-shopping-chat-1.jpg) · [Librarian control](round-34/pc-r34-library-keeper-control.jpg) |
| A01 | Lag | 1 | Tree Park entrance (96.30, −36.95) and landing approach (130.50, −35.92) | Farm instances are still submitted at Tree Park with the farm well behind the camera. Temporarily excluding nine groups of 491 farm instances cut 33,405 triangles and 9 draws with zero changed framebuffer pixels in the recorded pairs. Removing the same groups in the stables yard visibly removed scenery. Round 20 documented offscreen copies while in the farm. This extends the check to a separate playable area. | [Tree Park normal](round-34/pc-r34-farmdraw-tree-entrance-baseline.jpg) · [Diagnostic draw](round-34/pc-r34-farmdraw-tree-entrance-farm-only-removed.jpg) · [Landing repeat](round-34/iphone-r34-farmdraw-tree-landing-baseline.jpg) |

**Confirmed new counts** · Lag 1 · Scuff 2 · Not working 2.

## Suggested fix order

| Order | ID | Likely cause and change to try |
| ---: | --- | --- |
| 1 | C01 | Update the open Vet page on availability changes and explain a stale click in js/04-panels.js ACT.vetbk and js/03-game.js vetPhone / mpExtra. |
| 2 | C02 | Separate cancellation before check-in from active care, and keep the examined slot held through payment. js/04-panels.js ACT.vetx and js/03-game.js vetPhone / vetStart / vetEnd. |
| 3 | B02 | Give Library shoppers a library-specific greeting pool. js/03-game.js Shopper target action. |
| 4 | A01 | Use spatial groups and conservative world bounds for farm instances so a whole farm batch can cull when the camera is across town. js/02-world.js buildFarm. |
| 5 | B01 | Shift the shelf and the pink fold into the room while keeping the four colours spaced. js/02-world.js buildClothesShop. |

## Self-review

A repeat and control are listed for every counted row. In the first six-client Mafia run the capture runner reached its deadline in the second night. The second launch used fewer mid-turn captures. Its automatic replay click came during the reveal, when the result panel was hidden, so the next full game used a fresh table. Existing issues stay in the coverage or lag notes. I discarded test-runner timeouts, an east Library approach where a shopper took the action target, and a sandcastle replay whose scripted clocks differed enough for future events to be rejected. Browser console and request records are scoped to this local server and test relay.

No JavaScript exceptions, console errors, or failing HTTP responses were recorded in 9 completed diagnostic suites with console logs.

<details>
<summary>Camera survey · 78 screenshots</summary>

- [pc-r34-survey-clothes-counter-day](round-34/pc-r34-survey-clothes-counter-day.jpg)
- [pc-r34-survey-clothes-counter-night](round-34/pc-r34-survey-clothes-counter-night.jpg)
- [pc-r34-survey-clothes-dresses-day](round-34/pc-r34-survey-clothes-dresses-day.jpg)
- [pc-r34-survey-clothes-dresses-night](round-34/pc-r34-survey-clothes-dresses-night.jpg)
- [pc-r34-survey-clothes-edgelit-day](round-34/pc-r34-survey-clothes-edgelit-day.jpg)
- [pc-r34-survey-clothes-edgelit-night](round-34/pc-r34-survey-clothes-edgelit-night.jpg)
- [pc-r34-survey-clothes-mannequin-east-day](round-34/pc-r34-survey-clothes-mannequin-east-day.jpg)
- [pc-r34-survey-clothes-mannequin-east-night](round-34/pc-r34-survey-clothes-mannequin-east-night.jpg)
- [pc-r34-survey-clothes-mirror-day](round-34/pc-r34-survey-clothes-mirror-day.jpg)
- [pc-r34-survey-clothes-mirror-night](round-34/pc-r34-survey-clothes-mirror-night.jpg)
- [pc-r34-survey-clothes-rear-day](round-34/pc-r34-survey-clothes-rear-day.jpg)
- [pc-r34-survey-clothes-rear-night](round-34/pc-r34-survey-clothes-rear-night.jpg)
- [pc-r34-survey-club-back-bar-day](round-34/pc-r34-survey-club-back-bar-day.jpg)
- [pc-r34-survey-club-back-bar-night](round-34/pc-r34-survey-club-back-bar-night.jpg)
- [pc-r34-survey-club-darts-day](round-34/pc-r34-survey-club-darts-day.jpg)
- [pc-r34-survey-club-darts-night](round-34/pc-r34-survey-club-darts-night.jpg)
- [pc-r34-survey-club-round-table-day](round-34/pc-r34-survey-club-round-table-day.jpg)
- [pc-r34-survey-club-round-table-night](round-34/pc-r34-survey-club-round-table-night.jpg)
- [pc-r34-survey-jump-field-day](round-34/pc-r34-survey-jump-field-day.jpg)
- [pc-r34-survey-jump-field-night](round-34/pc-r34-survey-jump-field-night.jpg)
- [pc-r34-survey-library-back-east-day](round-34/pc-r34-survey-library-back-east-day.jpg)
- [pc-r34-survey-library-back-east-night](round-34/pc-r34-survey-library-back-east-night.jpg)
- [pc-r34-survey-library-beanbags-day](round-34/pc-r34-survey-library-beanbags-day.jpg)
- [pc-r34-survey-library-beanbags-night](round-34/pc-r34-survey-library-beanbags-night.jpg)
- [pc-r34-survey-library-entry-day](round-34/pc-r34-survey-library-entry-day.jpg)
- [pc-r34-survey-library-entry-night](round-34/pc-r34-survey-library-entry-night.jpg)
- [pc-r34-survey-library-exit-day](round-34/pc-r34-survey-library-exit-day.jpg)
- [pc-r34-survey-library-exit-night](round-34/pc-r34-survey-library-exit-night.jpg)
- [pc-r34-survey-library-front-east-day](round-34/pc-r34-survey-library-front-east-day.jpg)
- [pc-r34-survey-library-front-east-night](round-34/pc-r34-survey-library-front-east-night.jpg)
- [pc-r34-survey-library-table-east-day](round-34/pc-r34-survey-library-table-east-day.jpg)
- [pc-r34-survey-library-table-east-night](round-34/pc-r34-survey-library-table-east-night.jpg)
- [pc-r34-survey-library-table-west-day](round-34/pc-r34-survey-library-table-west-day.jpg)
- [pc-r34-survey-library-table-west-night](round-34/pc-r34-survey-library-table-west-night.jpg)
- [pc-r34-survey-library-west-day](round-34/pc-r34-survey-library-west-day.jpg)
- [pc-r34-survey-library-west-night](round-34/pc-r34-survey-library-west-night.jpg)
- [pc-r34-survey-salon-counter-day](round-34/pc-r34-survey-salon-counter-day.jpg)
- [pc-r34-survey-salon-counter-night](round-34/pc-r34-survey-salon-counter-night.jpg)
- [pc-r34-survey-salon-display-day](round-34/pc-r34-survey-salon-display-day.jpg)
- [pc-r34-survey-salon-display-night](round-34/pc-r34-survey-salon-display-night.jpg)
- [pc-r34-survey-salon-sink-day](round-34/pc-r34-survey-salon-sink-day.jpg)
- [pc-r34-survey-salon-sink-night](round-34/pc-r34-survey-salon-sink-night.jpg)
- [pc-r34-survey-salon-vanity-east-day](round-34/pc-r34-survey-salon-vanity-east-day.jpg)
- [pc-r34-survey-salon-vanity-east-night](round-34/pc-r34-survey-salon-vanity-east-night.jpg)
- [pc-r34-survey-salon-vanity-west-day](round-34/pc-r34-survey-salon-vanity-west-day.jpg)
- [pc-r34-survey-salon-vanity-west-night](round-34/pc-r34-survey-salon-vanity-west-night.jpg)
- [pc-r34-survey-salon-wait-day](round-34/pc-r34-survey-salon-wait-day.jpg)
- [pc-r34-survey-salon-wait-night](round-34/pc-r34-survey-salon-wait-night.jpg)
- [pc-r34-survey-stables-yard-day](round-34/pc-r34-survey-stables-yard-day.jpg)
- [pc-r34-survey-stables-yard-night](round-34/pc-r34-survey-stables-yard-night.jpg)
- [pc-r34-survey-trail-south-day](round-34/pc-r34-survey-trail-south-day.jpg)
- [pc-r34-survey-trail-south-night](round-34/pc-r34-survey-trail-south-night.jpg)
- [pc-r34-survey-trail-west-day](round-34/pc-r34-survey-trail-west-day.jpg)
- [pc-r34-survey-trail-west-night](round-34/pc-r34-survey-trail-west-night.jpg)
- [pc-r34-survey-tree-cables-day](round-34/pc-r34-survey-tree-cables-day.jpg)
- [pc-r34-survey-tree-cables-night](round-34/pc-r34-survey-tree-cables-night.jpg)
- [pc-r34-survey-tree-entrance-day](round-34/pc-r34-survey-tree-entrance-day.jpg)
- [pc-r34-survey-tree-entrance-night](round-34/pc-r34-survey-tree-entrance-night.jpg)
- [pc-r34-survey-tree-landing-day](round-34/pc-r34-survey-tree-landing-day.jpg)
- [pc-r34-survey-tree-landing-night](round-34/pc-r34-survey-tree-landing-night.jpg)
- [pc-r34-survey-vet-lobby-day](round-34/pc-r34-survey-vet-lobby-day.jpg)
- [pc-r34-survey-vet-lobby-night](round-34/pc-r34-survey-vet-lobby-night.jpg)
- [pc-r34-survey-vet-nurse-day](round-34/pc-r34-survey-vet-nurse-day.jpg)
- [pc-r34-survey-vet-nurse-night](round-34/pc-r34-survey-vet-nurse-night.jpg)
- [pc-r34-survey-vet-rug-day](round-34/pc-r34-survey-vet-rug-day.jpg)
- [pc-r34-survey-vet-rug-night](round-34/pc-r34-survey-vet-rug-night.jpg)
- [pc-r34-survey-vet-shelves-day](round-34/pc-r34-survey-vet-shelves-day.jpg)
- [pc-r34-survey-vet-shelves-night](round-34/pc-r34-survey-vet-shelves-night.jpg)
- [pc-r34-survey-vet-upper-bear-day](round-34/pc-r34-survey-vet-upper-bear-day.jpg)
- [pc-r34-survey-vet-upper-bear-night](round-34/pc-r34-survey-vet-upper-bear-night.jpg)
- [pc-r34-survey-vet-upper-corner-day](round-34/pc-r34-survey-vet-upper-corner-day.jpg)
- [pc-r34-survey-vet-upper-corner-night](round-34/pc-r34-survey-vet-upper-corner-night.jpg)
- [pc-r34-survey-vet-upper-east-day](round-34/pc-r34-survey-vet-upper-east-day.jpg)
- [pc-r34-survey-vet-upper-east-night](round-34/pc-r34-survey-vet-upper-east-night.jpg)
- [pc-r34-survey-vet-upper-small-day](round-34/pc-r34-survey-vet-upper-small-day.jpg)
- [pc-r34-survey-vet-upper-small-night](round-34/pc-r34-survey-vet-upper-small-night.jpg)
- [pc-r34-survey-vet-west-seats-day](round-34/pc-r34-survey-vet-west-seats-day.jpg)
- [pc-r34-survey-vet-west-seats-night](round-34/pc-r34-survey-vet-west-seats-night.jpg)

</details>

<details>
<summary>Mafia body taps and phase transitions · 31 screenshots</summary>

- [ipad-r33-mafia-Fern-g1-dawn-1](round-34/ipad-r34-mafia-Fern-g1-dawn-1.jpg)
- [ipad-r33-mafia-Fern-g1-night-1-body](round-34/ipad-r34-mafia-Fern-g1-night-1-body.jpg)
- [ipad-r33-mafia-Fern-g1-night-1-stop-confirm](round-34/ipad-r34-mafia-Fern-g1-night-1-stop-confirm.jpg)
- [ipad-r33-mafia-Fern-g1-roles-0](round-34/ipad-r34-mafia-Fern-g1-roles-0.jpg)
- [ipad-r33-mafia-Fern-g1-vote-1-bare-felt](round-34/ipad-r34-mafia-Fern-g1-vote-1-bare-felt.jpg)
- [ipad-r33-mafia-Fern-g1-vote-1-body](round-34/ipad-r34-mafia-Fern-g1-vote-1-body.jpg)
- [ipad-r33-mafia-Fern-g1-vote-1-unpickable](round-34/ipad-r34-mafia-Fern-g1-vote-1-unpickable.jpg)
- [ipad-r33-mafia-Fern-lean-g1-end](round-34/ipad-r34-mafia-Fern-lean-g1-end.jpg)
- [ipad-r33-mafia-Fern-lean-g1-ghost](round-34/ipad-r34-mafia-Fern-lean-g1-ghost.jpg)
- [ipad-r33-mafia-Fern-lean-g1-night-body](round-34/ipad-r34-mafia-Fern-lean-g1-night-body.jpg)
- [ipad-r33-mafia-Fern-lean-g1-vote-body](round-34/ipad-r34-mafia-Fern-lean-g1-vote-body.jpg)
- [ipad-r33-mafia-Fern-lean-g2-end](round-34/ipad-r34-mafia-Fern-lean-g2-end.jpg)
- [ipad-r33-mafia-Fern-lean-g2-night-body](round-34/ipad-r34-mafia-Fern-lean-g2-night-body.jpg)
- [ipad-r33-mafia-Fern-lean-g2-vote-body](round-34/ipad-r34-mafia-Fern-lean-g2-vote-body.jpg)
- [iphone-r33-mafia-Ash-g1-night-2-eyes](round-34/iphone-r34-mafia-Ash-g1-night-2-eyes.jpg)
- [iphone-r33-mafia-Ash-g1-vote-1-bare-felt](round-34/iphone-r34-mafia-Ash-g1-vote-1-bare-felt.jpg)
- [iphone-r33-mafia-Ash-g1-vote-1-unpickable](round-34/iphone-r34-mafia-Ash-g1-vote-1-unpickable.jpg)
- [iphone-r33-mafia-Ash-lean-g1-end](round-34/iphone-r34-mafia-Ash-lean-g1-end.jpg)
- [iphone-r33-mafia-Ash-lean-g1-eyes](round-34/iphone-r34-mafia-Ash-lean-g1-eyes.jpg)
- [iphone-r33-mafia-Ash-lean-g2-end](round-34/iphone-r34-mafia-Ash-lean-g2-end.jpg)
- [iphone-r33-mafia-Ash-lean-g2-night-body](round-34/iphone-r34-mafia-Ash-lean-g2-night-body.jpg)
- [iphone-r33-mafia-Pip-g1-night-1-unpickable](round-34/iphone-r34-mafia-Pip-g1-night-1-unpickable.jpg)
- [iphone-r33-mafia-Pip-g1-night-2-body](round-34/iphone-r34-mafia-Pip-g1-night-2-body.jpg)
- [iphone-r33-mafia-Pip-g1-vote-1-bare-felt](round-34/iphone-r34-mafia-Pip-g1-vote-1-bare-felt.jpg)
- [iphone-r33-mafia-Pip-lean-g1-end](round-34/iphone-r34-mafia-Pip-lean-g1-end.jpg)
- [iphone-r33-mafia-Pip-lean-g1-night-body](round-34/iphone-r34-mafia-Pip-lean-g1-night-body.jpg)
- [iphone-r33-mafia-Pip-lean-g1-vote-body](round-34/iphone-r34-mafia-Pip-lean-g1-vote-body.jpg)
- [iphone-r33-mafia-Pip-lean-g2-end](round-34/iphone-r34-mafia-Pip-lean-g2-end.jpg)
- [iphone-r33-mafia-Pip-lean-g2-eyes](round-34/iphone-r34-mafia-Pip-lean-g2-eyes.jpg)
- [iphone-r33-mafia-Pip-lean-g2-ghost](round-34/iphone-r34-mafia-Pip-lean-g2-ghost.jpg)
- [iphone-r33-mafia-Pip-lean-g2-vote-body](round-34/iphone-r34-mafia-Pip-lean-g2-vote-body.jpg)

</details>

## Lag and geometry

Each timing window ran for at least 5 seconds and counted only requestAnimationFrame callbacks that drew the main camera. Chromium used SwiftShader at pixel ratio 1 in an emulated viewport. Parallel play and screenshot capture competed for the same host CPU during the initial sweep. FPS describes those runs. Geometry and draw counts come from a main-camera capture adjacent to the timing window. Textures count loaded renderer resources.

| View | Profile | FPS | Seconds | Frames | Triangles | Draws | Textures | Screenshot |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| beach camp | PC | 0.58 | 5.22 | 3 | 35,928 | 32 | 84 | [View](round-34/pc-perf-r34-beach-camp.jpg) |
| beach shore | PC | 0.83 | 6.05 | 5 | 23,778 | 52 | 75 | [View](round-34/pc-perf-r34-beach-shore.jpg) |
| beach tennis | PC | 0.22 | 9.17 | 2 | 53,307 | 57 | 83 | [View](round-34/pc-perf-r34-beach-tennis.jpg) |
| Clothes Shop exit | PC | 0.62 | 6.43 | 4 | 3,132 | 12 | 39 | [View](round-34/pc-perf-r34-clothes-exit.jpg) |
| Clothes Shop mirror | PC | 0.83 | 6.00 | 5 | 3,136 | 14 | 40 | [View](round-34/pc-perf-r34-clothes-mirror.jpg) |
| Clothes Shop rear | PC | 0.89 | 5.60 | 5 | 5,556 | 23 | 39 | [View](round-34/pc-perf-r34-clothes-rear.jpg) |
| Velvet Room back bar | PC | 0.46 | 6.55 | 3 | 35,974 | 102 | 75 | [View](round-34/pc-perf-r34-club-back-bar.jpg) |
| Velvet Room darts | PC | 0.63 | 6.30 | 4 | 21,348 | 22 | 75 | [View](round-34/pc-perf-r34-club-darts.jpg) |
| Velvet Room round table | PC | 0.26 | 7.83 | 2 | 49,564 | 398 | 62 | [View](round-34/pc-perf-r34-club-round-table.jpg) |
| Fire Station cab | PC | 0.72 | 5.53 | 4 | 3,326 | 12 | 85 | [View](round-34/pc-perf-r34-fire-cab.jpg) |
| jump field | PC | 0.49 | 6.10 | 3 | 110,849 | 28 | 44 | [View](round-34/pc-perf-r34-jump-field.jpg) |
| Library entry | PC | 1.05 | 5.70 | 6 | 24,014 | 39 | 36 | [View](round-34/pc-perf-r34-library-entry.jpg) |
| Library exit | PC | 1.25 | 5.58 | 7 | 22,380 | 13 | 36 | [View](round-34/pc-perf-r34-library-exit.jpg) |
| Salon counter | PC | 0.36 | 5.53 | 2 | 5,266 | 16 | 38 | [View](round-34/pc-perf-r34-salon-counter.jpg) |
| Salon display | PC | 1.08 | 5.53 | 6 | 4,456 | 13 | 38 | [View](round-34/pc-perf-r34-salon-display.jpg) |
| stables yard | PC | 0.20 | 14.77 | 3 | 135,627 | 289 | 44 | [View](round-34/pc-perf-r34-stables-yard.jpg) |
| trail south | PC | 0.26 | 7.65 | 2 | 133,637 | 110 | 44 | [View](round-34/pc-perf-r34-trail-south.jpg) |
| trail west | PC | 0.33 | 6.05 | 2 | 114,235 | 28 | 44 | [View](round-34/pc-perf-r34-trail-west.jpg) |
| Tree Park cables | PC | 0.84 | 5.97 | 5 | 108,084 | 27 | 43 | [View](round-34/pc-perf-r34-tree-cables.jpg) |
| Tree Park entrance | PC | 0.35 | 8.57 | 3 | 114,391 | 40 | 43 | [View](round-34/pc-perf-r34-tree-entrance.jpg) |
| Tree Park landing | PC | 0.76 | 5.23 | 4 | 107,635 | 23 | 43 | [View](round-34/pc-perf-r34-tree-landing.jpg) |
| Vet lobby | PC | 1.85 | 5.42 | 10 | 16,080 | 31 | 29 | [View](round-34/pc-perf-r34-vet-lobby.jpg) |
| Vet upper bear | PC | 1.51 | 5.30 | 8 | 9,160 | 18 | 34 | [View](round-34/pc-perf-r34-vet-upper-bear.jpg) |
| Vet upper small | PC | 1.30 | 5.38 | 7 | 18,668 | 50 | 33 | [View](round-34/pc-perf-r34-vet-upper-small.jpg) |
| beach camp | iPad | 1.01 | 5.93 | 6 | 35,928 | 32 | 50 | [View](round-34/ipad-perf-r34-beach-camp.jpg) |
| Clothes Shop rear | iPad | 1.27 | 5.52 | 7 | 3,120 | 11 | 31 | [View](round-34/ipad-perf-r34-clothes-rear.jpg) |
| Velvet Room back bar | iPad | 1.39 | 5.75 | 8 | 35,030 | 111 | 47 | [View](round-34/ipad-perf-r34-club-back-bar.jpg) |
| Salon display | iPad | 1.42 | 5.65 | 8 | 4,432 | 11 | 30 | [View](round-34/ipad-perf-r34-salon-display.jpg) |
| trail west | iPad | 0.57 | 5.27 | 3 | 113,561 | 74 | 34 | [View](round-34/ipad-perf-r34-trail-west.jpg) |
| Tree Park cables | iPad | 0.71 | 5.65 | 4 | 108,084 | 27 | 33 | [View](round-34/ipad-perf-r34-tree-cables.jpg) |
| Vet lobby | iPad | 1.10 | 5.47 | 6 | 16,068 | 30 | 29 | [View](round-34/ipad-perf-r34-vet-lobby.jpg) |
| beach tennis | Sideways iPhone | 1.05 | 5.73 | 6 | 41,431 | 39 | 67 | [View](round-34/iphone-perf-r34-beach-tennis.jpg) |
| Clothes Shop exit | Sideways iPhone | 1.75 | 5.13 | 9 | 3,144 | 13 | 40 | [View](round-34/iphone-perf-r34-clothes-exit.jpg) |
| Velvet Room round table | Sideways iPhone | 0.33 | 6.05 | 2 | 49,178 | 385 | 62 | [View](round-34/iphone-perf-r34-club-round-table.jpg) |
| Library entry | Sideways iPhone | 1.07 | 5.62 | 6 | 25,336 | 47 | 37 | [View](round-34/iphone-perf-r34-library-entry.jpg) |
| Salon counter | Sideways iPhone | 2.69 | 5.20 | 14 | 5,266 | 16 | 39 | [View](round-34/iphone-perf-r34-salon-counter.jpg) |
| stables yard | Sideways iPhone | 0.22 | 9.18 | 2 | 141,973 | 306 | 44 | [View](round-34/iphone-perf-r34-stables-yard.jpg) |
| Tree Park entrance | Sideways iPhone | 0.51 | 5.83 | 3 | 118,289 | 44 | 43 | [View](round-34/iphone-perf-r34-tree-entrance.jpg) |
| Vet upper small | Sideways iPhone | 0.36 | 5.55 | 2 | 18,670 | 51 | 34 | [View](round-34/iphone-perf-r34-vet-upper-small.jpg) |

The highest triangle sample was **stables yard** at **141,973 triangles and 306 draws**. Its largest single submission was buildSky, distant hills and trees · baked mesh outline with **25,670 triangles**. The frustum estimate included 28,350 shadow-caster triangles and 0 glow or transparent meshes. Active lights were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum figures describe eligible work. Individual light and effect timings would require a GPU profile.

### Geometry candidates

- **Clinic.** Trim unseen underside joins on fixtures, preserve the medical signs, and test fewer bevel rings on small parts built with vrboxGeo. Break the two floors into smaller room-local fixture batches. The offscreen fixture draws were already logged in round 27.
- **Library.** On individual shelves, remove back and mating faces hidden by the wall and adjacent books. Preserve readable spine silhouettes. Give shelf bays independent bounds. Round 19 already tracks the exit-facing submission.
- **Salon and Clothes Shop.** Test fewer segments on the dye caps, vanity bulbs, clothes poles and precision trim. Preserve the NPC and mannequin silhouettes. Give racks and counters independent bounds and check wall-embedded shelf triangles first.
- **Tree Park and riding trail.** Keep cable widths and platform takeoff edges readable. Tile forest and town terrain batches more tightly if the surrounding scenery dominates the draw. Trim buried prop faces and use fewer round segments for far background props. Check horse and rider silhouette before simplifying the near meshes.
- **Club and beach.** Keep dart targets, bar silhouettes, water surface and font assets. Trim covered contact faces behind fixtures. The sea plane itself is two triangles. Its ripple and sparkle workload belongs to the fragment shader.

### Ten largest meshes submitted in each view

Rankings include instancing in the main-camera draw and exclude shadow-camera draws. The table shows all submissions when fewer than ten are present. A copy count compares the submitted vertex-array shape, face side, and per-copy triangle count across the draw. It includes matching instances and separately constructed matching meshes. For baked meshes the origin can be shared across multiple parts. The floor 2 clinic coordinates in this section include the game’s internal 40 m floor offset.

<details>
<summary>beach camp · PC · 35,928 triangles</summary>

View beach (-23.50, 6.85) at 21:24. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. The estimated main frustum included 13,238 shadow-caster triangles and 2 glow or transparent meshes. [Screenshot](round-34/pc-perf-r34-beach-camp.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach / buildBus, batch 4 · baked mesh outline | 171.25 × 47.79 × 468.08 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach / buildBus, batch 4 · baked mesh | 170.33 × 46.89 × 466.30 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach / buildBus, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 5,276 | 1 | 5,276 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildBeach / buildBus, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 5,256 | 1 | 5,256 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | buildBeach / buildBus, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 3,436 | 1 | 3,436 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 6 | buildBeach / buildBus, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 3,302 | 1 | 3,302 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 7 | buildBeach / buildBus, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 2,880 | 1 | 2,880 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 8 | buildBeach / buildBus, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildBeach / buildBus, batch 13 · baked mesh outline | 4.60 × 3.21 × 1.76 | 428 | 1 | 428 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>beach shore · PC · 23,778 triangles</summary>

View beach (9.40, 6.60) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. The estimated main frustum included 6,214 shadow-caster triangles and 1 glow or transparent meshes. [Screenshot](round-34/pc-perf-r34-beach-shore.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach / buildBus, batch 4 · baked mesh outline | 171.25 × 47.79 × 468.08 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach / buildBus, batch 4 · baked mesh | 170.33 × 46.89 × 466.30 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach / buildBus, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 2,880 | 1 | 2,880 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildBeach / buildBus, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 1,462 | 1 | 1,462 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBeach / buildBus, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildBeach / buildBus, batch 0 · baked mesh outline | 33.34 × 3.17 × 15.03 | 1,024 | 1 | 1,024 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildBeach / buildBus, batch 10 · baked mesh | 40.04 × 11.93 × 18.27 | 840 | 1 | 840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBeach / buildBus, batch 7 · baked mesh | 38.01 × 11.06 × 16.15 | 840 | 1 | 840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildBeach / buildBus, batch 6 · baked mesh | 34.65 × 11.93 × 19.70 | 672 | 1 | 672 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>beach tennis · PC · 53,307 triangles</summary>

View beach (-16.50, 35.90) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. The estimated main frustum included 20,700 shadow-caster triangles and 3 glow or transparent meshes. [Screenshot](round-34/pc-perf-r34-beach-tennis.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach / buildBus, batch 4 · baked mesh outline | 171.25 × 47.79 × 468.08 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach / buildBus, batch 4 · baked mesh | 170.33 × 46.89 × 466.30 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach / buildBus, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 5,276 | 1 | 5,276 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildBeach / buildBus, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 5,256 | 1 | 5,256 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | bus · baked mesh | 5.86 × 2.86 × 2.81 | 4,442 | 1 | 4,442 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | bus · baked mesh outline | 5.86 × 2.91 × 2.83 | 3,816 | 1 | 3,816 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildBeach / buildBus, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 3,436 | 1 | 3,436 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 8 | buildBeach / buildBus, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 3,302 | 1 | 3,302 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 9 | buildBeach / buildBus, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 2,880 | 1 | 2,880 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 10 | buildBeach / buildBus, batch 0 · baked mesh outline | 29.30 × 6.27 × 23.21 | 2,792 | 1 | 2,792 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |

</details>

<details>
<summary>Clothes Shop exit · PC · 3,132 triangles</summary>

View clothes (0.13, 3.55) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The estimated main frustum included 516 shadow-caster triangles and 0 glow or transparent meshes. [Screenshot](round-34/pc-perf-r34-clothes-exit.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClothesShop / clothesRack, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 1,376 | 1 | 1,376 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClothesShop / clothesRack, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClothesShop / clothesRack, batch 1 · baked mesh | 12.51 × 2.20 × 5.26 | 456 | 1 | 456 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClothesShop / clothesRack, batch 1 · baked mesh outline | 12.45 × 2.26 × 5.30 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildClothesShop / clothesRack, batch 0 · baked mesh | 1.24 × 2.26 × 0.16 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Clothes Shop mirror · PC · 3,136 triangles</summary>

View clothes (3.92, 0.10) at 21:24. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The estimated main frustum included 528 shadow-caster triangles and 0 glow or transparent meshes. [Screenshot](round-34/pc-perf-r34-clothes-mirror.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClothesShop / clothesRack, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 1,376 | 1 | 1,376 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClothesShop / clothesRack, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClothesShop / clothesRack, batch 1 · baked mesh | 12.51 × 2.20 × 5.26 | 456 | 1 | 456 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClothesShop / clothesRack, batch 1 · baked mesh outline | 12.45 × 2.26 × 5.30 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Clothes Shop rear · PC · 5,556 triangles</summary>

View clothes (3.55, -1.84) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The estimated main frustum included 1,776 shadow-caster triangles and 0 glow or transparent meshes. [Screenshot](round-34/pc-perf-r34-clothes-rear.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClothesShop / clothesRack, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 1,376 | 1 | 1,376 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClothesShop / clothesRack scene group · baked mesh | 0.96 × 0.51 × 0.54 | 1,164 | 1 | 1,164 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClothesShop / clothesRack scene group · baked mesh outline | 1.02 × 0.57 × 0.59 | 1,068 | 1 | 1,068 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClothesShop / clothesRack, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildClothesShop / clothesRack, batch 1 · baked mesh | 12.51 × 2.20 × 5.26 | 456 | 1 | 456 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildClothesShop / clothesRack, batch 1 · baked mesh outline | 12.45 × 2.26 × 5.30 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildClothesShop / clothesRack scene group · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |
| 8 | buildClothesShop / clothesRack scene group · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |
| 9 | buildClothesShop / clothesRack scene group · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |
| 10 | buildClothesShop / clothesRack scene group · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Velvet Room back bar · PC · 35,974 triangles</summary>

View mafia (8.55, 0.80) at 21:24. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. The estimated main frustum included 13,720 shadow-caster triangles and 2 glow or transparent meshes. [Screenshot](round-34/pc-perf-r34-club-back-bar.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfNpcs, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 11,416 | 1 | 11,416 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia / mfNpcs, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 8,988 | 1 | 8,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMafia / mfNpcs, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 1 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 620 | 1 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildMafia / mfNpcs, batch 0 · Lathe | 0.10 × 0.31 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | buildMafia / mfNpcs, batch 0 · Lathe | 0.10 × 0.28 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | buildMafia / mfNpcs, batch 0 · Lathe | 0.10 × 0.34 × 0.10 | 416 | 4 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | buildMafia / mfNpcs, batch 0 · Lathe | 0.10 × 0.30 × 0.10 | 416 | 4 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | buildMafia / mfNpcs, batch 0 · Lathe | 0.10 × 0.31 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildMafia / mfNpcs, batch 0 · Lathe | 0.10 × 0.28 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Velvet Room darts · PC · 21,348 triangles</summary>

View mafia (8.80, -6.79) at 21:24. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. The estimated main frustum included 11,464 shadow-caster triangles and 1 glow or transparent meshes. [Screenshot](round-34/pc-perf-r34-club-darts.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfMDart, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 11,416 | 1 | 11,416 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | mfBuildRooms / mfMDart, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 8,988 | 1 | 8,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | mfBuildRooms / mfMDart, batch 0 · Cylinder outline | 0.56 × 0.07 × 0.56 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | mfBuildRooms / mfMDart, batch 0 · Cylinder outline | 0.56 × 0.07 × 0.56 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | mfBuildRooms / mfMDart, batch 0 · Cylinder | 0.54 × 0.05 × 0.54 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | mfBuildRooms / mfMDart, batch 0 · Cylinder | 0.54 × 0.05 × 0.54 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | mfBuildRooms / mfMDart, batch 0 · Extrude | 0.77 × 0.67 × 0.06 | 128 | 1 | 128 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | mfBuildRooms / mfMDart, batch 0 · Circle | 0.50 × 0.50 × 0.00 | 40 | 2 | 40 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | mfBuildRooms / mfMDart, batch 0 · Circle | 0.50 × 0.50 × 0.00 | 40 | 2 | 40 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Velvet Room round table · PC · 49,564 triangles</summary>

View mafia (0.01, 2.27) at 21:24. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. The estimated main frustum included 12,848 shadow-caster triangles and 10 glow or transparent meshes. [Screenshot](round-34/pc-perf-r34-club-round-table.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfNpcs, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 11,416 | 1 | 11,416 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia / mfNpcs, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 8,988 | 1 | 8,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMafia / mfNpcs, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | 2,048 | 1 | 2,048 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildMafia / mfNpcs, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | buildMafia / mfNpcs, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 620 | 1 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildMafia / mfNpcs, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | 432 | 1 | 432 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildMafia / mfNpcs, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | buildMafia / mfNpcs, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildMafia / mfNpcs, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Fire Station cab · PC · 3,326 triangles</summary>

View fire (-2.43, 3.25) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The estimated main frustum included 1,620 shadow-caster triangles and 0 glow or transparent meshes. [Screenshot](round-34/pc-perf-r34-fire-cab.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFireStation / fireTruck, batch 1 · baked mesh | 9.65 × 3.33 × 6.23 | 1,572 | 1 | 1,572 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFireStation / fireTruck, batch 1 · baked mesh outline | 9.71 × 3.34 × 6.22 | 1,152 | 1 | 1,152 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildFireStation / fireTruck, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFireStation / fireTruck, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildFireStation / fireTruck, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | fire root · Plane | 12.00 × 9.00 × 0.00 | 2 | 1 | 2 | Already low polygon. |

</details>

<details>
<summary>jump field · PC · 110,849 triangles</summary>

View city (-178.00, -102.00) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. The estimated main frustum included 5,206 shadow-caster triangles and 0 glow or transparent meshes. [Screenshot](round-34/pc-perf-r34-jump-field.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 4 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,948 | 1 | 5,948 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 5,134 | 1 | 5,134 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildCity, batch 42 · baked mesh | 98.41 × 20.52 × 52.77 | 4,070 | 1 | 4,070 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 100 | 39 (39 instanced here) | 3,900 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |

</details>

<details>
<summary>Library entry · PC · 24,014 triangles</summary>

View library (0.03, 3.52) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The estimated main frustum included 12,112 shadow-caster triangles and 0 glow or transparent meshes. [Screenshot](round-34/pc-perf-r34-library-entry.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildLibrary / bookcase, batch 1 · baked mesh | 11.95 × 2.22 × 8.25 | 11,212 | 1 | 11,212 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildLibrary / bookcase, batch 1 · baked mesh outline | 12.01 × 2.27 × 8.29 | 10,700 | 1 | 10,700 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildLibrary / bookcase scene group · baked mesh | 0.62 × 0.56 × 0.71 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildLibrary / bookcase scene group · baked mesh outline | 0.68 × 0.63 × 0.77 | 324 | 1 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildLibrary / bookcase, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildLibrary / bookcase scene group · baked mesh | 0.64 × 0.81 × 0.55 | 192 | 1 | 192 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildLibrary / bookcase, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildLibrary / bookcase scene group · baked mesh outline | 0.70 × 0.87 × 0.60 | 96 | 1 | 96 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildLibrary / bookcase, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildLibrary / bookcase scene group · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 4 | 24 | Already low polygon. |

</details>

<details>
<summary>Library exit · PC · 22,380 triangles</summary>

View library (0.12, 2.95) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The estimated main frustum included 11,284 shadow-caster triangles and 0 glow or transparent meshes. [Screenshot](round-34/pc-perf-r34-library-exit.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildLibrary / bookcase, batch 1 · baked mesh | 11.95 × 2.22 × 8.25 | 11,212 | 1 | 11,212 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildLibrary / bookcase, batch 1 · baked mesh outline | 12.01 × 2.27 × 8.29 | 10,700 | 1 | 10,700 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildLibrary / bookcase, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildLibrary / bookcase, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Salon counter · PC · 5,266 triangles</summary>

View salon (0.00, 2.80) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The estimated main frustum included 2,640 shadow-caster triangles and 0 glow or transparent meshes. [Screenshot](round-34/pc-perf-r34-salon-counter.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSalon / hsCustomer, batch 1 · baked mesh | 10.87 × 2.18 × 8.06 | 1,928 | 1 | 1,928 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildSalon / hsCustomer, batch 1 · baked mesh outline | 10.90 × 2.29 × 8.09 | 1,712 | 1 | 1,712 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildSalon / hsCustomer, batch 1 · baked mesh | 5.79 × 0.09 × 0.09 | 640 | 1 | 640 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildSalon / hsCustomer, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildSalon / hsCustomer, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildSalon / hsCustomer, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildSalon / hsCustomer, batch 0 · baked mesh | 12.06 × 1.30 × 4.30 | 24 | 1 | 24 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Salon display · PC · 4,456 triangles</summary>

View salon (-4.27, 1.18) at 21:24. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The estimated main frustum included 2,000 shadow-caster triangles and 0 glow or transparent meshes. [Screenshot](round-34/pc-perf-r34-salon-display.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSalon / hsCustomer, batch 1 · baked mesh | 10.87 × 2.18 × 8.06 | 1,928 | 1 | 1,928 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildSalon / hsCustomer, batch 1 · baked mesh outline | 10.90 × 2.29 × 8.09 | 1,712 | 1 | 1,712 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildSalon / hsCustomer, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildSalon / hsCustomer, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildSalon / hsCustomer, batch 0 · baked mesh | 12.06 × 1.30 × 4.30 | 24 | 1 | 24 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>stables yard · PC · 135,627 triangles</summary>

View city (-113.00, -107.00) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. The estimated main frustum included 25,434 shadow-caster triangles and 0 glow or transparent meshes. [Screenshot](round-34/pc-perf-r34-stables-yard.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,948 | 1 | 5,948 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 100 | 39 (39 instanced here) | 3,900 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildCity, batch 42 · baked mesh | 96.00 × 9.68 × 57.98 | 3,664 | 1 | 3,664 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>trail south · PC · 133,637 triangles</summary>

View city (-154.80, -110.94) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. The estimated main frustum included 24,866 shadow-caster triangles and 0 glow or transparent meshes. [Screenshot](round-34/pc-perf-r34-trail-south.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,948 | 1 | 5,948 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 100 | 39 (39 instanced here) | 3,900 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildCity, batch 42 · baked mesh | 96.00 × 9.68 × 57.98 | 3,664 | 1 | 3,664 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>trail west · PC · 114,235 triangles</summary>

View city (-184.00, -113.90) at 21:24. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. The estimated main frustum included 5,194 shadow-caster triangles and 0 glow or transparent meshes. [Screenshot](round-34/pc-perf-r34-trail-west.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 4 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,948 | 1 | 5,948 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 5,134 | 1 | 5,134 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildCity, batch 42 · baked mesh | 98.41 × 20.52 × 52.77 | 4,070 | 1 | 4,070 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Tree Park cables · PC · 108,084 triangles</summary>

View city (121.40, -39.62) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. The estimated main frustum included 12,128 shadow-caster triangles and 0 glow or transparent meshes. [Screenshot](round-34/pc-perf-r34-tree-cables.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildTreePark · baked mesh outline | 48.24 × 13.64 × 25.15 | 6,054 | 1 | 6,054 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 100 | 39 (39 instanced here) | 3,900 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildCity, batch 42 · baked mesh | 26.29 × 9.05 × 78.17 | 2,886 | 1 | 2,886 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Tree Park entrance · PC · 114,391 triangles</summary>

View city (96.30, -36.95) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. The estimated main frustum included 12,926 shadow-caster triangles and 0 glow or transparent meshes. [Screenshot](round-34/pc-perf-r34-tree-entrance.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildTreePark · baked mesh outline | 48.24 × 13.64 × 25.15 | 6,054 | 1 | 6,054 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildCity, batch 42 · baked mesh | 97.15 × 9.32 × 84.58 | 5,438 | 1 | 5,438 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 100 | 39 (39 instanced here) | 3,900 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |

</details>

<details>
<summary>Tree Park landing · PC · 107,635 triangles</summary>

View city (130.50, -35.92) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. The estimated main frustum included 11,692 shadow-caster triangles and 0 glow or transparent meshes. [Screenshot](round-34/pc-perf-r34-tree-landing.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildTreePark · baked mesh outline | 48.24 × 13.64 × 25.15 | 6,054 | 1 | 6,054 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 100 | 39 (39 instanced here) | 3,900 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildCity, batch 42 · baked mesh | 26.29 × 9.05 × 78.17 | 2,886 | 1 | 2,886 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Vet lobby · PC · 16,080 triangles</summary>

View vet (0.00, 2.40) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The estimated main frustum included 8,130 shadow-caster triangles and 0 glow or transparent meshes. [Screenshot](round-34/pc-perf-r34-vet-lobby.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet / vetStaff, batch 0 · baked mesh | 8.58 × 2.80 × 7.45 | 6,534 | 1 | 6,534 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildVet / vetStaff, batch 0 · baked mesh outline | 8.60 × 2.87 × 7.49 | 4,944 | 1 | 4,944 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildVet / vetStaff, batch 0 · baked mesh | 17.20 × 6.40 × 8.60 | 1,004 | 1 | 1,004 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Nurse Penny / buildActors · baked mesh | 0.47 × 0.86 × 0.34 | 924 | 1 | 924 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Nurse Penny / buildActors · baked mesh outline | 0.49 × 0.88 × 0.35 | 748 | 1 | 748 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildVet / vetStaff, batch 0 · baked mesh outline | 15.29 × 4.22 × 8.09 | 540 | 1 | 540 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Nurse Penny / buildActors · baked mesh | 0.62 × 0.56 × 0.71 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Nurse Penny / buildActors · baked mesh outline | 0.68 × 0.63 × 0.77 | 324 | 1 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildVet / vetStaff, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Nurse Penny / buildActors · baked mesh | 0.30 × 0.72 × 0.24 | 96 | 1 | 96 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Vet upper bear · PC · 9,160 triangles</summary>

View vet (2.30, 40.60) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The estimated main frustum included 4,924 shadow-caster triangles and 0 glow or transparent meshes. [Screenshot](round-34/pc-perf-r34-vet-upper-bear.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet / vetStaff, batch 0 · baked mesh | 9.45 × 2.88 × 7.78 | 4,472 | 1 | 4,472 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildVet / vetStaff, batch 0 · baked mesh outline | 9.49 × 2.90 × 7.80 | 2,744 | 1 | 2,744 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildVet / vetStaff, batch 0 · baked mesh | 17.20 × 6.54 × 8.60 | 956 | 1 | 956 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildVet / vetStaff, batch 0 · baked mesh outline | 15.29 × 5.93 × 8.07 | 492 | 1 | 492 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildVet / vetStaff, batch 0 · baked mesh | 0.14 × 0.14 × 0.14 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildVet / vetStaff, batch 0 · baked mesh | 8.73 × 1.30 × 4.73 | 36 | 1 | 36 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Vet upper small · PC · 18,668 triangles</summary>

View vet (-1.50, 40.52) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The estimated main frustum included 10,512 shadow-caster triangles and 0 glow or transparent meshes. [Screenshot](round-34/pc-perf-r34-vet-upper-small.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet / vetStaff, batch 0 · baked mesh | 9.45 × 2.88 × 7.78 | 4,472 | 1 | 4,472 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildVet / vetStaff, batch 0 · baked mesh outline | 9.49 × 2.90 × 7.80 | 2,744 | 1 | 2,744 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | Vet nurse Leo / buildActors · baked mesh | 0.44 × 0.53 × 0.32 | 1,580 | 1 | 1,580 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Vet nurse Leo / buildActors · baked mesh | 0.66 × 0.63 × 0.60 | 1,276 | 1 | 1,276 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Vet nurse Leo / buildActors · baked mesh outline | 0.72 × 0.69 × 0.65 | 1,180 | 1 | 1,180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildVet / vetStaff, batch 0 · baked mesh | 17.20 × 6.54 × 8.60 | 956 | 1 | 956 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Dr. Rūta / buildActors · baked mesh | 0.47 × 0.86 × 0.34 | 924 | 1 | 924 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Dr. Rūta / buildActors · baked mesh | 0.62 × 0.73 × 0.55 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Dr. Rūta / buildActors · baked mesh outline | 0.49 × 0.88 × 0.35 | 748 | 1 | 748 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Vet nurse Leo / buildActors · baked mesh outline | 0.38 × 0.40 × 0.19 | 712 | 1 | 712 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>beach camp · iPad · 35,928 triangles</summary>

View beach (-23.50, 6.85) at 21:24. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. The estimated main frustum included 13,238 shadow-caster triangles and 2 glow or transparent meshes. [Screenshot](round-34/ipad-perf-r34-beach-camp.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach / buildBus, batch 4 · baked mesh outline | 168.67 × 47.87 × 469.77 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach / buildBus, batch 4 · baked mesh | 167.76 × 46.97 × 467.99 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach / buildBus, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 5,276 | 1 | 5,276 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildBeach / buildBus, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 5,256 | 1 | 5,256 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | buildBeach / buildBus, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 3,436 | 1 | 3,436 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 6 | buildBeach / buildBus, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 3,302 | 1 | 3,302 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 7 | buildBeach / buildBus, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 2,880 | 1 | 2,880 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 8 | buildBeach / buildBus, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildBeach / buildBus, batch 13 · baked mesh outline | 4.60 × 3.21 × 1.76 | 428 | 1 | 428 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Clothes Shop rear · iPad · 3,120 triangles</summary>

View clothes (3.55, -1.84) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The estimated main frustum included 516 shadow-caster triangles and 0 glow or transparent meshes. [Screenshot](round-34/ipad-perf-r34-clothes-rear.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClothesShop / clothesRack, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 1,376 | 1 | 1,376 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClothesShop / clothesRack, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClothesShop / clothesRack, batch 1 · baked mesh | 12.51 × 2.20 × 5.26 | 456 | 1 | 456 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClothesShop / clothesRack, batch 1 · baked mesh outline | 12.45 × 2.26 × 5.30 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 10 | clothes root · Plane | 12.00 × 9.00 × 0.00 | 2 | 1 | 2 | Already low polygon. |

</details>

<details>
<summary>Velvet Room back bar · iPad · 35,030 triangles</summary>

View mafia (8.55, 0.80) at 21:24. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. The estimated main frustum included 13,800 shadow-caster triangles and 1 glow or transparent meshes. [Screenshot](round-34/ipad-perf-r34-club-back-bar.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfNpcs, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 11,416 | 1 | 11,416 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia / mfNpcs, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 8,988 | 1 | 8,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 620 | 2 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 620 | 2 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildMafia / mfNpcs, batch 0 · Lathe | 0.10 × 0.31 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | buildMafia / mfNpcs, batch 0 · Lathe | 0.10 × 0.28 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | buildMafia / mfNpcs, batch 0 · Lathe | 0.10 × 0.34 × 0.10 | 416 | 4 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | buildMafia / mfNpcs, batch 0 · Lathe | 0.10 × 0.30 × 0.10 | 416 | 4 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | buildMafia / mfNpcs, batch 0 · Lathe | 0.10 × 0.31 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildMafia / mfNpcs, batch 0 · Lathe | 0.10 × 0.28 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Salon display · iPad · 4,432 triangles</summary>

View salon (-4.27, 1.18) at 21:24. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The estimated main frustum included 1,976 shadow-caster triangles and 0 glow or transparent meshes. [Screenshot](round-34/ipad-perf-r34-salon-display.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSalon / hsCustomer, batch 1 · baked mesh | 10.87 × 2.18 × 8.06 | 1,928 | 1 | 1,928 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildSalon / hsCustomer, batch 1 · baked mesh outline | 10.90 × 2.29 × 8.09 | 1,712 | 1 | 1,712 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildSalon / hsCustomer, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildSalon / hsCustomer, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildSalon / hsCustomer, batch 0 · baked mesh | 12.06 × 1.30 × 4.30 | 24 | 1 | 24 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 10 | salon root · Plane | 12.00 × 9.00 × 0.00 | 2 | 1 | 2 | Already low polygon. |

</details>

<details>
<summary>trail west · iPad · 113,561 triangles</summary>

View city (-184.00, -113.90) at 21:24. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. The estimated main frustum included 6,255 shadow-caster triangles and 0 glow or transparent meshes. [Screenshot](round-34/ipad-perf-r34-trail-west.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 4 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,948 | 1 | 5,948 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 5,134 | 1 | 5,134 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildCity, batch 42 · baked mesh | 98.41 × 20.52 × 52.77 | 4,070 | 1 | 4,070 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Tree Park cables · iPad · 108,084 triangles</summary>

View city (121.40, -39.62) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. The estimated main frustum included 12,128 shadow-caster triangles and 0 glow or transparent meshes. [Screenshot](round-34/ipad-perf-r34-tree-cables.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildTreePark · baked mesh outline | 48.24 × 13.64 × 25.15 | 6,054 | 1 | 6,054 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 100 | 39 (39 instanced here) | 3,900 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildCity, batch 42 · baked mesh | 26.29 × 9.05 × 78.17 | 2,886 | 1 | 2,886 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Vet lobby · iPad · 16,068 triangles</summary>

View vet (0.00, 2.40) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The estimated main frustum included 8,118 shadow-caster triangles and 0 glow or transparent meshes. [Screenshot](round-34/ipad-perf-r34-vet-lobby.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet / vetStaff, batch 0 · baked mesh | 8.58 × 2.80 × 7.45 | 6,534 | 1 | 6,534 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildVet / vetStaff, batch 0 · baked mesh outline | 8.60 × 2.87 × 7.49 | 4,944 | 1 | 4,944 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildVet / vetStaff, batch 0 · baked mesh | 17.20 × 6.40 × 8.60 | 1,004 | 1 | 1,004 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Nurse Penny / buildActors · baked mesh | 0.47 × 0.86 × 0.34 | 924 | 1 | 924 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Nurse Penny / buildActors · baked mesh outline | 0.49 × 0.88 × 0.35 | 748 | 1 | 748 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildVet / vetStaff, batch 0 · baked mesh outline | 15.29 × 4.22 × 8.09 | 540 | 1 | 540 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Nurse Penny / buildActors · baked mesh | 0.62 × 0.56 × 0.71 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Nurse Penny / buildActors · baked mesh outline | 0.68 × 0.63 × 0.77 | 324 | 1 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildVet / vetStaff, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Nurse Penny / buildActors · baked mesh | 0.30 × 0.72 × 0.24 | 96 | 1 | 96 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>beach tennis · Sideways iPhone · 41,431 triangles</summary>

View beach (-16.50, 35.90) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. The estimated main frustum included 14,550 shadow-caster triangles and 2 glow or transparent meshes. [Screenshot](round-34/iphone-perf-r34-beach-tennis.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach / buildBus, batch 4 · baked mesh outline | 170.07 × 46.20 × 473.00 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach / buildBus, batch 4 · baked mesh | 169.16 × 45.30 × 471.22 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach / buildBus, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 5,276 | 1 | 5,276 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildBeach / buildBus, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 5,256 | 1 | 5,256 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | buildBeach / buildBus, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 3,436 | 1 | 3,436 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 6 | buildBeach / buildBus, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 3,302 | 1 | 3,302 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 7 | buildBeach / buildBus, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 2,880 | 1 | 2,880 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 8 | buildBeach / buildBus, batch 0 · baked mesh outline | 29.30 × 6.27 × 23.21 | 2,792 | 1 | 2,792 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 9 | buildBeach / buildBus, batch 0 · baked mesh outline | 43.11 × 4.96 × 23.46 | 1,284 | 1 | 1,284 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBeach / buildBus, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Clothes Shop exit · Sideways iPhone · 3,144 triangles</summary>

View clothes (0.13, 3.55) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The estimated main frustum included 528 shadow-caster triangles and 0 glow or transparent meshes. [Screenshot](round-34/iphone-perf-r34-clothes-exit.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClothesShop / clothesRack, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 1,376 | 1 | 1,376 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClothesShop / clothesRack, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClothesShop / clothesRack, batch 1 · baked mesh | 12.51 × 2.20 × 5.26 | 456 | 1 | 456 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClothesShop / clothesRack, batch 1 · baked mesh outline | 12.45 × 2.26 × 5.30 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Velvet Room round table · Sideways iPhone · 49,178 triangles</summary>

View mafia (0.01, 2.27) at 21:24. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. The estimated main frustum included 11,668 shadow-caster triangles and 11 glow or transparent meshes. [Screenshot](round-34/iphone-perf-r34-club-round-table.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfNpcs, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 11,416 | 1 | 11,416 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia / mfNpcs, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 8,988 | 1 | 8,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMafia / mfNpcs, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | 2,048 | 1 | 2,048 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildMafia / mfNpcs, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | buildMafia / mfNpcs, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | buildMafia / mfNpcs, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | 432 | 1 | 432 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildMafia / mfNpcs, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 5 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | buildMafia / mfNpcs, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 5 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | buildMafia / mfNpcs, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 5 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildMafia / mfNpcs, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 5 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Library entry · Sideways iPhone · 25,336 triangles</summary>

View library (0.03, 3.52) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The estimated main frustum included 13,012 shadow-caster triangles and 0 glow or transparent meshes. [Screenshot](round-34/iphone-perf-r34-library-entry.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildLibrary / bookcase, batch 1 · baked mesh | 11.95 × 2.22 × 8.25 | 11,212 | 1 | 11,212 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildLibrary / bookcase, batch 1 · baked mesh outline | 12.01 × 2.27 × 8.29 | 10,700 | 1 | 10,700 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | Ms. Page / buildActors · baked mesh | 0.62 × 0.73 × 0.55 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildLibrary / bookcase scene group · baked mesh | 0.62 × 0.73 × 0.54 | 408 | 1 | 408 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildLibrary / bookcase scene group · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 2 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Ms. Page / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 2 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildLibrary / bookcase, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildLibrary / bookcase scene group · baked mesh | 0.62 × 0.51 × 0.54 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildLibrary / bookcase, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildLibrary / bookcase, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Salon counter · Sideways iPhone · 5,266 triangles</summary>

View salon (0.00, 2.80) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The estimated main frustum included 2,640 shadow-caster triangles and 0 glow or transparent meshes. [Screenshot](round-34/iphone-perf-r34-salon-counter.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSalon / hsCustomer, batch 1 · baked mesh | 10.87 × 2.18 × 8.06 | 1,928 | 1 | 1,928 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildSalon / hsCustomer, batch 1 · baked mesh outline | 10.90 × 2.29 × 8.09 | 1,712 | 1 | 1,712 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildSalon / hsCustomer, batch 1 · baked mesh | 5.79 × 0.09 × 0.09 | 640 | 1 | 640 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildSalon / hsCustomer, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildSalon / hsCustomer, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildSalon / hsCustomer, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildSalon / hsCustomer, batch 0 · baked mesh | 12.06 × 1.30 × 4.30 | 24 | 1 | 24 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>stables yard · Sideways iPhone · 141,973 triangles</summary>

View city (-112.03, -107.41) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. The estimated main frustum included 28,350 shadow-caster triangles and 0 glow or transparent meshes. [Screenshot](round-34/iphone-perf-r34-stables-yard.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,948 | 1 | 5,948 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 100 | 39 (39 instanced here) | 3,900 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildCity, batch 42 · baked mesh | 96.00 × 9.68 × 57.98 | 3,664 | 1 | 3,664 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Tree Park entrance · Sideways iPhone · 118,289 triangles</summary>

View city (96.30, -36.95) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. The estimated main frustum included 12,950 shadow-caster triangles and 0 glow or transparent meshes. [Screenshot](round-34/iphone-perf-r34-tree-entrance.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildTreePark · baked mesh outline | 48.24 × 13.64 × 25.15 | 6,054 | 1 | 6,054 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildCity, batch 42 · baked mesh | 97.15 × 9.32 × 84.58 | 5,438 | 1 | 5,438 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 100 | 39 (39 instanced here) | 3,900 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |

</details>

<details>
<summary>Vet upper small · Sideways iPhone · 18,670 triangles</summary>

View vet (-1.50, 40.52) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The estimated main frustum included 10,512 shadow-caster triangles and 0 glow or transparent meshes. [Screenshot](round-34/iphone-perf-r34-vet-upper-small.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet / vetStaff, batch 0 · baked mesh | 9.45 × 2.88 × 7.78 | 4,472 | 1 | 4,472 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildVet / vetStaff, batch 0 · baked mesh outline | 9.49 × 2.90 × 7.80 | 2,744 | 1 | 2,744 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | Vet nurse Leo / buildActors · baked mesh | 0.44 × 0.53 × 0.32 | 1,580 | 1 | 1,580 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Vet nurse Leo / buildActors · baked mesh | 0.66 × 0.63 × 0.60 | 1,276 | 1 | 1,276 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Vet nurse Leo / buildActors · baked mesh outline | 0.72 × 0.69 × 0.65 | 1,180 | 1 | 1,180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildVet / vetStaff, batch 0 · baked mesh | 17.20 × 6.54 × 8.60 | 956 | 1 | 956 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Dr. Rūta / buildActors · baked mesh | 0.47 × 0.86 × 0.34 | 924 | 1 | 924 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Dr. Rūta / buildActors · baked mesh | 0.62 × 0.73 × 0.55 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Dr. Rūta / buildActors · baked mesh outline | 0.49 × 0.88 × 0.35 | 748 | 1 | 748 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Vet nurse Leo / buildActors · baked mesh outline | 0.38 × 0.40 × 0.19 | 712 | 1 | 712 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>
