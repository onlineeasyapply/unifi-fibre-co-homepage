# QA checklist

## Completed locally

- [x] **PASS** Fetch all 48 manifest URLs with HTTP GET. Check the response, MIME type, file signature, dimensions, full image decode and duplicate filenames.
- [x] **PASS** Validate JSON parsing, metadata, unique element IDs, supported widget names, container nesting, URL-only image settings and escaped embedded code.
- [x] **PASS** Render the standalone preview at 1920, 1440, 1280, 1024, 820, 768, 430, 390, 375, 360 and 320 pixels in Chromium.
- [x] **PASS** Check viewport overflow, visible heading and CTA bounds, card grid breakpoints, correct responsive Hero source and all 11 sections in order.
- [x] **PASS** Test all 12 displayed home plan states, including 10 selectable offers and two fixed plans, at every width. Check price, contract, device, add-on, total, exclusivity and independent selections.
- [x] **PASS** Switch radios with the arrow keys and check the live status region. Open and close all eight FAQ questions with Enter and Space.
- [x] **PASS** Check default offer prices and application CTA with JavaScript disabled.
- [x] **PASS** Confirm both existing lead routes return HTTP 200 and inspect the rendered coverage and application form fields using GET. Verify preview CTA and FAQ links point at the existing routes.
- [x] **PASS** Capture full-page Chromium screenshots at 1440, 768 and 390 pixels with verified decoded images.
- [x] **PASS** Check one H1, meaningful standalone image alt text, absence of duplicate tracking and forms, and absence of production write requests.

## Pending on an Elementor draft

- [ ] **NOT TESTED** Import and insert the template in the actual WordPress and Elementor installation. Compare desktop, tablet and mobile output with the screenshots.
- [ ] Verify theme-wide typography and layout interactions. Check native accordion navigation, external image rendering and alt text, and any script or CSS filtering.
- [ ] Compare the deployed site’s existing header, footer, navigation, logo, language switcher and WhatsApp button around the draft.
- [ ] Check keyboard focus visibility and reading order in the installed theme. Repeat browser tests in other browsers if required for launch.
- [ ] Click through from both home fibre and Netflix to the existing application page and inspect the available options. Check the existing coverage page. Leave the production forms unsubmitted.
- [ ] **PARTIAL** Resolve promotion handoff. The application form accepts speed and Netflix selections but exposes no confirmed way to receive the selected promotion from this page.
- [ ] Obtain owner approval for reference prices, devices, contracts and final legal copy. Resolve the older homepage offer and contract differences.
- [ ] Review existing live conversion events, analytics and tag management using the owner’s approved diagnostics. Confirm successful submissions retain their existing event behavior.
- [ ] Back up the homepage and obtain owner approval before replacing its main content.
