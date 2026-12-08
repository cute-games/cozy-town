# Furniture magazine result

Round 8 from `5c75f702`, build 2026120708. [Round 7 results](https://github.com/cute-games/cozy-town/blob/93be0d16a5dc3656824c9711305777a588695fc6/tools/ui/codex-magazine-result.md).

| Item | Commit | Change |
| --- | --- | --- |
| 1 | `8d15b8f6` | Gives the six orange Contents tiles filled pictures. |
| 2 | `f3cb3024` | Makes the My stuff box picture bigger and uses a warmer tab colour. |
| 3 | `8eaa3bac` | Puts the gift lock in a grey 64 × 44 px pill, the same size as Sell. Place stays active. |
| 4 | `f9598e23` | Clears the coin chip by 9 px on sideways iPhone and keeps all tabs in view. |
| 5 | `768fd368` | Keeps quiz words together and fits all three result cards and their hearts above the footer. |
| 6 | `0b2a284a` | Finishes the Cozy Home closing spread with its pink close tab, a disabled next corner and a way back to Contents. |
| 7 | `46ce53d1` | Updates toast placement on state changes and cancels pending magazine work when the book closes. |

## Probe pictures

| Profile | Contents | Seats | Kitchen | My stuff | Detail | Closing spread | Lamps | Quiz start | Quiz result | Locked gift | Armed sale |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| iPad 1180×820 light | [Contents](codex-shots/ipad-spread-1.png) | [Seats](codex-shots/ipad-spread-3.png) | [Kitchen](codex-shots/ipad-spread-14.png) | [My stuff](codex-shots/ipad-my-stuff.png) | [Detail](codex-shots/ipad-detail-sofa.png) | [Back cover](codex-shots/ipad-end.png) | [Lamps](codex-shots/ipad-lamps.png) | [Quiz start](codex-shots/ipad-quiz-start.png) | [Quiz result](codex-shots/ipad-quiz-result.png) | [Locked gift](codex-shots/ipad-my-stuff-lock.png) | [Armed sale](codex-shots/ipad-my-stuff-armed.png) |
| iPhone 844×390 dark | [Contents](codex-shots/iphone-spread-1.png) | [Seats](codex-shots/iphone-spread-3.png) | [Kitchen](codex-shots/iphone-spread-14.png) | [My stuff](codex-shots/iphone-my-stuff.png) | [Detail](codex-shots/iphone-detail-sofa.png) | [Back cover](codex-shots/iphone-end.png) | [Lamps](codex-shots/iphone-lamps.png) | [Quiz start](codex-shots/iphone-quiz-start.png) | [Quiz result](codex-shots/iphone-quiz-result.png) | [Locked gift](codex-shots/iphone-my-stuff-lock.png) | [Armed sale](codex-shots/iphone-my-stuff-armed.png) |
| PC 1366×768 light | [Contents](codex-shots/pc-spread-1.png) | [Seats](codex-shots/pc-spread-3.png) | [Kitchen](codex-shots/pc-spread-14.png) | [My stuff](codex-shots/pc-my-stuff.png) | [Detail](codex-shots/pc-detail-sofa.png) | [Back cover](codex-shots/pc-end.png) | [Lamps](codex-shots/pc-lamps.png) | [Quiz start](codex-shots/pc-quiz-start.png) | [Quiz result](codex-shots/pc-quiz-result.png) | [Locked gift](codex-shots/pc-my-stuff-lock.png) | [Armed sale](codex-shots/pc-my-stuff-armed.png) |

## Checks

- Chromium captured 33 pictures across PC light, iPad light and sideways iPhone dark. All profiles revealed the quiz four choices at a time, showed three results with hearts, and returned from the closing spread to Contents.
- The sideways iPhone probe measured a 9 px coin-to-tab gap. The next corner reported disabled on the last spread. All tabs were fully in view.
- Closing the book during a pending sale confirmation and paint preview cleared both timers and the book DOM. The next 60 frames made zero calls to magazine toast sync, thumbnail generation or catalog rendering. Overall CPU and frame time were not benchmarked.
- Home Shop passed **12/12**, with 115 buyable pieces. The A3 lists matched exactly at 58 lists and 916 names.
- The sofa sale armed, expired without selling and paid 125 coins on confirmation. The locked gift stayed locked.
- Joined size grew by 2,202 bytes. The build stamp, asset hashes and dance-test stayed unchanged.
