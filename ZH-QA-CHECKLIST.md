# Simplified Chinese homepage QA

| Check | Status | Result |
| --- | --- | --- |
| Latest native source | PASS | Verified `elementor-7086-2026-12-03.json`, native type and version, updated promotional Hero, and 11 sections. |
| Translation | PASS | All sections, eight FAQ pairs, CTA labels, seven image descriptions, accessibility text, and customer-facing runtime strings localised. Brand names and units preserved. |
| Elementor structure | PASS | 90 Containers and 159 widgets retain their IDs, types, nesting, classes, layout and responsive control settings, and page settings. |
| Hero and full width | PASS | Exact approved Chinese H1, exclusive offers, protected desktop and mobile benefit widths, responsive picture, full-width backgrounds, and bounded inner shell. |
| Commercial data | PASS | Five home plans, 12 offer states, five Netflix packages, tax, and installation and payment details checked against the source. Commercial owner approval remains pending. |
| Runtime | PASS | JavaScript syntax, all 12 offer states, three exclusive radio groups, initial price labels, and Chinese accessible updates verified. |
| Images | PASS | 28 source URLs and 26 existing media attachment IDs preserved. All 28 public media requests returned images. All images decoded for the three preview captures. |
| Chinese typography | PASS | Added only homepage-scoped font fallbacks and heading typography. Visually tested with local CJK font support. |
| Chinese links | PARTIAL | Home Fibre, coverage, and application verified, and the internal anchor worked. Coverage declares `en-US` despite presenting Chinese content. The Chinese terms link requires owner confirmation. |
| Local native import and insertion | PASS | WordPress 6.9.4, Elementor Core 4.4.2. Import retained all 249 elements. Editor insertion rendered all 11 sections and 159 widgets. |
| Local full-width render and preview | PASS | Both rendered at all ten requested widths and passed keyboard FAQ and promotion tests. The local WordPress header and footer remained visible. |
| Destination Elementor Pro and manual library click-through | NOT TESTED | Use the [import instructions](ZH-IMPORT-INSTRUCTIONS.md) on an approved staging draft. |

## Viewport results

| Viewport | WordPress Full Width | Standalone preview |
| --- | --- | --- |
| 1920px | PASS | PASS |
| 1440px | PASS | PASS |
| 1280px | PASS | PASS |
| 1024px | PASS | PASS |
| 768px | PASS | PASS |
| 430px | PASS | PASS |
| 390px | PASS | PASS |
| 375px | PASS | PASS |
| 360px | PASS | PASS |
| 320px | PASS | PASS |

Checks covered the Hero image and wrapping, benefit row, CTA layout, home and Netflix packages, Lifestyle cards, application steps, FAQ, and final CTA. [Desktop, tablet, and mobile Chromium screenshots](zh-screenshots/) show the standalone main-content preview.
