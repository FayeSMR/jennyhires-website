# Local Solutions design version

Source reference: https://jennyhires-git-feat-web-maqueta-faye-jenny-hires.vercel.app/maqueta/solutions

This isolated design copy lives on `codex/solutions-local`. The reference repository is not yet connected. Styles, brand images, and other visible images were saved from the authenticated preview. Editable HTML and local-only interactions reproduce its layout; this is not the original application checkout.

Edit `solutions.html` for content and structure. The reference CSS files preserve its appearance; add future overrides in a separate stylesheet. `local-preview.js` handles local tabs, reveals, and the Ask Jenny preview. No chat messages or files are sent. Other-page links and booking links point to their original destinations.

Run from this worktree:

    python3 -m http.server 4174 --bind 127.0.0.1

Open http://localhost:4174/maqueta/solutions.html

The local Resources page is at http://localhost:4174/maqueta/resources.html. Its video reuses `../assets/video/jenny-hires-launch.mp4`, which matches the reference Resources video. `local-chat.js` supplies the shared local Ask Jenny interaction on both pages.

Changes in this worktree stay local until publication is explicitly requested.

## Local revision 2

The hero copy is smaller, and the desktop workspace now reflows within the page so its rightmost badge and text remain visible. The three numbered section labels are removed. The follow-up decision card now uses real buttons with a stable grid, a reserved status line, and one selected state at a time. Overrides live in `local-overrides.css`; interaction updates are in `local-preview.js`.

Checked at 1210, 1024, 390, and 320px: no page overflow, full workspace and badge visibility, and decision buttons remain visible without label overflow. Repeated decision changes keep the card dimensions stable. Changes remain local.

## Local revision 3

Reduced the hero copy again, made its background white, and moved the blue fade to the bottom of the main page. Removed the hero action link and the divider above Candidate discovery. The header now contains direct Solutions, Resources, and Pricing links, with no Who we serve entry or dropdown arrows. Solutions opens locally; Resources and Pricing open their existing reference preview pages.

Verified both external navigation destinations, the mobile menu, repeated decision changes, and absence of horizontal overflow. No browser errors were reported. This revision is local only.

## Local revision 4

Restored the wide, smooth Solutions and Resources dropdowns while retaining page-name navigation. Adjacent chevrons open the menus; Escape closes them. Who we serve remains removed. The workspace cursor tour moves through tabs, selects example profiles, and highlights the draft outreach control. A Play/Pause control is provided, manual workspace interaction pauses the tour, and reduced-motion preferences disable it. The tour pauses offscreen or in a hidden tab.

Verified both dropdowns, Escape, cursor movement, manual tab selection, Play/Pause, and mobile navigation. No horizontal overflow or browser errors were reported. No changes were published.

## Local revision 5

Solutions and Resources are once again single dropdown controls: hover or click the label to open the panel, with no arrow or separate toggle. Pricing remains a page link. Added 40px above the desktop hero (88px total top padding), with 64px top padding on small screens. The cursor tour remains intact. Verified menu opening, keyboard toggling, Escape, and absence of horizontal overflow or browser errors.

## Local revision 6

Pricing now opens an arrowless dropdown too, containing View pricing, Book a demo, and Get started. The pricing-page link remains available inside the panel and in mobile navigation. Verified opening, Escape closing, Arrow Down focusing View pricing, and only one expanded menu at a time. No page overflow or browser errors were reported. Changes remain local.

## Local revision 7

Added more space between the hero subtitle and workspace preview. Replaced the blue fade at the end of the main page with a circular blue glow behind the hero and preview, fading out to white. Removed the customer-logo block and its placeholder text, retaining a white spacer (180px desktop, 120px mobile). Checked the desktop appearance and mobile layout at 390px, with no horizontal overflow or browser errors. Changes remain local.

## Local Resources revision 1

Created an editable local Resources page with the existing heading, shared header/footer, and introduction video. Removed the placeholder article grid, its subtitle and disclaimer, and the video-side heading and paragraph. The video is centered at a maximum width of 960px and fits smaller screens. Resources menu links now lead to this local page.

Verified video playback (35 seconds), equal side margins on desktop and at 390px, no horizontal overflow, local Resources navigation, shared Ask Jenny open/close, and the existing Solutions tour. No browser errors were reported. Nothing was published.

## Local Resources revision 2

Increased space above the Resources title and between the title and video. The video now autoplays muted, retaining controls and looping playback. Updated the shared dropdown contact areas on both local pages: “See how Jenny could help your team move forward.” stays on one line, and Book a demo is a small black pill button with no arrow. Verified muted autoplay without pressing Play, desktop button appearance and single-line copy, mobile spacing at 390px, and no horizontal overflow or browser errors. Nothing was published.
