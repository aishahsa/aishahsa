# Manifest

Every page on the site, the board it is built from, and how the pages connect. Board files are in `boards/`. Where this manifest and a board disagree on structure (URLs, order, links), the manifest wins. Where they disagree on copy, the board wins.

## Index pages (black or white)

| URL | Page | Desktop board | Mobile board | Notes |
|---|---|---|---|---|
| `/` | Landing | Aishah's static mockup (Dec 14) | Same page | One screen, no scroll: tagline and circle field below the nav. No footer. |
| `/projects/` | Projects | `structural/SP-Home.html` | `structural/S3-Mobile-A.html` (screen 1) | Two current projects as filled cards, then the archive list in the order below. Footer: email, LinkedIn below it. |
| `/explorations/` | Explorations | `structural/SP-Explorations.html` | `structural/S3-Mobile-B.html` (screen 1) | One scrolling gallery, about 35 pieces. Clicking a piece opens the lightbox: `structural/S3-Explorations-Open.html`. No piece pages. Grid content is placeholder until the real pieces are in. |
| `/work/` | Client Work | `structural/C-Password.html` | `structural/S3-Mobile-A.html` (screen 2) | Public. No password field. The four problem statements link straight to the cases. |
| `/about/` | About | `structural/SP-About.html` | `structural/S3-Mobile-A.html` (screen 3) | The only page that may say the employer name (background timeline). |
| `/this-site/` | How this site was built | `structural/S3-Site.html` | `structural/S3-Mobile-B.html` (screen 3) | Own colour pair (midnight + tangerine). |

## Project pages

Order is the Projects page order and the "Next project" chain. The last page links back to the first.

| # | URL | Title | Size | Year | Type | Colours (bg / accent) | Board | Next project |
|---|---|---|---|---|---|---|---|---|
| 1 | `/projects/sunscape/` | Sunscape | Feature | 2026 | Coded tool | Plum + flamingo (`#4A1E5C` / `#F2889D`) | `projects/S3-Project.html` | SoftSong |
| 2 | `/projects/softsong/` | SoftSong | Feature | 2025 | Generative art tool | Ultraviolet + yellow (`#4B2BE0` / `#FFD400`) | `projects/S3-SoftSong.html` | The Archive of Happiness |
| 3 | `/projects/archive-of-happiness/` | The Archive of Happiness | Feature | 2022 | BFA thesis | Butter + emerald (`#F7E07A` / `#0B8F4A`) | `projects/S3-ArchiveHappiness.html` | The Listening Room |
| 4 | `/projects/listening-room/` | The Listening Room | Short | 2022 | App and space concept | Lavender + magenta (`#C9B8F5` / `#C20074`) | `projects/S3-ListeningRoom.html` | Today, Tomorrow Clock |
| 5 | `/projects/today-tomorrow-clock/` | Today, Tomorrow Clock | Short | 2020 | Live coded clock | Marigold + peacock (`#F5B921` / `#11729C`) | `projects/SH-TTClock.html` | We Want Our Friends Back |
| 6 | `/projects/we-want-our-friends-back/` | We Want Our Friends Back | Short | 2021 | Animated infographics | Blush + azure (`#F6C3D3` / `#0066FF`) | `projects/SH-Friends.html` | Focus Time |
| 7 | `/projects/focus-time/` | Focus Time | Short | 2021 | App concept | Coral + lime (`#E8504A` / `#B2FF00`) | `projects/SH-FocusTime.html` | Mina’s Brand Development |
| 8 | `/projects/minas-brand-development/` | Mina’s Brand Development | Short | 2021 | Brand identity | Oxblood + orchid (`#5C1424` / `#C788F2`) | `projects/SH-Minas.html` | The Metropolitan Diary |
| 9 | `/projects/metropolitan-diary/` | The Metropolitan Diary | Short | 2021 | Typographic storytelling | Sand + violet (`#E6D3B3` / `#AD33FF`) | `projects/SH-MetroDiary.html` | The IIB Times |
| 10 | `/projects/iib-times/` | The IIB Times | Short | 2021 | Editorial remix | Olive + cyan (`#6B6A1E` / `#3CF2F2`) | `projects/SH-IIBTimes.html` | Type A Magazine |
| 11 | `/projects/type-a-magazine/` | Type A Magazine | Short | 2019 | Magazine system | Hot pink + indigo (`#F25FA8` / `#1700EB`) | `projects/IA-Short.html` | Analysis & Emotion |
| 12 | `/projects/analysis-and-emotion/` | Analysis & Emotion | Short | 2019 | Data-viz study | Rust + spring (`#A8441C` / `#25F48C`) | `projects/SH-AnalysisEmotion.html` | Going, Going, Gone |
| 13 | `/projects/going-going-gone/` | Going, Going, Gone | Short | 2019 | Publication identity | Tangerine + ultramarine (`#F26B3A` / `#0011AD`) | `projects/SH-GoingGone.html` | Photo 365 |
| 14 | `/projects/photo-365/` | Photo 365 | Short | 2018–2020 | Daily photo practice | Black and white (`#FFFFFF` / `#0A0A0A`) | `projects/SH-Photo365.html` | Sunscape |

Sunscape and SoftSong are "Current projects" (filled cards). The other 12 are the archive list, 2018–2022. Photo 365 has no colour: white page, 1px ink outline on its archive row.

No project page has a mobile board yet. Build them with the mobile rules in `BUILD-NOTES.md` section 8, reflowing the desktop page the same way the client case mobiles do.

## Client Work cases

Every case page is encrypted on its own (see `CLAUDE.md`). Before unlocking, each URL shows the locked state: `structural/C-Locked.html` and `structural/C-Locked-Mobile.html`, with that case's problem statement and colour.

| # | URL | Sector label | Client label | Colours | Desktop | Mobile | Next case |
|---|---|---|---|---|---|---|---|
| 1 | `/work/platform-roadmap/` | Financial services | Large U.S. bank, business banking platform | Cobalt + orange (`#1F3FD6`) | `client-work/C01-Case.html` | `client-work/C01-Mobile.html` | Healthcare |
| 2 | `/work/share-growth/` | Healthcare | Multinational healthcare manufacturer | Chartreuse + scarlet (`#C8E83A`) | `client-work/C02-Case.html` | `client-work/C02-Mobile.html` | Early-stage technology |
| 3 | `/work/product-validation/` | Early-stage technology | Early-stage B2B technology startup | Teal + peach (`#0E6F6A`) | `client-work/C03-Case.html` | `client-work/C03-Mobile.html` | Consumer durables |
| 4 | `/work/service-launch/` | Consumer durables | International durable goods manufacturer | Sky + crimson (`#5BB8F0`) | `client-work/C04-Case.html` | `client-work/C04-Mobile.html` | Financial services |

URL slugs are deliberately generic (rule 6.2). The C01–C04 codes are internal only and never appear on the site, in page titles, alt text or file names that ship.

## External links

| Where | Link text | URL | Status |
|---|---|---|---|
| Today, Tomorrow Clock | Open the clock ↗ | https://aishahsa.github.io/Today-tomorrow-clock/ | Confirmed |
| SoftSong | Open the tool ↗ | https://aishahsa.github.io/softsong | Confirm with Aishah |
| Sunscape | Open the tool ↗ | GitHub Pages URL | Needed |
| The Archive of Happiness | Flip through the book ↗ | `/files/archive-of-happiness.pdf` (open in new tab) | PDF needed. Suggested label: "Read the book (PDF) ↗" |
| Photo 365 | See the archive on Tumblr ↗ | Tumblr URL | Needed |
| Every footer, About | LinkedIn | LinkedIn profile URL | Needed |
| Every footer, About | email | mailto:aishahsa@gmail.com | Confirmed |

## Not in this pack, on purpose

The Step 1–5 explorations, the Archive page, the retired case index boards and the old site map are history. Don't look for them and don't rebuild them.
