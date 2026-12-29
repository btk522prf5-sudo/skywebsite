# The KL Sky Clinic — Service-first redesign

Premium multi-page static HTML/CSS/JavaScript site built on the existing repository and Vercel configuration. The pages are statically generated and the homepage loads a dedicated WebGL module. The live preview is https://sky-clinic-redesign.vercel.app; the official website and its e-commerce flow remain unchanged.

## Development
- `npm run build` generates 66 static pages, sitemap and robots file using `build.mjs` and `content.mjs`. Top-level HTML is checked in for review. The 42 articles are generated under public/articles; the build also exports deployable HTML, CSS, JS and assets to public/ for Vercel.
- `npm run lint` checks JavaScript syntax.
- `npm test` validates all routes, links, images references, heading structure, booking topics and structured data. If Playwright and Chromium are available it also runs local browser tests at 1440, 900, 390 and 320 px, checks images and overflow, FAQ, mobile navigation, booking selection, campaign preservation and console errors. For browser testing install Playwright and Chromium locally or set CHROMIUM_PATH to a valid installed executable.
- `content.mjs` centralises service, clinic, doctor, assessment and programme copy; `build.mjs` contains shared page layout, consultation landing page, generic service template, and category pages. Update the content then rebuild.
- Shared styles and interactions live in `styles.css` and `app.js`. Native dialogs, semantic sections, focus rings, reduced motion, and responsive image layouts.
- Vercel cleanUrls serves the generated pages without .html. Existing project remains linked to GitHub.

## Content & assets
Official original logo and doctor portraits downloaded from https://skyclinic.com.my/about-us/:
- Logo: https://skyclinic.com.my/wp-content/uploads/2022/09/LOGO-SKY-CLINIC.svg
- Roland: https://skyclinic.com.my/wp-content/uploads/2023/02/dr-roland-2.png
- Shashi: https://skyclinic.com.my/wp-content/uploads/2023/05/DrSashi-768x768.jpeg

Service and product copy follows the published pages on https://skyclinic.com.my/ including the clinic team, https://skyclinic.com.my/ujiandarah/, https://skyclinic.com.my/weight-loss-and-nutrition/ and https://skyclinic.com.my/shop/. See clinic-copy.json for individual URLs. Only the two doctors on the clinic team page are listed. General wellness topics are not sold as tiered packages. The store manages prices and inventory.

## Marketing & booking
- Consultation buttons open an online appointment-request dialog with a selected service and optional doctor. The request continues in WhatsApp to the verified published number. No slot is reserved and no form or patient data is stored on the site. An approved independent online booking URL/backend has not been provided.
- Campaign parameters (UTMs, gclid, gbraid, wbraid, fbclid) are retained on same-origin navigations and in session storage. They are not appended to third-party links or WhatsApp messages.
- Generic first-party `dataLayer` and `sky:marketing` events: `sky_booking_open`, `sky_contact_outbound`. These are click intent signals, NOT completed appointments, leads or medical outcomes. No service name, person, doctor, symptoms or form value is attached. No vendor scripts or IDs are installed.
- For GA4, Meta Pixel, Google Ads: obtain approved tracking IDs, consent/privacy design and healthcare advertising compliance review first. Configure approved generic events only, suppress sensitive page URL/query/referrer and form data, disable automatic collection/re-marketing on sensitive health pages as necessary. Never transmit health status, selected service/doctor, form contents or other sensitive individual information. Confirm actual appointment conversions through an approved privacy-safe booking integration, not an outbound click.
- Review privacy/cookie notices and consent requirements before enabling any analytics or third-party script. Current implementation does not send events to analytics vendors.

## Before production
Preview contains SEO metadata, canonical preview URLs, OG tags, schema.org MedicalClinic/Service/WebPage, sitemap and explicit noindex. Once launch is approved, update `clinic.preview` to the official site, replace noindex with appropriate indexing policy, revise sitemap and robots as required. Verify clinic phone, address, professional credentials, service catalogue, price/inclusions, actual booking integration, approved imagery, consent, original WordPress store, legal and article routes, existing SEO/redirect inventory, DNS, SSL and rollback plan. Do not connect official domain before that review.

Responsive QA: the preview build includes an unlinked, noindex-only `/_responsive-check` developer page that renders same-origin generated HTML in fixed-width preview frames (320, 390 and 900 px). It is omitted when the configured domain is changed from vercel.app. Real-device and mobile browser testing remain recommended before production.

## Flow design
The homepage uses the Kuala Lumpur skyline, animated clinic panels, service details and booking links. The medical consultation page describes the clinic’s blood screening process. Old service addresses redirect to current content through vercel.json.

## Kuala Lumpur skyline

The homepage alone loads sky.css and the bundled sky.js and sky.glsl. The navigation, booking dialog, WhatsApp handoff and service pages use the shared templates. Run npm ci and npm run build to bundle Three.js, GSAP and ScrollTrigger using esbuild. The bundle is generated locally and on Vercel. The browser downloads local WebP textures for a WebGL2 reveal and falls back to muted MP4 or WebM on other devices. Reduced motion shows the skyline without the scroll sequence. The skyline and mist are illustrative reconstructions inspired by the supplied KL footage.

After the build, run node qa/cloud.mjs with Playwright and Chromium installed to exercise the motion, booking and scroll handoff. The existing npm test covers the reduced-motion layout, navigation, attribution and service pages. Keep the WordPress root domain, store, privacy and checkout links available until a separate domain migration is ready.

## Original copy

The 72 source bodies in clinic-copy.json come from the public page, product and post sitemaps. Every source URL is listed in COPY-CHECK.md. For another snapshot, save those three sitemap XML files and the public pages named after their final URL segment (home.html for the root) in one directory, then run `python tools/import-copy.py DIRECTORY`. Do not import accounts, cart or checkout sessions. Review source changes before updating positional groupings in build.mjs and content.mjs.

Run `npm run build`, `node qa/copy.mjs --report`, and `npm test`. The copy check validates distinct text blocks within each source against the corresponding rendered HTML body, including disclosures. It normalises whitespace and star icons. It excludes repeated navigation, footer links, search and sorting controls, empty placeholders, countdown timers, form fields and transaction controls. For an additional Chromium pass with disclosures expanded use `node qa/readability.mjs`.

The preview keeps live transactions, screening registration and food test payment on WordPress. The food FAQ contains two unresolved [X] entries. The original Cardiberry, ECOSENNA, NATTOGUTT and SOMAPLUS listings have past expiry dates. Check these, stock, medical claims and testimonials with the clinic before production. Historical event offers appear only in the 2024 archive.

## Golden-hour hero

The first viewport of downward scrolling clears the foreground veil and moves the sun from daylight to golden hour. Moving back reverses that transition. The camera holds on the warm city for 0.42 viewport heights before the descent. Only the wind loops independently over 14 seconds. Pause freezes the wind and reduced motion opens on a still daylight view.

The live renderer reads sky.glsl. GSAP supplies one slide position to sky.js for both the shader and the video fallback. The video stays paused and seeks to the corresponding frame. Its 175 frames run from daylight to sunset at 24 fps with a keyframe every eight frames. The CSS mist continues to move over the paused video. Keep frame counts and slide timings aligned between sky.js and tools/render-sky.py.

To regenerate the silent videos, install FFmpeg with libx264 and libvpx, ModernGL, Pillow and NumPy. Run these commands from the project root on a machine with OpenGL 3.3 and EGL on Linux. The website itself needs only the usual Node build.

```sh
for size in wide mobile; do
  python tools/render-sky.py "$size" --fallback --out assets/sky
  python tools/render-sky.py "$size" --out renders
done
python qa/check-sky.py assets/sky/*.mp4 assets/sky/*.webm renders/*.mp4 renders/*.webm
npm run build
node qa/golden.mjs
```

The second render is a standalone background video with the opening cloud movement included. It is separate from the deployable assets. The Chromium check measures the lighting at fixed scroll positions going forwards and backwards, including a hold with the wind moving, and checks the transition to the next section on phone and desktop.
