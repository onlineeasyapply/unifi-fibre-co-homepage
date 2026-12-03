# Elementor V3.1 import compatibility

## Files and import order

1. On an authorized staging site, import [unifi-elementor-import-test.json](unifi-elementor-import-test.json) into **Templates → Saved Templates**. Open **Add Template** on a disposable draft and insert **Unifi Elementor Import Test** from the **Templates** tab, which some versions label **My Templates**. The Navigator should show one Container with a Heading, Image, and Button. The button links back to that Container.
2. On a separate draft with the existing page layout, import and insert [unifi-fibre-homepage-premium-v3.1.json](unifi-fibre-homepage-premium-v3.1.json). Insert it at the document level, below or between existing top-level elements. If Elementor asks about page settings, keep the draft’s settings. Confirm that the Navigator shows a homepage Container with 11 section Containers.
3. If the full file is difficult to insert, use the [11 individual Container templates](elementor-sections/) in numbered order. Each carries the homepage-scoped stylesheet. Home Fibre Plans includes the original promotion code. Lifestyle carries the same runtime for its image alt-text handling. The runtime marks initialized controls to prevent duplicate offer pickers. Use the CSS and JavaScript fallback in the [original import instructions](IMPORT-INSTRUCTIONS.md) if site policy strips or blocks inline code.
4. If the diagnostic appears in the library but the canvas still stays blank, inspect the **response body** of Elementor’s `get_template_data` AJAX action for a success result and a nonempty `content` array. Check the editor and preview iframe consoles separately. Repeat on a clean staging draft to distinguish a site-level insertion issue from one specific to the homepage content.

## Comparison with Elementor 4.4.2

| Check | Finding |
| --- | --- |
| Native export schema | Elementor’s own Saved Templates export uses the `0.4` envelope with `content`, `page_settings`, `version`, `title`, and `type`. V3 already used this shape. A native re-export of the local diagnostic confirmed the same envelope with type `container`. |
| Root content | V3.1 uses a single top-level Container with the 11 original sections in their original order. The diagnostic and each fallback also have one top-level Container. Elementor’s editor accepts Containers at the document level on pages with legacy Sections and Columns. |
| Nesting and `isInner` | The outer Container uses `false`, nested layout Containers use `true`, and leaf widgets use `false`. This matches the exported nested layout fixtures. |
| IDs | The new files use unique eight-character hexadecimal element IDs and seven-character Accordion repeater IDs. Elementor generates new element IDs while saving and serving a library item, so the original ID style is not evidence of the blank canvas. |
| Native widget controls | The 83 Text Editor, 28 Heading, 26 Image, 16 Button, five HTML, and one Accordion widget remain native. The text, links, CSS classes, section anchors, layout settings, and HTML payloads match V3. |
| Images | Native Image controls now include the empty `id` and `size` defaults, with the original URL, alt value, and `source: "url"`. Elementor can sideload or remap URLs to Media Library attachments during import. Check the resolved images on staging. |
| Accordion | The editable legacy Accordion stays in place, with eight original questions and answers. Elementor 4.4.2 registers it for existing templates even when the widget panel offers the newer Nested Accordion. |
| Embedded HTML, CSS, and JS | The full template keeps the original responsive Hero markup, scoped stylesheet, and promotion runtime byte-for-byte. HTML or script filtering can depend on the editor role and site policy. |
| Page settings | The native empty `[]` is retained. No page layout or global settings are bundled. |
| Template metadata | V3.1 uses the native `container` library document type because it is inserted as a main-content block. Elementor 4.4.2 supports the original `page` type as well. |

Official references include the [Local Template Library source](https://github.com/elementor/elementor/blob/4.4.2/includes/template-library/sources/local.php), [editor insertion command](https://github.com/elementor/elementor/blob/4.4.2/assets/dev/js/editor/document/elements/commands/import.js), [native nested Container fixture](https://github.com/elementor/elementor/blob/4.4.2/tests/playwright/sanity/templates/container-dimensions-ltr-rtl.json), [media control](https://github.com/elementor/elementor/blob/4.4.2/assets/dev/js/editor/controls/media.js), and [legacy Accordion source](https://github.com/elementor/elementor/blob/4.4.2/includes/widgets/accordion.php).

## Validation

- **PASS** — WordPress 6.9.4 with Elementor Core 4.4.2 accepted all 13 new files through its native Saved Templates importer. The saved element trees and the data returned for insertion each retained their expected element counts. Image requests used local fixtures.
- **PASS** — Elementor’s native insertion command added the diagnostic, the full V3.1 template, and all 11 fallbacks to local editor drafts with an existing legacy Section and Column. The legacy content stayed visible.
- **PASS** — Chromium rendered the full template on the local WordPress site at 1440, 768, and 390 pixels. All 11 sections and eight FAQ entries were present. The plan grid changed with the viewport and switching offers updated the displayed price and contract.
- The original V3 also imported all 249 elements and rendered in the local editor when passed to its insertion command. The cause of the reported blank insertion on the destination site remains unconfirmed.
- **NOT TESTED** — The destination environment with Elementor Pro, the site theme, site-specific filters, role configuration, and security policy.
