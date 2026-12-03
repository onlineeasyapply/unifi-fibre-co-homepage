# Bahasa Melayu homepage localisation

## Source and changes

The sole layout and commercial source was the uploaded native Elementor export `elementor-7027-2026-12-03.json`, titled **Unifi Fibre Homepage - EN Final Master**. The source was a `page` export on schema version `0.4` with 11 sections, 90 Containers, 159 widgets, five home fibre plans, five Netflix rows, and eight FAQ entries. The source file SHA-256 was `7d90a4cc981dbcbad6d284ffb7ed46a1ddee824a52d55355a3ca9015e330b0f4`.

[The BM template](unifi-fibre-homepage-bm-final-v1.json) localises the customer-facing copy in all 11 sections, including CTA labels, image descriptions, offer controls, live status messages, FAQs, and terms. A recursive comparison verified that element order, IDs, widget types, nesting, `isInner`, classes, native settings, page settings, and the 26 attachment IDs stayed the same. All 28 distinct image URLs used by the template returned image responses. Seven image descriptions were localised through the existing Hero `alt` and `data-uf-alt` fields.

The Hero actions and benefits keep their `row` direction. The benefits parent retains its 100% width and the three benefits retain their 30% widths and source gap settings. The Hero `picture` retains both original URLs and the 767px source switch. Copy was shortened for available space. The sole styling adjustment is a 768–840px rule in the BM template’s existing scoped CSS. It gives the Netflix speed and price labels more room while retaining five columns. All Elementor layout fields and the original breakpoint rules remain intact.

## Prices and promotion logic

The five home fibre plans, 12 selectable or static offer states, and five Netflix prices and device allowances match the English Master. Speeds, fees, TV sizes and add-ons, introductory and free periods, and contract durations were compared. The promotion script retains the original keys, offer IDs, grouping, selectors, initialisation, and price calculation. Default labels and selected offers stay in Bahasa Melayu.

The source keeps a non-selectable 1Gbps regular-price reference of RM249 for 24 months alongside its selectable promotion. The 100Mbps six-month offer retains its 27-month contract. The existing public Malay homepage still advertises three free months in its title. These are distinct from the six-month offers in the supplied Master. Owner approval of prices and promotion terms remains pending.

## Public language links

| Destination | Result | URL |
| --- | --- | --- |
| Bahasa Melayu homepage | PASS. HTTP 200, `ms-MY`, and the English homepage’s Malay alternate. | [BM homepage](https://unifi-fibre.co/ms/fibre-unifi/) |
| Coverage check | PASS. The Malay homepage links to this dedicated coverage page. The visible title and heading are Malay and the page returns HTTP 200. Its HTML language is declared as `en-US`. The shorter Malay menu URL redirects here. | [Semak Liputan](https://unifi-fibre.co/semak-liputan-unifi-fibre/) |
| Online application | PASS. HTTP 200, `ms-MY`, a Malay form heading, and the English application page’s Malay alternate. | [Borang Permohonan](https://unifi-fibre.co/ms/memohon-unifi-rumah/) |
| Terms and conditions | PARTIAL. The existing English URL returns HTTP 200. The Malay pages link to it and the public sitemap and alternates did not confirm a separate Malay version. The source URL is retained for owner confirmation. | [Existing Terms and Conditions](https://unifi-fibre.co/terms-conditions/) |

The `#home-fibre-plans` anchor is preserved. Link verification used public GET requests only.

## Local validation

The BM JSON passed the recursive comparison and JavaScript syntax check. In isolated WordPress 6.9.4 with Elementor Core 4.4.2, the native Saved Templates importer retained all 249 elements, and the editor insertion command rendered all 11 sections and 159 widgets. The test used the real source image bytes as local fixtures. The destination site’s Elementor Pro setup and manual My Templates click-through were **NOT TESTED**.

[The standalone preview](unifi-fibre-homepage-bm-preview.html) uses markup rendered by Elementor, the template CSS, and the existing image bytes embedded for offline review. It includes the original promotion behaviour and a standalone keyboard-operable FAQ. The preview shows the homepage content independently of the destination theme.

See the [QA checklist](BM-QA-CHECKLIST.md) for the responsive and interaction results. The production site was used only for public link and source media checks. Menu, theme, forms, SEO settings, and conversion integrations were outside the template changes.
