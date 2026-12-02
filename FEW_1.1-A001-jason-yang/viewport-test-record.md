# Viewport test record

Test both websites before you submit them. In the "Result" column, write what you saw, not only a check mark.

## My Portfolio

| Width | Check | Result |
| --- | --- | --- |
| 390px | Navigation, text, images, section order, sideways scrolling | Header wraps into 2 rows and stays sticky on scroll; headshot (140px) stacks above bio; cards stack in 1 column; sections follow exact order; no sideways scroll. |
| 768px | Tablet spacing, repeated items, image sizes | Headshot aligns beside bio (flex row); Skills and Work Samples form a 2-column grid; Contact splits into 2 columns; all images scale proportionally. |
| 1200px | Desktop layout, line length, spacing | Layout centers inside 1000px container with readable line length; Skills and Work Samples expand to 3 columns; work sample lightbox opens centered on screen. |

Links that I tested:

* Sticky navbar & brand links (`#about`, `#skills`, `#experience`, `#work-samples`, `#education`, `#contact`) — jump cleanly below the sticky header.
* Work sample image links (`#img-vehicle-setup`, `#img-grab-rating`, `#img-pickupp-stats`, `#img-fragile-delivery`, `#img-transfer-poster`, `#img-charter-tour-guide`, `#img-booking-coordination`) and `#close` backdrop — enlarge on click and close at the same scroll position.
* External links (WhatsApp `012-345 6789`, `mailto:hello@world.com`, JobStreet, Xiaohongshu, YouTube) — open properly in a new tab or mail app.

Images that I checked:

* Loaded all 8 images plus `favicon.png`: `profile.jpg` (`140x188`), `vehicle-setup.jpg` (`400x533`), `grab-rating.jpg` (`400x533`), `pickupp-stats.jpg` (`400x533`), `fragile-delivery.jpg` (`450x300`), `transfer-poster.jpg` (`550x250`), `charter-tour-guide.jpg` (`450x300`), and `booking-coordination.jpg` (`400x400`).
* Fixed `width` and `height` attributes on landscape/square images (`fragile-delivery.jpg`, `transfer-poster.jpg`, `charter-tour-guide.jpg`, `booking-coordination.jpg`) to match real aspect ratios and added descriptive `alt` text to every image.

One fix that I made after the tests:

* **Problem:** Clicking a work sample initially showed only a blank overlay, and closing jumped back to the top of `#work-samples`.
* **Change:** Added the `<img>` inside each `.lightbox`, stretched `.lightbox-close` across `inset: 0` (`z-index: 1` on `img`) so clicking outside closes it, and changed close links to `href="#close"` to keep scroll position.

## Website of Interest

| Width | Check | Result |
| --- | --- | --- |
| 390px | Navigation, text, images, section order, sideways scrolling | Sticky header and 5 nav links wrap cleanly without horizontal overflow; looping hero video stacks above title and intro; all cards stack in 1 column; sections follow exact order. |
| 768px | Tablet spacing, repeated items, image sizes | Levels, Mechanics, and Game Modes display in 2-column card grids; Game Details & Official Links splits into 2 columns; hero video and `16:9` screenshots scale proportionally. |
| 1200px | Desktop layout, line length, spacing | Content centers inside 900px container with readable line length; Levels expands to 3 columns while 4-card Mechanics and Game Modes stay balanced in 2x2 grids; lightbox opens centered on screen. |

Links that I tested:

* Sticky navbar & brand links (`#overview`, `#levels`, `#mechanics`, `#modes`, `#details`) — scroll smoothly and stop below the sticky header (`scroll-padding-top: 80px`).
* Gameplay screenshot links (`#img-levels-0` to `#img-levels-2`, `#img-world-mode-0` to `#img-world-mode-3`, `#img-battle-mode-0` to `#img-battle-mode-1`, `#img-endless-mode-0` to `#img-endless-mode-1`) and `#close` — enlarge centered on screen and close when clicking either the image or dark backdrop while keeping scroll position.
* External links (`PICO PARK Official Portal`, `PICO PARK Game Overview`, `TECOPARK Developer Site`, `Steam Store (PC)`, and `Nintendo eShop (Nintendo Switch)`) — open properly in a new tab.

Images that I checked:

* Loaded all 11 gameplay screenshots (`levels-0.png`, `levels-1.png`, `levels-2.png`, `world-mode-0.png`, `world-mode-1.png`, `world-mode-2.png`, `world-mode-3.png`, `battle-mode-0.png`, `battle-mode-1.png`, `endless-mode-0.png`, `endless-mode-1.png` at `400x225`), plus `favicon.ico` and the looping `preview.mp4` hero video (`900x506`).
* Verified `16:9` `width` and `height` attributes on every screenshot and video, descriptive `alt` text on all 11 images, and `aria-label` attributes on the hero video and lightbox close links.

One fix that I made after the tests:

* **Problem:** At `1200px`, the 4-card `#mechanics` and `#modes` grids wrapped into 3 cards on the top row and 1 lone card below, and clicking directly on an enlarged lightbox image did not close the overlay.
* **Change:** Added `.card-grid:has(> :nth-child(even):last-child)` at `min-width: 1024px` to arrange even-numbered card sections into 2x2 grids, and set `pointer-events: none` on `.lightbox img` so clicking anywhere on or outside the image closes it.