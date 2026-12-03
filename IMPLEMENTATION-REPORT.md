# Implementation report

## A. Project summary

**PASS** — Built the English homepage main content as a standalone HTML preview and a best-effort Elementor Container template. Development took place in the matching `onlineeasyapply/unifi-fibre-co-homepage` checkout. The implementation is for draft review and manual import.

## B. Files generated

**PASS** — The checkout contains the Elementor JSON, offline-capable HTML preview, scoped stylesheet, promotion JavaScript, media manifest, import instructions, QA checklist, implementation report, README, three full-page screenshots and ZIP. The ZIP contains the nine core files and three screenshots.

## C. Media verification

**PASS** — All 48 supplied URLs returned HTTP 200 and decoded in Pillow. MIME types and decoded formats matched for 8 WebP photos and 40 PNG icons. Zero duplicate filenames and zero failed URLs. The orange laptop icon decoded as a 128 × 128 PNG. Photo widths range from 539 to 540 pixels, which limits detail on high-density displays. The design preserves natural proportions and uses a bounded image column. The original site URLs appear in the Elementor image widgets. The standalone preview embeds verified copies.

## D. Completed homepage sections

| Section | Status | Notes |
| --- | --- | --- |
| Hero banner | PASS | Responsive picture source, editable copy and two CTAs |
| Coverage check bar | PASS | Links to the existing coverage form page |
| Home fibre packages | PASS | Five plans and 12 displayed offer states from the supplied reference data |
| Package benefits bar | PASS | Four benefits, with installation qualified as standard |
| Netflix packages | PASS | Five live bundles, prices and RRPs, upload speeds, Wi-Fi 6 Combo Box, Netflix tiers and inclusions, and the existing application destination |
| Lifestyle | PASS | Four supplied photographs and editable descriptions |
| Why choose us | PASS | Customer support photograph and four benefits |
| Application process | PASS | Four connected steps and the existing application destination |
| FAQ | PASS | Eight questions in the standalone preview. Native Elementor Accordion behavior is pending draft QA |
| Final CTA | PASS | Illustrative router image and two existing routes |
| Terms and conditions | PARTIAL | Preserves current published SST, standard cabling and advance payment details. Promotion-specific commercial changes need owner approval |

Netflix monthly fees retained from the live homepage are RM118.90, RM132, RM203.90, RM293.90 and RM363.90 for 100Mbps through 2Gbps, respectively. The existing form lists the same five Netflix prices.

## E. Promotion and application behavior

**PASS** — Chromium exercised all offers at every required width. Option groups operate independently. Each selection updates the badge, monthly fee, applicable base fee and TV add-on, contract, device and live status. The two fixed plans have no offer selector. The introductory and six-month-free offers remain exclusive.

**PARTIAL** — The application and coverage destinations returned HTTP 200. The public application form’s `package` field lists a regular and a Netflix entry for each speed. It exposes no separate promotion field or confirmed prefill contract for the camera, six-month-free or Smart TV offers. The CTAs open the existing page and the package section asks customers to confirm their selected promotion. **Promotion handoff is a pre-launch blocker.** A supported receiving-field mapping needs owner approval and a separate form integration. The delivered site adds no query parameters or form changes.

## F. Responsive results

**PASS** — Chromium checked 1920, 1440, 1280, 1024, 820, 768, 430, 390, 375, 360 and 320 pixels. The package grid uses five columns at larger widths, a centred 3 + 2 grid at intermediate widths and one column below 768 pixels. The public Elementor configuration exposes 1024px and 767px max-width breakpoints. Larger 1160px and smaller 479px layout adjustments apply only within the redesigned content.

The design uses the supplied brand orange for accents and the closing button. Orange heading highlights use a darker shade for contrast on warm white. Poppins and Inter are preferred if available, with system fallbacks. The preview makes no external font requests.

## G. Elementor JSON validation

**PASS** — JSON syntax, the `0.4` page-template envelope, unique element IDs, nesting, escaped markup and URL-only image settings passed static checks. The template has eleven section containers under one homepage root. Heading, Text Editor, Image, Button and Accordion are native Elementor widgets. HTML widgets supply the responsive Hero, three offer controls and the page runtime.

**NOT TESTED** — No matching WordPress draft instance or exact exported template was available. The public assets identify Elementor and Elementor Pro 4.4.2, but import, rendering and save/reopen behavior need verification in the destination installation. Draft checks should include the package anchor, remote Image widget output and image alt text, the legacy Accordion’s availability, native widget styling, and whether Elementor, WordPress or a content policy filters inline code.

## H. Browser rendering

**PASS** — The standalone preview rendered in headless Chromium at all listed widths. Full-page screenshots were captured at 1440, 768 and 390 pixels. Tested content stayed within the viewport. Images decoded and the correct desktop or mobile Hero source was selected. Keyboard radio and FAQ interaction passed. The preview’s default prices and application link remain visible with JavaScript disabled. The preview made zero HTTP requests before link navigation. Rendering with the installed WordPress theme and cross-browser testing remain **NOT TESTED**.

## I. Existing site protection

**PASS** — Production inspection used public read-only HTTP GET requests. No production deployment, form submissions, credentials, database writes or site configuration changes occurred. The delivered markup contains homepage main content, uses the public coverage and apply pages, and includes no replacement header, footer, company logo, form or tracking code.

## J. Known issues and blockers

- **PARTIAL — Commercial approval.** The live homepage currently advertises 3 months free in its existing artwork and its SEO title. The brief provides new 6-month, camera and TV offers. Confirm prices, promotion eligibility, billing schedules, device stock, and router details before launch. The current 1Gbps and 2Gbps home cards say Wi-Fi 6 Combo Box. The redesign uses the brief’s Wi-Fi 7 references for those speeds. The Netflix bundles retain their live Wi-Fi 6 Combo Box.
- **PARTIAL — Benefits verification.** The public homepage confirms standard installation details and included Wi-Fi hardware. The residential no-quota wording comes from the brief and needs owner confirmation before launch.
- **PARTIAL — Contract approval.** The existing homepage uses a blanket minimum subscription of 24 months. The redesign uses the supplied offer-specific terms of 24, 27, 30 and 36 months. Confirm that the 100Mbps six-month offer uses 27 months. The 1Gbps regular RM249 and 24-month reference remains documented in the data and is not offered as a selectable choice.
- **PARTIAL — Promotion handoff.** Customers must confirm their offer during application until the receiving form supports that selection.
- **NOT TESTED — Elementor acceptance.** Complete the draft import and final checks before homepage replacement.

SEO item for owner review after commercial approval. The current homepage title references the older 3-month offer. Review title and description against the approved launch offer in a separately authorized SEO change.

Public sources used for comparison. [Homepage](https://unifi-fibre.co/) · [Apply Online](https://unifi-fibre.co/apply-unifi-home/) · [Check Coverage](https://unifi-fibre.co/check-coverage/) · [Terms and Conditions](https://unifi-fibre.co/terms-conditions/)

The Cloud working tree holds the individual files and archive. The configured chat output path was unavailable because the selected environment mounts its filesystem root read-only.

## K. Manual import

Import the template into a draft, compare it to the browser screenshots and verify the existing lead routes. The page-specific CSS and JavaScript fallback is documented in [Import Instructions](IMPORT-INSTRUCTIONS.md). The [QA checklist](QA-CHECKLIST.md) includes the remaining acceptance and owner approval checks.
