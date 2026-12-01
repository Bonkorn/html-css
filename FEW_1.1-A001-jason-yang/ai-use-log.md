# AI-use log

## Option 2: I used AI

I used AI tools only in the ways that the AI-use rules of the assessment brief permit: for example planning, feedback, explanations of concepts, ideas for tests, or help with errors. I wrote the HTML and CSS that I submit myself, and I can explain the work. The table below records each AI help with text or images, and my checks.

This log does not replace the presentation, the questions or the live code task. You do those without AI help.

**Main AI use:** I mostly used Gemini to gather layout/feature ideas and to get suggestions for improving the wording and grammar of my portfolio text, captions, and test logs.

| Date | Tool | Prompt or task | How I used the response | What I changed or checked |
| --- | --- | --- | --- | --- |
| 2026-11-30 | Gemini | Gathered ideas for single-page portfolio sections and checked semantic HTML5 tags | Used layout ideas to organize sections and verified heading order and form `<label>` links | Built `About`, `Skills`, `Experience`, `Work Samples`, and `Contact` sections with all 5 work roles |
| 2026-11-30 | Gemini | Asked for wording and grammar improvements for E-Hailing Driver bullets, work sample titles/descriptions, and `alt` text | Used grammar and phrasing suggestions to match the style of my other cards and keep descriptions concise | Rewrote E-Hailing experience into 2 parallel bullets and refined captions and `alt` text for all 7 work sample cards |
| 2026-11-30 | Gemini | Gathered ideas for mobile-first CSS layout, `:root` color variables, and responsive grid breakpoints | Used step-by-step CSS explanations to build my own flexbox navbar and responsive card grids | Wrote `style.css` (`1fr` mobile, `2fr` at `768px`, `3fr` at `1024px`) and verified spacing in browser |
| 2026-12-01 | Gemini | Gathered ideas for zooming work sample images on hover and enlarging on click without JavaScript | Learned how `cursor: zoom-in` and CSS `:target` overlays work in pure HTML/CSS | Built `.lightbox` overlays with `inset: 0` click-outside close and `href="#close"` to keep scroll position |
| 2026-12-01 | Gemini | Checked image `width`/`height` ratios, blue `:root` palette ideas, sticky header CSS, and typo fixes | Used feedback to fix small CSS errors and improve readability and header navigation | Resized headshot (`140x188`), fixed `16x` to `16px`, added `--color-nav-hover` (`#38BDF8`), separated `Education`, and added `position: sticky` + `scroll-padding-top` |
| 2026-12-01 | Gemini | Asked for wording improvements to make `viewport-test-record.md` and `ai-use-log.md` shorter and easier to scan | Used phrasing suggestions to write clear, concise observations instead of long paragraphs | Edited viewport test results and AI log entries so each row is brief and accurate |