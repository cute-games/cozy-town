# Furniture magazine result

Round 2 from `b99dd903`, build 2026120703. This updates the [round 1 result](https://github.com/cute-games/cozy-town/blob/d2c3922c7aef6fc5ea5c9e4e0ad18049b3db6a36/tools/ui/codex-magazine-result.md).

| Item | Commit | Change |
| --- | --- | --- |
| 1 | `de7f6ffe` | One thin strip per side on the landscape iPhone. The current section and its neighbours have picture tabs. The remaining section colours form a narrow index that opens Contents. |
| 2 | `8962ee43` | Tabs, swatches and detail Back use 44×44 px minimum targets. |
| 3 | `591b2682` | The left page stack grows as the right shrinks. The current colour runs along a 7 px band on both outside page edges. |
| 4 | `f95e3aef` | Solid, high-contrast 14 px badges in the page footer and Contents. |
| 5 | `ecee2077` | Section headings appear on the left. Details use an ownership tick, offer a price where a colour change costs coins, and use an icon for Place. Buy and Sell retain short labels. |
| 6 | `db129b4e` | Phone swatches run in one row or a grid of three, and related furniture uses the same card treatment as the catalogue. |
| 7 | `b6031b86` | Lamp markers sit directly on the pictures. The neon sign clears the window and the remaining cards fill the left page. |
| 8 | `ec76297b` | The tabs and Contents share one bold line-icon set, including the house-and-arrow Place icon in storage. The dark-mode book uses cream paper. |

## Probe pictures

| Profile | Contents | Seats | Later section | In storage | Detail | Near the end | Lamps |
| --- | --- | --- | --- | --- | --- | --- | --- |
| iPad 1180×820 light | [Contents](codex-shots/ipad-spread-1.png) | [Seats](codex-shots/ipad-spread-3.png) | [Later section](codex-shots/ipad-spread-14.png) | [In storage](codex-shots/ipad-my-stuff.png) | [Detail](codex-shots/ipad-detail-sofa.png) | [Back cover spread](codex-shots/ipad-end.png) | [Lamps](codex-shots/ipad-lamps.png) |
| iPhone 844×390 dark | [Contents](codex-shots/iphone-spread-1.png) | [Seats](codex-shots/iphone-spread-3.png) | [Later section](codex-shots/iphone-spread-14.png) | [In storage](codex-shots/iphone-my-stuff.png) | [Detail](codex-shots/iphone-detail-sofa.png) | [Back cover spread](codex-shots/iphone-end.png) | [Lamps](codex-shots/iphone-lamps.png) |
| PC 1366×768 light | [Contents](codex-shots/pc-spread-1.png) | [Seats](codex-shots/pc-spread-3.png) | [Later section](codex-shots/pc-spread-14.png) | [In storage](codex-shots/pc-my-stuff.png) | [Detail](codex-shots/pc-detail-sofa.png) | [Back cover spread](codex-shots/pc-end.png) | [Lamps](codex-shots/pc-lamps.png) |

## Checks

- The book held its size across the spread probes. The tab sweep checked section placement, the current marker, arrow clearance and 44 px hit targets on all three profiles.
- The Home Shop check passed 12/12, and all 115 buyable pieces were present.
- A3 still lists 916 names across 58 lists. N12 old-save furniture totals are unchanged. N36 still places all 76 pieces and reports the same four existing ceiling-light height failures.
- Joined size grew by 5,326 bytes. Build stamp, asset hashes and dance-test stayed unchanged.
