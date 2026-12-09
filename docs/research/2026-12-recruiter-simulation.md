# Simulated recruiter research: findings and design crit

**Date:** 2026-12-05 · **Method:** simulated, task-based walkthroughs run against the local dev build (desktop ~1280px and mobile 375px).
**Important:** these are synthetic personas, not real participants. Treat the results as hypotheses to check with 3–5 real recruiters, not as evidence.

**In scope:** Home (hero + Tap to Launch card), Tap to Launch case study, Resume, Contact, global header/footer.
**Out of scope (per brief):** Hello Design System and Vantage (placeholders), About ("on the way").

---

## Personas

| # | Persona | Context | Time on site | What they need to decide |
|---|---|---|---|---|
| P1 | **Dana, agency tech recruiter** | Fills 15+ design reqs at once for Series B–D SaaS clients. Opens the portfolio from a LinkedIn search. | 60–90 s | Keyword match: "Lead / Staff Product Designer, design systems, AI". Pass or skip. |
| P2 | **Marcus, in-house technical recruiter (big tech)** | Screens for a Staff/Principal Product Designer, devices + platform org. Writes a pitch to the hiring manager. | 3–5 min | Level (Senior vs Staff vs Manager), scope, team size, shipped impact. |
| P3 | **Priya, head of talent at an AI startup** | 40-person startup hiring its first design lead. Reads on her phone between calls. | 2–3 min, mobile | Proof of AI product work, hands-on shipping speed, comfort without big-company process. |
| P4 | **Jordan, design-leadership recruiter (specialist search firm)** | Places design managers/directors. Reads deeper, preps candidates for HM interviews. | 8–10 min | Storytelling, craft, leadership evidence, anything that could be challenged in interview. |

## Tasks

1. **First impression (10 s):** Who is this, what level, what kind of work?
2. **Find the best work** and say what Mike personally did and what changed because of it.
3. **Decide:** advance or pass, and why.
4. **Act:** get the resume and contact Mike.

---

## Session summaries

### P1 Dana (agency, 75 s)
- **10 s:** "Lead UX at Lenovo, hardware/software/AI. Senior enough." Headline and photo did the job.
- Scrolled to Tap to Launch, read the summary only. "Shipped on 11 PCs, launched at IFA. Good."
- Went straight to **Resume** in the nav. Scanned job titles and dates. Found "Design systems" and "AI design" in skills, so the keyword match is ticked.
- **Advance.** Downloaded PDF. "Clean, fast, no hunting."
- Friction: none blocking. Didn't notice the computer icon in the header; didn't open the case study.

### P2 Marcus (in-house, 4 min)
- **10 s:** "Lead UX Designer. Is that a manager or an IC? 'Guiding a team' is vague."
- Case study: liked the outcome-first summary and the impact grid. Stopped on stats: *"80–88% of repeat launches came from the tap experience": what's a repeat launch? Is that good?* "86 SUS: I'd have to Google that."
- Looked for **when** and **with whom** in the meta block: found Role, Awards, Focus; no dates, no team size. Went to the resume to get "team of 5" and "Apr 2022–Present".
- "My role" section helped: "owned UX end to end", "presented to execs". Still couldn't say how many designers were on this project or whether Mike managed them.
- **Advance, leveled as Senior/Staff IC.** "The resume says he leads 5 designers and drives the design system. The site undersells that. I'd pitch him for Staff, but I had to dig."

### P3 Priya (AI startup, mobile, 2.5 min)
- **First screen:** Header wraps onto two lines ("Contact" alone on line 2), the photo sits on top, headline below. "Fine, but a lot of chrome."
- **"…and AI."** She looked for the AI work. The only real case study is phone-to-PC photo transfer. "Where's the AI? Is the AI the design-to-code stuff on the resume?"
- Opened Tap to Launch: first screen is Back, "On this page", title and meta; the first image comes on screen two. Scrolled about a third of the way and bailed. "Great process, very big-company. Long."
- Found "Build design-to-code workflows with Claude Code" and "Lenovo IT Assist (LITA)" on the resume. "*That's* the bit I care about, and it's a bullet."
- **Maybe / weak advance.** "Strong craft and he ships. I can't tell if he's done AI product work or just uses AI tools."

### P4 Jordan (design-leadership specialist, 9 min)
- Read the whole case study. "This is a well-told story: real research, three studies with what we saw / what changed. That pattern is great interview material."
- Highlights: the research cards, the delivery-spec angle, the post-launch study of 1,484 owners, and that the tap spread into Tap to Pair and Smart Connect.
- **Concern 1:** the strongest material (post-launch study, spread to other products) is in the final section. "Most recruiters never get there."
- **Concern 2:** the leadership story. "The resume says team of 5, hiring, mentoring, design system lead. The case study is about Mike as lead designer of one feature. For a manager search I need one place that shows how he leads people."
- **Concern 3 (would be asked in interview):** the telemetry numbers. "Is Lenovo OK with these being public? A hiring manager will ask."
- Clicked the computer icon out of curiosity: it opens MDOS on another site. "Fun, but I'd never have known what it was."
- **Advance for senior IC / player-coach roles; unsure for pure management.**

---

## Synthesis

### What worked (keep)
- **Hero is clear in 10 seconds.** All four personas could say who Mike is and roughly what he does.
- **The case study is outcome first.** Summary → impact grid → challenge is exactly the order recruiters skim in. Launch, 11 PCs, IFA and the award make it believable.
- **The research section is a standout.** The "What we saw / What changed" pattern was singled out as the most convincing evidence of design judgment.
- **Resume page is the best recruiter tool on the site.** Scannable, dated, PDF one click away, in the main nav. P1 decided entirely from it.
- **Contact is easy.** Email shows on Resume and Contact, plus the footer.

### Themes

| # | Theme | Personas | Severity |
|---|---|---|---|
| T1 | The "AI" in the headline has no visible evidence | P3, P1 (weakly), P4 | **High** |
| T2 | Level and leadership are under-signalled on the site (vs the resume) | P2, P4, P3 | **High** |
| T3 | Case study meta is missing *when* and *with whom* | P2, P4 | Medium |
| T4 | Impact stats use jargon recruiters can't read | P2, P1 | Medium |
| T5 | Mobile: header and first screen spend too much space on chrome | P3 | Medium |
| T6 | Best proof sits at the bottom of a long case study | P4, P3 | Medium |
| T7 | Unlabelled MDOS icon in the header | P1, P4 | Low |
| T8 | Contact has no availability / role / location signal | P2, P3 | Low |
| T9 | Possibly internal metrics (needs Mike's call, not a design fix) | P4 | Flag |

---

## Design crit and recommendations

### 1. Back up the AI claim, or soften it until you can (T1, high)
The headline promises "hardware, software, and AI", and right now the only proof is two resume bullets (LITA, Claude Code design-to-code). For AI-focused roles this is the first thing checked, and the gap reads as a buzzword.
- **Short term:** add one line under the hero, or a small "Now" strip, pointing to AI work you can talk about publicly (e.g. the design-to-code workflow, LITA if anything about it is public). Even a short write-up beats a bullet.
- **Alternative:** if no AI work can be shown yet, change the headline to what the site proves today (hardware + software, shipped at scale) and bring AI back when the evidence is live.

### 2. Put your level on the home page (T2, high)
The resume says *team of 5, lead designer on the Lenovo Design System, 18 years, 2 design patents*. The home page says "guiding a team". Recruiters level you in the first 10 seconds, and right now you're levelled down.
- Make the hero intro specific: e.g. "I lead a team of five designers at Lenovo and stay hands-on…" (your words, but use the number).
- Consider a 3–4 item proof row under the hero (team size · years · shipped on N PCs · design system). Mono type, matches the system, scannable.
- For player-coach/manager searches, plan one place (About, or a section on a future case study) that shows *how* you lead people. That's what P4 couldn't find.

### 3. Complete the case study meta block (T3, medium)
Meta shows Role / Awards / Focus. `years: 2023–2026` and `client` are in the frontmatter but don't render, and there's no team field. The project principle is "every project surfaces outcome + Role / Years / Scope".
- Render **Years** (and client/org) and add **Team** (e.g. "1 of N designers; partnered with research, engineering, 2 external partners", whatever is accurate).
- The Awards row is the longest line in the block and pulls the eye. Shorten it ("Lenovo Corporate Award, Team Excellence, FY24/25") and push the full text to the Outcome section.

### 4. Make the stats legible to non-designers (T4, medium)
- "80–88% of repeat launches came from the tap experience" → something like "of people who came back opened the app with a tap, not menus or keys" (your wording; keep it accurate).
- "86 SUS" → "86 usability score (SUS); industry average is 68". The value can stay big, but the label needs to carry the meaning.
- "~70% of active Smart Share users engaged with it weekly": say what "it" is (the tap).

### 5. Fix the mobile first screen (T5, medium)
At 375px the nav wraps to two rows ("Contact" alone on line 2) and the sticky header is ~113px, about 14% of the viewport on every scroll. On the case study the first screen is Back / On this page / title / meta, with no image.
- Fit nav on one row on mobile (tighter gap, or move the theme toggle and MDOS icon into a compact cluster), or let the header hide on scroll down / reveal on scroll up. Note: CLAUDE.md rules out scroll-jacking, not a hiding header, but decide deliberately.
- On the case study at mobile, show the hero image before the meta block, or collapse meta into one line (Role · Years · Team). Recruiters coming from LinkedIn are mostly on phones.
- On the home card at mobile, the "View case study" button comes before the image. Lead with the image (and make it the link target) so the strongest hook comes first.

### 6. Give skimmers the ending up front (T6, medium)
The post-launch study of 1,484 owners and the spread into Smart Connect and Tap to Pair are your best "this mattered" evidence, and they're in the last section of a ~1,700-word, ~13-screen (mobile) page.
- The impact intro already mentions Tap to Pair. Add the post-launch study as the evidence line there ("confirmed by a study of 1,484 owners and telemetry").
- Keep the long story: P4 valued it. The fix is a better top, not a shorter page.

### 7. Label MDOS or move it (T7, low)
An unlabelled computer icon next to the theme toggle reads as a setting. It's a nice personality piece but nobody discovered it on purpose. Options: a visible label ("MDOS ↗"), or move it to the footer / About with one line on what it is.

### 8. Add a one-line availability note on Contact (T8, low)
Recruiters want: what roles you're open to, remote/hybrid/location. Today Contact is one sentence. Add a `TODO(mike):` line with your actual preferences. Also: the hero doesn't say where you are; the resume says Raleigh-Durham. One consistent location helps location-filtered searches.

### 9. Confirm the metrics are cleared for public use (T9, flag)
The telemetry-based numbers (80–88%, ~70%, the 1,484-owner study) look like internal data. This repo is public and the project rules say to flag anything that looks internal. If they're cleared, say nothing on the page but be ready for the question in interviews. If not, swap to published or relative statements.

---

## Prioritised next steps (impact × effort)

| Priority | Change | Effort |
|---|---|---|
| 1 | Hero copy: team size + level; decide on the AI line (#1, #2) | Low (copy) |
| 2 | Case study meta: Years + Team, shorter Awards (#3) | Low (template + content) |
| 3 | Plain-language stat labels (#4) | Low (copy) |
| 4 | Confirm metric clearance (#9) | Low (Mike) |
| 5 | Mobile header one row + case study hero before meta (#5) | Medium (CSS/layout) |
| 6 | Post-launch evidence pulled into Impact (#6) | Low |
| 7 | Proof row under hero (#2) | Medium (new pattern) |
| 8 | MDOS label, Contact availability (#7, #8) | Low |

## Validate with real recruiters
Run a 20-minute unmoderated test with 3–5 recruiters (one agency, one in-house big tech, one startup): the four tasks above, a think-aloud, then "What level would you put this person at?" and "What role would you send him for?" If their level answer doesn't match your target, T2 is confirmed.
