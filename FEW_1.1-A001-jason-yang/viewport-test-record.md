# Viewport test record

Test both websites before you submit them. In the "Result" column, write what you saw, not only a check mark.

## My Portfolio

| Width | Check | Result |
| --- | --- | --- |
| 390px | Navigation, text, images, section order, sideways scrolling | Sticky header wraps into 2 rows; headshot (`140px`) stacks above bio; cards stack in 1 column; sections follow exact order; no sideways scroll. |
| 768px | Tablet spacing, repeated items, image sizes | Headshot aligns beside bio (flex row); Skills and Work Samples form 2-column grids; Contact splits into 2 columns; images scale proportionally. |
| 1200px | Desktop layout, line length, spacing | Centers inside `1000px` container with readable line length; Skills and Work Samples expand to 3 columns; lightbox opens centered on screen. |

Links that I tested:

* Sticky navbar & brand links (`#about`, `#skills`, `#experience`, `#work-samples`, `#education`, `#contact`) — scroll smoothly and stop below the sticky header.
* Work sample links (`#img-vehicle-setup`, `#img-grab-rating`, `#img-pickupp-stats`, `#img-fragile-delivery`, `#img-transfer-poster`, `#img-charter-tour-guide`, `#img-booking-coordination`) and `#close` — enlarge centered and close at the same scroll position.
* External links (WhatsApp `012-345 6789`, `mailto:hello@world.com`, JobStreet, Xiaohongshu, YouTube) — open properly in a new tab or mail app.

Images that I checked:

* Loaded all 8 images plus `favicon.png`: `profile.jpg` (`140x188`), `vehicle-setup.jpg` (`400x533`), `grab-rating.jpg` (`400x533`), `pickupp-stats.jpg` (`400x533`), `fragile-delivery.jpg` (`450x300`), `transfer-poster.jpg` (`550x250`), `charter-tour-guide.jpg` (`450x300`), and `booking-coordination.jpg` (`400x400`).
* Matched `width`/`height` attributes to actual image ratios and added descriptive `alt` text to every image.

One fix that I made after the tests:

* **Problem:** Clicking a work sample initially showed a blank overlay, and closing jumped back to the top of `#work-samples`.
* **Change:** Added `<img>` inside each `.lightbox`, stretched `.lightbox-close` across `inset: 0` (`z-index: 1` on `img`), and used `href="#close"` to keep scroll position.

## Website of Interest

| Width | Check | Result |
| --- | --- | --- |
| 390px | Navigation, text, images, section order, sideways scrolling | Header wraps cleanly, auto-hides on scroll down, and reappears on scroll up; hero video stacks above intro; cards stack in 1 column; footer stays pinned at bottom; no sideways scroll. |
| 768px | Tablet spacing, repeated items, image sizes | `Levels`, `Mechanics`, and `Game Modes` form 2-column grids; `Details & Links` splits into 2 columns; hero video and `16:9` screenshots scale proportionally. |
| 1200px | Desktop layout, line length, spacing | Centers inside `900px` container (`scrollbar-gutter: stable` locks navbar alignment across all 5 pages); `Levels` shows 3 columns while 4-card `Mechanics` and `Game Modes` form 2×2 grids; lightbox opens centered. |

Links that I tested:

* Multi-page navbar & brand links (`index.html`, `levels.html`, `mechanics.html`, `modes.html`, `details.html`) — load each page cleanly with the active orange pill highlight and zero horizontal shift.
* Screenshot lightbox links (`#img-levels-0`–`2` on `levels.html`, `#img-world-mode-0`–`3` on `mechanics.html`, `#img-battle-mode-0`–`1` & `#img-endless-mode-0`–`1` on `modes.html`) and `#close` — enlarge centered and close when clicking either the image or dark backdrop.
* External links on `details.html` (`PICO PARK Official Portal`, `PICO PARK Game Overview`, `TECOPARK Developer Site`, `Steam Store (PC)`, `Nintendo eShop (Nintendo Switch)`) — open properly in a new tab.

Images that I checked:

* Loaded all 11 PNG screenshots (`levels-0.png`–`2.png`, `world-mode-0.png`–`3.png`, `battle-mode-0.png`–`1.png`, `endless-mode-0.png`–`1.png` at `400x225`), `favicon.ico`, and `preview.mp4` (`900x506`) across their respective pages.
* Verified `16:9` `width`/`height` attributes, descriptive `alt` text on all 11 images, and `aria-label` attributes on the hero video and lightbox close links.

One fix that I made after the tests:

* **Problem:** Switching between short pages (`index.html`, `details.html`) and tall card pages shifted the navbar horizontally due to scrollbars; also, 4-card grids wrapped 3+1 on desktop and clicking an enlarged image did not close the lightbox.
* **Change:** Added `scrollbar-gutter: stable` and a flex sticky footer (`min-height: 100vh`) in `style.css`, used `:has(> :nth-child(even):last-child)` for 2×2 desktop grids, and set `pointer-events: none` on `.lightbox img`.