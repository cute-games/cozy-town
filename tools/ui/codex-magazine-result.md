# Furniture magazine result

Round 11 from `010143ae`, build 2026120709. [Round 10 results](https://github.com/cute-games/cozy-town/blob/c5ac33105b575dfc46db4a06db86482c07f2a556/tools/ui/codex-magazine-result.md).

| Item | Commit | Change |
| --- | --- | --- |
| 1 | `7de3ed04` | Layers the tabs over both page edges and widens the active one, including on the final spread. |
| 2 | `70ae0a05` | Restores regular-size cards on short Lamps spreads and renders the Lamps thumbnails at 400 px on a light backing. |
| 3 | `1532df57` | Enlarges phone quiz labels and the two extra pictures, and moves all three hearts into the label row. |
| 4 | `02636a64` | Matches teal Place buttons, replaces the armed sale glyph with a filled check, and makes page-turn arrows thicker. |
| 5 | `32542fce` | Makes Contents tiles at least 56 px and tightens group spacing. Tiles show pictures and page numbers. |
| 6 | `d9101712` | Enlarges and centres the last spread’s cards and shows a lock in the disabled next corner. |

## Probe pictures

| Profile | Contents | Seats | Kitchen | My stuff | Detail | Closing spread | Lamps | Quiz start | Quiz result | Locked gift | Armed sale |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| iPad 1180×820 light | [Contents](codex-shots/ipad-spread-1.png) | [Seats](codex-shots/ipad-spread-3.png) | [Kitchen](codex-shots/ipad-spread-14.png) | [My stuff](codex-shots/ipad-my-stuff.png) | [Detail](codex-shots/ipad-detail-sofa.png) | [Back cover](codex-shots/ipad-end.png) | [Lamps](codex-shots/ipad-lamps.png) | [Quiz start](codex-shots/ipad-quiz-start.png) | [Quiz result](codex-shots/ipad-quiz-result.png) | [Locked gift](codex-shots/ipad-my-stuff-lock.png) | [Armed sale](codex-shots/ipad-my-stuff-armed.png) |
| iPhone 844×390 dark | [Contents](codex-shots/iphone-spread-1.png) | [Seats](codex-shots/iphone-spread-3.png) | [Kitchen](codex-shots/iphone-spread-14.png) | [My stuff](codex-shots/iphone-my-stuff.png) | [Detail](codex-shots/iphone-detail-sofa.png) | [Back cover](codex-shots/iphone-end.png) | [Lamps](codex-shots/iphone-lamps.png) | [Quiz start](codex-shots/iphone-quiz-start.png) | [Quiz result](codex-shots/iphone-quiz-result.png) | [Locked gift](codex-shots/iphone-my-stuff-lock.png) | [Armed sale](codex-shots/iphone-my-stuff-armed.png) |
| PC 1366×768 light | [Contents](codex-shots/pc-spread-1.png) | [Seats](codex-shots/pc-spread-3.png) | [Kitchen](codex-shots/pc-spread-14.png) | [My stuff](codex-shots/pc-my-stuff.png) | [Detail](codex-shots/pc-detail-sofa.png) | [Back cover](codex-shots/pc-end.png) | [Lamps](codex-shots/pc-lamps.png) | [Quiz start](codex-shots/pc-quiz-start.png) | [Quiz result](codex-shots/pc-quiz-result.png) | [Locked gift](codex-shots/pc-my-stuff-lock.png) | [Armed sale](codex-shots/pc-my-stuff-armed.png) |

## Checks

- Chromium captured 33 pictures across PC light, iPad light and sideways iPhone dark.
- The final spread keeps My stuff active. The phone probe hit both edges of all seven tabs, with widths of 46 px and 52 px for the active tab. The tab stack still cleared the screen bottom by 29 px.
- Phone quiz labels measured 14 px and answer targets measured 44 px. The two smaller result images grew from about 38 px to 48 px tall, with the hearts in the label row below them.
- The short Lamps spread showed the Neon sign and Paper lantern at 400 × 400 px. The 2× light backing is limited to the Lamps cards so the chapter tab and Contents keep transparent pictures.
- Joined size grew by 1,990 bytes.
- Sideways iPhone Contents tiles measured at least 56 × 56 px and cleared the footer.
- Home Shop passed 12/12 with 115 buyable pieces. The A3 lists matched exactly at 58 lists and 916 names.
