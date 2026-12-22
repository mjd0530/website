# Component library

_Status: planned. Each entry gains props, variants and an example when the component is built._

Layers, with dependencies flowing downward only: **tokens → primitives → layout → patterns → sections → layouts → pages**.

Every component must:
- have typed `Props`;
- use semantic tokens only;
- work in light, dark and contrast themes and at every breakpoint;
- be keyboard and screen-reader correct.

## Entry template
```md
### ComponentName
Purpose: …
Props: | name | type | default | notes |
Variants: …
Accessibility: …
Example: <ComponentName … />
```

## Primitives — `src/components/primitives/`
| Component | Purpose |
| --- | --- |
| Button | **Built.** Props: `variant?` (`primary` default, `secondary`), `href?`, `class?`, `arrow?` (trailing SVG → icon; Geist's Latin subset has no arrow glyph, so don't type a text →), plus any `<a>`/`<button>` attribute (e.g. `download`). Renders `<a>` when given `href`, else `<button type="button">`. Pill, 44px min height, `--text-ui` 500, label never wraps. Primary: `--color-accent` fill with `--color-on-accent` text; hover inverts to `--color-text` fill. Secondary: transparent with a `--color-border` outline; hover turns border and text accent. 2px border in contrast; `ButtonText` border under `forced-colors`. Slotted and arrow icons are SVG and inherit `currentColor`. Used by the home hero ("See my work →", primary), each home spotlight's "View case study →" (secondary, tighter padding to fit the rail) and the resume Download PDF (secondary). |
| Link | Inline and standalone links; external-link indicator |
| Icon | Inline SVG icon set, `aria-hidden` unless labelled |
| Logo | _Parked:_ monogram not used in v1 |
| Tag | Scope/skill chips (static, not buttons) |
| Media | **Built.** Props: `src?`, `alt` (full description), `label?` (short descriptor), `ratio?` (default 16/9; `"auto"` = the image's own shape), `sizes?`, `priority?`, `decorative?`, `zoom?` (default true). Image fills the card edge to edge (cropped to `ratio`). With an image and not decorative: the card is a button that opens the Lightbox, and `label` shows as a tooltip on hover/focus (Escape hides it). Without `src`: striped placeholder showing `label`, announced as "Image placeholder: {alt}". |
| Heading | Level vs visual size decoupled (`as="h2" size="h1"`) |
| Prose | Long-form typography wrapper for MDX |
| VisuallyHidden | Screen-reader-only text |

## Layout — `src/components/layout/`
| Component | Purpose |
| --- | --- |
| Container | Max-width and gutters |
| Grid | 12 / 8 / 4 column grid with span props |
| Stack | Vertical rhythm with a token gap |
| Section | Page section with consistent vertical spacing and an optional label |
| SkipLink | "Skip to content" |

## Patterns — `src/components/patterns/`
| Component | Purpose |
| --- | --- |
| ThemeToggle | **Built.** No props. A single `<button role="switch">` named "Dark theme" (`aria-checked` = dark). Visible pill track (60×32, 1px `--color-border`) with a sun on the left and a moon on the right; an accent thumb slides under the active icon (motion off under `prefers-reduced-motion`). Space/Enter or click flips light ⇄ dark, applies `html[data-theme]` and saves to `localStorage`. 44px target. Hidden until JS runs. System colours under `forced-colors`. Replaced the ThemeSwitcher disclosure on 2026-11-19 when the high-contrast theme was paused. |
| GuideDemo | **Built (2026-12-18).** Props: `variant` ('tap' \| 'drag' \| 'key'), `base` (screenshot with the moving part removed), `layers` (moving cut-outs: tap = [phone, Smart Share window]; drag = [photo]; key = [key cap]), `alt`, `label` + `text` (caption, as in Gallery). Animates one of Smart Share's "How it works" screens, once per play (see GuideDemos). The screenshot sits straight on the page at up to 15rem wide, like the case study's other images. Overlay positions are measured per screenshot. Motion is decorative (alt + caption carry meaning); reduced motion shows a still end state. Always inside GuideDemos. |
| GuideDemos | **Built (2026-12-18).** Props: `label` (group name). Slot: GuideDemo items. Three across from 640px, a swipe row on phones. Each demo plays once (4s, key 1.6s) when it scrolls into view and again on hover or tap, then rests on its end state. Runs stay at 5s or less, so there's no pause control (WCAG 2.2.2); Mike chose this over a Pause button. Reduced motion: no playback. |
| MdosLink | **Built.** No props. The MDOS "computer" pixel icon, icon only (visible label removed 2026-12-22 at Mike's request), in the header, linking to `mdosUrl` (`src/data/site.ts`). Hidden below 30em so the nav fits on one row; the footer links to MDOS at every size (2026-12-18). Accessible name: "MDOS: my retro OS playground for design-to-code experiments and general shenanigans". Hover tooltip (`title`): MDOS, version, then "My retro OS playground: design-to-code experiments and general shenanigans." 44px target; icon blinks once on hover (not under reduced motion). |
| NavMenu | **Built.** Props: `items: {label, href, hideOnPhones?, phoneFallback?}[]` (`hideOnPhones` drops the item below 424px; keep it in the footer too. When that item is the current page it stays and the `phoneFallback` item drops instead, so phones always show the current tab: on Archive pages Resume gives up its slot), `current: string` (pathname), `label?` (default "Primary"). Inline text links at every width (no hamburger); current page bold + `aria-current="page"` (underlined in high contrast); 44px tall targets. |
| ProjectCard | **Built.** Props: `href`, `title`, `client`, `cover`, `headingLevel?`, `priority?`. Whole card is one link (on home: `#project-<slug>`, a smooth in-page jump to that project's spotlight; the spotlight links to the case study); cover art fills the tile (art should show the project name); title + client are visually hidden for screen readers. Hover: the shared `.card-lift` (see below). With `summary` (and optional `meta`, e.g. "Bronto · 2016") it becomes a captioned card for the Archive page (/archive/): the cover is a plain screenshot, so title (visible heading), meta and summary show under it; the text comes first in the markup so the link's name starts with the title. |
| MetaList | **Built.** Props: `items: {label, value: string \| string[], icon?: 'trophy'}[]`. With `icon`, values render as a list, one per line, each led by a decorative 1em trophy SVG (`aria-hidden`), filled for wins and outlined for items starting "Nominated", in `--color-accent` (`CanvasText` under forced colours); Cake & HelloPC uses it for Awards in its Outcome section, split on " · ". One pair per row: labels in their own column (as wide as the longest label), values aligned beside them on a shared baseline (CSS subgrid); stacked label-over-value below 640px. Array values read as plain text joined with " · ". Case study header order: Role, Years, Team (if set), then Focus. |
| Figure | Image + caption, neutral tile, responsive sizes |
| MediaGrid | **Built.** Props: `items` (media), `ratio?`, `columns?` (2 or 3). 2 columns from 640px, 1 below; an odd last image spans both columns. `columns={3}` (phone screens, logos): 3 columns from 1024px and no wide last image. An item with `wide: true` spans every column at its own shape (no crop). |
| Video | **Built.** Props: `src` (public path), `poster` (image), `title`, `captions?` (WebVTT path), `summary?` (one visible sentence in a `figcaption`, led by the `title` in medium weight, 8px under the frame, same as Gallery captions), `description?` (in a quiet "Video description" disclosure: label-size muted text with a small chevron that flips when open, tucked under the caption, 44px target), `duration?`, `ratio?`. Never autoplays; `preload="none"`. Poster with a "Play video 0:53" pill in the corner (whole poster clickable); native controls take over once playing. Without JS, native controls from the start. Optional "Video description" disclosure, linked with `aria-describedby`. Captions required when there is speech. |
| Lightbox | **Built.** No props; rendered once by BaseLayout. Native `<dialog>` full-screen viewer for every `[data-lightbox]` card: full-resolution WebP (up to 3200px), caption = label, "n of N", previous/next (buttons, and left/right arrow keys in the fitted view) across all images on the page, Fit ⇄ Actual size (button or image click); at actual size the arrow keys pan in all four directions instead, and the image area becomes a labelled Tab stop, Escape/close returns focus to the card. Frosted backdrop (20px blur, so the page shows through) that follows the theme: 55% white with an 85% white toolbar strip in light, 70% ink-950 with a 90% ink-900 toolbar strip in dark that keeps caption, count and button outlines above AA over any page (worst case over a dark page: text 7.1:1, outlines 4.2:1). Solid black in high contrast (`--color-scrim*`, `--color-on-scrim*`). Image has a hairline edge. |
| Gallery | **Built.** Props: `label`, `items` (media), `ratio?` (default 3/1). All cards in a gallery share one size; images fill and crop from the centre. Items with `text` get a caption 8px under the card: one muted line led by the `label` in medium weight. Horizontal scroller with next-item peek, prev/next buttons (`aria-disabled` at the ends so they keep keyboard focus; instant scroll under reduced motion), "n of N" live count; focusable labelled region; native swipe; controls hidden without JS. |
| StatGrid | **Built.** Props: `items: {value, label}[]` (2–4). Headline impact numbers as a list (value then label, read as one phrase); cards share a row (2 columns on phones), and exactly four sit 2 × 2 so long values don't wrap; `tone="accent"` for results; `layout="feature"` (2026-12-18, after a reference Mike liked) sets the first stat as a large headline card with the rest as rows beside it (fixed value column so labels align), stacked on phones: used for case study Impact and the Cake & HelloPC stats, so put the headline stat first; display-face values; final values in HTML, no count-up. Used in MDX: `<StatGrid items={[…]} />`. |
| KeyExperiences | **Built.** Props: `items: {title, text}[]` (1–4), optional `label` (default "Key user experiences"). Short title + one muted line each, auto-fit grid. Used in MDX under the section that defines the experience: `<KeyExperiences items={[…]} />`. |
| Quote | Testimonial or pull quote with attribution |
| Callout | Annotated note / key decision |
| TOC | **Built.** Props: `sections: {id, label}[]`. Desktop: list in the sticky rail, current section bold (`aria-current`). Below 1024px: "On this page" `<details>` stuck under the header; closes after a jump. Links target `#section-{id}`. |
| SkimToggle | Full / Skim view switch for case studies |
| Reveal | Reduced-motion-safe on-scroll reveal wrapper |

## Sections — `src/components/sections/`
| Component | Purpose |
| --- | --- |
| SiteHeader | **Built.** Props: `current: string`. NavMenu (items from `src/data/site.ts`) left, ThemeToggle right. Sticky with a frosted backdrop (80% surface + 16px blur); hairline appears once scrolled. Solid in high contrast, under `prefers-reduced-transparency`, or without backdrop-filter. Height token `--header-height` offsets other sticky elements and anchor scrolling. |
| SiteFooter | **Built.** No props. Hairline rule within the content column, © year, Email · LinkedIn · Dribbble · X · Resume · Archive · MDOS (from `src/data/site.ts`). |
| Hero | Home positioning statement |
| FeaturedWork | Removed from home 2026-11-17; spotlights follow the intro directly |
| ProjectSpotlight | **Built.** Props: `project` (collection entry), `priority?` (load the wide image eagerly; set on the first spotlight on Home and /work/). Rail (15rem, wider than the shared rail): h2 title, small subtitle, summary, one outcome figure from the project's `highlight` (accent value, muted label; optional), "View case study →". Column: wide image (950:378) over two 16:9 images; the pair is a swipe row on phones. One per project, in `order`. |
| CaseStudyHeader | Title, summary, MetaList, Stats, cover |
| CaseStudySection | **Built.** Props: `id`. TOC target (`id="section-{id}"`) wrapping h2 blocks in MDX; handles flow spacing. Section h2s use `--text-h2` (24 → 28px), well under the 44px title, with 48px above each section (2026-12-21). Styles MDX `>` quotes as pull statements (display face at `--text-h3`, accent rule), so they stay below the section heads; back-to-back quotes sit 16px apart, each with its own rule. |
| NextProject | Link to the next case study |
| ContactCTA | Closing call to action |

## Layouts — `src/layouts/`
| Layout | Purpose |
| --- | --- |
| BaseLayout | `<head>`, SEO/OG meta, fonts, theme bootstrap script, header/footer, View Transitions. **Built (Phase 4, bare).** Props: `title: string`, `description: string`, `image?: { src, alt }` (link-preview image; defaults to `/og/mike-demar.png`, drawn by `npm run og`; case studies pass their cover cropped to 1200×630). Emits `og:image`, `og:image:alt`, `og:site_name` and `twitter:card` = summary_large_image. Slot: default (inside `<main id="main">`). Renders skip link, SiteHeader (current = `Astro.url.pathname`) and SiteFooter on every page; canonical URL. View Transitions still to come. |
| PageLayout | Standard page |
| CaseStudyLayout | Built inline in `src/pages/work/[slug].astro` for now: rail (Back + TOC), header (title, subtitle, summary, MetaList of Role / Years / Team / Focus; awards sit in the Outcome section, hero image or video), then an **Impact** CaseStudySection (h2 + StatGrid) rendered from the `impact` frontmatter, then the MDX body. The build fails if a project has `impact` stats but no `{ id: impact }` in `sections`. Extract when a second template needs it. NextProject still to come. |

### Card hover (`.card-lift`, 2026-12-21)

One hover for every card on the site, in `src/styles/utilities.css`. Put `.card-lift` on the card's link: its image tile (`.media`) lifts 4px with `--shadow-lift` and the border stays as it is. A card without an image adds `.card-lift-self` and lifts itself. Reduced motion keeps the shadow and drops the movement; the contrast theme has no shadow (`--shadow-lift: none`). Used by the home and /work/ spotlight images, Archive cards (ProjectCard) and the next-project card at the end of case studies and archive pages. Don't add a different hover to a new card; use this.

