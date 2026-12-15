# Local Solutions design version

Source reference: https://jennyhires-git-feat-web-maqueta-faye-jenny-hires.vercel.app/maqueta/solutions

This isolated design copy lives on `codex/solutions-local`. The reference repository is not yet connected. Styles, brand images, and other visible images were saved from the authenticated preview. Editable HTML and local-only interactions reproduce its layout; this is not the original application checkout.

Edit the page HTML for content and structure. The reference CSS files preserve its appearance; add future overrides in a separate stylesheet. `local-preview.js` handles the Solutions workspace tour and reveals; `local-chat.js` handles the Ask Jenny preview. No chat messages or files are sent. Navigation between the three local pages stays local. Login and booking links retain their original destinations.

Run from this worktree:

    python3 -m http.server 4174 --bind 127.0.0.1

Open http://localhost:4174/maqueta/solutions.html

The local Resources page is at http://localhost:4174/maqueta/resources.html. Its video reuses `../assets/video/jenny-hires-launch.mp4`, which matches the reference Resources video. `local-chat.js` supplies the shared local Ask Jenny interaction on both pages.

The local Pricing page is at http://localhost:4174/maqueta/pricing.html. Its existing draft content and billing toggle match the reference. All three local pages share the exact navigation markup from `navigation.html`. After editing that file, run `python3 maqueta/sync-navigation.py` from the worktree root; `--check` verifies that every page matches. Navigation is generated into static HTML, so it needs no runtime fetch.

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

## Shared navigation revision

Standardized the offer banner, logo, menu labels, dropdowns, actions, and mobile menu across local Solutions, Resources, and Pricing. Added a local Pricing copy so menu navigation no longer opens the older hosted header. All three pages use the same shared navigation definition; content links remain local, while login and booking retain their destinations.

Verified identical desktop header geometry and fonts across all three pages, real navigation between them, the reference monthly/yearly billing behavior, and mobile navigation at 390px without overflow or browser errors. The shared-navigation consistency check passes. No changes were published.

## Pricing layout revision

Changed the heading to “Find the right plan for you” and removed the introductory paragraph, top booking button, and Pricing video block. Reworked the cards to follow the supplied layout: left-aligned plan details, price, full-width Get started button, divider, Features heading, and checked feature lists. Kept the existing blue/white palette, plan names, draft monthly rates, features, and notes. No card logos were added. Removed the separate billing labels.

The period toggle now shows the selected period's total ($50/$250/$150 monthly, or $600/$3,000/$1,800 yearly) with the corresponding per-seat unit. The black dropdown demo buttons are smaller (32px high). Verified both billing states, visible button text, CTA placement above features, requested removals, and a single-column layout at 390px without overflow or browser errors. Shared navigation remains consistent. Changes remain local.

## Pricing visual refinement

Increased spacing above the pricing title and billing toggle, made the featured card a solid #2456d6, and added a larger circular blue glow fading outward behind the pricing section. Replaced font-glyph checks with consistent thin SVG circle-check icons, keeping them black on white cards and white on blue. Removed only the jobseeker card's placeholder-price note. Verified the full-page appearance, computed solid background, glow, icon masks, spacing, note removal, and absence of horizontal overflow or browser errors. Changes remain local.

## Solutions, logo, and footer refinement

Moved the Solutions hero glow lower and expanded it outward. Removed the two remaining section dividers and added blue circular light beneath all three solution visuals, including blue shadows beneath the floating cards. Reduced the desktop Resources heading slightly.

Replaced the newsletter Join text with a white arrow in a circular button matching the footer blue, on all three pages. Locked header/footer logo display sizes to the SVG's original aspect ratio, disabled image dragging, and removed the footer reveal transform to prevent clipping or stretching during animation. The guided cursor now uses a 24×28 SVG with matching bounds, a non-scaling stroke, and an accurately aligned pointer tip outside the tilted workspace.

Verified the card glow visually, all section dividers removed, header/footer logos loaded with consistent desktop and mobile proportions, the newsletter arrow fitting its field, and all three pages at 390px without horizontal overflow or browser errors. The viewport was reset afterward. Changes remain local.

## Softer card glows

Removed the broad circular halos from the Solutions card wrappers and the blue background on their ghost panels. Kept only subtle blue shadows attached to the actual main and floating cards, with smaller blur radii and lower opacity. The hero glow is unchanged. Verified the candidate card appearance, all three card styles, and absence of horizontal overflow. Changes remain local.

## Full logo crop and stronger card shadows

Found the logo clipping in the source SVG viewport: it ended at y=605, while the script lettering extends to y=634.78. Extended both navy and white wordmark viewports to y=646, leaving bottom padding without changing any paths. Updated image aspect ratios, intrinsic dimensions, and asset versions in the shared header, footers, and example workspace logo. The full lettering is now visible across all three local pages, including mobile.

Raised card-shadow blue opacity to 12% for main cards and 14% for floating cards, keeping the same tight 28px/24px blur footprint. Verified the corrected logo geometry and appearance, shared page instances, mobile fit, and no horizontal overflow. Changes remain local.

## Native macOS animation cursor

Replaced the custom SVG pointer with the macOS `NSCursor.arrow` image, exported from the system's 140×200 representation for a crisp 28×40 logical display. The click hotspot is (5,5); animation movement and click rings use that point. Kept the cursor outside the tilted workspace and removed the extra CSS shadow because the native asset includes its own rendering. Verified the asset loading, natural/display dimensions, movement and click-target appearance, with no browser errors. Changes remain local.

## Shareable preview — December 15, 2026

Published the version at commit `8411122` as a separate Vercel preview:

https://jennyhires-preview-26095etla-faye-smernou-s-projects.vercel.app/maqueta/solutions.html

Resources and Pricing are included and linked within this preview. Deployment ID: `dpl_FpGf1FqU9KaWe2kkPRJUxyC2VxgM`. Only the 40 runtime files were packaged; local notes and development helpers were excluded. The existing production deployment was not replaced.

Verified Vercel READY status, unauthenticated HTTP access to all 40 files, the latest headings and complete logo viewport, the macOS cursor image, and partial-content video streaming. Opened the public preview and verified the page, menu, logo, and cursor load successfully.
