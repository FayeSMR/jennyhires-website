# Local Solutions design version

Source reference: https://jennyhires-git-feat-web-maqueta-faye-jenny-hires.vercel.app/maqueta/solutions

This isolated design copy lives on `codex/solutions-local`. The reference repository is not yet connected. Styles, brand images, and other visible images were saved from the authenticated preview. Editable HTML and local-only interactions reproduce its layout; this is not the original application checkout.

Edit `solutions.html` for content and structure. The reference CSS files preserve its appearance; add future overrides in a separate stylesheet. `local-preview.js` handles local tabs, reveals, and the Ask Jenny preview. No chat messages or files are sent. Other-page links and booking links point to their original destinations.

Run from this worktree:

    python3 -m http.server 4174 --bind 127.0.0.1

Open http://localhost:4174/maqueta/solutions.html

Changes in this worktree stay local until publication is explicitly requested.

## Local revision 2

The hero copy is smaller, and the desktop workspace now reflows within the page so its rightmost badge and text remain visible. The three numbered section labels are removed. The follow-up decision card now uses real buttons with a stable grid, a reserved status line, and one selected state at a time. Overrides live in `local-overrides.css`; interaction updates are in `local-preview.js`.

Checked at 1210, 1024, 390, and 320px: no page overflow, full workspace and badge visibility, and decision buttons remain visible without label overflow. Repeated decision changes keep the card dimensions stable. Changes remain local.

## Local revision 3

Reduced the hero copy again, made its background white, and moved the blue fade to the bottom of the main page. Removed the hero action link and the divider above Candidate discovery. The header now contains direct Solutions, Resources, and Pricing links, with no Who we serve entry or dropdown arrows. Solutions opens locally; Resources and Pricing open their existing reference preview pages.

Verified both external navigation destinations, the mobile menu, repeated decision changes, and absence of horizontal overflow. No browser errors were reported. This revision is local only.
