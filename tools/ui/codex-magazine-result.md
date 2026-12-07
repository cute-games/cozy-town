# Furniture magazine result

Round 7 from `c993ffc3`, build 2026120707. [Round 6 results](https://github.com/cute-games/cozy-town/blob/76938aced0aae5bfbefd213d28334f52579227aa/tools/ui/codex-magazine-result.md).

| Item | Commit | Change |
| --- | --- | --- |
| 1 | `fca155e1` | Replaces the remaining room photos with furniture cards. Short final spreads share their items across both pages. |
| 2 | `1788427e` | Uses coloured pictures for the remaining chapter and activity icons, including the Fun heart. |
| 3 | `6220edd6` | Adds clear Buy and Paint pictures and a labelled Goes with row. The iPhone related cards fit above the footer. |
| 4 | `91812ecf` | Keeps the HUD coin chip clear of the first iPhone tab and restores the quiz title. |
| 5 | `e3a4c654` | Gives quiz labels and choices enough width. Favourite place wraps in full. |
| 6 | `d236f985` | Insets the close tab and finishes the spread with furniture pictures, a house illustration and a Contents button. |

## Probe pictures

| Profile | Contents | Seats | Kitchen | My stuff | Detail | Closing spread | Lamps | Quiz start | Quiz result | Locked gift | Armed sale |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| iPad 1180×820 light | [Contents](codex-shots/ipad-spread-1.png) | [Seats](codex-shots/ipad-spread-3.png) | [Kitchen](codex-shots/ipad-spread-14.png) | [My stuff](codex-shots/ipad-my-stuff.png) | [Detail](codex-shots/ipad-detail-sofa.png) | [Back cover](codex-shots/ipad-end.png) | [Lamps](codex-shots/ipad-lamps.png) | [Quiz start](codex-shots/ipad-quiz-start.png) | [Quiz result](codex-shots/ipad-quiz-result.png) | [Locked gift](codex-shots/ipad-my-stuff-lock.png) | [Armed sale](codex-shots/ipad-my-stuff-armed.png) |
| iPhone 844×390 dark | [Contents](codex-shots/iphone-spread-1.png) | [Seats](codex-shots/iphone-spread-3.png) | [Kitchen](codex-shots/iphone-spread-14.png) | [My stuff](codex-shots/iphone-my-stuff.png) | [Detail](codex-shots/iphone-detail-sofa.png) | [Back cover](codex-shots/iphone-end.png) | [Lamps](codex-shots/iphone-lamps.png) | [Quiz start](codex-shots/iphone-quiz-start.png) | [Quiz result](codex-shots/iphone-quiz-result.png) | [Locked gift](codex-shots/iphone-my-stuff-lock.png) | [Armed sale](codex-shots/iphone-my-stuff-armed.png) |
| PC 1366×768 light | [Contents](codex-shots/pc-spread-1.png) | [Seats](codex-shots/pc-spread-3.png) | [Kitchen](codex-shots/pc-spread-14.png) | [My stuff](codex-shots/pc-my-stuff.png) | [Detail](codex-shots/pc-detail-sofa.png) | [Back cover](codex-shots/pc-end.png) | [Lamps](codex-shots/pc-lamps.png) | [Quiz start](codex-shots/pc-quiz-start.png) | [Quiz result](codex-shots/pc-quiz-result.png) | [Locked gift](codex-shots/pc-my-stuff-lock.png) | [Armed sale](codex-shots/pc-my-stuff-armed.png) |

## Checks

- Chromium captures cover PC light, iPad light and sideways iPhone dark. The quiz title and final answer row were fully visible, the coin chip cleared the tabs, and the closing button returned to Contents.
- Related thumbnails measured 64 × 64 px on iPhone and the related cards fit above the footer.
- Home Shop passed **12/12**, with 115 buyable pieces. The A3 lists matched exactly at 58 lists and 916 names.
- The sofa sale still armed, expired without selling and paid 125 coins on confirmation. The locked gift stayed locked.
- Joined size decreased by 224 bytes. The build stamp, asset hashes and dance-test stayed unchanged.
