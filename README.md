# The KL Sky Clinic — Service-first redesign

Premium multi-page static HTML/CSS/JavaScript site built on the existing repository and Vercel configuration. The pages are statically generated and the homepage loads a dedicated WebGL module. The live preview is https://sky-clinic-redesign.vercel.app; the official website and its e-commerce flow remain unchanged.

## Development
- `npm run build` generates all 17 static pages, sitemap and robots file using `build.mjs` and `content.mjs`. Static HTML is checked in for review; the build also exports deployable HTML, CSS, JS and assets to public/ for Vercel.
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

Published clinic information reviewed: https://skyclinic.com.my/ ; https://skyclinic.com.my/your-body/ ; https://skyclinic.com.my/joint-health/ ; https://skyclinic.com.my/health-and-wellness-for-men/ ; https://skyclinic.com.my/ujiandarah/ ; https://skyclinic.com.my/about-us/. Photos of consultations, labs, lifestyle scenes and treatments are conceptual/generated and visibly identified as illustrative. Doctor bios are paraphrased, using official source where available. Dr Iswaran's portrait and formal credentials remain pending rather than fabricated. Formal credentials, all service names, fees, inclusions, duration, availability and clinical content must be approved by the clinic before public launch. The named screening and longevity programmes are based on clinic-provided context; exact details remain explicitly pending. No outcomes, testimonials, unverified pricing or statistics.

## Marketing & booking
- All booking actions open an online appointment-request dialog with a selected service and optional doctor. The request continues in WhatsApp to the verified published number. No slot is reserved and no form or patient data is stored on the site. An approved independent online booking URL/backend has not been provided.
- Campaign parameters (UTMs, gclid, gbraid, wbraid, fbclid) are retained on same-origin navigations and in session storage. They are not appended to third-party links or WhatsApp messages.
- Generic first-party `dataLayer` and `sky:marketing` events: `sky_booking_open`, `sky_contact_outbound`. These are click intent signals, NOT completed appointments, leads or medical outcomes. No service name, person, doctor, symptoms or form value is attached. No vendor scripts or IDs are installed.
- For GA4, Meta Pixel, Google Ads: obtain approved tracking IDs, consent/privacy design and healthcare advertising compliance review first. Configure approved generic events only, suppress sensitive page URL/query/referrer and form data, disable automatic collection/re-marketing on sensitive health pages as necessary. Never transmit health status, selected service/doctor, form contents or other sensitive individual information. Confirm actual appointment conversions through an approved privacy-safe booking integration, not an outbound click.
- Review privacy/cookie notices and consent requirements before enabling any analytics or third-party script. Current implementation does not send events to analytics vendors.

## Before production
Preview contains SEO metadata, canonical preview URLs, OG tags, schema.org MedicalClinic/Service/WebPage, sitemap and explicit noindex. Once launch is approved, update `clinic.preview` to the official site, replace noindex with appropriate indexing policy, revise sitemap and robots as required. Verify clinic phone, address, professional credentials, service catalogue, price/inclusions, actual booking integration, approved imagery, consent, original WordPress store, legal and article routes, existing SEO/redirect inventory, DNS, SSL and rollback plan. Do not connect official domain before that review.

Responsive QA: the preview build includes an unlinked, noindex-only `/_responsive-check` developer page that renders same-origin generated HTML in fixed-width preview frames (320, 390 and 900 px). It is omitted when the configured domain is changed from vercel.app. Real-device and mobile browser testing remain recommended before production.

## Flow design
The homepage and Functional Consultation landing page now use a photographic, editorial flow: cinematic framed opening, alternating editorial sections, scroll-linked imagery, a sticky assessment visual that crossfades as the service descriptions scroll, and a sticky patient-journey introduction on larger screens. This is an original SKY presentation inspired by the supplied motion reference, not a reproduction of its proprietary layout. All assessment text/CTAs remain in the document, the mobile and reduced-motion layouts display inline images, and each service remains accessible without motion.

## Kuala Lumpur skyline

The homepage alone loads sky.css and the bundled sky.js and sky.glsl. The navigation, booking dialog, WhatsApp handoff and service pages use the shared templates. Run npm ci and npm run build to bundle Three.js, GSAP and ScrollTrigger using esbuild. The bundle is generated locally and on Vercel. The browser downloads local WebP textures for a WebGL2 reveal and falls back to muted MP4 or WebM on other devices. Reduced motion shows the skyline without the scroll sequence. The skyline and mist are illustrative reconstructions inspired by the supplied KL footage.

After the build, run node qa/cloud.mjs with Playwright and Chromium installed to exercise the motion, booking and scroll handoff. The existing npm test covers the reduced-motion layout, navigation, attribution and service pages. Keep the WordPress root domain, store, privacy and checkout links available until a separate domain migration is ready.
