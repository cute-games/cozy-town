# Furniture magazine result

Round 10 from `51aa70ca`, build 2026120709. [Round 9 results](https://github.com/cute-games/cozy-town/blob/2aa01a05a881a733710affbe96f90c643e4ba8a1/tools/ui/codex-magazine-result.md).

| Item | Commit | Change |
| --- | --- | --- |
| 1 | `f14231e8` | Draws chunky filled pictures for the arrows, ribbon, Close, Buy, Goes with and owned check. |
| 2 | `ebea0c1d` | Makes the phone Goes with row shorter and reserves a gap above the footer. |
| 3 | `575319ba` | Uses 13 px phone quiz labels and makes the first result picture bigger. |
| 4 | `5f0faae8` | Fits larger cards on short Lamps pages and shows the Neon sign more squarely with less blown-out lighting. |
| 5 | `9d5066d7` | Renders detail pictures at twice their displayed size or greater, enlarges the discount tag, and gives pale Contents art darker edges. |
| 6 | `69410b68` | Centers and enlarges the closing pictures, frames the close tab, and carries the folded-paper design into the disabled corner. |

## Probe pictures

| Profile | Contents | Seats | Kitchen | My stuff | Detail | Closing spread | Lamps | Quiz start | Quiz result | Locked gift | Armed sale |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| iPad 1180×820 light | [Contents](codex-shots/ipad-spread-1.png) | [Seats](codex-shots/ipad-spread-3.png) | [Kitchen](codex-shots/ipad-spread-14.png) | [My stuff](codex-shots/ipad-my-stuff.png) | [Detail](codex-shots/ipad-detail-sofa.png) | [Back cover](codex-shots/ipad-end.png) | [Lamps](codex-shots/ipad-lamps.png) | [Quiz start](codex-shots/ipad-quiz-start.png) | [Quiz result](codex-shots/ipad-quiz-result.png) | [Locked gift](codex-shots/ipad-my-stuff-lock.png) | [Armed sale](codex-shots/ipad-my-stuff-armed.png) |
| iPhone 844×390 dark | [Contents](codex-shots/iphone-spread-1.png) | [Seats](codex-shots/iphone-spread-3.png) | [Kitchen](codex-shots/iphone-spread-14.png) | [My stuff](codex-shots/iphone-my-stuff.png) | [Detail](codex-shots/iphone-detail-sofa.png) | [Back cover](codex-shots/iphone-end.png) | [Lamps](codex-shots/iphone-lamps.png) | [Quiz start](codex-shots/iphone-quiz-start.png) | [Quiz result](codex-shots/iphone-quiz-result.png) | [Locked gift](codex-shots/iphone-my-stuff-lock.png) | [Armed sale](codex-shots/iphone-my-stuff-armed.png) |
| PC 1366×768 light | [Contents](codex-shots/pc-spread-1.png) | [Seats](codex-shots/pc-spread-3.png) | [Kitchen](codex-shots/pc-spread-14.png) | [My stuff](codex-shots/pc-my-stuff.png) | [Detail](codex-shots/pc-detail-sofa.png) | [Back cover](codex-shots/pc-end.png) | [Lamps](codex-shots/pc-lamps.png) | [Quiz start](codex-shots/pc-quiz-start.png) | [Quiz result](codex-shots/pc-quiz-result.png) | [Locked gift](codex-shots/pc-my-stuff-lock.png) | [Armed sale](codex-shots/pc-my-stuff-armed.png) |

## Checks

- Chromium captured all 33 pictures across PC light, iPad light and sideways iPhone dark. All three profiles reported zero page errors.
- On sideways iPhone, the Goes with cards cleared the footer by 29 px on the sofa detail page. The detail rendered a 500 × 500 px image with a displayed square of 220 CSS px.
- Phone quiz labels measured 13 px. Answer targets measured at least 44 px, and the final row cleared the footer by 6.8 px. The lead result image was 91 px tall versus 38 px for each of the other two.
- The A3 lists matched exactly at 58 lists and 916 names. The joined bundle grew by 2,101 bytes.
- Home Shop passed 12/12 with all 115 buyable pieces.
