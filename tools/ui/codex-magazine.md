# Codex task: the furniture magazine, made right (owner 7 Dec 2026)

Owner's words: "magazine should be with those markers like inside the sections, so when you scroll the magazine you see where inside the book you are." "pls no words." "less words is better."

Branch: work on `claude/mag-codex` (made from `claude/no-rename`, stamp 2026120703). One commit per item. Do NOT bump COZY_BUILD, do NOT touch the `?v=` hashes or `dance-test/`: Claude does the split, the stamp and the checks. Push when done; write what you did in `tools/ui/codex-magazine-result.md`.

The magazine code: `js/04-panels.js` (search `openCatalog`, `mag`), its CSS in `css/style-1.css` (the magazine block), the wall rack in `js/02-world.js` (`magRack`). Probe with pictures: `tools/ui/magazine-probe.py` (iPad 1180x820 light, sideways iPhone 844x390 dark, PC 1366x768 light).

## What to make
1. Section tabs like a real tabbed catalogue, on the book's edge, NO words:
   - one tab per section, in book order (New in, Seats, Tables, Beds, Storage, Kitchen, Bath, Lamps, Rugs, Plants, Toys, Decor, then the fun pages and Stored);
   - each tab = its own colour + a small picture (the section's icon or a tiny picture of one of its pieces);
   - where you are shows on the tabs as you turn pages: sections you have passed sit on the left edge, sections still ahead on the right edge (like a real tabbed book); the current section's tab is the one at the page;
   - every page in a section carries its tab colour on the page edge;
   - tap a tab = jump to that section; the Contents tab is a small book/list icon;
   - remove the three worded tabs (Seats, Storage, Fun).
2. Less words everywhere:
   - Contents page: pictures (a piece from each section) with the page number, not word tiles;
   - cut blurbs, notes and labels a kid does not need; prices, "Yours" and button actions stay readable (a picture or icon where a word is not needed);
   - no hint texts (the owner's rule: the UI is clear by itself, like a real object).
3. Keep: page turning (no sliders, no scrolling), one fixed book size on every page, buying, placing, selling, recolouring, In storage, the room plan, quiz, pin board, poster, Spot it, the back cover.

## Rules (must hold)
- Old saves keep everything; nothing a player owns disappears.
- `tools/shop/check-home-shop.py` 12/12 must still pass; the kit lines about furniture (N36, N12, A3 counts) must not change.
- Touch targets at least 44 px; text at least 12 px; fits iPad, sideways iPhone and PC with nothing cut or covering the arrows.
- Few emojis; draw icons in the game's flat toon style.
- Run your probe on all 3 sizes and put the pictures in `tools/ui/codex-shots/` (contents, two spreads in different sections, a spread near the end, a detail page).
