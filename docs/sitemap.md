# Sitemap and content model

_Last updated: 2026-11-09_

## Pages
| URL | Page | Template | Content |
| --- | --- | --- | --- |
| `/` | Home | PageLayout | Hero (name label, point-of-view statement as h1, bio, "See my work" link, portrait on the right), then one ProjectSpotlight per project |
| `/work/` | Work | PageLayout | h1 + one ProjectSpotlight per public project, in `order` (built 2026-12-18) |
| `/work/smart-share/` | Case study | CaseStudyLayout | Smart Share (`/work/magic-move/` and `/work/tap-to-launch/` redirect here) |
| `/work/cake-hello-pc/` | Case study | CaseStudyLayout | Cake & HelloPC (design system); `/work/hello-design-system/` redirects here |
| `/work/vantage/` | Case study | CaseStudyLayout | Vantage. **Hidden** (`status: archive`, 2026-12-09): not built |
| `/archive/` | Archive | PageLayout | Its own nav tab (2026-12-20): captioned cards for earlier projects and side experiments. Kept off the home page so home stays about the case studies; home and /work/ end with one quiet link to it |
| `/archive/<slug>/` | Archive item | PageLayout | Light project page: back link, title, one-line summary, Company / Role / Years / Focus, a short story, then every image in a grid (opens in the viewer), and a link to the next B-side. Content in `src/content/archive/<slug>/index.md`; `status: hidden` keeps one out (Citrix and Intuit Health for now) |
| `/about/` | About | PageLayout | Rail layout like Resume: portrait + intro, How I work, How I lead, Recognition (patents + 3 latest awards from `resume.ts`), Outside work (hockey, family, Orchard UX, MDOS), Say hello (contact, resume, PDF) |
| `/contact/` | Contact | PageLayout | Intro, email, Based in / Currently / Freelance, resume links, Elsewhere (LinkedIn, Dribbble, X). TODO(mike): roles open to, remote/hybrid |
| `/resume/` | Resume | PageLayout | Accessible HTML resume + PDF download. Content in `src/data/resume.ts`: experience (with an optional context line per job), grouped skills beside it, recognition, education, volunteer |
| `/llms.txt` | Site summary for AI tools | Endpoint (`src/pages/llms.txt.ts`) | Built from `resume.ts` and the public case studies: headline, location, case studies with role and years, experience, skills, links. Facts only (2026-12-18) |
| `/404` | Not found | PageLayout | Friendly message, links home and to Work |

## Navigation
- Primary: Home · About · Archive · Resume · Contact as tabs (Archive drops out of the header below 424px, where five tabs don't fit one row; it's always in the footer) (left-aligned; muted text, the current page full-strength with a 3px accent bar under it and `aria-current="page"`, a faint bar on hover; 2026-12-18). No logo in v1. Theme switcher at the right end of the nav row.
- Mobile: the same four links stay inline on one row (no hamburger). The header is sticky with a frosted backdrop at every size.
- Mobile header: one row down to 320px; the MDOS link leaves the header below 30em.
- Footer: © year, Email, LinkedIn, Dribbble, X, Resume, Archive, MDOS.

## Archive content model
Fun and legacy projects that aren't hero case studies (2026-12-18; first "Earlier work", then "B-sides", renamed "Archive" the same day; it also fits new experiments like stickers). Since 2026-12-20 they're listed on their own page, `/archive/` (a tab in the main nav), not on home or `/work/`, which each end with one quiet link to it. Old `/work/b-sides/<slug>/` and `/work/archive/<slug>/` URLs redirect to `/archive/<slug>/`. Each item gets a light page. One folder per project: `src/content/archive/<slug>/index.md` plus `images/`.

```yaml
title: Pangea UI                     # required
summary: One line.                   # required, card text and the page's subtitle
company: Bronto                      # optional, card meta + page facts
years: '2016'                        # optional
role: Lead Product Designer          # optional
focus: [Design system]               # required
cover: { src: ./images/a.png, alt }  # card image
images:                              # page grid, in order; each opens in the viewer
  - { src: ./images/a.png, alt: "…" }   # add wide: true to span the grid at its own shape
ratio: '3 / 2'                       # tile shape for the grid (default 3 / 2)
columns: 3                           # optional; 3 for phone screens and logos
order: 1
status: hidden                       # optional; default public
```

## Case study content model
One folder per project: `src/content/projects/<slug>/index.mdx` plus its images. The schema lives in `src/content.config.ts`; a missing required field fails the build.

```yaml
title: Smart Share / Magic Move     # required
subtitle: One-line headline         # required, gray line under the title
subtitleLink: { text, href, label? } # optional; links `text` inside the subtitle on the case study page only
summary: Outcome-first sentence(s). # required, home spotlight + case-study intro
description: …                      # optional, ≤160 chars: search and link-preview text when the summary is longer
lede: …                             # optional, replaces summary in the case-study header (avoids repeating the home spotlight)
intro: ["…"]                        # optional, extra overview paragraph(s), case-study header only
highlight: { value: "40%", label: "…" } # optional; one figure on the home and /work/ spotlight, from the case study page
client: Lenovo UXD · Project Fuji   # required (screen-reader text on the card)
years: "2023–2026"                  # required; shown as "Years" in the case study header
role: Lead UX Designer              # required
scope: [Strategy, Research]         # required; shown as "Focus", joined with ·
awards: "…"                         # optional; not in the header: the page body shows it, in Outcome
team: "…"                           # optional; shown as "Team" in the case study header
impact:                             # optional, 0–4; rendered as the Impact section after the overview
  - { value: "40%", label: "Faster UI build time" }
impactIntro: "…"                    # optional; one sentence above the stats, for impact a number can't show
# Image slots: src optional while assets are gathered (placeholder tile shown)
cover: { src: ./cover.png, alt: "…", label: "…" }
hero: { src: ./hero.png, alt: "…" }
spotlight:                          # 1 hero image, or 3: wide, then two
  - { src: ./wide.png, alt: "…" }
  - { src: ./a.png, alt: "…" }
  - { src: ./b.png, alt: "…" }
video:                              # optional; replaces the hero image, never autoplays
  src: /media/<slug>/<name>.mp4      # file lives in public/media/<slug>/
  poster: ./images/<name>-poster.jpg
  title: "…"
  duration: "0:53"
  description: "…"                  # what the film shows (needed when visuals carry meaning)
  captions: /media/<slug>/<name>.vtt  # required if there is speech
sections:                           # TOC; each id needs a <CaseStudySection id>
  - { id: overview, label: Overview }   # overview = the page header
  - { id: impact, label: Impact }       # required when impact stats exist; the layout renders it, not the MDX
  - { id: challenge, label: Challenge }
featured: true
order: 1
status: public                      # public | archive (archive = no page, not on Home; for drafts awaiting approval)
```

### Body sections
Each group is a `<CaseStudySection id="…">` wrapping one or more `##` headings; the table of contents comes from the `sections` frontmatter, and a test checks every entry has a matching section. Overview is the page header, and Impact is rendered by the layout from the `impact` stats; don't add a `<CaseStudySection id="impact">` in the MDX.
1. Overview
2. Impact (stats)
3. Challenge and opportunity
4. Role and responsibilities
5. Research and discovery
6. Strategy and approach
7. Explorations
8. Final designs
9. Outcomes and impact

**Skim mode:** content wrapped in `<Summary>` stays visible when the reader chooses Skim. Full is the default, so the page works without JS.

### Writing rules
- First person, plain language, specific.
- Never invent metrics, quotes or outcomes; leave `TODO(mike):`.
- Use only publicly released material for shipped work (for example Magic Move).

## Adding images
Put each project's images in its own folder, next to its `index.mdx`:

```
src/content/projects/smart-share/
  index.mdx
  images/
    cover.png  hero.png  spotlight-wide.png  spotlight-a.png  spotlight-b.png
    process-mapping.png  delivery-tap-share.png …
```

- **One large file per image, no `@2x` suffix.** Export at 2× the largest display size; Astro generates the smaller sizes and modern formats at build.
- **Export widths:** cover 1000px (16:9-ish, 458:258) · hero 2000px (950:528) · spotlight wide 2000px (950:378) · spotlight pair 1000px (16:9) · process galleries 2000px (3:1) · delivery grid 1000px (16:9). Other ratios are cropped to fit (`object-fit: cover`).
- **Formats:** PNG for UI screenshots, JPG for photos. Lowercase-hyphen names.
- **Frontmatter images:** `hero: { src: ./images/hero.png, alt: "…", label: "…" }`.
- **Two texts per image:** `alt` is the full description for screen readers; `label` is a 2–5 word descriptor shown as the hover tooltip and the full-screen caption.
- **Originals:** keep full-resolution exports in `design/source/<project>/` (git-ignored). Make web copies in `images/` with:
  - boards and flows: `npm run image -- design/source/<project>/<file>.png src/content/projects/<slug>/images/<name>.png` (trims built-in white/grey margins so the content fills the card, adds an even 2% margin, caps at 3200px)
  - photos and renders: add `--photo` (no trim; 2400px JPG)
- **Cards are full bleed:** images fill their card. Every card in a gallery, grid or spotlight has a fixed shape (galleries 3:1) and crops from the centre, so cards line up. Clicking any image opens the full-screen viewer.
- **Body images (galleries, grids):** import at the top of the MDX, then pass the import:
  `import flow1 from './images/flow-1.png';` and `{ src: flow1, alt: '…' }`.
- **Portrait:** `src/assets/portrait.jpg`, square, at least 400px.
- **Video:** keep the original in `design/source/<project>/video/`. Make a web copy (H.264, faststart, ~3 Mbps at 1080p) and a poster frame:
  ```bash
  ffmpeg -i design/source/<project>/video/<file>.mp4 -c:v libx264 -preset slow -crf 23 -pix_fmt yuv420p -movflags +faststart -c:a aac -b:a 128k public/media/<slug>/<name>.mp4
  ffmpeg -ss 3 -i design/source/<project>/video/<file>.mp4 -frames:v 1 -q:v 2 src/content/projects/<slug>/images/<name>-poster.jpg
  ```
  Keep web copies under ~25 MB (GitHub warns at 50 MB, rejects at 100 MB).
- Never commit confidential or unreleased material: this repo is public.

## Structured data
Every page has schema.org JSON-LD (`src/data/structured-data.ts`, rendered by BaseLayout): the Person (title, employer, location, education, skills, profiles). Case studies add a CreativeWork (title, summary, role and years, cover image). Facts only, never instructions to AI tools.
