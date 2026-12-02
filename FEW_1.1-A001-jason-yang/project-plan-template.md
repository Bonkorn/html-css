# Project plan

Use this plan before and during project week. Keep the notes short, so that you can change them while you build.

## My Portfolio

| Decision | Your plan |
| --- | --- |
| Site purpose | Showcase my work track record and service standards to Penang employers looking for reliable part-time or flexible staff (driving, admin, customer service, F&B operations), while highlighting my current studies in Applied Software Engineering. |
| Audience | Local business owners, hiring managers in Penang, and my Forward College instructor reviewing my HTML/CSS layout and image handling skills. |
| Five pages or five sections | One page with six main sections (`#about`, `#skills`, `#experience`, `#work-samples`, `#education`, `#contact`) connected by a sticky top navigation bar, plus `<header>` and `<footer>`. |
| Colors and fonts | Colors: Navy (`#1E293B`) for header/headings/footer, Off-White (`#F8FAFC`) for page canvas, White (`#FFFFFF`) for cards, Dark Gray (`#334155`) for body text, Sky Blue (`#0284C7`) for accents/links, Light Sky (`#38BDF8`) for nav hover, and Soft Slate (`#F1F5F9`) for alternating sections.<br><br>Fonts: System sans-serif (`Arial, Helvetica, sans-serif`) for clean, fast loading without external font dependencies. |
| Layout method | Pure HTML5 and CSS3 using Flexbox for the sticky navigation bar and `#about` row, CSS Grid (`grid-template-columns`) for skill cards, experience cards, work sample image cards, and the 2-column contact layout, plus CSS `:target` lightboxes. |
| Main responsive change | On mobile (`390px`), navigation links, headshot/bio, and cards stack in 1 column; on tablet (`768px`), headshot aligns beside bio and cards/contact form sit in 2 columns; on desktop (`1200px`), content centers inside a `1000px` max-width container with 3 columns for skills and work samples. |

| Page or section | Main content | Asset needed |
| --- | --- | --- |
| 1 (`#about`) | Introduce Yang Chun Sam (Penang Island, trilingual in English, Mandarin, Malay, 5+ years of experience in driving, e-commerce support, and warehouse operations, currently pursuing a NitroDegree in Applied Software Engineering). | `img/profile.jpg` (`140x188`) and `img/favicon.png` |
| 2 (`#skills`) | Three cards: Driving & Vehicle Care, Customer Service & F&B Support, and Admin & Operations (Excel/Sheets trackers, Mabang/Qianyi ERP, HTML5 & CSS3 with Git). | None (styled with CSS borders/cards) |
| 3 (`#experience`) | Timeline of 5 roles: Personal Driver (Eurasia Express), Admin Assistant & Customer Service (JSK Global), E-Hailing Driver & Airport Transfer, Delivery Driver (Food, Parcel & Fragile Goods), and Warehouse Manager & Admin Assistant. | None |
| 4 (`#work-samples`) | Visual proof of service quality across 7 lightbox cards: Vehicle Presentation & Passenger Comfort, 4.97 E-Hailing Service Rating, 2,376 Completed Deliveries, Fragile & Perishable Goods Transport, Private Charter & Luggage Planning Guide, Private Charter & Local Tour Guiding, and Proactive Booking & Airport Transfer Updates. | `vehicle-setup.jpg`, `grab-rating.jpg`, `pickupp-stats.jpg`, `fragile-delivery.jpg`, `transfer-poster.jpg`, `charter-tour-guide.jpg`, `booking-coordination.jpg` |
| 5 (`#education`) | Academic background: NitroDegree in Applied Software Engineering at Forward College (Nov 2026 – Present) and SMJK Kwang Hua Klang (2018). | None (styled with `.edu-item` accent border) |
| 6 (`#contact`) | Contact links (WhatsApp `012-345 6789`, `hello@world.com`), external profiles (JobStreet, Xiaohongshu, YouTube), and an accessible contact form with visible `<label>` tags. | None |

## Website of Interest

| Decision | Your plan |
| --- | --- |
| Topic | PICO PARK — Cooperative Action-Puzzle Game Guide (`PICO PARK Co-op Guide`) |
| Site purpose | Introduce PICO PARK to new players and friend groups, explaining its golden cooperative rule, adaptive level scaling for 2–8 players, World Mode teamwork mechanics, extra game modes, and official storefronts. |
| Audience | Casual PC (Steam) and Nintendo Switch gamers, college friends, and party-game hosts looking for a fun 2–8 player local or online co-op game. |
| Five pages or five sections | One page with five main sections (`#overview`, `#levels`, `#mechanics`, `#modes`, `#details`) connected by a sticky top navigation bar, plus `<header>` and `<footer>`. |
| Colors and fonts | Colors: Deep Burnt Orange (`#7C2D12`) for header/headings/footer, Warm Cream (`#FFFBF5`) for page canvas, White (`#FFFFFF`) for cards, Dark Slate Gray (`#334155`) for body text, Vibrant Orange (`#EA580C`) for kickers/accents/links, Burnt Amber (`#C2410C`) for hover states, Soft Peach (`#FFF3E0`) for alternating sections, and Light Peach (`#FED7AA`) for borders.<br><br>Fonts: System sans-serif (`Arial, Helvetica, sans-serif`) for clean readability without external font dependencies. |
| Layout method | Pure HTML5 and CSS3 using Flexbox for the sticky navigation bar, CSS Grid (`grid-template-columns`, including `:has(> :nth-child(even):last-child)` for 2×2 grids on 4-card sections) for showcase cards and the 2-column `Details & Links` section, plus CSS `:target` lightboxes. |
| Main responsive change | On mobile (`390px`), navigation links and all cards stack in 1 column with the looping hero video stacked above the title; on tablet (`768px`), cards and `Details & Links` sit in 2 columns; on desktop (`1200px`), content centers inside a `900px` max-width container with 3 columns for `#levels` (3 cards) and balanced 2×2 grids for `#mechanics` and `#modes` (4 cards each). |

| Page or section | Main content | Asset needed |
| --- | --- | --- |
| 1 (`#overview`) | Looping muted gameplay preview video, kicker (`CO-OP ACTION PUZZLE • 2–8 PLAYERS`), `<h1>PICO PARK</h1>`, and summary of TECOPARK's golden rule: collect the stage key, unlock the exit door, and get every single player inside together. | `img/preview.mp4` (`900x506`) and `img/favicon.ico` |
| 2 (`#levels`) | Adaptive Design: explains how each level adjusts its terrain for the total number of players, illustrated with 3 comparison cards (`2 Players`, `4 Players`, and `8 Players`). | `levels-0.png`, `levels-1.png`, `levels-2.png` (`400x225`) |
| 3 (`#mechanics`) | World Mode & Core Mechanics: 4 lightbox cards showcasing teamwork mechanics (`Human Ladders`, `Tethered Ropes`, `Laser Shields`, and `Size-Shift Puzzles`). | `world-mode-0.png`, `world-mode-1.png`, `world-mode-2.png`, `world-mode-3.png` (`400x225`) |
| 4 (`#modes`) | Extra Game Modes: 4 lightbox cards comparing competitive `Battle Mode` (`Jump Highest to Win`, `Color-Tile Battle`) and cooperative `Endless Mode` (`Endless Jump`, `Endless Plane`). | `battle-mode-0.png`, `battle-mode-1.png`, `endless-mode-0.png`, `endless-mode-1.png` (`400x225`) |
| 5 (`#details`) | Game Details & Official Links: 2-column layout with game facts (Developer: TECOPARK; Platforms: PC Steam, Nintendo Switch & TecoGamePad app; Players & Modes: 2–8 Players, World/Battle/Endless) and links to the PICO PARK Official Portal, Game Overview, TECOPARK site, Steam Store, and Nintendo eShop. | None |

## Asset list

Write each image, icon, font or other asset that you use from another source.

| Site | File name or asset | Where it came from | Permission or license note | How it is used |
| --- | --- | --- | --- | --- |
| My Portfolio | `img/profile.jpg` & `img/favicon.png` | Self-taken portrait photograph (`140x188`) and cropped icon | Original photo taken by me (full ownership) | Used as profile headshot in `#about` and browser tab icon (`favicon.png`) |
| My Portfolio | `img/vehicle-setup.jpg`, `img/grab-rating.jpg`, `img/pickupp-stats.jpg`, `img/fragile-delivery.jpg`, `img/transfer-poster.jpg`, `img/charter-tour-guide.jpg`, `img/booking-coordination.jpg` | Self-captured photos, service brochures, and personal driver app records | Original work and personal service records | Displayed as 7 visual proof cards in `#work-samples` and enlarged in CSS `:target` lightboxes |
| Website of Interest | `img/preview.mp4` | Gameplay clip recorded from *PICO PARK* (developed by TECOPARK) | Used for non-commercial educational commentary/review with developer credit | Muted, autoplaying, looping `16:9` hero preview video (`900x506`) in `#overview` |
| Website of Interest | `img/levels-0.png`–`levels-2.png`, `img/world-mode-0.png`–`world-mode-3.png`, `img/battle-mode-0.png`–`battle-mode-1.png`, `img/endless-mode-0.png`–`endless-mode-1.png`, and `img/favicon.ico` | In-game screenshots and sprite icon captured from *PICO PARK* (developed by TECOPARK) | Used for non-commercial educational guide/review with developer credit | Displayed across 11 cards (`400x225`) in `#levels`, `#mechanics`, and `#modes`, enlarged in `:target` lightboxes, and used as site favicon |

## Problems to check early

| Problem | How you check it | Fix or backup plan |
| --- | --- | --- |
| Broken image paths | Inspect every `<img>`, `<source>`, and `<link rel="icon">` path in HTML and verify in browser DevTools Network tab that all assets return status 200. | Keep all assets inside lowercase `img/` using `kebab-case` filenames with exact file extensions (`.jpg`, `.png`, `.ico`, `.mp4`) and matching `width`/`height` attributes. |
| Navigation links | Click all sticky navbar links, brand links, lightbox thumbnails, close overlays, and external links (`target="_blank"`). | Set `html { scroll-behavior: smooth; scroll-padding-top: 80px; }` so section headings stop cleanly below the sticky header, and use `href="#close"` on lightboxes to keep scroll position. |
| Mobile layout | Test both websites at `390px`, `768px`, and `1200px` in browser responsive mode and check for sideways scrolling. | Use mobile-first `1fr` CSS Grid, `flex-wrap: wrap` on `.navbar`, `box-sizing: border-box`, and `max-width: 100%; height: auto;` on all images and `<video>`. |
| Missing content | Cross-check rendered pages against the project plan sections, `alt` text, form labels, and privacy requirements. | Include descriptive `alt` text on all 18 images, `aria-label` on `<video>` and lightbox close links, visible `<label>` tags on all form inputs, and non-personal placeholder contact info on GitHub. |

## Presentation notes

Keep these notes with your submission. They help you in your presentation. In the presentation, you must also answer questions and do a live code task without AI help.

### My Portfolio

- **Purpose of the site:** Present my 5+ years of driving, customer service, e-commerce, and warehouse track record to Penang employers seeking reliable part-time staff while I study Applied Software Engineering.
- **One design choice:** Used a clean Navy (`#1E293B`) and Sky Blue (`#0284C7`) `:root` color palette with alternating `#F8FAFC` and `#F1F5F9` sections to create a professional, easy-to-scan layout without external frameworks.
- **The HTML or CSS that I show, and why it gives this result:** Show `.card-grid` (`1fr` on mobile → `repeat(2, 1fr)` at `768px` → `repeat(3, 1fr)` at `1024px`) and the pure CSS `:target` `.lightbox` (`position: fixed; inset: 0;`), which lets employers click any of the 7 work sample photos to zoom in and click outside or on the image (`href="#close"`) to close without JavaScript.

### Website of Interest

- **Purpose of the site:** Introduce *PICO PARK* to casual gamers and friend groups, explaining its golden cooperative rule, adaptive 2–8 player level scaling, World Mode teamwork mechanics, Battle/Endless modes, and official store links.
- **One design choice:** Adapted the portfolio's layout into a warm burnt-orange palette (`#7C2D12` header/headings, `#EA580C` accents, `#FFFBF5` cream canvas) to match the game's signature orange visuals while keeping the same clean card and sticky-header structure.
- **The HTML or CSS that I show, and why it gives this result:** Show the autoplaying muted `<video class="hero-video">` (`pointer-events: none`) in `#overview` and `.card-grid:has(> :nth-child(even):last-child)` inside `@media (min-width: 1024px)`, which keeps the 3-card `#levels` section in 3 columns while automatically arranging the 4-card `#mechanics` and `#modes` sections into balanced 2×2 grids.

### One technical fix

- **The site, and the layout or responsive problem:** On the *PICO PARK* Website of Interest at `1200px` desktop width, the 4-card `#mechanics` and `#modes` sections wrapped unevenly into 3 cards on the top row and 1 lone card below; also, clicking directly on an enlarged lightbox image did not close the overlay.
- **The code that I changed, and why:** Added `.card-grid:has(> :nth-child(even):last-child) { grid-template-columns: repeat(2, 1fr); }` inside `@media (min-width: 1024px)` so even-numbered card grids display in 2 columns, and added `pointer-events: none;` to `.lightbox img` so clicks pass straight through to the full-screen `#close` anchor behind it.
- **How I checked it in the browser, and what I saw:** Tested in browser DevTools at `390px`, `768px`, and `1200px`; confirmed that `#levels` stayed 3 columns while `#mechanics` and `#modes` formed clean 2×2 grids on desktop, stacked in 1 column on mobile, and closed immediately when clicking either the enlarged screenshot or the dark backdrop.