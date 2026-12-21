# Design direction

_Last updated: 2026-11-10_

Mike's design images are the source of truth. They are kept privately in the `website-archive` repo, not in this repo. This file records the direction and the decisions behind it.

## Reference designs (2026-11-10)
Two desktop frames at 1440px: `home page.png` (1440×1554) and `subpage.png` (1440×4323, the Magic Move case study). Mobile and tablet frames are not provided yet.

### What the designs establish
- **Two-column shell.** A left rail (x 120–305) and a wide content column (x 384–1335, about 950px). A gutter of about 80px sits between them; margins are 120px left and about 105px right.
- **Top nav.** Text links Home · About · Resume, top-left. The active page is bold; there is no underline or pill. The designs show no logo, theme switcher, Work or Contact link.
- **Typography.** A condensed, high-contrast serif for names and headings (superseded 2026-12-04: headings are Geist 600, see Typography below). A neutral grotesk for body and nav, consistent with Instrument Sans, at about 16px. Gray sans labels (Role, Scope, Awards) and a gray sans subtitle ("Headline"). Nothing in the designs uses a monospace face.
- **Surface.** A very pale blue-lavender wash with soft, blotchy gradients across the whole page, and black text. All color comes from the project imagery (Lenovo magenta/purple gradients); the UI chrome stays neutral.
- **Cards.** White fill, a hairline border, a large radius (~28px), and generous size (458×258 on a 2-up grid with a 32px gap; a 950px-wide single hero).

### Home
- **Left rail:** "Hi, I'm Mike DeMar" in serif; an 80px circular portrait; three short paragraphs (the Cary line, a one-line philosophy, and the current role "leading a team of designers on the Software UXD team @ Lenovo").
- **Right column:** a "Work" heading, then a 2×2 grid of project cards. The only filled card is Magic Move, a full-bleed cover with a "LENOVO UXD" eyebrow, a "PROJECT FUJI" eyebrow, a large sans title and an accent rule.
- **Below the grid:** a project spotlight. The rail holds the title "Magic Move / Smart Share", a gray "Headline", a paragraph and "View case study →". The column holds one large image (950×378) above two 2-up images.

### Case study
- **Left rail:** "← Back" and a section list (Overview · Impact · Process · Delivery · Outcome) with the current section in bold. This is the sticky TOC.
- **Header:** serif title, gray subtitle, intro paragraph, then a meta row (Role | Scope) and an Awards entry. A full-width hero image follows.
- **Body:** serif `h2`s with paragraphs (Challenge, Impact, Collaboration), then process sections (heading, paragraph, wide image card). The process cards peek a second card at the right edge, which implies a horizontal gallery. Delivery is a 2×2 image grid.

### Implementation notes and flags
| Topic | Note / proposal |
| --- | --- |
| Body measure | Case-study paragraphs run the full 950px, about 140 characters a line. Proposal: cap text at ~70ch and keep images at full column width. |
| Horizontal galleries | Peeking cards need an accessible pattern: a native horizontal scroll region with `tabindex="0"` and a label, prev/next buttons, and no autoplay. On touch screens it stays a swipeable row with a visible peek and an "n of N" count; tapping an image opens it full size. |
| TOC vs headings | The TOC lists Overview / Impact / Process / Delivery / Outcome; the body has Challenge, Impact, Collaboration, three process sections and Delivery, with no Outcome yet. Proposal: TOC items map to the section groups in the content model. |
| Gray text | Gray labels and subtitles must hold 4.5:1 on the tinted background (target about #5c6270 or darker on the lightest wash). |
| Gradient wash | Needs a dark-theme counterpart (deep navy/aubergine wash) and is replaced by a flat surface in high contrast. |
| Typos in placeholders | "Challange" should be "Challenge". Project title resolved: **Smart Share / Magic Move** (2026-11-10). |
| Theme switcher (decided) | A compact button at the right end of the nav row, showing the current theme's icon and a visible label ("Theme"). It opens a small popover holding a labelled radio group (Light / Dark / High contrast). Escape closes it and focus returns to the button. On mobile it stays in the nav row as an icon-only button with an accessible name ("Theme: Light"). |
| Contact (decided) | A fourth text link after Resume, styled like the others. No separate CTA button, to keep the nav quiet. |
| Spotlights (decided) | One per project, in `order`, below the grid. Grid cards and spotlights both link straight to the case study. Spotlight images come from the case study frontmatter (`spotlight: [hero, a, b]`). |
| Rail on smaller screens | Below 1024px the rail stacks above the content; the case-study TOC becomes a sticky "On this page" disclosure. See the responsive proposal below. |

### Responsive layout (proposed by Claude, approved by Mike 2026-11-10)
Mike asked for a proposal for tablet and mobile, since the reference frames are desktop only.

| | Desktop ≥ 1024 | Tablet 640–1023 | Mobile < 640 |
| --- | --- | --- | --- |
| Gutters | 120px at 1440 (fluid `clamp(24px, 8vw, 120px)`) | 32px | 16px |
| Nav | Text links left, theme button right | Same | Same 4 links inline (they fit at 360px); wrap to two lines only under ~340px or at high zoom. No hamburger: four short links don't need hiding. Theme button becomes icon-only. |
| Home intro (hero) | A tall band, at least 66% of the window, so the first project peeks in below. Small gray "Hi, I'm Mike DeMar" label, the point-of-view statement as the h1 at `--text-hero`, gray bio, "See my work ↓" anchor to the first project; text on the left edge in line with the spotlight titles, 256px portrait on the right, centred | Same, 192px portrait | Natural height: label with a 72px portrait beside it, statement and bio full width |
| Work grid | Removed 2026-11-17 (Mike: the cards only jumped to the spotlights and repeated their images) | — | — |
| Spotlight | Rail text left; hero over two 2-up images right | Text above images; hero full width, 2-up below | Text above images; hero, then the two images as a swipe row |
| Case study nav | Left rail: Back plus section list, sticky | "← Back" above the title; sticky "On this page" bar under the nav that expands to the section list | Same as tablet |
| Case study header | Title, subtitle, intro, Role \| Scope, Awards | Same; Role and Scope stay side by side | Role and Scope stack |
| Process galleries | Peeking horizontal row with prev/next buttons | Same | Swipe row with peek and count; tap opens full size |
| Delivery grid | 2×2 | 2×2 | 1 column |
| Type | Display ~44px titles | ~36px | ~30px (fluid `clamp()`); body stays 17px |

Principles: content order never changes between sizes (only layout does); no content hidden on small screens; every target is at least 44px; sticky elements stay under 56px tall so they don't eat small screens.

## Concept: "Annotated editorial"
Outcome-first calm, plus a systems designer's annotation layer.
- **Typography leads.** A large serif display for hero and titles; a quiet sans for reading; a small mono for metadata (Role, Years, Scope, patent numbers). The mono layer is the "redline" annotation.
- **One accent, low chroma elsewhere.** Warm off-white and near-black neutrals with one accent from the brand-blue lineage (#1074bc). No gradients, glass or decorative effects.
- **Legacy logo in the header** (decided 2026-12-21, reversing "no monogram for now" from 2026-11-10). From 48em (768px) up the header starts with Mike's legacy MD logo in the text colour, linking home; narrower screens keep the text-only nav. The legacy logo is kept privately in the `website-archive` repo in case it returns; the favicon is Mike's legacy logo, white on a `--violet-600` tile (decided 2026-12-21, replacing a portrait favicon; `public/favicon.svg`, `favicon.ico` 16+32px, `icon.png` 96px, full-bleed `apple-touch-icon.png` 180px).
- **Work as stories, not tiles.** Every project card shows a one-line outcome plus Role / Years / Scope. Imagery sits on neutral tiles so mixed screenshots read as one art direction.

## Typography (decided 2026-11-09)
| Role | Family | Notes |
| --- | --- | --- |
| Display | Geist (variable) 600, -0.03em | Hero line, page and case-study titles, pull quotes, stats |
| Text | Geist (variable) | Body, UI, nav |
| Meta | Geist Mono | Resume dates, tabular figures |

**Changed 2026-12-04:** Mike found Instrument Serif too traditional and asked for a modern sans. Compared Instrument Sans (tighter, heavier), Geist, Inter Tight, Schibsted Grotesk and Bricolage Grotesque on the intro line; chose **Geist** so the site is one family with Geist Mono. Pairing a second sans with Instrument Sans was rejected as a near-miss pairing; Inter Tight as too template-like.

Poppins and Roboto were considered and rejected: both read as template defaults and are weaker for long-form reading.

## From mikedemar.com (2019)
| Element | Decision |
| --- | --- |
| Monogram logo | Parked (2026-11-10): not used in v1; kept privately in the `website-archive` repo |
| First-person voice, Cary line | Keep |
| True North statement | Condense into a one-line point of view on About |
| Personal photo | Replace with the new portrait, cropped tighter |
| Brand blue #1074bc | Keep as accent lineage, retuned per theme |
| Thumbnail grid and lightbox | Retire |
| Bronto / Intuit projects | Retired 2026-11-09; **brought back 2026-12-18** as an "Archive" section (first called B-sides) on /work/ with light pages (Bronto and logos public; Intuit Health hidden) |
| jQuery, Skeleton, Shadowbox, Universal Analytics, zoom-blocking viewport | Retire |

## From charleshonig.design (inspiration, not a spec)
**Borrow:** outcome-first summaries; Role / Years / Scope metadata; sticky case-study table of contents; a Full / Skim toggle; restraint in palette and type.
**Avoid:** scroll-snap, one project per viewport; single-key shortcuts; custom cursor; count-up stats that render "0" to screen readers; blur reveals that hide content.

## Decisions log
| Date | Decision |
| --- | --- |
| 2026-11-09 | Concept "Annotated editorial" accepted |
| 2026-11-09 | Instrument Serif / Instrument Sans / Geist Mono |
| 2026-11-09 | Design reference comes from images, not the Figma connector |
| 2026-11-10 | First reference frames received (home, Magic Move case study, desktop only); analysis above |
| 2026-11-10 | No monogram in v1 |
| 2026-11-10 | Project title: "Smart Share / Magic Move" (slug stays `magic-move`) |
| 2026-11-10 | Nav: Home · About · Resume · Contact, left-aligned as designed; theme switcher at the right end of the same row (Claude's call, delegated by Mike) |
| 2026-11-10 | Home: every project gets a spotlight below the 2×2 grid, in the Magic Move pattern |
| 2026-11-10 | Mobile and tablet layout approved (see Responsive layout) |
| 2026-11-19 | High-contrast theme paused; the Theme dropdown is replaced by a sun/moon light ⇄ dark toggle at the right of the header (Mike) |
| 2026-12-09 | Project title: "Smart Share" (slug `smart-share`; ADR-010) |
| 2026-12-09 | Design system case study title: "Hello PC" (was "From Cake to Hello PC"; slug stays `hello-design-system`) |
| 2026-12-16 | Design system case study renamed "Cake & HelloPC" (brand written as one word, HelloPC, across the site), slug `cake-hello-pc`; `/work/hello-design-system/` redirects to it |
| 2026-12-09 | Home project images lift on hover with a soft shadow (`--shadow-lift`) instead of a border change; no shadow in the contrast theme, no movement under reduced motion (Mike) |
| 2026-12-04 | Type: Instrument Serif + Instrument Sans replaced by Geist (headings 600, -0.03em) for a modern sans; one family with Geist Mono |
| 2026-12-04 | Case study header order: title, subtitle, summary, Role / Awards / Focus (one row each), hero image or video, then Impact stats. Impact sits under the media so the stats read after the feature is shown, while still inside the Overview (Mike) |
| 2026-12-04 | Home intro: portrait moved to the right so the name and bio start on the same left edge as the project spotlights |
| 2026-12-04 | Content width narrowed to 1024px (was ~1185px at 1440) for a more focused column, referencing designbymurphy.com |
| 2026-12-04 | Home intro becomes a hero: statement first, work just below the fold on tablet and desktop with a peek of the first project and a "See my work" link. Mobile stays compact. Inspired by designbymurphy.com. TODO(mike): final headline wording |
| 2026-12-04 | Impact becomes its own case-study section (h2, in the TOC) right after the overview, instead of a small label under the hero media. Challenge gets its own `challenge` id (Mike) |
| 2026-12-04 | Resume: Skills moves into the rail beside Experience, grouped Design / Leadership / Tools; Experience's heading sits at the top of the content column. Each job can open with a one- or two-sentence `context` line before its points. Skills follows Experience in the source, so it reads after it on small screens and for screen readers. Inspired by designbymurphy.com (Mike). TODO(mike): rewrite the drafted context lines |
| 2026-12-05 | Case study header adds Years and Team: Role / Years / Team / Awards / Focus. Recruiters need when and with whom at a glance (simulated recruiter study, `docs/research/2026-12-recruiter-simulation.md`). Awards shortened to the award name; the full context stays in Outcome. Home bio names the team size (Mike) |
| 2026-12-18 | B-sides (first called Earlier work; renamed the same day so it also fits fun experiments like the UXD Insider sticker): fun and legacy projects (Bronto, logos, later Citrix) get a captioned card grid under the case studies on /work/ and light pages at /work/archive/<slug>/, so they aren't lost but don't compete with the hero case studies. Images and copy from the 2019 site, rewritten in today's voice (Mike). Later the same day: renamed "Archive" (URLs /work/archive/, old b-sides URLs redirect) and added it below the case studies on the home page too. |
| 2026-12-20 | Archive moves off the home page into its own nav tab (`/archive/`, items at `/archive/<slug>/`). Recruiters skim home, so it leads with the case studies only; home and /work/ end with one quiet link to the Archive (Mike) |
