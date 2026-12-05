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
