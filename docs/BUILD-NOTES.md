# Build notes

Rules the build has to carry, one per line. Some are already in the page code; this board is the single list. If a rule here and a board disagree, the rule wins. Aishah can edit this board like any other.

Started Nov 16, 2026 · last updated Dec 7
Source: canvas comments, Notion decision log

## 01 Working rules

**1.1** The canvas is the source of truth for copy. Port text from the boards as written. Don't rewrite, regenerate or "improve" it during the build.

**1.2** Fix patterns, not instances. When something looks off on one page, change the shared rule so every page gets it. No one-off inline margins or sizes.

**1.3** Read the hidden tags. Each hero carries data-clock, and page CSS holds the wrapping and caption rules. Carry them into the templates.

**1.4** Navigation: Projects, Explorations, Client Work, About, How this site was built, plus the light/dark toggle. No resume link anywhere, in the nav or on About. Contact is email (mailto) and LinkedIn only.

**1.5** Summaries come from their own field. Problem statements, card one-liners and "Next" band titles each have their own field. Never pull the first sentence of the intro: splitting on periods breaks on abbreviations like "U.S." *From the C/01 summary, which cut off mid-sentence.* Updated Dec 7: the case index is retired.

**1.6** Contact block: wherever email and LinkedIn appear together (page footers, About, mobile), they stack in the left column: email first, LinkedIn directly below it, left-aligned, same style. Never split them across the row. *From the Projects footer, Dec 7.*

**1.7** Label separator: small labels and meta lines use a spaced em dash ("01 — Background", "2026 — Coded tool"), never a middle dot. Date ranges keep the en dash (2018–2022). *Decided Dec 7.*

**1.8** Page label = nav name. The small label above each index page's headline is exactly the nav item: "Projects", "Explorations", "Client Work", "About". Nothing added: no counts, no states like "unlocked" or "password required". *Decided Dec 7.*

**1.9** Desktop and mobile stay in step. Every content or structure change on a desktop page goes to its mobile layout in the same pass. Mobile is the same page reflowed, never an older draft. *Decided Dec 7.*

**1.10** No letter or number codes on the site. No "P ·", "C ·", "X ·" prefixes and no P/01, A/01 or C/01 labels. Cases go by sector, projects by name, and the bottom band reads "Next case" or "Next project" above the title. File names and these notes can keep the codes internally. *Decided Dec 7.*

## 02 Layout and spacing

**2.1** Grid: 1440 desktop, 12 columns, 24px gutters, 80px side margins.

**2.2** Sections: 1px rule on top, 16px above the label, 104px below the content. On mobile: 12px above the label, 64px below. The space under a page's last section may vary. *Updated Dec 10.*

**2.3** Figure captions sit below the image, never on top of it. Case figures: one shared .cap class, so a caption always sits 40px under its figure. Project-page images: caption 10px under the image, in Geist Mono 12px.From the C/03 Fig. 03a comment; updated Dec 7 when every caption moved below its image.

**2.4** Figure groups: in section 03, one 80px gap between groups (chart, boxes, image slots). The parent sets the gap; children carry no margins.

**2.5** Next band: every case and project page ends in one full-width band in the next page's colours, labelled "Next case" or "Next project". Fixed 200px tall everywhere, flush with the bottom of the page (the page is a flex column and the content above it grows). Project boards on the canvas are shorter; build them at 200px. *Updated Dec 7: one band style for cases and projects.*

**2.6** Key activities: headings get min-height:2.4em so one-line and two-line titles start their body text at the same height.

**2.7** Stat circles: 3 or 4 per case, one per grid span. Never 2 or 5.

**2.8** Figures span the full content width. Sections align children to the start, so every figure wrapper needs align-self:stretch. Diagrams with a connecting line keep equal-size circles centred on that line. *From the C/04 evidence-chain comment.*

**2.9** Wide maps scroll sideways, on desktop too. Give the map its natural width (the C/02 journey map is 2400px), wrap it in a frame that scrolls horizontally, and keep the row-label column sticky with the page background behind it. Stage names stick to the left edge of their stage while it's in view. Legend and caption sit outside the scrolling frame.From the C/02 journey map: 22 columns at 1280px was too squished.

**2.10** Column width: text is never wider than 8 of the 12 columns. Margin notes sit in columns 10 to 12. *From the S3 system board; added Dec 10.*

**2.11** Project page titles: "Projects" sits 166px below the header on every project page, matching Today, Tomorrow Clock. The title block and clock share one row; the description and Year/Type start together on the next, so text length never moves the title. *Decided Dec 10.*

**2.12** Image spacing: images that belong together sit 16px apart, 8px on mobile, across rows, galleries, mosaics, carousels, strips and Explorations (the --img-gap token). Breaks between sections stay 104px, 64px on mobile. Caption distances follow 2.3. *Decided Dec 10.*

## 03 Type

**3.1** Fonts: Geist for text, Geist Mono for labels, captions and notes. Weights 400, 500, 600.

**3.2** Tracking scale: the bigger the type, the tighter it goes, but short strings and numbers get less.Stat numerals (56–64px): −.02em · h1 (72px): −.03em · titles (32–44px): −.02 to −.03em · 24px: −.015em · body: 0 · mono labels: +.02em

**3.3** Numbers: every stat numeral uses font-variant-numeric:tabular-nums, so each digit has the same width.

**3.4** No ligatures or manual kerning. Geist has no ligature that applies to pairs like "v1". Close pairs are a tracking problem, so fix them with the scale above, site-wide. *From a C/03 stat comment.*

**3.5** No widows or orphans: h1,h2,h3{text-wrap:balance} and p,span,a{text-wrap:pretty}. Browsers without "pretty" fall back to normal wrapping, so check case pages in Firefox before launch and hand-fix any single-word last lines.

## 04 Clock circles

**4.1** Every hero is a clock. Big ring = the year, with ticks at 12, 3, 6 and 9. The hand points to the start month, January at 12.

**4.2** Accent ring diameter = min(200, 40 + 10 × months). Thin centre rings = years since 2018, counting 2018 as year one. 2022 draws 5 rings, 2023 draws 6, 2024 draws 7.

**4.3** Inputs live in the tag: data-clock="YYYY-MM/Nmo". Desktop values: cx 1150, cy 440, R 230. Generate the drawing from the tag, don't hand-place it.

**4.4** Scope and size: client cases use the full clock (4.3 values) at three quarters size, a 344px ring on a 1440 screen. On project pages the ring fills the height from 24px under the header to the bottom of the subheader (the lede on feature pages), up to the width of columns 9–12. If the accent ring sits at the top, the big ring shrinks so the accent clears the header line. Both are 96px on mobile. On project pages it sits above Year/Type with its left edge on that rule; on cases it stays inside the right margin. Short and feature page start months and lengths are estimates until Aishah confirms them. *Updated Dec 10.*

## 05 Colour

**5.1** One pair per case, background + accent: C/01 cobalt + orange · C/02 chartreuse + scarlet · C/03 teal + peach · C/04 sky + crimson

**5.2** Dark text on C/02 and C/04, white text on C/01 and C/03.

**5.3** Links to colour pages are filled cards. On Projects and About, every link to a page with its own colour is a block filled with that page's main colour, using its accent for the rings and dot, and the page's text colour (dark on chartreuse, sky, butter, lavender and marigold; white on the rest). The index page around them stays black or white. Pages without a colour (Photo 365) get a plain white block with near-black text (updated Dec 10). *Decided Dec 7.*

**5.4** Reserved: powder + purple for C/05. Don't use it elsewhere.

**5.5** Case markers: ring and dot in one colour, no outlines. On white, light colours use their deeper shade (chartreuse #A9C93A). *From the password-page marker comment.*

**5.6** Where to build from. Colours come from the Step 4 site map. Layouts come from three canvas pages: Structural pages (Projects, Explorations, gallery view, About, Client Work password, How this site was built), Projects Content (every project page) and Client Work content (four cases, desktop and mobile). Step 3 and earlier are history: don't build from them. Retired boards live on Archive. *Confirmed Nov 22; updated Dec 7 after the canvas reorganisation.*

## 06 Client Work content

**6.1** Encrypted, not just hidden. On GitHub Pages a password screen alone only hides pages: anyone with the URL or the code can read them. Encrypt every client page at build time (StatiCrypt), with images bundled inside the encrypted pages.Notion task: Set up encryption for Client Work.

**6.2** Blinding: no client names, no employer name inside Client Work (the password page, index and cases never say "Prophet"; it appears only in the About page's background timeline), no regions, no client-only figures, no internal project codes. This includes file names, alt text, image metadata and URLs.

**6.3** Images are redrawn, not blurred. Keep the real structure (lanes, phases, milestones) and make every label generic.

**6.4** Role framing is exact. C/02: research synthesis and journey mapping lead. C/04: PMO co-lead, research synthesis and survey design. Neither says she ran the research. Don't upgrade roles in alt text or meta descriptions.

**6.5** Shared labels: "Client teams", "Key activities", "Prioritized / Deprioritized", "Experience principles". Use these exact words on every case.

**6.6** Out of search: a noindex meta tag on every Client Work page, and the folder disallowed in robots.txt.

**6.7** Password page: there is no case index (retired Dec 7) and no password field. Decided Dec 9 (Path A): the four problem statements are links straight to their cases. Each case is encrypted on its own with StatiCrypt, same password, with "Remember me" on, so a visitor types it once. The locked state shows the case's problem statement, "Available on request.", the password field, an Open button and the Remember me box. Only the four problem statements are public. Headline "Anonymized case studies from client work.", then "Available on request." as plain text. No email link, no request button, no note about encryption. Only encrypted case files go in the public repo.

**6.8** Client labels are fixed: "Large U.S. bank, business banking platform", "Multinational healthcare manufacturer", "Early-stage B2B technology startup", "International durable goods manufacturer". Same wording on the password page and the case page.

## 07 Accessibility

**7.1** Contrast: check body text and labels on all four case colours against WCAG AA (4.5:1). Chartreuse and sky are the risky pairs. Accent rings are decoration and don't need to pass.

**7.2** Alt text on every redrawn figure: describe the structure ("3-year roadmap, four lanes, legacy cutoff in year 2"), using the same generic labels as the figure.

**7.3** Reduced motion: anything animated, including screen-recording loops, stops for prefers-reduced-motion.

## 08 Mobile

**8.1** Breakpoint: one column below 768px, 20px side margins. This replaces the system board's 4-column phone grid. Margin notes move under the item they belong to. *Updated Dec 10.*

**8.2** Clock: 96px ring. Cases: top right of the hero, above the sector label. Project pages: above Year/Type. Same inputs, same drawing. *Updated Dec 7 to match the mobile cases.*

**8.3** Stat circles: two per row in a 2×2 grid, 165px. *Updated Dec 7 to match the mobile cases.*

**8.4** Wide diagrams are rearranged, not squeezed. Roadmaps, sprint plans and launch plans become vertical timelines: one row per quarter, sprint or stage, listing each lane's items, same content. The journey map shows whole at a small size with a "Tap to view full size ↗" button that opens it in the gallery view. Small step figures stack as numbered steps. Only charts with no time axis (the north star shifts) scroll sideways. *Updated Dec 7.*

**8.5** Key activities and tradeoff boxes: stack in one column. Side notes move under the item they belong to.

## 09 Label glossary

**9.1** Home and project pages: to be filled in once that copy is written (Week 1). Same rule as 6.5: once a label is chosen, it reads the same everywhere.


---

**Added for the handoff (Dec 9):** 5.6 points to the "Step 4 site map" for colours. That board is retired. Colours now come from `MANIFEST.md`, which lists every page's pair with hex values taken from the boards.
