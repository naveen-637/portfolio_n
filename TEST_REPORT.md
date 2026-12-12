# V3 verification

- Next.js static production build and TypeScript passed. ESLint passed with five routine static image/config warnings.
- Headless Chromium with software WebGL 2 initialized all three render layers. The original pressure/divergence/curl/advection solver visibly produced a cursor brush trail.
- SVG window position changes were measured, and hovering reduced the mask opacity to zero. A 500-pixel wheel gesture advanced the page by 500 pixels. The GSAP route curtain visibly entered during a project link click, the correct project opened, and the curtain cleared on both the forward and return navigation.
- Browser viewport widths of 320, 375, 390, 768, 1024, 1440 and 1920 pixels matched document widths. Desktop and mobile screenshots inspected.
- Three static case study routes returned HTTP 200. Desktop/mobile menu and certificate preview/next worked. The shipped PDF signature and download target were checked (78,172 bytes).
- Reduced motion and forced WebGL unavailability used the poster without initializing any canvases. No page errors in the final test runs. Framework deprecation and CSS-preload notices are recorded in docs/v3-browser-results.json.
- Browser captures are in docs/v3-screenshots; route and interaction records are in docs/v3-*-results.json.
- Physical-device GPU performance and Lighthouse measurements were not performed.

## Compact V3 layout update

Compared the original production export at equivalent 80% browser layout (1.25× CSS viewport, 0.8 device pixel ratio) against the updated export at normal 100% view in the same physical screenshot dimensions. All five requested laptop/desktop widths, plus 768, 390 and 320 px, had no horizontal overflow. At 1366 × 768 the original 80% hero type was approximately 138 physical pixels and the updated hero was 132 pixels. The page height fell from about 9,353 to 7,957 physical pixels (14.9% less). Section screenshots and precise metrics are in docs/layout-screenshots and docs/layout-*-results.json.

The 1280 × 440 overflowing menu scrolled 114 px on wheel input; Home and PageDown worked; touch emulation at 390 × 340 advanced 124 px without background scrolling. Escape and the visible close control restored normal scrolling. Menu anchor navigation aligned to the actual 58 px header. Certificate preview/next, PDF link, all project routes, the three live WebGL layers, moving mask and hover reveal, GSAP route curtain and reduced-motion poster sizing were checked. Browser tests used software WebGL and synthetic wheel/touch events; physical touchpad hardware was not available.

## V3.2 focused refinement

Verified at 1366 × 768: a single central aperture sculpture, all three active WebGL layers, moving SVG windows, hover reveal, and four MERN brand glyphs. The 470 × 522 menu fits the desktop viewport without the previous empty lower area. In a 1280 × 320 viewport, wheel and keyboard scrolled the internal list 136 px; the close control stayed available and normal page scrolling resumed. Touch emulation at 390 × 310 scrolled the menu list 115 px while the page stayed stationary. Eight viewport widths (320 to 1920 px) had no horizontal overflow. All three project routes, certificate preview/next, and the original content were checked. New artwork posters cover reduced motion and unsupported WebGL. Public footer credit was moved to source and a deployed license notice. Actual browser captures and test records are in docs/v3.2-screenshots and docs/v3.2-*-results.json. Browser tests used software WebGL and simulated wheel/touch events.
