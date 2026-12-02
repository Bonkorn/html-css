# Project plan

Use this plan before and during project week. Keep the notes short, so that you can change them while you build.

## My Portfolio

| Decision | Your plan |
| --- | --- |
| Site purpose | Showcase my 5+ years of driving, customer service, admin, and warehouse track record to Penang employers seeking reliable part-time staff while I study Applied Software Engineering. |
| Audience | Local business owners, hiring managers in Penang, and my Forward College instructor. |
| Five pages or five sections | One page with six sections (`#about`, `#skills`, `#experience`, `#work-samples`, `#education`, `#contact`), sticky header, and footer. |
| Colors and fonts | Colors: Navy (`#1E293B`), Off-White (`#F8FAFC`), White (`#FFFFFF`), Dark Gray (`#334155`), Sky Blue (`#0284C7`), Light Sky (`#38BDF8`), Soft Slate (`#F1F5F9`).<br><br>Fonts: System sans-serif (`Arial, Helvetica, sans-serif`) for fast loading without external dependencies. |
| Layout method | Pure HTML5 and CSS3 using Flexbox (navbar, `#about`), CSS Grid (cards, 2-column contact), and CSS `:target` lightboxes. |
| Main responsive change | Mobile (`390px`): 1-column stack; Tablet (`768px`): side-by-side bio and 2-column grids; Desktop (`1200px`): centered inside `1000px` container with 3-column grids. |

| Page or section | Main content | Asset needed |
| --- | --- | --- |
| 1 (`#about`) | Introduce Yang Chun Sam (Penang Island, trilingual in English, Mandarin, Malay, 5+ years work experience, NitroDegree in Applied Software Engineering). | `img/profile.jpg` (`140x188`), `img/favicon.png` |
| 2 (`#skills`) | Three cards: Driving & Vehicle Care, Customer Service & F&B Support, and Admin & Operations (Excel/Sheets, Mabang/Qianyi ERP, HTML5/CSS3/Git). | None |
| 3 (`#experience`) | Timeline of 5 roles: Personal Driver, Admin & CS Assistant, E-Hailing & Airport Transfer Driver, Delivery Driver, and Warehouse Manager & Admin. | None |
| 4 (`#work-samples`) | 7 lightbox proof cards: Vehicle Presentation, 4.97 E-Hailing Rating, 2,376 Deliveries, Fragile Goods Transport, Charter Planning Guide, Local Tour Guiding, and Booking Updates. | `vehicle-setup.jpg`, `grab-rating.jpg`, `pickupp-stats.jpg`, `fragile-delivery.jpg`, `transfer-poster.jpg`, `charter-tour-guide.jpg`, `booking-coordination.jpg` |
| 5 (`#education`) | NitroDegree in Applied Software Engineering at Forward College (Nov 2026 – Present) and SMJK Kwang Hua Klang (2018). | None |
| 6 (`#contact`) | Contact links (`012-345 6789`, `hello@world.com`), external profiles (JobStreet, Xiaohongshu, YouTube), and an accessible contact form with `<label>` tags. | None |

## Website of Interest

| Decision | Your plan |
| --- | --- |
| Topic | PICO PARK — Cooperative Action-Puzzle Game Guide (`PICO PARK \| Co-op Guide`) |
| Site purpose | Introduce PICO PARK to new players and groups, explaining its golden cooperative rule, 2–8 player level scaling, World Mode mechanics, extra game modes, and official store links. |
| Audience | Casual PC (Steam) and Nintendo Switch gamers, college friends, and party-game hosts. |
| Five pages or five sections | **Five separate pages**, each with **one main section** (`index.html`, `levels.html`, `mechanics.html`, `modes.html`, `details.html`), linked by a shared sticky/auto-hiding navbar and pinned footer. |
| Colors and fonts | Colors: Deep Burnt Orange (`#7C2D12`), Warm Cream (`#FFFBF5`), White (`#FFFFFF`), Dark Slate (`#334155`), Vibrant Orange (`#EA580C`), Burnt Amber (`#C2410C`), Soft Peach (`#FFF3E0`), Light Peach (`#FED7AA`).<br><br>Fonts: System sans-serif (`Arial, Helvetica, sans-serif`) for clean readability. |
| Layout method | HTML5 and CSS3 (plus lightweight `script.js` for scroll-hide mobile navbar) using Flexbox (navbar, sticky footer), CSS Grid (`:has(> :nth-child(even):last-child)` for 2×2 grids), and CSS `:target` lightboxes. |
| Main responsive change | Mobile (`390px`): 1-column stack with navbar hiding on scroll down; Tablet (`768px`): 2-column grids; Desktop (`1200px`): centered inside `900px` container (`scrollbar-gutter: stable`) with 3 columns on `levels.html` and 2×2 grids on `mechanics.html` and `modes.html`. |

| Page or section | Main content | Asset needed |
| --- | --- | --- |
| 1 (`index.html` — Overview) | Looping muted gameplay preview video, kicker, `<h1>PICO PARK</h1>`, and TECOPARK's golden rule: collect the key, unlock the door, and get everyone inside together. | `img/preview.mp4` (`900x506`), `img/favicon.ico` |
| 2 (`levels.html` — Levels) | Adaptive Design: explains automatic terrain scaling across 3 lightbox cards (`2 Players`, `4 Players`, `8 Players`). | `levels-0.png`, `levels-1.png`, `levels-2.png` (`400x225`) |
| 3 (`mechanics.html` — Mechanics) | World Mode & Core Mechanics: 4 lightbox cards (`Human Ladders`, `Tethered Ropes`, `Laser Shields`, `Size-Shift Puzzles`). | `world-mode-0.png`–`world-mode-3.png` (`400x225`) |
| 4 (`modes.html` — Game Modes) | Extra Game Modes: 4 lightbox cards comparing `Battle Mode` (`Jump Highest to Win`, `Color-Tile Battle`) and `Endless Mode` (`Endless Jump`, `Endless Plane`). | `battle-mode-0.png`–`1.png`, `endless-mode-0.png`–`1.png` (`400x225`) |
| 5 (`details.html` — Details & Links) | 2-column layout with game facts (TECOPARK; PC Steam, Nintendo Switch & TecoGamePad app; 2–8 players) and 5 official website and storefront links. | None |

## Asset list

Write each image, icon, font or other asset that you use from another source.

| Site | File name or asset | Where it came from | Permission or license note | How it is used |
| --- | --- | --- | --- | --- |
| My Portfolio | `img/profile.jpg` & `img/favicon.png` | Self-taken portrait (`140x188`) and cropped icon | Original photo taken by me | Profile headshot in `#about` and browser tab icon |
| My Portfolio | `vehicle-setup.jpg`, `grab-rating.jpg`, `pickupp-stats.jpg`, `fragile-delivery.jpg`, `transfer-poster.jpg`, `charter-tour-guide.jpg`, `booking-coordination.jpg` | Self-captured photos, service guides, and personal driver app records | Original work and personal service records | 7 visual proof cards in `#work-samples` and `:target` lightboxes |
| Website of Interest | `img/preview.mp4` | Gameplay clip recorded from *PICO PARK* (TECOPARK) | Non-commercial educational review with developer credit | Muted, autoplaying, looping hero video (`900x506`) on `index.html` |
| Website of Interest | `levels-0.png`–`2.png`, `world-mode-0.png`–`3.png`, `battle-mode-0.png`–`1.png`, `endless-mode-0.png`–`1.png`, `favicon.ico` | In-game screenshots and sprite icon captured from *PICO PARK* (TECOPARK) | Non-commercial educational guide with developer credit | 11 gameplay cards (`400x225`) across `levels.html`, `mechanics.html`, `modes.html`, `:target` lightboxes, and site favicon |

## Problems to check early

| Problem | How you check it | Fix or backup plan |
| --- | --- | --- |
| Broken image paths | Inspect every `<img>`, `<source>`, and `<link rel="icon">` path and check DevTools Network tab for 200 status. | Store all assets in lowercase `img/` with `kebab-case` names and exact `width`/`height` ratios. |
| Navigation links | Click all multi-page `.html` links, brand links, lightbox thumbnails/overlays, and `target="_blank"` links across all 5 pages. | Use `class="active" aria-current="page"` per page, `scrollbar-gutter: stable` to prevent page-switch shifts, and `href="#close"` on lightboxes. |
| Mobile layout | Test both sites at `390px`, `768px`, and `1200px` in browser DevTools for wrapping and sideways scroll. | Use `1fr` mobile grids, `flex-wrap: wrap` on `.navbar`, `max-width: 100%; height: auto;` on media, and scroll-down navbar hiding (`script.js`). |
| Missing content | Cross-check rendered pages against section plans, `alt` text, form labels, and privacy rules. | Include `alt` text on all 18 images, `aria-label` on video/close links, visible `<label>` tags, and non-personal placeholder contact info on GitHub. |

## Presentation notes

Keep these notes with your submission. They help you in your presentation. In the presentation, you must also answer questions and do a live code task without AI help.

### My Portfolio

- **Purpose of the site:** Present my 5+ years of driving, customer service, admin, and warehouse experience to Penang employers seeking reliable part-time staff.
- **One design choice:** Navy (`#1E293B`) and Sky Blue (`#0284C7`) `:root` palette with alternating `#F8FAFC` and `#F1F5F9` sections for clean readability without frameworks.
- **The HTML or CSS that I show, and why it gives this result:** `.card-grid` (`1fr` → `2fr` → `3fr`) and pure CSS `:target` `.lightbox` overlays (`href="#close"`), allowing employers to zoom into all 7 work sample photos without JavaScript.

### Website of Interest

- **Purpose of the site:** Introduce *PICO PARK* to casual gamers and friend groups, covering its golden rule, 2–8 player level scaling, World Mode mechanics, extra modes, and official stores.
- **One design choice:** Burnt-orange palette (`#7C2D12` header/headings, `#EA580C` accents/active nav pill, `#FFFBF5` cream canvas) split across 5 focused pages with a pinned flex footer (`min-height: 100vh`).
- **The HTML or CSS that I show, and why it gives this result:** `.card-grid:has(> :nth-child(even):last-child)` at `min-width: 1024px`, which keeps `levels.html` (3 cards) in 3 columns while arranging `mechanics.html` and `modes.html` (4 cards each) into balanced 2×2 grids.

### One technical fix

- **The site, and the layout or responsive problem:** Switching between short pages (`index.html`, `details.html`) and tall card pages shifted the navbar horizontally due to scrollbars; also, 4-card grids wrapped 3+1 on desktop and clicking an enlarged image did not close the lightbox.
- **The code that I changed, and why:** Added `scrollbar-gutter: stable` on `html` to lock navbar alignment, used `:has(> :nth-child(even):last-child)` for 2×2 desktop grids, and set `pointer-events: none` on `.lightbox img` so clicking either the image or backdrop closes it.
- **How I checked it in the browser, and what I saw:** Tested in DevTools at `390px`, `768px`, and `1200px`; confirmed zero navbar shift across all 5 pages, clean 2×2 desktop grids, and instant lightbox close on image click.