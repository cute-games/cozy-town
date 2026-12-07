# Furniture magazine result

Round 3 from `eb83ea9b`, build 2026120703. [Round 2 results](https://github.com/cute-games/cozy-town/blob/19e887e094bd95b4a533ab240410290ba480eb0e/tools/ui/codex-magazine-result.md).

| Item | Commit | Change |
| --- | --- | --- |
| 1 | `cc86c948` | Seven grouped bookmarks in distinct colours on all devices. Read and current groups sit at the left edge, upcoming groups at the right. The separate Contents button still opens the full picture index. |
| 2 | `89ef4a1b` | Layered paper stacks grow from 2 to 14 px on the left and shrink from 14 to 2 px on the right. The active group has a 12 px edge band. |
| 3 | `03ce7001` | Solid plum back cover across the full closing spread, with one title. |
| 4 | `3712f1e2` | Close, Contents and arrows use an outer column clear of the pages and tab rails. |
| 5 | `f1d30253` | Ownership tick on the photo, colour price beside the swatches and related pieces on the same detail page. Six swatches fit in one row on landscape iPhone. |
| 6 | `c96b34f3` | Small section headings on the left, icons and coin amounts for Buy and Sell, and a footprint scale without dimension text. |
| 7 | `e6bde6b6` | 15 px page chips and the same card proportions, including Lamps. |

## Probe pictures

| Profile | Contents | Seats | Kitchen | In storage | Detail | Closing spread | Lamps |
| --- | --- | --- | --- | --- | --- | --- | --- |
| iPad 1180×820 light | [Contents](codex-shots/ipad-spread-1.png) | [Seats](codex-shots/ipad-spread-3.png) | [Kitchen](codex-shots/ipad-spread-14.png) | [In storage](codex-shots/ipad-my-stuff.png) | [Detail](codex-shots/ipad-detail-sofa.png) | [Back cover](codex-shots/ipad-end.png) | [Lamps](codex-shots/ipad-lamps.png) |
| iPhone 844×390 dark | [Contents](codex-shots/iphone-spread-1.png) | [Seats](codex-shots/iphone-spread-3.png) | [Kitchen](codex-shots/iphone-spread-14.png) | [In storage](codex-shots/iphone-my-stuff.png) | [Detail](codex-shots/iphone-detail-sofa.png) | [Back cover](codex-shots/iphone-end.png) | [Lamps](codex-shots/iphone-lamps.png) |
| PC 1366×768 light | [Contents](codex-shots/pc-spread-1.png) | [Seats](codex-shots/pc-spread-3.png) | [Kitchen](codex-shots/pc-spread-14.png) | [In storage](codex-shots/pc-my-stuff.png) | [Detail](codex-shots/pc-detail-sofa.png) | [Back cover](codex-shots/pc-end.png) | [Lamps](codex-shots/pc-lamps.png) |

The spread-14 picture now opens the Kitchen section directly on each profile. Lamps have their own separate picture.

## Checks

- The three profiles showed all seven 44 px group buttons without tab, Close, Contents or arrow overlap. The book kept its dimensions and the sampled spreads had no scrolling. The dark iPhone detail showed six 44 px swatches in one row.
- Home Shop passed **12/12**, with 115 buyable pieces. The A3 lists matched exactly at 58 lists and 916 names.
- N12 old-save furniture totals matched the base. N36 placed all 76 pieces and reported the same four existing ceiling-light height failures.
- Joined size grew by 1,155 bytes. The build stamp, asset hashes and dance-test stayed unchanged.
