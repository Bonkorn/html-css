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
| 390px | Navigation, text, images, section order, sideways scrolling | |
| 768px | Tablet spacing, repeated items, image sizes | |
| 1200px | Desktop layout, line length, spacing | |

Links that I tested:

[Write each link that you tested.]

Images that I checked:

[Write each image that loaded, and each alt text that you fixed.]

One fix that I made after the tests:

[Write the problem and the change.]
