# Hunt finds handled (Codex rounds on `claude/hunt-codex`)

Grade: 1 small, 2 clear, 3 broken. Fixed on `claude/hunt-fixes`.

## Round 1 (handled 5 Dec, stamp 2026120501)
| ID | Real? | Grade | Done |
| --- | --- | ---: | --- |
| C01 dance music 404 | yes: the 6 dance mp3s were deleted with the club music in d2002e7 | 3 | FIXED: files back in `music/` and `dance-test/music/` |
| C04 Friends roster "In town" in club/salon/vet | yes: `PLACE_OF` had no mafia/salon/vet | 2 | FIXED: 3 labels added |
| B05 "Practice with Dance Buddy" opens solo | yes: no Buddy in the game since 4 Dec | 2 | FIXED: button says "Practice (just me or my pet)" |
| A01-A05 lag (town, farm, Pet Shop, Flower Shop, club) | yes (counts) | 2 | NOT FIXED: owner's job 2 "lag + light" in HANDOFF, needs its own plan |
| A06 dart geometry not freed | yes | 1 | not fixed (grade 1) |
| B01 shop Close scrolls away on phone | yes | 1 | not fixed (grade 1; HANDOFF N10 same kind, left for later) |
| B02 shelf seam lines | not checked | 1 | not fixed (grade 1) |
| B03 big note on sideways phone | not checked | 1 | not fixed (grade 1) |
| B04 darts: no total, no exit hint | yes | 2 | NOT FIXED: darts plan waits for the owner's OK (HANDOFF job 3) |
| C02 Mafia table square collider | yes | 2 | NOT FIXED: HANDOFF "left for later" (Codex 12) |
| C03 off-board dart lands on north wall | yes | 1 | not fixed (grade 1, darts plan) |

## Round 2 (handled 5 Dec, stamp 2026120502)
Round 1 rechecks by Codex: C01, C04, B05 all fixed.
| ID | Real? | Grade | Done |
| --- | --- | ---: | --- |
| C01 paid furniture lost on reload while placing | yes: `ACT.cbuy`/`ACT.cplace` keep the item only in `DECO.placing`, the save had the coins taken | 3 | FIXED: `saveJSON` saves a home placing item into My stuff (also covers "place from My stuff" and "move") |
| C02 Vet: treating one booked pet clears the whole booking | yes: `vetCure` set `S.vet.bk=null` | 2 | FIXED: cured pets leave `bk.ids`; the booking stays while a booked pet is still sick |
| C03 lesson says "jump now" while the horse stands still | yes: `farmJump` needs speed 1+ | 2 | FIXED: standing still near the jump says "Ride at it, then jump!" |
| C04 Chef Blaze's chat points to the hidden notepad | yes (notepad removed 27 Nov) | 1 | FIXED (one line): "The flat number stays here in this chat" |
| B02 message card covers the Tree Park guide | yes: `keepClear` did not know `#obGuide` | 2 | FIXED: guide added to the keep-clear list, the message moves when the guide appears |
| B01 Salon card covers the customer on a sideways phone | yes | 2 | NOT FIXED: needs a new layout (design choice), not a small fix |
| A01 Salon dye leaks geometry | yes (counts) | 2 | NOT FIXED: owner's job 2 "lag + light" |
| A02 homework paper geometry not freed | yes (counts) | 1 | not fixed (grade 1, lag job) |
| A03 Tree Park one big batch | yes | 1 | not fixed (lag job) |
| B03 school result cut on sideways phone | likely | 1 | not fixed (grade 1) |
| B04 zip-line post in the finish view | yes | 1 | not fixed (grade 1) |
| B05 "Buy & place it" away from home | yes | 1 | not fixed (grade 1; the toast explains) |

## Round 3 (handled 5 Dec, stamp 2026120503)
Round 2 rechecks by Codex: C01, C02, C03, C04, B02 all fixed.
| ID | Real? | Grade | Done |
| --- | --- | ---: | --- |
| C02 Photo: Sit drops a client under the auto frame, 3 stars | yes: `ptCamGo` frames the group standing, Sit lowers the root .45 m | 2 | FIXED: `ptRefit` after a pose change re-runs the camera step only when someone no longer fits |
| B02 Photo: name badges printed in the photo | yes: labels hidden after `offShot`, not before | 2 | FIXED: badges hidden before the shot |
| C01 Pet told "Stay here" inside the house gets no bowl/toy help | yes, but by design: only "Go home" (yard) counts as "At home", My pets says "Waits where you left it" | 2 | NOT FIXED: care rule change, needs the owner's OK |
| B01 Dress up card covers the pet's head on a sideways phone | yes | 2 | NOT FIXED: needs a new layout/camera (design choice) |
| A01 hat swap rebuilds the pet, geometry grows | yes (counts) | 2 | NOT FIXED: owner's job 2 "lag + light" |
| A02 guest lamp toggle rebuilds furniture | yes (counts) | 2 | NOT FIXED: lag job |
| A03/A04 photo view and bus cabin submit 300-600k triangles | yes | 2 | NOT FIXED: lag job (town batches) |
| A05 photo client label textures not freed | likely | 1 | not fixed (grade 1, lag job) |
| B03 bus travel card sunny while it snows | yes | 1 | not fixed (grade 1) |

## Round 4 (handled 5 Dec, stamp 2026120504)
Round 3 rechecks by Codex: C02, B02 both fixed.
| ID | Real? | Grade | Done |
| --- | --- | ---: | --- |
| B01 Café board prices differ from checkout | yes: `buildCafe` board had old fixed numbers; same on the Bakery, Ice Cream and Pizzeria boards | 2 | FIXED: all four boards read the price from `FOODS` (`fpr`) |
| C01 guest can say "I'll come!" to a party the host called off | yes: `hpAnswer` never re-checked the host's party | 2 | FIXED: `hpLive` check; the open card closes when the party is gone, a late tap says "That party was called off" |
| C06 the arrow keeps pointing to a party that ended or was called off | yes: `hpNav` route never cleared | 2 | FIXED: the party arrow remembers the party id and clears when the host's party ends or changes |
| C02 Map route from the back beds of garden level 2 goes through the side fence | yes: `laneOut` used the old z -24.6 yard edge | 2 | FIXED: uses the lot's real yard levels (`yardBack`), new bed aisles to the gate path. Pet-yard back corner (level 2+) still goes straight to the stepping stones: not checked |
| C04 Job app shows nothing for a Photographer booking | yes: `jobPhone` had no photo branch, no badge | 2 | FIXED: today's count, the booking card, Tips; Job badge when a booking is open |
| C05 winter daily quest "Cook pumpkin soup" with no way to get a pumpkin | yes: `questCandidates` took every recipe | 2 | FIXED: only recipes whose food a shop sells or this season grows |
| C07 Little Chef step ticked by any recipe | yes: step listened to `cook` | 1 | FIXED (one word): listens to `cook:sandwich` |
| B02 mailbox says "disco floor and ball" with only a floor | yes | 1 | FIXED (copy): "You have a disco floor: a dance party!", tip line too |
| C03 Market buys eggs/milk after closing | yes | 1 | not fixed (grade 1) |
| A01 garden badge textures not freed | yes (counts) | 1 | not fixed (grade 1, lag job) |
| A02 full Map still draws the whole town behind it | yes | 2 | NOT FIXED: owner's job 2 "lag + light" |

## Round 5 (handled 5 Dec, stamp 2026120505)
Round 4 rechecks by Codex: B01, C01, C06, C02, C04, C05, C07, B02 all fixed.
| ID | Real? | Grade | Done |
| --- | --- | ---: | --- |
| C01 license unreachable with one pet (Settings shows My pets only with 2+ pets) | yes: `openSettings` gate `S.pets.length>1`; the license strip lives in My pets | 2 | FIXED: Settings shows 🐾 My pets with any pet |
| C03 beach timetable promises a bus home every morning 8:00-9:30 | yes: `busSess` runs the morning bus only on days with no trip | 2 | FIXED (text): card and beach board say "on a day with no trip" |
| C02 school tap on a listening child warns a goofing child ~100 px away | yes: `tcTap` always preferred a goofing child within 1.2 x radius | 2 | FIXED: a tap right on a child (within half the radius, clearly nearer than the goofer) picks that child |
| C04 Pet Show scores a different paw spot than the one drawn (slow frames) | yes: `ACT.pstap` re-read the clock (`psPos`) at tap time | 2 | FIXED: the tap scores the drawn spot (`C.vis`) |
| B01 two wall cupboards accepted at the same spot | yes: `decoUpdate` checked hanging things only against the wall | 2 | FIXED: hanging things can't overlap another hanging thing at the same height (one above another is fine) |
| B03 bear lock omits the healthy weeks | yes: `bigLock` text (level 2 text was also wrong) | 1 | FIXED (copy): level 2 and 3 texts list wins and healthy weeks as `LIC_NEED` |
| B02 repeated wrong marks on one homework answer each count | yes, by design as written | 1 | not fixed (grade 1) |
| A01 school students and planes not freed | yes (counts) | 2 | NOT FIXED: owner's job 2 "lag + light" |
| A02 designer Move/Cancel grows geometry | yes (counts) | 2 | NOT FIXED: lag job |
| A03 Pet Show rivals not freed | yes (counts) | 2 | NOT FIXED: lag job |

## Round 6 (handled 5 Dec, stamp 2026120506)
Round 5 rechecks by Codex: not valid. Codex tested 97a2163 (the lock commit, before the round 5 fixes landed in 3a527cd), so C01-C04, B01, B03 still showed. Re-check them in round 7.
| ID | Real? | Grade | Done |
| --- | --- | ---: | --- |
| C01 sale timer replaces another card (colour picker, Settings) with My stuff | yes: `sellTap` timeout re-drew the catalog when any card was open | 2 | FIXED: the timer re-draws only while the Home shop card is showing |
| C02 Friends list jumps to the top when a friend moves | yes: `mpUI` re-renders the phone screen, scroll lost | 2 | FIXED: `mpUI` keeps the phone screen's scroll |
| C03 vet booking expires mid-exam, "missed" toast, still charged | yes: `vetTick` expired the booking while `VX` ran | 2 | FIXED: no expiry while an exam is running; `vetCure` clears it after |
| B01 salon "Cut shorter" on a bob changes nothing you can see | yes: `hairFor` bob ignored length | 2 | FIXED: short bob has shorter sides, long bob gets the long back pieces |
| B02 dark mode: locked gift name almost invisible on cream | yes: card kept the dark-mode light text | 1 | FIXED (one CSS value): dark text on the locked gift card |
| B03 Ieva's first greeting says "Pick a horse" after closing | yes: delayed first line skipped `farmOpen` | 1 | FIXED (text): after hours she gives the opening hours |
| B04 "Slow down" toast hidden behind the phone | yes | 1 | not fixed (grade 1, needs an inline status design) |
| A01 home shop thumbnails keep geometries | yes (counts) | 2 | NOT FIXED: owner's job 2 "lag + light" |
| A02 stable road facing town submits ~870k triangles | yes | 2 | NOT FIXED: lag job |
| A03 first horse-return path 41-47 ms | yes | 1 | not fixed (grade 1, lag job) |

## Round 7 (handled 5 Dec, stamp 2026120507)
Round 5 and 6 rechecks by Codex (on 5dd9082): all fixed except round 6 B02 (the name button `.mpl` kept `color:var(--ink)`).
| ID | Real? | Grade | Done |
| --- | --- | ---: | --- |
| R6 B02 dark-mode locked gift name still light on cream | yes: `.mpl` sets its own colour | 1 | FIXED (CSS): the name button on a locked card uses the dark text too |
| C01 two players sit on the same Velvet Room seat | yes: `mfSeatTaken` checked regulars only | 2 | FIXED: a friend sitting there (presence `st`, same room, within 0.3 m) takes the seat; label "Taken by <name>" |
| B02 Calendar on 31 Dec drops Santa and the fireworks line | yes: `calHolidayLine` used else-if | 2 | FIXED: the New Year (or school party) line comes first, the month's holiday line stays |
| C02 darts button says "Throw 2" while a dart flies, press ignored | yes: label checked the count before the flight | 1 | FIXED (label order): shows "🎯 …" while a dart flies |
| B01 bar purchase toast covers part of the Gelato row on a sideways iPhone | yes | 1 | not fixed (grade 1, toast placement is shared UI) |
| B03 open Calendar keeps the sun after snow starts | yes | 1 | not fixed (grade 1; reopening refreshes) |
| B04 you can walk through Santa | yes | 1 | not fixed (grade 1; Christmas tree/lights are owner's job 4g) |
| B05 friends see a zip-line rider upright, no handle | yes | 1 | not fixed (grade 1, needs a new presence field) |
| C03 pizza timer runs while you look up the flat number | yes (~6 s of 75) | 1 | not fixed (grade 1) |
| A01 Christmas scenery ~20k triangles at Flower Corner | yes (counts) | 1 | NOT FIXED: owner's job 2 "lag + light" |
| A02 VIP pizza name-tag textures not freed | yes (counts) | 1 | NOT FIXED: lag job |

## Round 8 (handled 5 Dec, stamp 2026120508)
Round 7 rechecks by Codex (on 4b49b80): all four fixed (club seat, 31 Dec Calendar, darts label, dark-mode gift name).
| ID | Real? | Grade | Done |
| --- | --- | ---: | --- |
| C01 Mafia table at night, no seat: broken panel, TypeError | yes: `mfUiDraw` night hint read `me.r` with no seat | 2 | FIXED: someone without a seat gets "A game is on. You can watch…" |
| C07 Mafia panel for a watcher: no close, covers the hallway button | yes: no action button for someone without a seat | 2 | FIXED: "👀 Close" button for a watcher during a game |
| C02 Clothes Shop sells a colour you own again | yes: `ACT.clobuy` had no owned check | 2 | FIXED: "✔ You have it" (no buy) on an owned colour; the buy refuses it too |
| C03 host at the home mirror puts the guest outside | yes: `visTick` counted loc `studio` as away | 2 | FIXED: host in the studio after being home counts as home |
| C04 party arrow stays after the host goes offline | yes: `hpTick` cleared only with the host online | 2 | FIXED: host gone = arrow cleared, toast "The party is off" |
| C05 two disco floors: only the first in the save offers Dance! | yes: `dnFloor` took the first | 2 | FIXED: the floor on your storey first (home and visit) |
| C06 guest sits on the host's occupied sofa | yes: no taken check in homes | 1→2 (same as round 7 C01: both vanish) | FIXED: `homeSeatBy` checks friends sitting there (host and guests), "Taken by <name>" |
| B01 Just me dance shows a second lane | yes | 1 | not fixed (grade 1, layout) |
| A01 mirror preview geometries not freed | yes (counts) | 2 | NOT FIXED: owner's job 2 "lag + light" |
| A02 temporary dancer geometry not freed | yes (counts) | 1 | NOT FIXED: lag job |

## Round 9 (handled 5 Dec, stamp 2026120509)
Round 8 rechecks by Codex (on a3638d8): all seven fixed (Mafia watcher, Close, owned colour, mirror visit, party arrow, disco storey, home seat).
| ID | Real? | Grade | Done |
| --- | --- | ---: | --- |
| C01 reload during Move drops a placed client piece | yes: `saveJSON` saved the client room without the piece held in Move | 2 | FIXED: the held piece is saved where it stood (`_from`), active room |
| C02 dog from the front yard never reaches the agility course | yes: `gearStep` ended when YOU were 16 m from the pet, also while it walked over | 2 | FIXED: the 16 m check is you to the gear |
| C03 New in! at the Flower Shop gives no quest credit or XP | yes: `ACT.nbuy` had no flower credit | 2 | FIXED: same `flower` quest event and 1 garden XP as the shelves |
| C04 fern, bonsai, lavender don't count for Flower house | yes: `FLOWER_TYPES` missed them | 2 | FIXED: all Flower Shop plants count (and give garden XP) |
| C05 open timetable still says the bus is here after it left | yes | 2 | FIXED: the open card's top line follows the bus (`busHere`, 4 times a second) |
| B01 painted board says 20 coins on your first (free) ride | yes | 1 | not fixed (grade 1) |
| B02 pet card shows steak/tennis but uses fish/yarn | yes | 1 | not fixed (grade 1) |
| B03 Friends Lane hedge bright green in winter | yes | 1 | not fixed (grade 1, winter looks) |
| A01 selection marker geometry not freed | yes (counts) | 1 | NOT FIXED: owner's job 2 "lag + light" |
| A02 client reviewer meshes not freed | yes (counts) | 1 | NOT FIXED: lag job |

## Round 10 (handled 5 Dec, stamp 2026120510)
Round 9 rechecks by Codex (on 17638f5): C01-C04 fixed; C05 partly (headline follows the bus, the Today row did not).
| ID | Real? | Grade | Done |
| --- | --- | ---: | --- |
| r9 C05 open timetable's Today row stays as before the bus left | yes: only the headline was refreshed | 2 | FIXED: the rows refresh too (`busTabRows`, same 4-times-a-second tick) |
| C01 reload on the photo result card: booking stuck, no new photo jobs | yes: the booking stayed in `done` state with nobody to end it | 3 | FIXED: `ptTick` ends a `done` booking that has no shoot on (as with Bye); old saves recover the same way |
| C02 vet slot list left open: the tapped time books the next slot | yes: the button carried a list index, the list moved on | 2 | FIXED: the button carries day and hour; a time that has gone says so and redraws the list |
| C05 open Messages list does not show a new message | yes: `addMsg` redrew only an open chat | 2 | FIXED: an open chat list redraws, keeps its scroll |
| B01 riding guide covers the school message | yes: the message did not keep clear of `#lessonGuide` | 2 | FIXED: `#lessonGuide` in `keepClear` (like the Tree Park guide) |
| C03 reload during homework restarts the lesson | yes | 1 (nothing lost but time; pay still comes) | not fixed (needs a new saved checkpoint) |
| C04 after the riding licence the paddock horse has Ride, no Feed | yes | 1 (hand-feeding is a little extra; one action per horse) | not fixed (design: one button per horse) |
| C06 reload mid-haircut brings a new client | yes | 1 | not fixed (grade 1) |
| B02 dance audio delay number dark on dark | yes: hard-coded dark text | 1 (unreadable) | FIXED: the number takes the row's text colour (one-word change) |
| A01 scold sprite textures not freed | yes (counts) | 1 | NOT FIXED: owner's job 2 "lag + light" |
| A02 salon wish portrait geometry not freed | yes (counts) | 1 | NOT FIXED: lag job |

## Round 11 (handled 5 Dec, stamp 2026120511)
Round 10 rechecks by Codex (on 6ce83dc): C01, C02, C05, B01, B02 and round 9 C05 all fixed.
| ID | Real? | Grade | Done |
| --- | --- | ---: | --- |
| C01 a wardrobe in the new stair opening after buying the second floor | yes: `ACT.bighouse` kept pieces standing on the new landing | 3 | FIXED: on the first floor purchase, ground-floor pieces on the landing go to 📦 My stuff (the toast says how many) |
| C02 first reload after the upgrade shifts furniture, sends pieces to My stuff | yes: a new big house had no `shrunk` flag, so the old-save shrink ran on it | 3 | FIXED: a bought big house is marked current (`shrunk`, `shrinkTold`); old big-house saves still shrink once (N34 PASS) |
| C03 Quest card stays on yesterday after midnight; old signup vanishes | yes: `qNewDay` did not redraw an open card; `ACT.qsign` took any key | 2 | FIXED: an open Quest card redraws on the new day; a signup for a quest not in today's list just redraws |
| C04 auto update reloads while on the swing | yes: `updCalm` did not check `P.ride` | 2 | FIXED: the update waits until you get off |
| B01 sideways iPhone: Shop offscreen with a piece selected | yes: 7 buttons in one column, 428 px | 2 | FIXED: short sideways screens show the bar in two columns (measured: all 7 between y 176 and 376 of 390; iPad/PC unchanged) |
| C05 school Fun Facts counts for Bookworm (library quest) | yes | 1 | not fixed (grade 1) |
| B02 two overlapping rugs flicker | yes | 1 (looks only, only when rugs overlap) | not fixed (grade 1) |
| A01 litter geometry/sparkles not freed | yes (counts) | 2 | NOT FIXED: owner's job 2 "lag + light" |
| A02 sold/moved furniture geometry not freed | yes (counts) | 1 | NOT FIXED: lag job |
| A03 old decorate grid not freed on a new floor | yes (counts) | 1 | NOT FIXED: lag job |

## Rounds 12-15 (handled 5 Dec 15:xx, stamp 2026120513)
Round 11 C01 (wardrobe on the new stairs) came back in rounds 14-15: the full check had taken the fix out (kit N12 "the upgrade moves nothing": the old test also used the doorways' rule, so a lamp by the garden door moved).
| ID | Real? | Grade | Done |
| --- | --- | ---: | --- |
| r11 C01 wardrobe blocks the new stairs | yes | 3 | FIXED again: only a piece on the stairs' landing goes to My stuff; N12's bed, sofa and lamp stay put (probe) |
| r12 C01 reload on the first free ride costs the free ticket | yes: `busGo` used it up at departure | 2 | FIXED: used up on arrival (`busArrive`) |
| r12 C02 guest lands at Flower Corner when the host goes offline | yes: `laneHostDoor` lost the host's slot | 2 | FIXED: the host's door is remembered on entering (`VIS.door`) |
| r12 B01 open shop card keeps the old open/closed note | yes | 2 | NEXT PASS |
| r12 B02 other players see a pet that waits outside in the shop | yes | 2 | NEXT PASS (multiplayer: max effort) |
| r12 A01 crop change rebuilds the house shell without freeing it | yes (counts) | 2 | NEXT PASS (lag) |
| r12 B03-B06, A02 | yes | 1 | not fixed (grade 1) |
| r13 C01 Mafia: tapping a head does nothing on touch | yes: the tap lands on `#touch`, the code only took `#c` | 2 | FIXED |
| r13 C02 Mafia: 🙅 Skip ignored by the host | yes: the host took only seat keys | 2 | FIXED: 'skip' counts as an answer |
| r13 C03 Mafia: the Doctor cannot pick themself | yes: no tag for your own seat | 2 | FIXED: a 🛡️ button for the Doctor at night |
| r13 C04 song previews play with Sound off | yes | 2 | FIXED: a toast says sound is off |
| r13 C05 no way out of the photo viewfinder | yes | 2 | FIXED: ✖ Later button (and Escape): the clients wait, the booking stays |
| r13 B01 Photos chat loses older pictures after four | yes (only 4 kept, by design to keep the save small) | 2 | NEXT PASS (save size choice) |
| r13 A01 dance floor dim tile materials not freed | yes | 1 | FIXED (one line, lag cleanup) |
| r13 A02 Tree Park view of town ~918k triangles | yes | 2 | NEXT PASS (lag job: town batches by sector) |
| r13 C06, B02, B03 | yes | 1 | not fixed (grade 1) |
| r14 C01 Take me home while riding: stuck | yes | 2 | FIXED: off the horse first (`farmOff`) |
| r14 C02 horse walks home through houses from east of Tree Park | yes | 2 | NEXT PASS |
| r14 C03 steady rain ignores the Sound switch | yes: only a change in rain reached `wxSound` | 2 | FIXED |
| r14 C04 job tips on the title do nothing | yes | 2 | FIXED: they say "Press Play first" |
| r14 C05 horse stuck when its rider disconnects | yes | 2 | NEXT PASS (multiplayer) |
| r14 C06, B01-B05, A01 | yes | 1 | not fixed (grade 1) |
| r15 C01 duet cut short before a note pays 15 coins and a round | yes | 2 | FIXED: no pay, no round when nobody scored |
| r15 A01 Duck Dock view of town ~914k triangles | yes | 2 | NEXT PASS (lag job, same as r13 A02) |
| r15 B01, C02-C04 | yes | 1 | not fixed (grade 1) |

## Round 16 (handled 5 Dec 16:xx, stamp 2026120514)
Rechecks: 12 of 13 pass. 13 C01 (Mafia head tap) picked the next seat: fixed again below.
| ID | Real? | Grade | Done |
| --- | --- | ---: | --- |
| r13 C01 again: Mafia head tap picks the next seat | yes: `mfTapScene` measured to the name tag + 40 px, but tags are held under the top pill | 2 | FIXED: measures to the seated person (head to seat, projected) |
| r16 C01 guest's Play reaches another pet after the owner's pets change | yes: only the place in the list was sent | 2 | FIXED: the pet's name goes too; older friends still send the place |
| r16 C02 vet check-up stops when you walk to the bear's side | yes: `vetStep` kept you within 7 m of Room 1 | 2 | FIXED: anywhere on the upper floor; a toast says why when you leave |
| r16 A01 Nurse Penny drawn from upstairs (2.7k tris, 15 draws) | yes | 1 | FIXED (lag): staff on another floor are hidden (`floorVis`) |
| r16 C03 classes after hours | yes | 1 | not fixed (grade 1, rule choice) |
| r16 B01-B03 | yes | 1 | not fixed (grade 1) |

## Round 17 (handled 5 Dec 17:xx, stamp 2026120515)
Rechecks: r13 C01, r16 C01 (distinct names), r16 C02, r16 A01 all pass.
| ID | Real? | Grade | Done |
| --- | --- | ---: | --- |
| r17 C01 Pet Show picker left open past 20:00 / into Sunday still starts a show and pays | yes: `ACT.psgo` never checked the hours again | 2 | FIXED: picking checks hours, today's result and sickness again; if not ok, the normal Pet Show message shows |
| r17 C02 two pets with the same name: a guest's Pet/Play reaches the wrong one | yes: the owner matched by name only | 2 | FIXED: the guest also sends the pet's kind and colour; older friends work as before |
| r17 A01 three ripe kale beds ~33.7k triangles | yes | 2 | FIXED (lag): fewer segments on kale leaves, one ripe bed 16,864 -> 13,312 triangles (tools/hunt/LAG.md) |
| r17 B01 stale guest pet card says success | yes | 1 | not fixed (grade 1) |
| r17 A02, A03, B02, B03 | yes | 1 | not fixed (grade 1) |

## Round 18 (handled 5 Dec 18:xx, stamp 2026120516)
Rechecks: r17 C01 and A01 pass; r17 C02 passes for different kinds, not for two same-coat dogs (C01 below).
| ID | Real? | Grade | Done |
| --- | --- | ---: | --- |
| r18 C01 two same-name, same-coat dogs: a guest's Pet/Play reaches the other one | yes: name + kind + colour can't tell them apart | 2 | FIXED: the owner sends each walking pet's own id (`st.pti`); the guest sends it back; the owner matches by id (a pet that is gone gets nothing). Older friends: as before |
| r18 C02 open Job card doesn't follow a new class or the pizza clock | yes: the card was drawn once | 2 | FIXED: `jobPhoneLive` redraws only the card's body every half second when it changed (scroll stays) |
| r18 A01 furniture preview: 6 geometries + 6 materials kept per Cancel | yes: `scene.remove` only | 2 | FIXED: `decoGhostOff` frees the preview's geometries, its cloned materials and the footprint |
| r18 A02 the 3D scene drawn under the opaque bus picture (~539k tris) | yes | 1 | FIXED (lag): no 3D draw while the picture fully covers the screen (0.32 s to the arrival); drawing starts again before it fades |
| r18 B01 two ceiling lamps at one spot | yes | 1 | not fixed (grade 1) |
| r18 B02 guest stays seated when the host puts the sofa away | yes | 1 | not fixed (grade 1) |
| r18 B03 lamb walks through the combine | yes | 1 | not fixed (grade 1) |

## Rounds 19-21 (handled 5 Dec 23:xx Vilnius, stamp 2026120517)
Rechecks (round 20): r18 C01, C02, A01 pass; r18 A02 partly (drawing came back during the opaque hold after arrival) -> fixed below.
| ID | Real? | Grade | Done |
| --- | --- | ---: | --- |
| r19 C01 two players can sit on the same café/library/ice cream/bakery chair | yes: `seatAt` and the café `seat` never asked who sits there | 2 | FIXED: a friend sitting there takes the chair ("Taken by …", like home seats and the club; `pubSeatBy`) |
| r21 C01 players in different apartment buildings see each other on the same floor; Friends → Go keeps your building | yes: all buildings share the room ids apt1-3, the building was not sent | 2 | FIXED: presence sends the building (`ab`); a friend in another building is not drawn; Go takes you into the friend's building (older friends: as before) |
| r21 A01 a friend's old body (60 shapes, name tag picture) kept after each outfit change | yes: `mpDropAv` only removed it | 2 | FIXED: `mpFreeAv` frees the old shapes and the tag/bubble pictures (5 rebuilds: 571 geometries, 28 textures each time) |
| r18 A02 rest: 3D drawn during the opaque hold after arrival | yes | 1 | FIXED (lag): drawing starts with the fade |
| r19 C03 the flat sand patch blocks walking | yes: collider always on | 1 | FIXED: solid only once a sand stage is built |
| r21 lag: Flower Shop stands ~67k of 71k triangles | yes | 2 | FIXED (lag): leaf balls 10x8 -> 8x6, blossoms 8x6 -> 6x5 segments: 71,342 -> 48,834 triangles (tools/hunt/LAG.md) |
| r20 C01 tapping bare Mafia table felt casts a vote | yes | 2 | MAIN CHAT (Mafia rework, claude/mafia-v3): not fixed here |
| r21 C02 one tap on the Mafia stop icon ends the match, no confirm | yes | 2 | MAIN CHAT (Mafia rework) |
| r20 B02 watcher sees the darts player sitting in midair | yes | 1 | MAIN CHAT (darts rebuild, claude/darts2) |
| r19 C02 two library shelves near the entrance can't be read | to check | 1 | not fixed (grade 1), next pass |
| r19 B01 toy train cars overlap on bends, r19 B02 Hard obby flag at eye height | yes | 1 | not fixed (grade 1) |
| r19 A01 Library 21.9k triangles facing the exit, r20 A01 farm ~25k triangles off-screen | yes | 1 | lag candidates, next passes |
| r20 B01 teacher floats for watchers, B03 wrong horse coat for watchers, B04 vet dog on floor for watchers, B05 pizza box missing for watchers | yes (watcher view) | 1 | not fixed (grade 1), next passes: B03 first (`farmPeer` keeps `a.fh`) |
| r21 B01 swing/slide riders stand still for watchers, B02 salon customer invisible for watchers, B03 floating on apartment stairs for watchers | yes (watcher view) | 1 | not fixed (grade 1), next passes |

## Round 22 (handled 6 Dec 00:xx Vilnius, stamp 2026120601)
Rechecks: r19 C01, r21 C01, r21 A01 pass; Flower Shop stands look the same; r18 A02 arrival hold passes (fade edges still draw, grade 1); r19 C03 partly (0.31 m block at the centre) -> fixed below.
| ID | Real? | Grade | Done |
| --- | --- | ---: | --- |
| r22 C03 Friends Go in the Pet Shop lands on floor 1 when the friend is upstairs | yes: `warpTo` never used the friend's height (`a.tcy`) | 2 | FIXED: in the Pet Shop you land on the friend's floor, on a spot of that floor (`psSupport`), else at the friend's spot |
| r22 A01 claw machine: opened capsule and won capsule shapes kept after Done | yes: `clawTidy` only removed them | 2 | FIXED: `clawTidy` frees their shapes (`mpFreeAv`; colours are shared) |
| r19 C03 rest: flat sand patch still blocks 0.31 m at its centre | yes: radius .01 + body radius | 1 | FIXED: radius -1 at stage 0 (never pushes) |
| r22 B02 second-floor card promises "nothing moves" but stair-spot furniture goes to My stuff | yes: wrong words | 1 | FIXED (text): "anything standing where the stairs go is put in My stuff" |
| r22 lag: capybara 34 spheres of 30x22 segments (42,840 tris per capybara) | yes | 2 | FIXED (lag): 22x16 segments, 22,440 tris per capybara (-20.4k; tools/hunt/LAG.md) |
| r22 C04 tied Mafia night picks favour the earlier seat, no explanation | yes | 1 | MAIN CHAT (Mafia rework, claude/mafia-v3) |
| r22 C01 claw Play button on at the daily cap (no coins taken, toast says empty) | yes | 1 | not fixed (grade 1) |
| r22 C02 Pet a friend's pet through the Pet Shop floors | yes | 1 | not fixed (grade 1) |
| r22 B01 claw idle for watchers, B04 ducks feed only for the feeder, B03 shoes in the Duck Dock deck for watchers | yes (watcher view) | 1 | not fixed (grade 1) |
| r18 A02 fade edges still draw while opaque | yes | 1 | not fixed (grade 1, lag only) |

## Round 23 (handled 6 Dec 01:xx Vilnius, stamp 2026120602)
Rechecks: r22 C03, r22 A01, r19 C03, r22 B02 fixed; capybara looks the same.
| ID | Real? | Grade | Done |
| --- | --- | ---: | --- |
| r23 B01 home/vet stairs end at a closed door filling the view (owner's checklist) | yes: `stairsIn` ends each flight at a door | 2 | FIXED: every house/vet/friend's-house flight (up and down) ends in an open doorway onto a small landing with a window and the Upstairs/Downstairs sign (`stairEnd`). At night the apartment landings are dim like the stairwell (grade 1) |
| r23 B02 middle house floors: black area fills half the view on the climb | yes: `hclimb` camera at the seam between the up and down flights | 2 | FIXED: the camera climbs on its own flight (`z1` ±UPG/2 on floors with both) |
| r23 B03 apartment stairs end at a blank wall | yes: `shaftAt` closed end | 2 | FIXED: apartment flights (up and down) end on the same open landing (`shaftAt` open end + `stairEnd`) |
| r23 A01 Market draws all 31.8k shelf triangles facing the door | yes: one baked piece | 1 (lag) | WAITS FOR THE OWNER: 7 m pieces cut facing the door 57.3k -> 24.6k and looked the same, but kit E1/N40 allow +10% pieces (10 -> 18); undone |
| r23 A02 town distant scenery 73k tris mostly off-screen | yes | 1 (lag) | next pass candidate |
| r23 B04 Christmas Square gifts walk-through | yes | 1 | not fixed (grade 1) |
| r23 B05 sidestep seen by friends as a forward walk; B06 sprint seen with walk step rate | yes (watcher view) | 1 | not fixed (grade 1); owner's "stiff side walk" item: Codex found the forward gait fine |

## Round 24 (handled 6 Dec 02:xx Vilnius, stamp 2026120603)
Rechecks: r22 C03, r22 A01, r19 C03, r22 B02, capybara pass. Round 23 fixes were not in the tested build (2026120601): re-check in round 25.
| ID | Real? | Grade | Done |
| --- | --- | ---: | --- |
| r24 C01 a friend on the beach sees no campsite until the builder sleeps; it vanishes when the builder gets up | yes: `campOn` counted a friend's camp only while they lay in it (`zz`) | 2 | FIXED: presence sends `cp` while my campsite stands; friends see tent, fire, collision and the Sleep/marshmallow actions (old versions still via `zz`) |
| r24 B02 the same dancer gets 1 star on one duet screen and 5 on the other | yes: the friend's card computed stars from partial counts (≥, —) | 2 | FIXED: each dancer sends their own stars (`dn.ss`, `dnStars`); the friend's card shows those, or no stars row if not known |
| r24 B01 duet "≥ / dash" note in the top-left corner on a sideways iPhone | yes: the note was outside the header its style targets | 1 | FIXED (one-line move): the note sits under the result buttons |
| r24 lag: far trees (94-160 m) at town quality | yes | 1 (lag) | FIXED (lag): far trees' leaf balls 12x9/10x8 -> 8x6/7x6 segments; garden spot -21.9k tris (tools/hunt/LAG.md) |
| r24 A01 shoreline 20k tris mostly off-screen at the camp, r24 A02 Pet Shop shell 33.9k off-screen | yes | 1 (lag) | next-pass candidates (splitting adds pieces: kit E1/N40 limit, like the Market cut) |
| r23 A01 Market, r23 A02 far scenery | yes | 1 (lag) | A02 partly done above (far trees); Market still waits for the owner's OK |
| r23 B04 gifts, B05 sidestep, B06 sprint (watcher view) | yes | 1 | not fixed (grade 1) |

## Round 25 (handled 6 Dec 03:xx Vilnius, stamp 2026120605) + Codex fix worker batch 1
Rechecks: r23 B01-B03 stairs pass; r24 C01 campsite passes; r24 B02 partly (one blank star row: friend's result came late) and r24 B01 (note now under the banner) -> FIXLIST.
| ID | Real? | Grade | Done |
| --- | --- | ---: | --- |
| r25 C01 timetable misses a 4th (Welcome Bus) service day | yes: `busTabRows` asked `busDays` for 3 days | 2 | FIXED: the whole week |
| r25 C02 Driver Dot says the free return ends at 12:00 | yes: fixed text | 2 | FIXED: says `S.wb[2]` |
| r25 C03 Chef's Ciao! card over a dance | yes: `jobTick`/`dlAfter` ignored the dance | 2 | FIXED: waits for `DANCE.on`/`DANCE.res` |
| r25 B01 horse through jump rails, A01 school furniture off-screen, A02 duplicate rail triangles, A03 jump field 1.04M tris facing town | yes | 1-2 | FIXLIST (B01, A02 sent to Codex batch 2) |
| Codex batch 1 (11 commits) | reviewed diff by diff | 1 | TAKEN: r22 C01, r23 B04, r7 B04, r9 B01, r9 B02, r9 B03, r4 C03, r3 B03, r7 B03, r11 C05, r20 B03 |
| Codex batch 1 r18 B03 sheep detour | rejected | 1 | path from each screen's own position: players could disagree; redo in batch 2 |
| Fix list r22 C02 pet a friend's pet through floors | yes | 1 | FIXED (stamp 2026120604): same storey only |

## Round 26 (handled 6 Dec 04:xx Vilnius, stamp 2026120606) + Codex fix worker batch 2
Rechecks: r25 C01-C03 pass; r24 B01 duet note still above the buttons on a sideways iPhone; r24 B02 one blank friend star row after a late rematch update.
| ID | Real? | Grade | Done |
| --- | --- | ---: | --- |
| r26 C01 open Calendar keeps "bring your pet" after the Pet Show closes and shows the old day after midnight; home tile keeps its ! | yes: `calBody` drawn once, `phClock` only refreshed the time | 2 | FIXED: `phClock` redraws the open Calendar (scroll kept) and the home Calendar tile when the day, the show phase or the badge changes |
| r24 B01 (again) duet note above the buttons on a sideways iPhone | yes: the buttons are fixed to the bottom, the note was not | 1 | FIXED: the note is fixed at the very bottom, the buttons lifted above it (all screens; layout test 844x390, 1180x820, 1366x768: note under the buttons, in view) |
| r24 B02 (again) friend's stars blank when their result comes late | yes | 1 | FIXED by Codex batch 2 r25 B02 (`dnLateStars`) |
| r26 B01 Map Places button unreadable in dark mode | yes: the furniture `.mpl` rule gave it the pale ink | 1 | FIXED: `.mp-hd .mpl` dark text |
| r26 B03 friends' shoes in the beach pier planks | yes: `brAt` 0 at the beach | 1 | FIXED: `brAt` 0.14 on the pier deck (friends and pets) |
| r26 B02 Look out to sea names a dolphin, sailboat and fish that are never drawn | yes | 1 | FIXED (plain option): the messages name only what is there (waves, crab, gulls, clouds) |
| r26 B04 a Mafia ghost sees "Vote time!" with nothing to tap | yes | 1 | FOR THE MAIN CHAT (Mafia, claude/mafia-v3) |
| r26 A01 two 168 m town batches 20.6k tris off-screen at Market Street / Friends Lane | yes | 1 (lag) | FIXLIST: splitting adds pieces (kit E1/N40 limit, like the Market cut) |
| Codex batch 2 (13 commits, 316f6bb) | reviewed diff by diff | 1 | TAKEN: r25 B02, r25 A02, r25 B01, r20 B01, r20 B04, r20 B05, r21 B01, r21 B02, r21 B03, r22 B03, r18 B03 (sheep on the shared clock), r22 B04, r22 B01 |

## Round 27 (handled 6 Dec 05:xx Vilnius, stamp 2026120607) + Codex fix worker batch 3
Rechecks: r24 B01 duet note, r24 B02 late stars, r26 B01 Places dark, r26 B02 sea messages, r26 B03 pier height pass; r26 C01 partial (iPad home-tile badge can stay after the Pet Show closes) -> FIXLIST.
| ID | Real? | Grade | Done |
| --- | --- | ---: | --- |
| r27 C01 two players book the same vet time at once | yes: `ACT.vetbk` only checks presence it already has | 2 | FIXED: `vetTick` sees a friend with the same time; the smaller player id keeps it (same on both screens), the other gets Nurse Penny's "pick another one" and the open Vet app redraws |
| r27 B01 guest seated in midair after the host moves the sofa | yes | 1 | Codex batch 4 (with r18 B02) |
| r27 B02 friends don't see cow/hen/pig feeding | yes | 1 | Codex batch 4 |
| r27 A01 vet, A02 café/bakery/ice cream furniture off-screen | yes | 1 (lag) | FIXLIST: splitting adds pieces (kit E1/N40, owner's OK like the Market) |
| Codex batch 3 (12 commits, 86b6546) | reviewed diff by diff | 1-2 | TAKEN (11): r2 B01, r2 A01, r3 B01, r3 A01, r3 A02, r5 A01, r5 A02, r5 A03, r6 A01, r8 A01, r12 B01 |
| Codex batch 3 r13 B01 keep every chat photo | not taken | 2 | the save would carry up to 40 photos (~1 MB+) instead of 4; owner's choice (FIXLIST) |

## Round 28 (handled 6 Dec 06:xx Vilnius, stamp 2026120608) + Codex fix worker batch 4
Rechecks (played 2026120607, before batch 4): r27 C01 vet race pass; batch 3 pass except r3 B01 (Dress up card still clips the pet head close up) and r13 B01 (not taken, owner's choice); r26 C01 iPad tile still -> FIXLIST; r27 B01/B02 still there on that build (fixed by batch 4, verify in round 29).
| ID | Real? | Grade | Done |
| --- | --- | ---: | --- |
| r28 C01 a friend walking in front hides a photo client, 5 stars anyway; the friend's badge is in the JPEG | yes: `ptHid` only cast against the place and the clients, not friends; only client badges were hidden | 2 | FIXED: `ptHid` also casts against friends' bodies; friends' name badges hidden for the shot and shown again |
| r28 A02 salon wish portrait not freed | yes | 1 | FIXED by Codex batch 4 (r10 A02, `hsPic` frees the model) |
| r28 C02 hat tip cut at the top of a Jump, B03 floating pizza box for watchers, B02 salon customer gone for watchers when she stands, B01 sandcastle not shared | yes (code read: `ptPts` fixed offsets; `mpPose` box offset; `scut` ends at stand-up; `BEACH.stage` local) | 1 | FIXLIST |
| r28 A01 Toy Store / Salon fixtures off-screen facing the exit | yes | 1 (lag) | FIXLIST: splitting adds pieces (kit E1/N40) |
| Codex batch 4 (5f1c5ac) | reviewed diff by diff | 1 | TAKEN (9): r27 B01+r18 B02, r27 B02, r3 A05, r4 A01, r7 A02, r8 A02, r10 A01, r10 A02, r11 A01 (r2 A02, r9 A01, r9 A02 were done in batch 3) |

## Pass 6 Dec ~07:20 Vilnius (stamp 2026120609)
No new hunt round this pass (round 28 handled last pass; round 29 sent now).
| ID | Real? | Grade | Done |
| --- | --- | ---: | --- |
| Codex batch 5 (9650d2d) | reviewed diff by diff (house shell key without my own garden: my lot never drew `gd`; `pw` optional presence bit per walking pet; horse returned on rider disconnect; Back Bar note in the card; shop header sticky; note/result/socWait layout; pizza clock paused in the pizza chat; Just me one lane) | 1-2 | TAKEN (12): r12 A01, r11 A02, r11 A03, r14 C05, r12 B02, r1 B01, r1 B03, r2 B03, r6 B04, r7 B01, r7 C03, r8 B01 |
| Kit N18 after batch 5 (Friends Lane lots not the same on two screens) | yes: r12 A01 dropped my own garden (`gd`) from `laneAssign`, so my lot's data differed from what friends see | 2 | FIXED: `gd` kept in the data; only my own lot's rebuild key leaves it out (my lot never draws `gd`). Quick kit rerun: N18 PASS |

## Pass 6 Dec ~08:20 Vilnius (stamp 2026120610)
| ID | Real? | Grade | Done |
| --- | --- | ---: | --- |
| Codex batch 6 (016a63a) | reviewed diff by diff | 1-2 | TAKEN (9): r3 C01 (`petHomeCare`), r14 C02 (horse grid W 628 -> 744), r2 B04, r2 B05, r17 B01, r18 B01, r28 C02, r28 B03, r26 C01 rest. Skipped by Codex: r4 C05, r11 C04 already fixed; r10 C04 design choice (FIXLIST, owner) |
| r29 C01 two friends boarding in one presence moment share a bus seat, both pay | yes: `busSeat` reads only peers already seated | 2 | FIXED: while waiting at the stop, a seated peer with a smaller id on my seat moves me to a free seat (`busTick`) |
| r29 C02 two friends picking pets ~3 s apart start two separate Pet Shows | yes: `ACT.psgo` hosts without looking for an open gather | 2 | FIXED: a host who sees an earlier open host show switches to its t0 (`psmTick`); jt stays, so the earlier host is first |
| r29 A01 shared show stage pets' name textures not freed | yes: `psEnd` disposed geometry only | 1 | FIXED: `mpFreeAv` |
| r29 B01 Tree Park round logs: footing 12-32 cm above the log near its sides | yes (code: flat top in `tpInside`/`tpTick`) | 1 | FIXLIST, Codex batch 7 |
| Kit B1 after batch 6: fixture save with a pet staying at home: yard.bw 420 -> 419.2 after load | yes: r3 C01 now drains the bowl for a pet staying inside (the intended fix: the pet uses the bowl) | - | kept; listed in the PR (B1 already fails on main: Rosie's msg.ro) |

## Pass 6 Dec ~09:20 Vilnius (stamp 2026120611)
| ID | Real? | Grade | Done |
| --- | --- | ---: | --- |
| Codex batch 7 (a8d392f) | reviewed diff by diff | 1 | TAKEN (10): r29 B01 log footing, r16 C03 class waits for school hours, r19 B02 Hard flag raised, r5 B02 one wrong mark counts once, r11 B02 rug heights, r23 B05/B06 sidestep and sprint for watchers (`zp`/`rn` optional presence), r28 B02 salon customer walks out (`sx`), r7 B05 zip-line handle for watchers, r1 B02 shelf boards inset. Skipped by Codex: r10 C06 (bytes) |
| r30 C01 Mafia body tap on someone who can't be picked locks in another person | likely (Codex: `mfTapScene` falls back to nearest pickable) | 2 | main chat (claude/mafia-v3): FIXLIST |
| r30 A02 a friend's crop change rebuilds their whole house | yes: `gd` is part of the house key in `laneRefresh` | 2 | FIXED: crops in their own baked group (`laneCrops`); a crop change rebuilds only that group |
| r30 B01, B02, B03, B04, A01 | real per report (code paths named) | 1 | FIXLIST |

## Pass 6 Dec ~10:20 Vilnius (stamp 2026120612, shipped as 2026120613 after the main merge)
| ID | Real? | Grade | Done |
| --- | --- | ---: | --- |
| Codex batch 8 (766db148) | reviewed diff by diff | 1 | TAKEN (7): r30 A01 bulb materials freed, r30 B03 ceiling check both orders, r30 B04 bus reseat looks out the window (`busLook`), r30 B02 Pet Show rival names same on both screens (removed the rename), r30 B01 finish trees off the landing line, r19 C02 two more library shelves, r10 C04 Ride or feed panel (`ACT.fhorse`). r23 B04 skipped (already fixed) |
| r31 C01 two friends sit on one Back Bar stool at the same moment | yes: `mfSeatTaken` only checks before sitting; both saw it free | 2 | FIXED: every 0.15 s, if a friend with a smaller id sits on my spot (<0.3 m, `peerSpot`), I stand up with "Taken by" (any seat, not the bus) |
| r31 B01 host's overlapping rugs flicker | yes: rug height = (index+1)*0.0004 set only when added; putting an earlier item away shifts indexes, so a new rug lands on a kept rug's height | 2 | FIXED: `removeHomeItem` re-sets every rug's height from its index (same as the guest's) |
| r31 A01, B02-B06 | real per report | 1 | FIXLIST (no bytes left under 3.0 MB) |

## Pass 6 Dec ~11:20 Vilnius (stamp 2026120614)
| ID | Real? | Grade | Done |
| --- | --- | ---: | --- |
| r32 rechecks of r31 C01/B01 | tested on Codex's fallback 766db148, which did not have my r31 fixes (they are in 2026120612+) | - | re-check in round 33 |
| r32 C02 guest's tent vanishes when the builder leaves while the guest sleeps | yes: `campOn` only looks at my own camp, a peer's `cp`, or a peer asleep there | 2 | FIXED: `campOn` also true while I sleep in the tent (`P.sit.tent`) |
| r32 C03 a third camper lies in the same berth | yes: `tentSleep` checked only side +1, then took -1 without checking it | 2 | FIXED: both sides checked (`took`); both taken -> "The tent is full!" |
| r32 C04 door 31: a pizza for another address blocks the club | yes: `mfDoor` false whenever `dlCarrying()` | 2 | FIXED: only a pizza for flat 31 of this building turns the door into Knock and deliver |
| r32 C01 fire pole message, nothing moves | yes per report | 1 | FIXLIST, Codex batch 9 |
| r32 B01 fire engine cab no windshield | yes per report | 1 | FIXLIST, Codex batch 9 |
| r32 A01 Toy Store 16.1k tris off-screen facing the door | yes (same as r28 A01) | 1 (lag) | FIXLIST (splitting adds pieces: E1/N40, owner's OK) |

## Pass 6 Dec ~12:20 Vilnius (stamp 2026120615)
| ID | Real? | Grade | Done |
| --- | --- | ---: | --- |
| r33 rechecks R31 C01/B01, R32 C02/C03/C04 | PASS on 2026120614 | - | closed |
| r33 rechecks Mafia v3: R20 C01, R30 C01, R21 C02 | PASS | - | closed (main chat rows) |
| r33 rechecks R26 B04 ghost "Vote time!" (partial), R22 C04 tied night picks (still) | yes | 1 | main chat (FIXLIST) |
| r33 C01 two friends start Darts 2 on one board at once | yes per report (`dtStart` checks the lane only before presence arrives) | 2 | main chat (darts), FIXLIST |
| r33 C02 two campers take the same tent berth at once | yes: `tentSleep` `took` sees only presence that has arrived | 2 | FIXED: `mpTick` every 0.15 s: a sleeper in the tent sharing a berth with a smaller-id friend stands up and runs `tentSleep` again (free berth, or "The tent is full!") |
| r33 B02 darts gallery old darts, B03 Mafia sheep stars carry over | yes per report | 1 | main chat, FIXLIST |
| r33 B01 bakery rolls inside the slab | yes per report | 1 | FIXLIST, Codex batch 10 |
| r33 A01 shop fixtures off-screen (Market 31.8k) | yes (= r23 A01) | 1 (lag) | FIXLIST (more pieces: owner's OK) |
| Codex batch 9 (c77aa049): r31 B02-B06, r32 B01, r32 C01, r10 C06, r28 B01 | read the diff: small, shared clock (`gameMs`) for the sandcastle and bar | 1 | TAKEN (merge); r20 B01/B04/B05 already done in batch 2 |

## Pass 6 Dec ~13:20 Vilnius (stamp 2026120616)
| ID | Real? | Grade | Done |
| --- | --- | ---: | --- |
| FIXLIST full-kit P32 (`farmRide` with no horse) | yes: batch 8 r10 C04 turned the paddock horse's "Ride" into "Ride or feed" (a card), so the kit's Ride tap started no ride | 3 | FIXED: one-tap "Ride" again (r10 C04 back to OPEN); PFU_ONLY P32 PASS |
| FIXLIST full-kit P34 (cows stay 17 m from the trough) | yes: since r27 B02 fed animals moved only by the clock; the kit steps time without moving the clock | 3 | FIXED in the game: fed cows/pigs/hens walk by their own time too (`a.fa`), the clock still wins (friends match); P34 PASS (19.4 m -> 1.6 m) |
| FIXLIST full-kit P1 (save pfu2-stage2 round trip) | yes: batch 6 r3 C01 let the bowl (`yard.bw`) drain for a pet staying inside, so the bowl number changed between load and reload | 3 | FIXED by undoing r3 C01 (it was "care rule, owner's call" in round 3): back to the owner; P1 PASS |
| Codex round 34 | still working at 13:20 | - | next pass |
| Codex batch 10 (f08ba213): r33 B01, r19 B01, r10 C03, r12 B03/B05/B06/A02, r13 C06/B02/B03, r14 C06/B01-B05, r15 B01/C02-C04, r16 B01-B03, r17 A02/A03/B02/B03 (27 commits) | read the merged diff: small; saves get `S.hs.work`, `S.tc.o.work`, `S.beach.castle` (cleared when done, P1 PASS); r12 B04 skipped (world rebuild) | 1 | TAKEN (merge), except r17 A03 (flower stands split: kit E1 pieces 10 -> 16, needs the owner's OK): undone |

## Pass 6 Dec ~14:20 Vilnius (stamp 2026120617)
| ID | Real? | Grade | Done |
| --- | --- | ---: | --- |
| r34 C01 open vet picker still offers a time a friend just booked; tap does nothing | yes: the picker drew once; `ACT.vetbk` returned silently on `vetTaken` | 2 | FIXED: a friend's new time re-draws an open picker (`a.vb` change in presence), a stale tap says "A friend just took that time" and re-draws |
| r34 C02 Cancel during a check-up frees the time; exam goes on and charges | yes: `ACT.vetx` cleared the booking under a running `VX`; a walk-in exam sent no `vb` at all | 2 | FIXED: no Cancel (button hidden, `vetx` ignored) once the check-up runs; a running check-up sends its time slot in presence, so a friend sees it taken |
| r34 A01 Tree Park submits 33.4k farm instance triangles off-screen | yes (one bounding sphere per farm kind spans the whole farm) | 1 (lag) | NOT FIXED: splitting the instances adds pieces (kit E1/N40, owner's OK like the Market); FIXLIST |
| r34 B01 Clothes Shop wall hides a pink folded item | likely | 1 | sent to Codex fix worker batch 11 |
| r34 B02 library visitors greet with shop lines | likely | 1 | sent to Codex fix worker batch 11 |
| r34 stairs: home, vet, apartment tops still face a wall (Pet Shop fine) | owner's checklist item, open since r23 | 2 | NOT FIXED this pass; FIXLIST; round 35 asked per staircase |
| Codex batch 11 (671c83f0): r34 B01, r34 B02, r23 B04, r3 B01 rest, r14 A01, r25 A01, r19 A01, r6 A03 | read every diff (bake clip: non-indexed geometry, r128 shadow pass draws the whole mesh, range reset after render; horse home path stops at the yard with the same float rounding) | 1 | TAKEN by merge (stamp 2026120618); quick kit no new fails vs main |
| r35 rechecks (round 35, build 2026120617) | r34 C01/C02, batch 10, full-kit P1/P32/P34, Mafia look-around, Coolmath darts all PASS; r34 B01/B02 were in batch 11 (taken after the test build) | - | noted |
| r35 C01 walk-in vet exam: booking another time frees the walk-in slot | yes: `vetPhone` offered slots while `VX` ran without `S.vet.bk`; a new booking replaced the stamped walk-in slot (`st.vb`) | 2 | FIXED 2026120619: `vetPhone` shows "Dr. Rūta is seeing your pets now" during any check-up; `ACT.vetbk` refuses during `VX` |
| r35 B01 friend in the aisle hides the pupil from the teacher camera | yes: `tcCut` hid only `FRIEND_ACTORS`/`PET_ACTORS`, not `MP.peers` | 2 | FIXED 2026120619: peers in the classroom and their pets hidden each frame of the lesson (presence untouched) |
| r35 B02 teacher's dog floating for friends | likely (cut camera height on the pet) | 1 | Codex fix worker batch 13 |
| r35 B03 sheets sunk in desks | yes (ray hits the desktop first) | 1 | Codex fix worker batch 13 |
| r35 B04 Mafia rematch lobby keeps old chat | Mafia | 1 | main chat (FIXLIST) |
| r35 stairs table | home 2-6, vet 2, apartments 2-3, friend's house 2-3 still face a wall; Pet Shop fine | 2 | Codex fix worker batch 13 (owner's checklist) |
| Codex batch 12 (6e041a11): bake clip on Market, café row, vet, Toy Store/Salon, club darts lane, Pet Shop shell | read every diff (one-argument changes; clip skips transparent and snow-cap materials); Codex: pixel-identical in 80 views per profile, kit E1/N40 inventory unchanged | 1 | TAKEN by merge (stamp 2026120619) |


## Pass 6 Dec ~17:20 Vilnius (stamp stays 2026120619: the main chat uses 20+)
| ID | Real? | Grade | Done |
| --- | --- | ---: | --- |
| r36 rechecks (build 2026120619) | r35 C01/B01, batch 11, batch 12 culling (252 image pairs, 0 pixels different) all PASS | - | noted |
| r36 B01 sideways iPhone claw card covers the tray | yes: measured 14/14 capsules under the card top (198 px) | 2 | FIXED: aim card `psc aim` (compact, like the Pet Show aim card) and a lower look point on short sideways screens: 0/14 under (card 233 px, capsules 184-210 px); iPad same as before |
| r36 B02 friend in the aisle hides the claw tray | yes: `clawCut` hid nobody | 2 | FIXED: friends in the Toy Store and their pets hidden from your claw view each frame (presence untouched) |
| r36 C01 no way out of a paid claw try | yes (grade 1) | 1 | Codex fix worker batch 14 |
| r36 B03 fire engine tyre outline, B04 rider thighs in the horse, A01 Fire Station/Pizzeria props off-screen | likely | 1 | Codex fix worker batch 14 |
| Codex batch 13 (b795af7c): r35 B02 teacher's pets (`a.tc`), r35 B03 papers, r4 A02 Map hold, r3 A03/A04, r13 A02, r15 A01, r6 A02, r25 A03 culls | read every diff; Map: the town picture is held while the Map is open | 1-2 | TAKEN by merge |
| Codex batch 13 stairs (a2204fbe) | the main chat builds the stairs fix on claude/play-3 (owner 14:46: "Main chat fixed the flats/house/vet ones"), same lines (`stairEnd`, `hclimb`) | 2 | taken, then UNDONE (462a77dd) so the two fixes don't clash; stairs reports go to the main chat |
| Owner 14:46 scuff checklist (unlit glowing ceilings, askew plates, stairs into walls) | noted | - | added to the round 38 message (round 37 was already sent) |


## Pass 6 Dec ~19:20 Vilnius (stamp 2026120622)
| ID | Real? | Grade | Done |
| --- | --- | ---: | --- |
| r37 rechecks (build 2026120621) | r36 B01/B02 claw, batch 13 classrooms, batch 13 culling (96 views, 0 pixels changed), Map hold all PASS; stairs still face a wall (main chat owns stairs) | - | noted |
| r37 C01 two players on one swing | yes: `startSwing` had no check; presence `pg` carries the swing index | 2 | FIXED: a swing a friend sits on says "Taken by ..."; two at once: the smaller id keeps it (`swingBy`, `mpTick`) |
| r37 C02 Flower house: moving one plant counts as a second plant (+ garden XP again) | yes: `decoPlace` sent `placeflower` on every placement, a move included | 2 | FIXED: a plant counts and gives garden XP only the first time it is put in the house (`it.pq`) |
| r37 B01 watcher sees the dog in mid-air on the obby, B02 Easy sign in the view | likely | 1 | Codex fix worker batch 15 |
| r37 C03 pizza shift-end call covers the darts aim | yes (`dlAfter` guard has no darts) | 1 | main chat (darts) - FIXLIST |
| Codex batch 14 (d4ca04cb): r36 C01 claw Give up, r36 A01/r7 A01/r24 A01 culls, r36 B04 rider legs, r36 B03 tyre outline | read every diff | 1 | TAKEN (cherry-pick); 7cb235d6 stairs NOT taken (main chat owns stairs) |
| r38 C01 two walk-ins in one vet slot: both exams run, both pay | yes: `vetStep` never looked at a friend's walk-in once the exam ran | 2 | FIXED: the bigger id's exam stops before paying ("came in first") (`vetStep`) |
| r38 C02 Flower house: a plant placed before gives no credit | yes (`it.pq`, by design since r37 C02); card text unclear | 1 | FIXLIST (text only) |
| r38 B01 pastries hover, B02 glass case ink band, B03 unlit vet/salon ceilings, A01 mannequin crown | likely (from Codex's probes) | 1 | FIXLIST (batch 16) |
| r38 B04 Mafia Detective notes repeat | yes (`mfResolveNight` appends) | 1 | main chat (Mafia) - FIXLIST |
| Codex batch 15 (cf7dd35a): r37 B01, r37 B02, r34 A01, r18 A02 | read every diff | 1 | TAKEN (cherry-pick, stamp 2026120623); r23 A02 skipped by Codex (already culled) |


## Pass 6 Dec ~21:20 Vilnius (stamp 2026120624)
| ID | Real? | Grade | Done |
| --- | --- | ---: | --- |
| Round 39 | still working (early notes only) | - | left alone; next pass reads round-39.md |
| r38 B01 bakery pastries hover | yes: case floor y .85, donut ring bottom .885, buns .867, cupcakes .86 | 1 | FIXED (all sit at .85) |
| r38 B02 glass case dark band | yes: `glassCase` glass had an outline hull (`ol:.012`), its back faces show through the 30% glass | 1 | FIXED (`ol:false` on the glass only) |
| r38 B03 vet/salon ceilings at night | the whole shop room keeps day light at night (indoor `applySky` branch is fixed); ceilings dim only in homes/lamp rooms | 1 | NO CHANGE (owner's call if shops should darken at night) |
| r38 C02 Flower house card text | yes | 1 | FIXED ("Put 2 new flowers or plants") |
| r38 A01 mannequin crown 9.2k tris | yes, but it is the players' hat model; a plain cut shows close up | 1 | OPEN (needs a near/far version) |


## Pass 6 Dec ~22:20 Vilnius (stamp 2026120625)
| ID | Real? | Grade | Done |
| --- | --- | ---: | --- |
| r39 rechecks (build 2026120623) | r38 C01 vet race, batch 15 (obby dog, Easy sign, farm bounds 0 pixels changed, opaque fades), r37 C01/C02 swing and Flower house, batch 14 claw/rider/tyre: all PASS; stairs still face a wall (main chat) | - | noted |
| r39 C01 walk-in vet check-up stops at 13:00 when a friend (smaller id) booked 13:00 | yes: `vetStep` and the presence stamp `vb` took the slot from the clock every frame | 2 | FIXED: the walk-in keeps the slot it started in (`VX.vd`, `VX.vh` in `vetStart`; used in `vetStep` and `st.vb`) |
| r39 C02 Mafia swipe from a body votes | yes (`mfTapScene` on pointerdown) | 2 | main chat (Mafia) - FIXLIST |
| r39 C03 classroom tap 106 px from a pupil counts | by design (wide ring for kids' fingers) | 1 | NO CHANGE - FIXLIST |
| r39 B01 friend sees empty desks | yes, a new feature to fix | 1 | FIXLIST (owner's call) |
| r39 B02 Pet Shop top ceiling bright at night | same as r38 B03 | 1 | NO CHANGE (owner's call) - FIXLIST |
| r39 B03 shop ducks under the bridge deck | yes: the bridge deck (y 4.0-4.06, z -3.85..-3.15) crosses the duck pen (z -4.1..-2.9) | 1 | FIXED: one duck in a lane each side (`lanes` on the pen; 240 samples, 0 under the deck) |
| r39 A01 lower-floor pen animals behind the storey | yes (2.2-2.6k tris) | 1 | OPEN (line-of-sight per wing) - FIXLIST |


## Pass 6 Dec ~23:20 Vilnius (stamp 2026120626)
| ID | Real? | Grade | Done |
| --- | --- | ---: | --- |
| r40 rechecks (build 2026120624/25) | r38 B02 glass band, C02 card text, r39 C01 vet slot, r39 B03 ducks: PASS. r38 B01: buns/cupcakes PASS, donuts still 4.7 mm up (torus segments) | 1 | noted (donuts: grade 1, left) |
| r40 C01 knock accepted after the visitor went home | yes: `visTick` kept the knock while the visitor was anywhere; the host card stayed up | 2 | FIXED: knock off when the visitor leaves the city or is 8 m from the door (`visTick`); the host's card and queue drop a knock the visitor no longer sends (`hostSeeKnock`) |
| r40 B01 two bus riders on one arrival spot | yes: `busArrive` used one spot per stop | 1 | FIXED: spot per seat (`BUS.ride.k`, 3 x 2 grid, 0.9 m apart, `collideXZ`) |
| r40 B02 Market freezer scoops sunk | yes: centres at .95, top at 1.0 | 1 | FIXED: centres at 1.07 |
| r40 A01 guest rebuilds all furniture on one move | yes (`visFill` clears `L.items`) | 1 | OPEN - FIXLIST |
| r40 Mafia (2 games) | no new finds; r39 C02 swipe vote still with the main chat | - | main chat |
| r40 stairs table | still wall-facing tops (home, vet, flats) | - | main chat |


## Pass 7 Dec ~00:20 Vilnius (stamp 2026120627)
| ID | Real? | Grade | Done |
| --- | --- | ---: | --- |
| r41 rechecks (build 2026120626) | r40 C01 knock, B01 bus spots, B02 scoops: PASS | - | noted |
| r41 C01 two pupils on one lesson horse; later pupil charged with no horse | yes: `farmTargets` offered the lesson horse without `farmPeerOn`, `farmExtra` skipped lesson mounts, `farmActLesson` charged first | 2 | FIXED (see FIXLIST) |
| r41 B01 café cake case dark band | yes: `buildCafe` glass `ol:.015` | 1 | FIXED (`ol:false`) |
| r41 B02 friend does not see hand-feeding | yes: local `h.act` only | 1 | FIXLIST (new presence field) |
| r41 B03 mannequin inside Ms. Stitch | yes: 0.53 m apart | 1 | FIXED (moved to (2.0,-0.7)) |
| r41 Mafia (2 games) | no new finds | - | main chat |
| r41 stairs table | still wall-facing tops (home, vet, flats, friend's house) | - | main chat |
| r41 lag | far hills lower halves under the grass | - | CUT (-9,072 tris, LAG.md) |

## Pass 7 Dec ~01:20 Vilnius (stamp 2026120628)
| ID | Real? | Grade | Done |
| --- | --- | ---: | --- |
| r42 rechecks (build 2026120627) | r41 C01 lesson horse, B01 café glass, B03 mannequin: PASS | - | noted |
| r42 B01 far hills: snowy slopes darker after the half-hill cut | yes: `bake` measured the snow weight from the half ball's own bottom (`boundingBox.min.y`) | 2 (my regression) | FIXED (`sph` top: `userData.snowLow=-r`, `bake` uses it: the same weight per point as the whole ball, checked on the baked mesh: same 167 weight/height pairs) |
| r42 C01 saved two-room Designer order: no way to Room 2 while decorating | yes: the wall door is an `inter` target, no targets while `DECO.on` | 2 | FIXED (`renderBar`: Room 2 ➡️ / ⬅️ Room 1 button for `dsTwo()`, `dsGoRoom(...,renderBar)`; Finished text names the button) |
| r42 A01 apartment floor many small draws (148 -> 106 with batching) | yes | 1 (lag) | FIXLIST |
| r42 B02 Pizzeria oven mouth stands off the dome | yes (Codex probe 23 cm) | 1 | FIXLIST |
| r42 B03 claw watcher sees a capsule lifted from an empty spot | yes: `clawWatch` draws its own replica | 1 | FIXLIST |
| r42 Mafia (3 games) | no new finds; no human client reached the ghost view | - | main chat |
| r42 stairs table | still wall-facing tops (flats, home, vet) | - | main chat |
| lag this pass | beach far hills: top 4 of 9 rows (`sph` top:4) | - | CUT (-2,592 tris at the beach, LAG.md) |

## Pass 7 Dec ~02:20 Vilnius (stamp 2026120629)
| ID | Real? | Grade | Done |
| --- | --- | ---: | --- |
| r43 rechecks (build 2026120628) | r42 B01 hill snow, C01 two-room Designer, beach hills cut: PASS | - | noted |
| r43 C01 close duck feed: ducks keep old goals | yes: `duckFeedAt` skipped `duckGo` for feeds within 9 m, the final `duckGo` could fail | 1 | FIXED |
| r43 B01 zip-line landing jump | yes: `tpZip` put you at the pad centre, 0.9 m past the cable end | 1 | FIXED (land at the cable end, inside the 1.1 m pad) |
| r43 B02 toy train into the wall | yes: footprint d .8, track loop ~1.02 m | 1 | FIXED (d 1.04) |
| r43 A01 Pet Shop fixtures | yes | 1 (lag) | CUT (clip spans, LAG.md); floor masking on FIXLIST |
| r43 Mafia (2 games) | no new finds; 17/17 body taps hit | - | main chat |
| r43 stairs table | home tops still face the Upstairs wall | - | main chat |

## Pass 7 Dec ~03:20 Vilnius (stamp 2026120630)
| Find | Real? | Grade | Done |
|---|---|---|---|
| r44 rechecks (build 2026120629) | r43 C01 duck feed, B01 zip-line, A01 Pet Shop spans: PASS; B02 train: new placements PASS, a train saved at the old spot still 6 cm in the wall | - | noted (old placement on FIXLIST) |
| r44 C01 Pet Show "Just watch" can't leave | yes: `psWaitCard`/`psPanel`/`psJudgePanel` are lock cards with no button for a watcher | 2 | FIXED (🚪 Leave on every show card while just watching: `psLv`, `ACT.psleave` -> `psEnd()` or drop `PSM.g`) |
| r44 B01 show card hides the pet on a sideways iPhone | yes: `.psc` card centred at the bottom | 2 | FIXED (short landscape: card at the right, 320 px, compact rows); NOT VERIFIED until round 45 |
| r44 C02 no-pet friend can't watch after "No, thanks" | yes: `openShow` checked pets before `psOpenGather` | 1 | FIXED (open friend show checked first) |
| r44 C03 invisible lamp blockers in Flower Corner out of October | yes: `flowerCorner` added the 5 lamp `colC` all year | 1 | FIXED (blockers built with the lamps in `spookBuild`, cleared with `HOL.cols`) |
| r44 Mafia (2 games) | no new finds; 18/18 body taps hit | - | main chat |
| r44 lag section | Flower Shop fixture batches, Flower Corner far scenery, park instances | - | no cut this pass (kit running); on FIXLIST |

## Pass 7 Dec ~04:20 Vilnius (stamp 2026120631)
| Find | Real? | Grade | Done |
|---|---|---|---|
| r45 rechecks (build 2026120630) | r44 C01 Leave (4/4), B01 sideways cards (0 pet vertices covered), C02 no-pet watch (2/2), C03 lamps (October only): PASS | - | noted |
| r45 B01 friend's pet skips the yard play pose | yes: `mpPetsTick` only follows the trail; `gearStep` state is not in presence | 1 | FIXLIST (each player sees their own yard gear at that spot: design question) |
| r45 B02 friend's dog over the Pet Shop atrium | yes: `mpPetsTick` used the friend's storey height on trail points over the open middle | 1 | FIXED (`psOk` with `psSupport` before every step and jump) |
| r45 A01 trail far woods toward town 884k tris | yes | 2 (lag) | FIXLIST (far town version needed) |
| r45 Mafia (2 games) | no new finds; 17/17 body taps hit | - | main chat |

## Pass 7 Dec ~05:20 Vilnius (stamp 2026120632)
| Find | Real? | Grade | Done |
|---|---|---|---|
| r46 rechecks (build 2026120631) | r45 B02 atrium: PASS (0 samples over the opening) | - | noted |
| r46 B01 friend's pets lift on the stairs | yes: `mpPetsTick` drew every pet at the owner's height `a.cy` | 2 | FIXED (own height `q.cy` per pet from `psSupport`) |
| r46 C01 own dog stays a floor up | yes: `psPet` needed both a floor gap and >2.5 m sideways | 2 | FIXED (or a gap of a whole floor) |
| r46 C02 friend's dog across the opening after Friends Go | yes: owner moved <8 m so the trail kept, the rail blocks the straight path | 1 | FIXED (2.5 s stuck -> placed at its trail spot or the owner) |
| r46 B02 feet in the beach boardwalk | yes: `brAt` had only the pier | 1 | FIXED (+.075 on the boardwalk) |
| r46 Mafia (2 games) | no new finds; 21/21 body taps hit | - | main chat |
| r46 lag | School approach 138,795 tris | 1 (lag) | FIXLIST |

## Pass 7 Dec ~06:20 Vilnius (stamp 2026120633)
| Find | Real? | Grade | Done |
|---|---|---|---|
| r47 rechecks (build 2026120632) | r46 B01, C02, B02: PASS; C01 partial (see r47 C01) | - | noted |
| r47 C01 dog recovery into the stair hole | yes: `psPet` set `e.cy` to your height after `nearMe` without checking `psSupport` there | 2 | FIXED |
| r47 B01 dog recovery over the open middle | yes: same cause | 2 | FIXED |
| r47 B02 feet up before the Duck Dock planks | yes: `brAt` used the whole `LAKEW` strip (starts 1.2 m before the deck) | 1 | FIXED (`h0`) |
| r47 B03 friend's bunny jump on the landing | yes: r46 C02 recovery fires on a pause | 1 | FIXLIST |
| r47 Mafia (3 games) | no new finds; 19/19 body taps hit | - | main chat |
| r47 apartment stairs wall | still | 2 | main chat |

## Pass 7 Dec ~07:20 Vilnius (stamp 2026120634)
| Find | Real? | Grade | Done |
|---|---|---|---|
| r48 rechecks (build 2026120633) | r47 C01, B01, B02: PASS | - | noted |
| r48 C01 two vet check-ups across the hour | yes: `vetTaken` only looks at the current slot; a walk-in from 11-13 keeps vb [d,11] so a 13:00 walk-in saw no one | 2 | FIXED (presence `vx`, `vetPeerExam`) |
| r48 C02 open Vet app stale after the check-up | yes: `vetEnd` never re-draws the phone | 1 | FIXED |
| r48 C03 school after hours: arrival vs desk | yes (text) | 1 | FIXLIST |
| r48 B01 friend sees Dr. Rūta idle | yes: only the pet spot is sent (`ve`) | 1 | FIXLIST |
| r48 Mafia (2 games) | no new finds; 16/16 body taps hit | - | main chat |

## Round 49 (handled 7 Dec 08:xx Vilnius, stamp 2026120635)
| Find | Real? | Grade | Done |
|---|---|---|---|
| r49 rechecks (build 2026120634) | r48 C01 across the hour PASS, same window PARTIAL (= r49 C03); r48 C02 PASS | - | noted |
| r49 C03 two walk-ins in one window both stop | yes: the old same-window check (`tw`, smaller id) stopped the earlier starter while the `vx` check stopped the later one | 2 | FIXED (`tw` skips a friend whose check-up already runs, `!a.vx`) |
| r49 C01 Friends Go to a Designer worker: empty client room, odd exit | yes: `client` had no place label (In town) and `ACT.mpgo` warped into the shared client room | 2 | FIXED (place "On a Designer job"; Go says busy, like the changing room) |
| r49 C02 Move it, then Cancel sends a home piece to My stuff | yes: `decoCancel` stored every home piece | 1 | FIXED (`decoMove` keeps where it stood; Cancel puts it back; a reload still saves it in My stuff) |
| r49 B02 long pizza alert covers its footer on a sideways iPhone | yes: line clamp without `overflow:hidden` | 1 | FIXED (css) |
| r49 B01 apartment pizza recipient 8-12 cm above the doorstep | yes (look) | 1 | FIXLIST |
| r48 C03 school after hours (fix list) | yes | 1 | FIXED (`enterClass` gives the desk's "School is closed") |
| r49 Mafia (2 games, 17/17 body taps) | no new finds | - | main chat |
| r49 stairs (home, vet, apartments): window/sign or shaft wall fills the view at the top | known (owner's checklist) | 2 | main chat (claude/play-3) |

## Round 50 (handled 7 Dec 10:xx Vilnius, stamp 2026120636)
| Find | Real? | Grade | Done |
|---|---|---|---|
| r50 rechecks (build 2026120635) | r49 C03, C01, C02, B02: all PASS | - | noted |
| r50 B01 bus seat race: both riders step off at one spot | yes: `busTick` moved the bigger id to a free seat but `busArrive` used the old `R.k` | 1 | FIXED (`R.k=k`) |
| r50 C01 claw retry live after closing | yes: `clawResult` buttons ignored `shopOpen('toys')`; the tap gave the closed toast | 1 | FIXED (disabled + opening-hour note) |
| r50 B02 castle turrets past the stand | yes: turret corner + cone reach 0.60 m, stand top 0.55 m | 1 | FIXED (castle scaled .88 on the stand only) |
| r50 A01 Mafia sleep screen still draws the table | yes (lag) | 2 | main chat (FIXLIST) |
| r50 B03 Mafia sheep tip over the night status (sideways iPhone) | yes | 1 | main chat (FIXLIST) |
| r50 Mafia (2 games, 17/17 body taps) | no other new finds | - | main chat |
| r50 stairs tops | known | 2 | main chat (claude/play-3) |

## Round 51 (handled 7 Dec 11:xx Vilnius, stamp 2026120637)
| Find | Real? | Grade | Done |
|---|---|---|---|
| r51 rechecks (build 2026120636) | r50 B01, B02 PASS; r50 C01 partial (an already open result card kept the retry live) | 1 | FIXED (`dayTick` redraws an open claw result at the hours change) |
| r51 B01 adopted pet over the Pet Shop atrium (floors 2/3) | yes: `petSpot` only checked walls (`collideXZ`), not floor under the spot | 2 | FIXED (`petSpot` keeps spots where `psSupport` finds your own floor; else your own spot) |
| r51 C01 adopt card stays live after 20:00 | yes: `renderAdopt` ignored `shopOpen`; `dayTick` only flipped the note | 1 | FIXED (button off when shut; `dayTick` redraws an open adopt card, keeping the typed name) |
| r51 A01 fitting save leaks the old local body | yes: `buildPlayerBody` removed the old body without freeing its shapes | 1 | FIXED (`mpFreeAv(PB.root)`, as for friends' bodies) |
| r51 B02 milking prompt with the cow 7 m away | yes | 1 | FIXLIST |
| r51 Mafia (2 games, 23/24 body taps) | no new finds | - | main chat |
| r51 stairs tops | known | 2 | main chat (claude/play-3) |

## Pass 7 Dec ~12:2x Vilnius (round 52 still working; fix list + lag, stamp 2026120638)
| Find | Real? | Grade | Done |
|---|---|---|---|
| r51 B02 milking prompt with the cow 7 m away (fix list) | yes | 1 | FIXED (`farmMilk`: only a cow within 3.5 m plays along; else "You took the fresh pail of milk!") |
| r51 lag: far sheep 11,460 + 10,224 tris each (`farmFar`) | yes | 1 (lag) | FIXED (far animals with 60% of the segments: all far pieces 187,254 -> 64,442 tris; helper: looks the same) |


## Round 52 (handled 7 Dec ~13:30 Vilnius, stamp 2026120639)
Round 51 rechecks by Codex: B01, C01, A01 fixed; r50 C01 fixed.
| ID | Real? | Grade | Done |
| --- | --- | ---: | --- |
| B01 Dr. Rūta's bump spot stays at the small-pet table when she goes to the big-pet platform | yes: `colC` in `vetStaff` never moved by `vetBigStaff` | 2 | FIXED: the keeper keeps its bump spot (`col`), `vetBigStaff` moves it there and back |
| C01 open Vet card keeps a missed time and Cancel | yes: `vetTick` missed branch did not redraw | 1 | FIXED: open Vet card redraws |
| C02 Nurse Penny says nobody is waiting during a friend's exam across 13:00 | yes: `vetDesk` did not ask `vetPeerExam` | 1 | FIXED: desk checks `vetPeerExam()` first |
| C03 Adopt name field stops taking keys when the shop closes | yes: `renderAdopt` replaces the input | 1 | FIXED: focus and caret put back after the redraw |
| A01 healthy-week ribbon pieces never freed | yes: `petRibbon` removed without dispose | 1 | FIXED: ribbon geometries disposed (shared colours kept) |

## Round 53 (handled 7 Dec ~14:2x Vilnius, stamp 2026120640)
Round 52 rechecks by Codex: B01, C01, C02, C03, A01 all fixed.
| ID | Real? | Grade | Done |
| --- | --- | ---: | --- |
| C01 booked player sent upstairs during a friend's over-running exam | yes: `vetDesk` booked branch skipped `vetPeerExam` | 1 | FIXED: desk says Dr. Rūta is busy, your time is kept |
| C02 Adopt caret moves to the end at 20:00 | yes: `dayTick` set the caret to the end | 1 | FIXED: caret and selection put back where they were |
| B01 friend's shoe outlines dip into the floor | yes (shoe sizes in `makePerson`) | 1 | FIXLIST (shared people model: whole-game pictures) |
| A01 pizza doorstep materials not freed | yes: `toon()` makes new materials; only textures freed | 1 | FIXED: `endCut` disposes them |
| Mafia tap mismatch (2/16 on sideways iPhone) | unclear | 1 | main chat |

## Round 54 (handled 7 Dec ~15:3x Vilnius, stamp 2026120641)
Round 53 rechecks by Codex: C01, C02 fixed; A01 partly (lamp shade left: r54 A01).
| ID | Real? | Grade | Done |
| --- | --- | ---: | --- |
| C01 cleared Adopt name comes back at 20:00 | yes: `dayTick` kept `AD.name` when the box was empty | 1 | FIXED: the typed text (also empty) is put back after the redraw; same on colour pick |
| C02 first claw card Play stays on after closing | yes: `clawOpen` never checked `shopOpen` | 1 | FIXED: Play off when closed; `dayTick` updates an open card |
| B01 Salon waiting bench gives no Sit down | yes: built from boxes, never in `BENCHES` | 1 | FIXED: `benchReg` marker (2 seats, facing the room) |
| A01 doorstep lamp shade material not freed | yes: `FURN.lamp` makes its own toon shade | 1 | FIXED: `peekRoom` collects `userData.shade` materials for `endCut` |
| Mafia (2 games, 18/18 body taps) | no new finds | - | main chat |
| stairs tops (shaft wall / window fill the top view) | known | 2 | main chat (claude/play-3) |

## Fix list pass (7 Dec ~16:5x Vilnius, stamp 2026120642; round 55 still working)
| ID | Real? | Grade | Done |
| --- | --- | ---: | --- |
| r42 B03 claw watcher sees a capsule lifted from an empty tray spot | yes: `clawWatch` added a moving copy, never took one out of the watcher's tray | 1 | FIXED: nearest tray capsule (same colour first) leaves while the friend holds one; back on a slip; on a win it goes and the tray refills to 14 |

## Rounds 55-58 (7 Dec ~20:3x Vilnius, stamp 2026120705; first pass after #103 went live)
| ID | Real? | Grade | Done |
| --- | --- | ---: | --- |
| r55 C01 Pet Show Just watch after own show | yes: `openShow` returned on `showDone` before the friend's gather | 2 | FIXED |
| r55 C02, B01, A01 | likely (not checked in code) | 1 | FIXLIST |
| r56 C01 darts best | darts | 1 | main chat |
| r56 A01, B01 | likely | 1 | FIXLIST |
| r57 C01 Bank label for Market Sell tab | yes: `ACT.fsell1` set no `uiphWhy` | 1 | FIXED |
| r57 B01, B02 | likely | 1 | FIXLIST |
| r58 C04 Vet price text | yes: `vetCure` charges per pet | 2 | FIXED (text) |
| r58 C01 weather badge | yes: `phClock` only swapped `.uiwxc` | 1 | FIXED |
| r58 B01 friend inside a car | yes (cars per screen) | 2 | FIXLIST (multiplayer job) |
| r58 C02 steps after midnight | likely | 1 | FIXLIST |
| r58 C03 vet benches | yes: no `benchReg` | 1 | FIXED |
| r58 A01 bulb materials | yes | 1 | FIXED (shared materials) |
| Mafia (2 games, 17/17 body taps) | no new finds | - | main chat |

## Round 59 (handled 7 Dec ~21:2x Vilnius, stamp 2026120706)
| Find | Real? | Grade | Done |
|---|---|---|---|
| r59 A01 magazine thumbnail geometry | yes: `magThumb` never freed `buildFurn` output | 2 | FIXED |
| r59 C01 owned sofa colour recolours the other sofa | yes: `magOwned` keeps only the first piece per type | 2 | FIXED (`magOwnC`) |
| r59 B01 mirror figure sweater | yes: baked in the shell | 1 | FIXLIST |
| r57 B02 Duck Dock sign | yes: FrontSide board only | 1 | FIXED |
| r58 C02 steps after midnight | passes on live | 1 | closed |
| Mafia (2 games, 17/17 body taps) | no new finds | - | main chat |


## Round 60 (handled 7 Dec ~23:1x Vilnius, stamp 2026120707)
| Find | Real? | Grade | Done |
|---|---|---|---|
| r60 C01 shell tip names the Home shop | yes: `pickShell` text from before the magazine | 1 | FIXED |
| r60 B01 Pet Show stage text vs a friend's open show | yes: `psTargetLabel` checked `showDone` first | 1 | FIXED |
| r60 B02 fire pole label cut | yes: long label | 1 | FIXED (shorter label) |
| r60 VERIFY (9 rows: r55 C01, r57 C01/B02, r58 C01/C03/C04/A01, r59 A01/C01) | all pass | - | closed |
| Mafia (2 games, 42/42 body taps) | no new finds | - | main chat |
| Lag: Bus Interior 409k (city batches, far hills) | known candidate | - | LAG.md; Library books cut tried and undone |

## Round 61 (handled 8 Dec ~00:3x Vilnius, stamp 2026120709)
| Find | Real? | Grade | Done |
|---|---|---|---|
| r61 B01 Pet Show stage prompt cut | yes: 37-char label | 1 | FIXED (shorter label) |
| r61 B02 claw "empty for today" with a full tray | yes: the limit is per player (`clawDay`) | 1 | FIXED (wording) |
| r61 B03 town pets' bows/hats black on stage | yes: `psModel` re-baked baked outfit meshes, the second bake dropped their vertex colours | 1 | FIXED (outfit parts kept out of the bake) |
| r61 B04 two players at one claw cabinet | yes | 1 | FIXLIST |
| r61 VERIFY (r60 C01/B01/B02, Library lag undo) | all pass (B01 gave B01 above) | - | closed |
| Mafia (2 games, 16/16 body taps) | no new finds | - | main chat |
| Lag | top: city batches, Pet Shop bear (packed model) | - | no cut this pass |

## Round 62 (handled 8 Dec ~01:2x Vilnius, stamp 2026120710)
| Find | Real? | Grade | Done |
|---|---|---|---|
| r62 C01 home decorating bar: Place/Cancel taps fall through | yes: `#bar` sits in `#hud` (pointer-events none) and the magazine bar `#bar.mgBar` / `.mgb` never turned taps back on (main has it too) | 3 | FIXED (`#bar.mgBar{pointer-events:auto}`) |
| r62 C02 sofa recolour shows "My House" in the Bank | yes: `mrecol`/`mrecolu` missing from `UIPH_ACTW` | 1 | FIXED ("New colour") |
| r62 B01 My room plan shows floor 1 only | yes: `magPlan` filters floor 1 | 1 | FIXLIST (design: which floor to show) |
| r62 VERIFY (r61 B01/B02/B03) | all pass | - | closed |
| Mafia (2 games, 18/18 body taps) | no new finds | - | main chat |
| Lag | top: Tree Park zip tower/landing views 839-895k (city batches looking back over town, r13 A02) | - | no cut this pass (kit running) |

## Round 63 (handled 8 Dec ~02:3x Vilnius, stamp 2026120711)
| Find | Real? | Grade | Done |
|---|---|---|---|
| r63 C01 selling the last piece on the last My stuff spread jumps to the back cover | yes: `renderCatalog` clamps `CAT.pg` over the whole book; My stuff is the last section, so the spread past it is the end | 1 | FIXED (`sellTap` keeps you on the last My stuff spread) |
| r63 B01 sideways iPhone quiz "Favourite spot" label touches the Window choice | yes on 2026120710; main #108 (magazine round 7, e3a4c654) widened the `.mgQr` label column | 1 | main's fix merged in; re-check in round 64 |
| r63 VERIFY (r62 C01 bar buttons, C02 Bank "New colour") | all pass, both floors, 3 screens | - | closed |
| Mafia (2 games, 18/18 body taps) | no new finds | - | main chat |
| Lag | no new top cost | - | no cut this pass (kit running) |

## Round 64 (handled 8 Dec ~03:5x Vilnius, stamp 2026120712)
| Find | Real? | Grade | Done |
|---|---|---|---|
| r64 C01 reload while seated on the bus: wallet gets the fare back, the Bank list keeps only the debit | yes: `saveJSON` lends the fare back to `S.coins` but not to `S.bank` | 1 | FIXED (`saveJSON` adds the +fare row to the saved Bank list, same label as the debit) |
| r64 B01 dark-mode Bank debit hard to read (2.2:1) | yes: `.uibk .out` (and `.in`) one colour for both themes | 1 | FIXED (dark: in #5fe39a, out #ff8aa0, like `.uistw`) |
| r64 VERIFY (r63 C01 last My stuff sale, r63 B01 quiz label) | all pass | - | closed |
| Mafia (2 games, 20/20 body taps) | no new finds | - | main chat |
| Lag | top: Christmas square views 300-414k (city batches) | - | no cut this pass (kit running) |

## Round 65 (handled 8 Dec ~09:5x Vilnius, stamp 2026120713)
| Find | Real? | Grade | Done |
|---|---|---|---|
| r65 B01 light-mode Bank +amount green 3.44:1 on the white row | yes: `.uibk .in` #1f9e5a | 1 | FIXED (#167a45) |
| r65 B02 bus refund row after a reload says "Get on the bus" | yes: `saveJSON` copied the debit's label | 1 | FIXED (`saveJSON` uses `BUS_OFF.label`, like the normal Get off) |
| r65 B03 yard gear action label cut off on iPad and sideways iPhone | yes: `gearLabel` put the long gear name in `#actLbl` (max 300 px) | 1 | FIXED (`gearLabel`: "🐕 Playtime!" / "<pet> is playing! 🐕"; same for every gear) |
| r65 B04 sideways iPhone map chip divider sticks out of the HUD pill | yes: `#bFold` 52 px tall with -11 px margins inherits `#stats .chip+.chip` border | 1 | FIXED (`#stats #bFold` draws the divider as a 2 px background inside the pill) |
| r65 VERIFY (r64 C01 bus refund, B01 dark Bank colours) | all pass | - | closed |
| Mafia (2 games, 25/25 body taps) | no new finds | - | main chat |
| Lag | top: playground views 554-579k (city batches) | - | no cut this pass (kit running) |

## Round 66 (handled 8 Dec ~10:3x Vilnius, stamp 2026120714)
| Find | Real? | Grade | Done |
|---|---|---|---|
| r66 B02 a friend sees your dog's party hat / pink bow black | yes: `mpPetsBuild` baked the outfit parts a second time (lost their colours), as `psModel` did before r61 B03 | 2 (looks broken to every friend) | FIXED (`mpPetsBuild` marks outfit parts `keep` before the bake, like `psModel`) |
| r66 B01 a 14-letter wide pet name hides "is playing!" on the yard gear pill | yes: `gearLabel` used the whole name | 1 | FIXED (`gearLabel`: names over 10 letters show 9 + "…") |
| r66 VERIFY (r65 B01-B04: Bank green, bus refund label, gear labels, map divider) | all pass | - | closed |
| Mafia (2 games, 20/20 body taps) | no new finds | - | main chat |
| Lag | top: Trail Ridge Reverse 837k, Tree Zip Look Back 428k (city batches, farm) | - | no cut this pass (kit running) |

## Rounds 67-69 (handled 8 Dec ~13:2x Vilnius, stamp 2026120801)
| Find | Real? | Grade | Done |
|---|---|---|---|
| r67 B01 claw WIN on your last 10 coins: Play again greyed with no reason (a miss says "Not enough coins") | yes: `clawResult` win branch had no coins note | 1 | FIXED (win branch shows the same "Not enough coins for another try." note) |
| r68 B01 My room plan legend: 12 types clip the last row, 14 types leave markers 13-14 with no row | yes: `magPlan` list `kinds.slice(0,12)` + fixed grid rows | 1 | OPEN -> FIXLIST (magazine page, main chat's magazine work; needs a layout choice: 2 columns more rows or "+N more") |
| r69 B01 first claw card open overnight after 10 wins: old "10 prizes today" note stays next to enabled Play at 07:00 | yes: `dayTick` only flipped the Play button | 1 | FIXED (`dayTick` redraws the first card quietly: `clawOpen(1)`) |
| r67/r68/r69 VERIFY (r66 B01/B02) | pass | - | closed |
| Mafia r67-r69 (6 games, all body taps took) | no new finds | - | main chat |
| Lag r69 | top: Cozy Park slide side 596k (city batches), Flower Corner batch 1 23.7k + outline 23.6k | - | no cut this pass (kit running) |

## Round 70 (handled 8 Dec ~14:2x Vilnius, stamp 2026120802)
| Find | Real? | Grade | Done |
|---|---|---|---|
| r70 B01 School homework Answer key: green answers on mint chips 3.25:1 | yes: `.tkey` color #1f9a57 on #e3f8ec | 1 | FIXED (`.tkey` color #167a45, the Bank's light-mode green: 4.84:1 on the mint chip) |
| r70 VERIFY (r67 B01, r69 B01 claw) | pass on PC/iPad/sideways iPhone, light/dark | - | closed |
| Mafia r70 (2 games, 15/15 body taps) | no new finds | - | main chat |
| Lag r70 | top: Bus Park Stop road view 335k, School front 255k, Fire Station pavement 206k (city batches) | - | no cut this pass (kit running) |

## Round 71 (handled 8 Dec ~15:3x Vilnius, stamp 2026120803)
| Find | Real? | Grade | Done |
|---|---|---|---|
| r71 C01 shared Pet Show: a contestant (host or joined friend) has no Leave on the countdown or stage cards | yes: `psLv` only for watchers | 2 | FIXED for the countdown (`psWaitCard` shows 🚪 Leave; leaving drops your `ps` stamp, so friends get a town pet in the free place; same path as walking out of the park). Stage: OPEN -> FIXLIST (owner's call) |
| r71 VERIFY r70 B01 | tested build 2026120801 (before the fix) | - | re-check in round 72 |
| Mafia r71 (2 games, 16/16 body taps) | no new finds | - | main chat |
| Lag r71 | top: Pet Show stage reverse 565k (city batches), Christmas square 367k-423k | - | no cut this pass (kit running) |

## Round 72 (handled 8 Dec ~16:4x Vilnius, stamp 2026120804)
| Find | Real? | Grade | Done |
|---|---|---|---|
| r72 B01 Clothes Shop selected tab and Buy: white on #c0509f 4.30:1 | yes, and 9 more shops are lower (`SHOPUI_LOOK`, `.shTb.on`, `.shAct`) | 1 | OPEN -> FIXLIST (owner: all 12 shop colours) |
| r72 VERIFY r70 B01, r71 C01 | pass | - | closed |
| Mafia r72 (2 games, 14/14 body taps) | no new finds | - | main chat |
| Lag r72 | top: Tree Park landing / Duck Dock views 750k-882k (town batches across the lake); interiors under 25k | - | leak cut instead: r56 A01 |
| FIXLIST r55 C02 adopt name, r56 A01 Clothes Shop thumbnail meshes | yes | 1 | FIXED (2026120804) |

## Round 73 (handled 8 Dec ~17:4x Vilnius, stamp 2026120805)
| Find | Real? | Grade | Done |
|---|---|---|---|
| r73 B01 host places a wardrobe over a standing Friends Lane guest: guest stays inside it, view dark until they walk | yes: `visFill` rebuilds `L.dcols` but a standing guest is only pushed out when moving | 2 | FIXED (`visFill` ends with `collideXZ` on the guest when not sitting: they step out of new solid furniture at once) |
| r73 A01 own home lit floor lamp Move + Cancel leaves 2 material refs per cycle | yes: `removeHomeItem` -> `mpFreeAv` frees geometry and sprites only; each lamp builds its own shade material and floor-pool material | 1 | FIXED (`lampFree(g)` in `removeHomeItem` and the visit rebuild; shared pool picture kept) |
| r73 shop contrast audit (12 shops) | already r72 B01 on FIXLIST | - | owner's call |
| Mafia r73 (2 games, 16/16 body taps) | no new finds | - | main chat |
| Lag r73 | top: stables/farm reverse views 847k-919k, garden reverse 438k, bus interior 436k (town batches seen across) | - | no cut this pass (kit running) |

## Round 74 (handled 8 Dec ~18:2x Vilnius, stamp 2026120806)
| Find | Real? | Grade | Done |
|---|---|---|---|
| r74 C01 photo result card: Escape -> `ACT.ptlater` set the paid booking back to 'go' (the card is `lock`, so Escape skipped closePanel); reload paid it again | yes | 2 | FIXED (`ACT.ptlater` on a paid shoot (`PHO.res` or `o.st==='done'`) runs `ACT.ptbye`) |
| r74 C02 sideways iPhone: Photos/Rosie row tapped, right pane stays Town chat, row marked read | yes: `uiphPaneFirst` puts the app on `gc`; `ACT.chat` set `PH.chat` only | 2 | FIXED (`ACT.chat` switches `PH.app` to `msg`) |
| r74 A01 photographer auto-framing 109-273 ms (SwiftShader) | partly: slow host timing | 2 | OPEN -> FIXLIST |
| r74 B01 tent name badges overlap, B02 sleeping friend open eyes | yes | 1 | OPEN -> FIXLIST |
| r74 VERIFY r73 B01/A01 | tested build 2026120804 (before the fix) | - | re-check in round 75 |
| Mafia r74 (2 games, 9/9 body taps) | no new finds | - | main chat |
| Lag r74 | top: Pond east reeds 614k, Market Street from bakery 567k, playground slide 539k (town batches) | - | no cut this pass (kit running) |

## Round 75 (handled 8 Dec ~19:2x Vilnius, stamp 2026120807)
| Find | Real? | Grade | Done |
|---|---|---|---|
| r75 C01 dance practice: no way out mid-song (61 s); Escape on PC did nothing, touch has only the note buttons | yes: the keydown Escape branch never looked at `DANCE.on` | 1 | FIXED for PC (Escape during a practice round with the Dance Buddy or a pet, `DANCE.bot`, and no open card runs `dnEnd('quit')` -> Practice done card; duets unchanged). Touch Leave button = new HUD button -> FIXLIST (owner's call) |
| r75 C02 Map opened (M) during PC practice: arrows go to the dance, the Map does not pan | yes: `DN_KEYS` routing ran before `mapKeys` | 1 | FIXED (`mapKeys` first when the Map is open) |
| r75 VERIFY r73 B01/A01 | PASS | - | - |
| r75 VERIFY r74 C01/C02 | tested 2026120805 (before the fix) | - | re-check in round 76 |
| Mafia r75 (2 games, 12/12 body taps) | no new finds | - | main chat |
| Lag r75 | top: Zoo window from the crossing 297k (city batches), Pet Shop front 189k, arcade window street 166k | - | no cut this pass (kit running) |

## Round 76 (handled 8 Dec ~20:3x Vilnius, stamp 2026120808)
| Find | Real? | Grade | Done |
|---|---|---|---|
| r76 C01 Flower Shop card open across the hours change: sign stays OPEN after closing, the CLOSED shutter stays after opening | yes: `dayTick` only refreshed the Market sell button and the hours note, `shopFrame` draws sign/shutter once | 2 | FIXED (`dayTick`: an open shop card is redrawn with `SHUI.open()` and `SHUI.rs=1`, as the resize redraw does: same page, no talk sound) |
| r76 B01 a friend in the Salon aisle hides the customer while the styling card is up | yes: nothing hid peers in the styling view | 2 | FIXED (`hsTick`: while the styling card is open, friends in the salon and their pets are not drawn for you, as in the claw view r36 B02; they still see you) |
| r76 VERIFY r74 C01/C02 | PASS | - | - |
| r76 VERIFY r75 C01/C02 | tested 2026120806 (before the fix) | - | re-check in round 77 |
| Mafia r76 (2 games, 19/19 body taps) | no new finds | - | main chat |
| Lag r76 | top: Christmas gift ground from west 479k, Flowers front sign east 422k, Xmas square 313k (town batches) | - | no cut this pass (kit running) |

## Round 77 + final fix pass (8-9 Dec, main chat; hunt loop paused by the owner; stamp unchanged 2026120808, the release sets it)
| Find | Real? | Grade | Done |
|---|---|---|---|
| r74 A01 photographer auto-framing 109-273 ms, 6+ occlusion rays through the whole town | yes: each ray tested every triangle of 93 town pieces over 3k triangles (677k) | 2 | FIXED (`ptOcc`: pieces over 3,000 triangles are cut once per photo place to the triangles inside the rays' box (kept while the piece has not moved or changed); `ptView`/`ptHid` ray the cut copies. Probe on 4 places x 198 camera spots: same answer every time (198/198 views, 594/594 hidden checks), same camera spot picked; ray time 29-39 -> 5-10 ms per view; a framing 28-61 -> 6-39 ms) |
| r77 B01 friend's pet yard play (agility course, splash tub) not shown to the watcher | yes | 1 | OPEN -> FIXLIST (same as r45 B01: design question, multiplayer send of gear phase) |
| r77 A01 School entrance hall lockers/trophy cabinet drawn facing the exit (2,184 tris, 2 draws) | yes | 1 | OPEN -> FIXLIST (needs a bounded bake and a pixel proof; not a few lines) |
| r77 VERIFY r75 C01/C02, r76 C01/B01 | PASS | - | closed |
| r71 C01 rest (Leave on stage), r75 C01 rest (touch Leave in dance practice), r72 B01 shop colours | owner's call | - | still OPEN on FIXLIST |
