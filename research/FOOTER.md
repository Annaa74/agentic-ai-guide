# Curiosity footer

The footer is a large original illustrated scene followed by grouped navigation. Its headline, tactile character and unusual loops are intended to make the end of a page feel like another invitation to explore. The homepage and journey routes remain separate.

## References

- [Pinterest's 2026 creative collage](https://business.pinterest.com/pdf/pinterest-predicts/2026-trend-report/?preview=true), page 2: handmade postcard composition, colourful stickers and expressive irregular arrangement. Used as mood inspiration only.
- [Various whimsical characters](https://www.behance.net/gallery/203538567/Various-whimsical-characters): playful abstract character direction found during image research. No image or character design was copied.
- [Intersection Observer](https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API): viewport entry and exit observation.
- [Reduced motion](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/At-rules/@media/prefers-reduced-motion): user preference respected in CSS and JavaScript.

## Original asset

Mode: built-in image-generation tool. Asset: `dist/assets/curiosity-creature.png`, 1254 × 1254 RGBA with real transparency, approximately 2.2 MB. Loaded lazily with fixed width/height to reserve space. The original generated source is retained separately; the website references its project-local copy. No Pinterest artwork is embedded or hotlinked.

Final prompt:

> Create an original premium playful editorial illustration for the footer of an Agentic AI learning website. Asset type: stylized-concept website artwork. A wonderfully weird curious lime-green soft sculptural star-shaped creature with two expressive large white eyes and dark plum pupils, wearing chunky lavender headphones, perched sideways on a vivid coral abstract looping ribbon, holding a tiny open lavender book. A couple of sky-blue and hot-pink sculptural orbit shapes and a tiny four-point sparkle float around it. Funky art-school design, sophisticated collectible vinyl-toy / clay render with subtle tactile grain, beautifully modelled rounded forms, confident asymmetric composition, joyful inquisitive mood. Palette lime #daff70, lilac #d8c6ff, coral #ffad8c, sky #a0dcff, plum #251b39. Entire isolated composition on a genuinely transparent background, no floor or rectangular backdrop; soft contact shading only within the sculpture. Square composition, all artwork fully inside frame with generous 8 percent clear margin. No typography, no letters, no logo, no watermark. This is decorative art, not a diagram, not a website screenshot.

## Interaction and verification

Artwork reveals once on viewport entry, then receives at most 32px displacement and 5 degrees rotation driven by scrolling. Accent rotation is bounded to 55 degrees. Updates are coalesced with requestAnimationFrame, stop offscreen and never run an idle animation loop. Links and text never depend on the reveal. Missing APIs leave static artwork visible. Reduced motion resets inline transforms and disables entrance transitions. The footer is hidden during reading focus mode as before.

Direct review: preserved all previous navigation destinations and live storage status; removed a development-state sticker in favour of “Keep wondering”; maintained readable type and separate touch targets; kept illustration decorative to avoid redundant screen-reader content. No retention or conversion claim is made.

Validation: 274 DOM checks pass, including 23 footer checks for preserved destinations, lazy loading, unsupported-API fallback, reveal, bounded motion, frame coalescing, offscreen idle, back-to-top without route changes, reduced-motion changes and page lifecycle restoration. All JS and footer CSS syntax checked; live assets checked over HTTP. The image itself was visually inspected. Browser inventory returned no surfaces, so rendered typography, mobile layout and real scroll animation remain unverified.
