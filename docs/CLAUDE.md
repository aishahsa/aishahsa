# aishahsa.com: build brief

Aishah's portfolio, rebuilt as a static site on GitHub Pages at aishahsa.com. Target launch: Dec 10, 2026.

## Read these first, in this order

1. `MANIFEST.md`: every page, its URL, the board it comes from, its colours, and the "Next" chain.
2. `BUILD-NOTES.md`: the rules (layout, type, clock circles, colour, Client Work, accessibility, mobile). If a rule and a board disagree, the rule wins.
3. `IMAGES.md`: every image slot, its file name and caption.
4. `OPEN-ITEMS.md`: what's still missing. Leave a visible placeholder for these and list them in your summary. Don't invent content.

## What the boards are

`boards/` holds the final design boards exported from Claude Design. Each is an HTML file with the page markup inside `<x-dc>`, styles in `<helmet>`, and a small `DCLogic` script at the end. These are design comps, not production code:

- Use them for copy, structure, spacing, colours and drawn figures.
- Copy text exactly as written (rule 1.1). Don't rewrite, shorten or "improve" it.
- Rebuild the layout as clean, shared templates (rule 1.2). Don't paste the boards in page by page. Ignore `<x-dc>`, `<helmet>`, `$preview`, `DCLogic` and `support.js`: they're canvas plumbing.
- Board `<title>`s and file names (C01, SH-, S3-) are internal. Page titles come from the page's h1 or name.
- `.ph` boxes are image slots. Fill them from `assets/images/` using `IMAGES.md`.
- Desktop boards are 1440 wide. Mobile boards are 390 wide (the S3-Mobile boards show several phone screens side by side).
- `reference/` holds the build-notes board, the canvas layout and the Step 3 type and colour system. Use them for reference only.

## Suggested structure

- One shared template each for: index page, feature project, short project, client case, locked case.
- Content for each page in its own data file (markdown or JSON), so Aishah can edit copy without touching templates.
- The clock drawing generated from the `data-clock` tag (rules 4.1–4.4, 8.2), not hand-placed.
- Light/dark toggle in the nav (rule 1.4).
- Plain HTML/CSS/JS or a simple static generator (Eleventy or Jekyll) that GitHub Pages can serve. No frameworks that need a server.

## Client Work: hard rules

- **Path A.** `/work/` is public and has no password field. Its four problem statements link straight to the four cases.
- **Encryption.** Each case page is encrypted on its own at build time with StatiCrypt:
  - one shared password and salt, with "Remember me" on, so a visitor types the password once;
  - a custom template that matches `structural/C-Locked.html` and `C-Locked-Mobile.html`.
- **Ask, don't guess.** Ask Aishah for the password when you need it. Never write it in the repo, a config file or a commit message.
- **No unencrypted case files** anywhere in a public repo: source, drafts and build caches included. If the case source has to live in the repo, the repo must be private.
- **Out of search.** `noindex` on every page under `/work/`, and `/work/` disallowed in `robots.txt` (rule 6.6).
- **Blinding (rule 6.2):**
  - No client names, regions, client-only figures or internal codes anywhere: copy, alt text, file names, image metadata or URLs.
  - The employer's name appears only in the About page's background timeline.
- **Exact labels.** Client labels and role descriptions are fixed (rules 6.4, 6.8). Don't upgrade a role in alt text or meta descriptions.

## Images

Aishah's project images are in a folder on her Mac. She'll either copy it to `assets/images/` or give you access with `/add-dir`. Copy in only the files `IMAGES.md` lists. Strip EXIF and location data before committing. Compress for web: aim under 500 KB per image, and use video (mp4) rather than large GIFs.

## Before you call it done

- Every page in `MANIFEST.md` exists at its URL, on desktop and mobile.
- The Next chains loop correctly.
- No text differs from the boards, except where `OPEN-ITEMS.md` allows it.
- Run a search of the built site and the repo history for anything rule 6.2 forbids.
- Check each case locks in a fresh private browser window, and unlocks once with Remember me on.
- Check contrast (rule 7.1), reduced motion (7.3) and Firefox text wrapping (3.5).
