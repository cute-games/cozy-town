# Furniture magazine result

Base `f9ed4bb9`, build 2026120703.

- `877323b9` adds wordless section tabs. Each tab has its own colour and a furniture picture or a small drawn icon. Passed sections move to the left, upcoming ones stay on the right, and the current section matches the coloured page edges. Tap a tab to jump.
- `edce56ba` makes Contents a picture index with page numbers and trims the editorial copy, hints and duplicate labels. Buying, placing, selling, recolouring and the existing activity spreads remain available.

## Probe pictures

| Profile | Contents | Seats | Later section | In storage | Detail |
| --- | --- | --- | --- | --- | --- |
| iPad 1180×820 light | [Contents](codex-shots/ipad-spread-1.png) | [Seats](codex-shots/ipad-spread-3.png) | [Later section](codex-shots/ipad-spread-14.png) | [In storage](codex-shots/ipad-my-stuff.png) | [Detail](codex-shots/ipad-detail-sofa.png) |
| iPhone 844×390 dark | [Contents](codex-shots/iphone-spread-1.png) | [Seats](codex-shots/iphone-spread-3.png) | [Later section](codex-shots/iphone-spread-14.png) | [In storage](codex-shots/iphone-my-stuff.png) | [Detail](codex-shots/iphone-detail-sofa.png) |
| PC 1366×768 light | [Contents](codex-shots/pc-spread-1.png) | [Seats](codex-shots/pc-spread-3.png) | [Later section](codex-shots/pc-spread-14.png) | [In storage](codex-shots/pc-my-stuff.png) | [Detail](codex-shots/pc-detail-sofa.png) |

## Checks

- Fixed book size across sampled spreads. The book measured 960×640 on PC and iPad and 484×334 on landscape iPhone. The tab sweep checked 44 px hit targets, side changes, the current marker and arrow clearance.
- Home Shop passed **12/12** on iPad and landscape iPhone. The catalogue still shows all 115 buyable pieces.
- A3 name lists were identical to the base, with 58 lists and 916 names.
- N12 passed on both builds. Old-save furniture totals stayed at 43, 7, 7 and 5, and the upgrade kept the same layout.
- N36 matched the base. All 76 pieces still placed. The same four ceiling lights exceed the kit’s model-height threshold on both builds.
- The joined file is 2,333 bytes smaller. The build stamp, asset hashes and dance-test stayed unchanged.
