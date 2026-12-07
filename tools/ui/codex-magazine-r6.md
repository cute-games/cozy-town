# Codex magazine round 6: owner's play-test notes (7 Dec, 22:49-22:55)
Branch: `claude/mag-codex-r6` (made from main 3820928, stamp 2026120706). Same rules as before: one commit per item, no stamp / ?v= / dance-test, re-shoot the probe pictures on 3 devices, write `tools/ui/codex-magazine-result.md`, push. Owner: "keep a unified system across".

1. Coins: the coin pill goes back to its ORIGINAL place (the game's normal coin chip in the screen corner, as everywhere else in the game), not on top of the book.
2. Delete the room-picture strip at the bottom of the spreads, everywhere ("delete it from everywhere").
3. Delete the floor-plan / occupied-space grid on item pages, everywhere (and the "1 m" bar with it).
4. Icons: the new thin line icons are less friendly. Go back to friendlier pictures, like the old ones before your change: small coloured pictures (real furniture thumbnails or the earlier friendly icons) on tabs and Contents.
5. Buttons designed into the book: Contents, close and the page-turn arrows become part of the book itself, e.g. folded paper corners you tap to turn pages, a ribbon/bookmark for Contents, a paper-clip or tab for close. This frees the side space so the book can be BIGGER, above all on phones. Touch targets still 44 px or more.
6. My stuff: the box/tray tab and the "place into my home" (house + arrow) button are not clear to a kid. Before the book it was clear: the old 📦 My stuff list. Bring that back as a PAGE inside the book (the "In storage" spread becomes "My stuff"): each thing with its picture, a clear Place button and the old sell button. Use a clear My stuff picture on its tab too (a box full of your own things, not an empty outline).
7. Selling: the old sell-back was better. Bring back its look and rules exactly: button `💰 N` with a red `-50%` tag, half the shop price (`sellPrice`), first tap arms it (`✓ N` for 3 s), second tap sells, locked gifts show 🔒 (`sellBtn`/`sellTap` in js/03-game.js). Place and Sell buttons in the same style as the rest of the game's buttons.
8. Quiz (owner loves it, expand it): 6 questions, each with 4 answers, shown as a 6x4 grid; only the first row is open, each next row reveals after you answer the row before. Then "Find out!" gives a proper result: your piece big, plus 2 more matching pieces, each with the heart (dream) and a way to open its page. Result from the answers only (no Math.random for anything shared).

Must hold: old saves keep everything; check-home-shop 12/12; A3 counts the same; selling pays exactly half as before; nothing a player owns disappears.
