# Furniture magazine result

Round 6 from `11bb64bf`, build 2026120706. [Round 5 results](https://github.com/cute-games/cozy-town/blob/7a3d868d5f7e07932fef28716ef63a39243dd928/tools/ui/codex-magazine-result.md).

| Item | Commit | Change |
| --- | --- | --- |
| 1 | `609ff9c0` | Shows the live game coin chip in its usual screen corner. |
| 2 | `ad5c1f8a` | Removes the bottom picture strip and its reserved space. |
| 3 | `6d3e7764` | Removes the item detail footprint drawing. |
| 4 | `dec600d1` | Uses coloured furniture pictures for the tabs and Contents, plus illustrated symbols for activity pages. |
| 5 | `86b7de5c` | Integrates the Contents ribbon, close tab and folding page corners. The sideways iPhone book is 738 px wide, up from 612 px. |
| 6 | `cc61a6eb` | Restores My stuff as paged rows with a photo, Place and a tab icon showing a filled box. |
| 7 | `03fda6f4` | Uses the existing sell button and transaction for stored pieces. |
| 8 | `3ed4bfd4` | Six four-choice rows reveal in order. Find out shows one main and two related pieces with hearts and item links. |

## Probe pictures

| Profile | Contents | Seats | Kitchen | My stuff | Detail | Closing spread | Lamps | Quiz start | Quiz result | Locked gift | Armed sale |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| iPad 1180×820 light | [Contents](codex-shots/ipad-spread-1.png) | [Seats](codex-shots/ipad-spread-3.png) | [Kitchen](codex-shots/ipad-spread-14.png) | [My stuff](codex-shots/ipad-my-stuff.png) | [Detail](codex-shots/ipad-detail-sofa.png) | [Back cover](codex-shots/ipad-end.png) | [Lamps](codex-shots/ipad-lamps.png) | [Quiz start](codex-shots/ipad-quiz-start.png) | [Quiz result](codex-shots/ipad-quiz-result.png) | [Locked gift](codex-shots/ipad-my-stuff-lock.png) | [Armed sale](codex-shots/ipad-my-stuff-armed.png) |
| iPhone 844×390 dark | [Contents](codex-shots/iphone-spread-1.png) | [Seats](codex-shots/iphone-spread-3.png) | [Kitchen](codex-shots/iphone-spread-14.png) | [My stuff](codex-shots/iphone-my-stuff.png) | [Detail](codex-shots/iphone-detail-sofa.png) | [Back cover](codex-shots/iphone-end.png) | [Lamps](codex-shots/iphone-lamps.png) | [Quiz start](codex-shots/iphone-quiz-start.png) | [Quiz result](codex-shots/iphone-quiz-result.png) | [Locked gift](codex-shots/iphone-my-stuff-lock.png) | [Armed sale](codex-shots/iphone-my-stuff-armed.png) |
| PC 1366×768 light | [Contents](codex-shots/pc-spread-1.png) | [Seats](codex-shots/pc-spread-3.png) | [Kitchen](codex-shots/pc-spread-14.png) | [My stuff](codex-shots/pc-my-stuff.png) | [Detail](codex-shots/pc-detail-sofa.png) | [Back cover](codex-shots/pc-end.png) | [Lamps](codex-shots/pc-lamps.png) | [Quiz start](codex-shots/pc-quiz-start.png) | [Quiz result](codex-shots/pc-quiz-result.png) | [Locked gift](codex-shots/pc-my-stuff-lock.png) | [Armed sale](codex-shots/pc-my-stuff-armed.png) |

## Checks

- Chromium probe captures cover PC light, iPad light and sideways iPhone dark. All four book controls have at least 44 px hit targets. No bottom strip, item footprint drawing or duplicate coin pill remained.
- Home Shop passed **12/12**, with 115 buyable pieces. The A3 lists matched exactly at 58 lists and 916 names.
- The sofa sale armed without changing cash or inventory, expired without selling, then paid 125 coins on confirmation for a single 250-coin sofa. A locked gift showed the lock and stayed in My stuff.
- The quiz opened only the first row and rejected a skipped row. The three result pieces each showed a heart and an item-page link.
- Joined size grew by 1,630 bytes. The build stamp, asset hashes and dance-test stayed unchanged.
