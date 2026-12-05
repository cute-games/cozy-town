# Lag: triangle cuts without a visible change (owner 5 Dec)
Each hunt pass cuts one or two big triangle costs; proof = triangles before -> after in that spot, and a before/after picture pair judged "looks the same" by a helper.

| Pass | Object | Spot | Before | After | Looks the same? |
| --- | --- | --- | ---: | ---: | --- |
| 5 Dec 16:xx (round 16 A01) | Clinic staff on the other floor (Nurse Penny upstairs; the 3 upstairs vets downstairs) hidden by `floorVis` | Vet Room 1 (-3.45,-0.25) / Room 2 (3.8,1.25) / reception (0,2.7), iPad | 15,610 / 13,818 / 16,060 tris; 47 / 42 / 33 draws | 12,892 / 11,088 / 16,048 tris; 32 / 26 / 32 draws | yes (Sonnet helper: rooms the same; only the window view's snow differs, from the weather at a different game hour) |
| 5 Dec 17:xx (round 17 A01) | Ripe kale leaves in the garden: main leaf 9x7 -> 9x6 segments, curls 7x5 -> 7x4 (`buildWinterCrop`) | one ripe kale bed alone, same camera, close and garden distance | 16,864 tris per bed (3 beds 50.6k) | 13,312 per bed (3 beds 39.9k: -10.7k) | yes at garden distance; close-up: 1-2 px rim kinks only (Sonnet helper, 2nd try; a first try with fewer segments, 10,912, looked slightly more angular close up and was undone) |
| 5 Dec 18:xx (round 18 A02) | The 3D scene under the full-screen bus "Next stop" picture is not drawn (`BUS_COVER`, `busRideFx`) | bus outbound from the park / return from the beach | 538,997 / 50,672 tris per frame for ~1.1 s each ride | 0 while covered | yes: nothing of the scene shows under the opaque picture; the new place is drawn again before the picture fades |
| 5 Dec 23:xx (round 21 lag) | Flower Shop stands: leaf balls 10x8 -> 8x6, blossoms 8x6 -> 6x5 segments (`flowerStand`, 45 pots) | Flower Shop door (0,2.45) / at a stand (0,-2.4) / side (2.5,0), iPad | 71,342 / 68,026 / 70,794 tris | 48,834 / 48,226 / 48,730 | yes (Sonnet helper: all three pairs the same; close up only a few slightly sharper leaf points when flipping) |

Candidates (measured by Codex, not cut yet):
- town batches seen across the lake: Tree Park Hard finish looking west 918,006 tris / 616 draws (away: 133,668 / 27) (round 13 A02); Duck Dock facing town 914k / 650 draws (away: 200k / 46) (round 15 A01).
