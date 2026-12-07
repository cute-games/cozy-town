# Furniture magazine result

Round 5 from `9d5acde1`, build 2026120703. [Round 4 results](https://github.com/cute-games/cozy-town/blob/0595a1955eb29dc9eaad3384722208ac496012fe/tools/ui/codex-magazine-result.md).

| Item | Commit | Change |
| --- | --- | --- |
| 1 | `9aaa5b72` | Both catalogue pages use the same heading slot and card rows. The right heading slot is blank. |
| 2 | `31049e75` | One room picture per furniture spread shows all its furniture. Lamps keeps its numbered facing-page picture. |
| 3 | `08f063dd` | The wordless closing spread has one continuous motif and a house mark. |
| 4 | `b4a6fa60` | Seven fixed 46 px slots with 4 px gaps. Tabs touch the book and the current tab keeps its colour with a thick outline. |
| 5 | `80d5168d` | The paper stacks progress from 4 to 24 px and back. Both are visible in dark mode. |
| 6 | `26d7881c` | The picture index has seven chapter bands. The 14 px number badges sit below the icons. |
| 7 | `032f7ee8` | Each page reserves a 24 px footer and the corner control sits above it. |
| 8 | `2c99d0ca` | The detail photo and related items fill the available space. Sell uses a new icon, and the coin pill sits inside the fixed book edge. |

## Probe pictures

| Profile | Contents | Seats | Kitchen | In storage | Detail | Closing spread | Lamps |
| --- | --- | --- | --- | --- | --- | --- | --- |
| iPad 1180×820 light | [Contents](codex-shots/ipad-spread-1.png) | [Seats](codex-shots/ipad-spread-3.png) | [Kitchen](codex-shots/ipad-spread-14.png) | [In storage](codex-shots/ipad-my-stuff.png) | [Detail](codex-shots/ipad-detail-sofa.png) | [Back cover](codex-shots/ipad-end.png) | [Lamps](codex-shots/ipad-lamps.png) |
| iPhone 844×390 dark | [Contents](codex-shots/iphone-spread-1.png) | [Seats](codex-shots/iphone-spread-3.png) | [Kitchen](codex-shots/iphone-spread-14.png) | [In storage](codex-shots/iphone-my-stuff.png) | [Detail](codex-shots/iphone-detail-sofa.png) | [Back cover](codex-shots/iphone-end.png) | [Lamps](codex-shots/iphone-lamps.png) |
| PC 1366×768 light | [Contents](codex-shots/pc-spread-1.png) | [Seats](codex-shots/pc-spread-3.png) | [Kitchen](codex-shots/pc-spread-14.png) | [In storage](codex-shots/pc-my-stuff.png) | [Detail](codex-shots/pc-detail-sofa.png) | [Back cover](codex-shots/pc-end.png) | [Lamps](codex-shots/pc-lamps.png) |

## Checks

- Chromium probes ran at 1180×820 iPad light, 844×390 iPhone dark and 1366×768 PC light. The sweep checked fixed tab slots, book bounds, alignment, room-picture count and page footers.
- The dark iPhone fits six 44 px swatches in one row with 64 px related thumbnails.
- Home Shop passed **12/12**, with 115 buyable pieces. The A3 lists matched exactly at 58 lists and 916 names.
- N12 old-save furniture totals matched the base. N36 placed all 76 pieces and reported the same four existing ceiling-light height failures.
- Joined size grew by 3,428 bytes. The build stamp, asset hashes and dance-test stayed unchanged.
