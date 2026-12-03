# Import into Elementor

1. Back up the current English homepage before editing WordPress. Export its Elementor template and record the assigned homepage, page layout, SEO metadata and relevant Theme Builder display conditions. Keep the backup in the owner’s approved storage.
2. Create a draft English test page on a compatible WordPress and Elementor installation. Match the live homepage’s page layout where possible. Use a layout that keeps the theme’s existing header and footer. Keep the draft private and leave the live homepage assignment in place.
3. In WordPress admin, open **Templates > Saved Templates** and choose **Import Templates**. Upload `unifi-fibre-homepage-premium-v3.json`. The menu name can vary by Elementor version.
4. Open the draft in Elementor. Use the template library’s **My Templates** tab to insert **Unifi Fibre Homepage — Premium V3**. If prompted to apply document or page settings, keep the draft’s existing settings. In the Navigator, confirm that the imported root has the `uf-home-v3` class and eleven direct section containers.
5. Preview the draft on the front end. The closing Terms section contains a final HTML widget with class `uf-runtime`. It supplies the stylesheet and script. If either is missing, stripped or blocked, use the setup below. Check that the public photo URLs load from the draft and verify meaningful alt text. For native Image widgets, selecting the corresponding existing Media Library item is an option if Elementor’s URL-only media falls short.
6. Compare the draft with the HTML preview and use the [QA checklist](QA-CHECKLIST.md). Verify the homepage anchor, price and contract updates, keyboard controls, FAQ, CTA links and live form field labels. Inspect the coverage and application destinations without sending enquiries or personal data.
7. Review the existing analytics and conversion configuration on the draft and confirm that existing tags load once and that button clicks do not count as submitted leads. Use staging or the owner’s approved test mode if a form submission must be tested later.
8. Resolve promotion handoff and confirm the commercial and legal details in the [implementation report](IMPLEMENTATION-REPORT.md). Obtain owner approval before replacing the English homepage main content. Preserve the existing theme, header, footer, logo, language switcher, floating WhatsApp button, forms, tracking and SEO settings.

## Page-specific CSS and JavaScript fallback

Only install the component(s) that fail on the front-end draft. Use the full contents of the corresponding delivered file. Applying both the embedded and external copies is unnecessary.

1. Locate the `uf-runtime` HTML widget in the draft. Remove the embedded `<style>…</style>` or `<script>…</script>` block for each component you will replace.
2. If the stylesheet is blocked, use **Elementor > Custom Code > Add New** with location **Head**. Paste the contents of `unifi-fibre-homepage.css` between `<style>` and `</style>`. The selectors already include the homepage root class. Set the display condition to the specific test page.
3. If the script is blocked, create a second Custom Code entry at **Body End**. Paste the contents of `unifi-fibre-promotion-logic.js` between `<script>` and `</script>`. Set the same test-page display condition. The script initializes the three promotion pickers when the page loads. Confirm there are three pickers.
4. If the owner’s Content Security Policy blocks all inline code, have the site maintainer enqueue the two delivered files through the site’s existing page-specific asset mechanism. Limit the rule to the draft while testing and enable it on the approved homepage only after sign-off.
5. Clear the test page’s cache as needed and repeat the viewport and interaction checks in a clean browser session. Spot-check home plan defaults with JavaScript disabled. Only move any needed page-specific code condition to the existing homepage after owner approval.

The Hero uses an HTML widget for a native responsive `picture`. The image URLs, size attributes and alt copy are editable in that widget. The FAQ uses Elementor’s native Accordion. Home plan static content uses native widgets, and the promotion configuration is maintained in the companion JavaScript. When a promotion changes, update the default Elementor text as well as the shared offer configuration.
