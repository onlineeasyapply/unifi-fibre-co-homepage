# Bahasa Melayu homepage QA

| Check | Status | Result |
| --- | --- | --- |
| Native English Master | PASS | Verified filename, title, schema `0.4`, type `page`, 11 sections, 90 Containers, and 159 widgets. |
| Bahasa Melayu copy | PASS | Translated all 11 sections, eight FAQ pairs, CTAs, customer-facing fallback messages, live status messages, and seven image descriptions. |
| Native Elementor structure | PASS | Recursive comparison confirmed ordering, nesting, IDs, widget types, `isInner`, classes, layout fields, and page settings. |
| Hero layout | PASS | Preserved row directions, 100% parent width, all three 30% benefit widths, gaps, and responsive image markup. |
| Commercial values | PASS | Five home plans and five Netflix packages compared for prices, speeds, allowances, durations, add-ons, and eligibility wording. Owner approval is pending. |
| Promotion runtime | PASS | JavaScript syntax and all 12 offer states verified. Three offer selectors retain exclusive radio groups and announce price and contract updates in Malay. |
| Media | PASS | Preserved all 26 attachment IDs and all 28 unique image URLs, including the WordPress filename suffixes. Verified public image responses. |
| Bahasa Melayu links | PARTIAL | Homepage, coverage, and application URLs verified. The coverage page serves Malay content with an `en-US` language declaration. A Malay terms page requires owner confirmation. |
| Elementor Core import | PASS | The native importer stored all 249 elements in isolated WordPress 6.9.4 with Elementor 4.4.2. |
| Elementor Core editor insertion | PASS | The editor insertion command rendered all 11 sections and 159 widgets on a local draft. |
| Destination Elementor Pro and manual click-through | NOT TESTED | Validate on an approved staging draft before production import. |

## Responsive checks

The WordPress test used an isolated full-width Elementor Canvas page for the homepage content. The standalone preview uses the same rendered content and the embedded source media. The check covered the Hero heading and benefit row, CTA alignment, home plan grid and pricing, Netflix rows, Lifestyle cards, Application Process, FAQ, and the Final CTA.

| Width | Local WordPress and preview |
| --- | --- |
| 1440px | PASS |
| 1280px | PASS |
| 1024px | PASS |
| 768px | PASS |
| 430px | PASS |
| 390px | PASS |
| 375px | PASS |
| 360px | PASS |
| 320px | PASS |

The layout checks found no horizontal overflow, text overflow, or overlap in the measured elements. Boundary checks at 767px, 840px, and 841px also passed in both renders. The FAQ keyboard interaction and all 12 offer states passed in Chromium.
