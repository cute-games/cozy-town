# Furniture magazine result

Round 9 from `d9347752`, build 2026120709. [Round 8 results](https://github.com/cute-games/cozy-town/blob/fb0caabb22ce102fc20c5789aef2b76dbe83b188/tools/ui/codex-magazine-result.md).

| Item | Commit | Change |
| --- | --- | --- |
| 1 | `66d80e4f` | Gives Contents a colourful open book, Close a pink button picture, page turns filled arrows and New in a cluster of coloured stars. Contents tiles show pictures and page numbers. |
| 2 | `b77e7977` | Fits 44 px controls, seven tabs and all six quiz rows on sideways iPhone. Adds padding to the quiz results and gives hearts their own space. |
| 3 | `89ba07bf` | Widens the spread on desktop. |
| 4 | `a972d408` | Uses one heading size per screen across Contents, the quiz, sections, details and the closing spread. |
| 5 | `2710627e` | Brings the Neon sign and Paper lantern closer with a clearer angle and keeps them lit in the photographs. |
| 6 | `7d534b14` | Removes the mark under the disabled arrow, outlines the end-page close tab, widens the sell and lock pills by 6 px and brightens the My stuff basket. |

## Probe pictures

| Profile | Contents | Seats | Kitchen | My stuff | Detail | Closing spread | Lamps | Quiz start | Quiz result | Locked gift | Armed sale |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| iPad 1180×820 light | [Contents](codex-shots/ipad-spread-1.png) | [Seats](codex-shots/ipad-spread-3.png) | [Kitchen](codex-shots/ipad-spread-14.png) | [My stuff](codex-shots/ipad-my-stuff.png) | [Detail](codex-shots/ipad-detail-sofa.png) | [Back cover](codex-shots/ipad-end.png) | [Lamps](codex-shots/ipad-lamps.png) | [Quiz start](codex-shots/ipad-quiz-start.png) | [Quiz result](codex-shots/ipad-quiz-result.png) | [Locked gift](codex-shots/ipad-my-stuff-lock.png) | [Armed sale](codex-shots/ipad-my-stuff-armed.png) |
| iPhone 844×390 dark | [Contents](codex-shots/iphone-spread-1.png) | [Seats](codex-shots/iphone-spread-3.png) | [Kitchen](codex-shots/iphone-spread-14.png) | [My stuff](codex-shots/iphone-my-stuff.png) | [Detail](codex-shots/iphone-detail-sofa.png) | [Back cover](codex-shots/iphone-end.png) | [Lamps](codex-shots/iphone-lamps.png) | [Quiz start](codex-shots/iphone-quiz-start.png) | [Quiz result](codex-shots/iphone-quiz-result.png) | [Locked gift](codex-shots/iphone-my-stuff-lock.png) | [Armed sale](codex-shots/iphone-my-stuff-armed.png) |
| PC 1366×768 light | [Contents](codex-shots/pc-spread-1.png) | [Seats](codex-shots/pc-spread-3.png) | [Kitchen](codex-shots/pc-spread-14.png) | [My stuff](codex-shots/pc-my-stuff.png) | [Detail](codex-shots/pc-detail-sofa.png) | [Back cover](codex-shots/pc-end.png) | [Lamps](codex-shots/pc-lamps.png) | [Quiz start](codex-shots/pc-quiz-start.png) | [Quiz result](codex-shots/pc-quiz-result.png) | [Locked gift](codex-shots/pc-my-stuff-lock.png) | [Armed sale](codex-shots/pc-my-stuff-armed.png) |

## Checks

- Chromium captured all 33 pictures on PC light, iPad light and sideways iPhone dark. All three profiles reported zero page errors.
- On sideways iPhone, the chapter tabs and quiz answer targets measured at least 44 px. The tabs cleared the coin chip by 9 px and the screen bottom by 29 px. The last quiz row cleared the footer by 6.8 px, and the result pictures cleared the hearts by at least 11.2 px.
- The PC book grew from 960 × 640 to 1,120 × 640 px. The iPad and iPhone book dimensions matched round 8.
- The quiz revealed one row at a time. The locked gift kept its Place button, and the sofa sale expired without selling before paying 125 coins on confirmation.
- The A3 lists matched exactly at 58 lists and 916 names.
- Joined size grew by 1,741 bytes.
- Home Shop passed 12/12 with all 115 buyable pieces.
