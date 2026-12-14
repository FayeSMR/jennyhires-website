# JennyHires local website mockup

A responsive website concept built with plain HTML, CSS and JavaScript. No build process, accounts, database, AI calls, analytics or paid runtime services.

## Share and hand off

- Live website: https://jennyhires-preview.vercel.app/
- Public GitHub repository: https://github.com/FayeSMR/jennyhires-website
- Main entry file: `index.html`
- Solutions page: `solutions.html` (recreated from the supplied screen recording).
- Shared styling and navigation/forms: `styles.css` and `site.js`; homepage interactions: `app.js`; Solutions layout and examples: `solutions.css` and `solutions.js`; images and icons: `assets/`.
- Menu-width comparison: `design-previews/menu-widths.html`.

The GitHub repository is public: anyone can view or clone the source. Invite collaborators in repository settings to grant editing access. The Vercel site is public and opens without a login. The appointment form and workspace remain local demonstrations; no booking or messages are sent. Vercel was deployed directly; pushing to GitHub does not currently trigger an automatic deployment.

## Preview

```sh
python3 -m http.server 4173 --bind 127.0.0.1
```

Open http://localhost:4173/. The interactive workspace is at http://localhost:4173/#product.

## Current page

Hero headline and actions → compact interactive Jenny workspace → launch video → audience paths → restored recruitment-expertise block → draft testimonials → closing CTA → footer. The interactive workspace replaces the former hero photo. The logo strip and the Use cases, Who we serve, and Resources navigation entries are hidden for now. The Solutions menu opens the matching sections on the dedicated Solutions page.

The supplied 35-second launch video replaces the Before Jenny / With Jenny photo switcher. It uses a white frame and a white poster taken from the video, preserves its original audio and 16:9 format, and plays on request with white playback controls and a native-player fallback. Video files are in `assets/video/`. The Solutions page’s three numbered section labels and repeated section demo buttons have been removed, along with the arrow beside Solutions in the header.

The interactive workspace replaces the former black workflow, capability carousel and differentiation sections. A concise before/after comparison has been restored above it, covering forgotten talent, manual research, stalled candidate conversations and a day dominated by administration. The admin-time wording describes that scenario rather than claiming an industry-wide statistic. The remaining information is retained across five views:

- **Your brief:** set the task; expand the everyday recruitment challenges.
- **Candidates:** explore sample experience, select example profiles and build a review list.
- **Client opportunities:** open conversation outlines and edit preparation notes.
- **Everyday admin:** review tasks and edit a candidate follow-up draft.
- **Your review:** selected profiles, review checklist and the recruiter’s market knowledge, relationships and judgment.

The workspace appears after the hero, logo strip and before/after comparison. The closing section no longer duplicates the dashboard. Previous links such as `#capabilities`, `#approach`, `#about` and capability anchors resolve to the appropriate workspace view.

## Actions

The two marketing calls to action are **Book a demo** and **Get started**.

- Book a demo opens the enquiry form in a modal pop-up. The form previews an enquiry locally; no booking or message is sent.
- Get started opens the brief view and focuses the field. It starts the local walkthrough; no account is created.
- Workspace controls perform their labeled actions with prepared example data. Editing a brief does not run a live search or generate new profiles. Notes, selections and checklists remain only in the current page and reset on reload.
- Login is an unconnected utility link that opens the preview with an inline explanation.
- Newsletter, social and policy controls are local previews, with no external submissions.

The demo enquiry uses a native modal dialog with keyboard focus containment, Escape, close-button and backdrop dismissal. Desktop menus open on hover, click or keyboard input. The workspace supports keyboard tab navigation and horizontally scrollable tabs on phones. Its desktop frame is capped at 1000px wide and 540px high, with scrolling inside long panels. An animated cursor demonstrates prepared example interactions while the workspace is visible. It pauses on real pointer, keyboard, focus or wheel input; a Play/Pause preview control restarts or stops it. It does not scroll the page. It stops offscreen or in a background tab and is disabled on phones and for reduced-motion preferences. Scroll reveals animate whole content groups together. Reduced-motion preferences disable decorative motion.

## Editing

- `index.html`: page content, product panels and forms.
- `app.js`: workspace state, tab navigation, selections, local form previews and motion.
- `styles.css`: visual system, layouts and responsive styles. Earlier section styles remain available for local design revisions.
- `assets/`: local photography, logos, icons and favicon.
- `.references/`: ignored design references, prior snapshots and verification screenshots.

## Review status

This is a website and product concept, not a connected Jenny application. Sample candidate profiles and company opportunities are illustrative. The product does not search, send outreach, persist records or make hiring decisions.

Logo assets are reference examples, not verified JennyHires customers. All testimonial cards explicitly identify sample profiles and draft quotes. Replace them with approved customer evidence before publication. Stock portraits do not represent JennyHires customers or employees.

The guiding principle is that the recruiter leads and Jenny supports. The primary audience is recruitment agencies, with employer and jobseeker paths retained.

## References and assets

- User’s Canva mood board: https://www.canva.com/design/DAHdca5mDXk/_ikJztqcQVThI7o8GfMi3g/edit
- Deel: https://www.deel.com/ — people-led presentation, navigation and supplied visual references.
- Linear: https://linear.app/ — restrained workspace structure, sidebar and panels.
- User-supplied Jenny interface image and screenshots informed the local mockup.
- Supplied motion recordings were inspected using the Video Understanding plugin.
- Opening office photo: https://unsplash.com/photos/woman-working-on-a-laptop-at-an-office-desk--Ym_TFojbQ8 (Vitaly Gariev / Unsplash).
- Other local stock photography: Unsplash image IDs `photo-1521737711867-e3b97375f902`, `photo-1580489944761-15a19d654956`, `photo-1500648767791-00dcc994a43e`, `photo-1560250097-0b93528c311a`, `photo-1499951360447-b19be8fe80f5`, `photo-1551836022-d5d88e9218df`.
- Logo and social icon reference assets came from the corresponding assets served by Deel.

All assets load locally; there are no external runtime requests.

## Validation

Checked the brief-to-profile-to-review flow, whitespace-only validation, text-safe brief display, candidate selection, profile disclosures, editable opportunity notes, task review, draft retention between tabs, review checklist, keyboard navigation, both CTAs and the enquiry preview. All five workspace views fit without horizontal page overflow at 320, 390, 768, 1179 and 1512 pixels. JavaScript syntax and browser-console checks pass.

The cursor sequence was checked through candidate selection, review, client preparation and admin review with no page movement or frame resizing. Manual input pauses it immediately, playback resumes through the control, and reduced-motion settings stop it. The before/after comparison, mobile interaction and all five panel widths were checked without page overflow. More space was added before testimonials.

The recruitment-expertise section was restored before the testimonials to match the supplied screenshot, including the supporting paragraphs and the blue People lead / Jenny supports illustration. The interactive workspace remains in place.

The before/after comparison was rebuilt to match the supplied visual reference: a small label and split heading, sage and neutral graphic panels, a compact task card, three connected Jenny workflow cards, a blue plus control, and captions beneath. It replaces the text-only comparison while keeping the animated workspace and restored expertise section.

A launch-figures block sits directly below the logos, matching the supplied overlapping three-card reference. User-supplied figures: 19 clients and 42 paid seats. The third card identifies the October launch. No growth percentage is inferred without a launch baseline. The plus controls reveal details inline.

Latest annotation pass removed the launch-figures block, the small How Jenny helps tag, the workspace heading’s supporting copy and both recruitment-expertise supporting paragraphs. The testimonial introduction was removed and its heading is centered.

The row below the dashboard was removed. The before/after title and subtitle are centered. The demo cursor is smaller and begins after 250ms once 35% of the dashboard is visible, while retaining manual pause and reduced-motion handling. The two recruitment-expertise labels are vertically centered against their icons in consistent grid rows.

Cursor timing now starts one second after the dashboard first enters view. Normal page scrolling does not pause it; direct interaction or scrolling within an overflowing panel still does. Get started restarts the one-second preview without its programmatic focus counting as manual input. The two recruitment-expertise rows were lowered by 24px on desktop.

The before/after panels now use local full-colour people-at-work photography with floating recruitment interface cards, following the supplied Deel references. The testimonial heading matches the other main section titles. Employers and Jobseekers now respond to hover and keyboard focus, and tapping each opens the enquiry pop-up with the appropriate audience selected. The expertise labels were shifted 32px right on desktop. The pop-up retains the local-only enquiry preview and restores focus when dismissed.

Verified the pop-up’s audience preselection, local enquiry preview, focus containment/restoration, Escape, close button and backdrop dismissal. The form fits 320, 390 and 768px layouts without page overflow. Checked photo loading and crops on desktop/mobile, tile hover and keyboard response, and browser console (no errors).

The enquiry pop-up now follows the supplied rounded-card inspiration using the site’s Arial/Helvetica typography, an orange-and-blue textured gradient banner, centered heading, bordered form panel, blue selection/focus accents and a full-width black action. Verified desktop and 320/390/768px layouts, local preview submission, Escape, close button and backdrop dismissal.

The photographic comparison now uses adjacent full-width slides in a horizontal rail, selected by the Before Jenny → With Jenny switch above the photos. Larger white overlay cards have orange/blue pastel headers. The control supports arrow keys, swipe/scroll selection, inert inactive-slide controls, responsive resizing and reduced motion. Checked switching at desktop, 320, 390 and 768px without horizontal page overflow.

The enquiry pop-up was simplified again to follow the latest supplied content-layout reference: a centered orange/blue Jenny icon, narrower white card, single-column fields and black action. Existing fields, audience defaults, local preview and dismissal behavior remain functional; desktop/mobile form submission was verified.

Latest simplification removes both photo captions and shortens the first comparison label to Before. The appointment pop-up removes its icon, subtitle, message field and initial mockup note. The action reads Book Appointment; validation now requires name and email only. Submission still previews the request locally and explicitly confirms that no appointment has been booked. Checked switching, removed elements, required-field validation, submission and 320px layout.

The latest comparison replaces horizontal sliding with a 160ms crossfade between two scenes occupying the same grid area. Inactive scenes remain inert and hidden from assistive technology. Reduced-motion preferences switch instantly. Before uses overlapping attention and manual-research cards; With Jenny uses separate brief/preparation cards, following the uploaded photographic UI examples. The appointment pop-up has larger controls, a left-aligned heading, simpler borders, less rounding and reduced backdrop blur. Verified unchanged frame positions/heights, desktop and 320/390/768px layouts, keyboard switching, local form validation/submission, reduced motion and an error-free console.

Desktop navigation now uses a wide three-column menu beneath the header, following the supplied Stacker reference. Each dropdown groups existing Jenny links, two featured preview links with orange/blue icon tiles and a contact column. Hover, click, ArrowDown, Escape and focus transitions retain the disclosure behavior. Checked all five menus, contact/form routing, desktop widths 1110/1210/1512px, and the existing mobile menu. No console errors.

The dropdown was narrowed to 590px and centered beneath the main navigation to match the latest annotation. The orange/blue featured column was removed from all five dropdowns, leaving two columns of navigation and contact content. Verified all panel widths and demo-link routing.

## Shareable preview

https://jennyhires-preview.vercel.app/

Published on Vercel as a standalone static design preview. It opens without a login. The homepage and all 29 deployed files were verified against their local SHA1 hashes; no asset failures. The appointment action remains a local preview and does not book or send anything. Local edits require another deployment to update this URL.

## Menu width explorations

Interactive review: `/design-previews/menu-widths.html`. Three opt-in variants use `?menu-preview=compact` (640px), `balanced` (800px) and `wide` (full header width). The dropdown overlaps the white header by 2px with no border, no header divider and a soft lower shadow, so the two surfaces join. The review defaults to the recommended balanced option. Existing page defaults are unchanged until a variant is selected for implementation.

Shareable menu comparison: https://jennyhires-preview-fi0q0qhnh-faye-smernou-s-projects.vercel.app/design-previews/menu-widths.html

Dropdown links now align precisely with the left edge of the Solutions text in the header, across all menus and width studies. Alignment is measured from the label and recalculated when the viewport changes; verified at 1110/1210/1280/1512px.

Selected menu: nearly full viewport width, with 8px side margins. It is now the default on the main page, with a continuous white surface, no dividing seam, rounded lower corners and all first-column links aligned beneath Solutions. Other widths remain available in the review page.

The full-width dropdown joins the white header with no outer grey frame. A 520ms downward reveal and 360ms retraction use a gentle ease-in/ease-out curve. A short hover-leave grace period prevents flicker, and navigation changes fade the columns together. Rapid changes cancel or reverse the current transition; closed/closing panels are inert and hidden from assistive technology. Reduced-motion preferences switch instantly. Verified alignment, rapid hovering, reopening, keyboard navigation, demo links and the mobile menu.

## Generated recruiter photography

Three new coordinated recruiter-at-work images were generated with the built-in image-generation tool, with natural office light, crisp detail, richer blue/terracotta colours and controlled contrast. Optimized JPEGs under `assets/generated/` now supply the hero and both comparison scenes. Original 1672×941 PNGs and the complete prompt set are retained under `design-previews/recruiter-photos/`. Subjects are synthetic models, not actual customers or employees. Previous stock images are retained. Desktop/mobile crops and overlay placement were checked; mobile hero copy was lowered to keep the face clear.

## Website copy draft

First-draft copy for 14 proposed marketing pages is in `content/website-copy-v1.md` and the structured companion `content/website-copy-v1.json`. Review it page by page at `design-previews/copy-review.html`. The draft uses the positioning and capabilities established in this conversation. It includes shared navigation/form/product-preview wording, search metadata and separate editorial notes. Product specifics, commercial terms, customer proof and policy sources are listed for confirmation. The draft is not applied to the main website.
