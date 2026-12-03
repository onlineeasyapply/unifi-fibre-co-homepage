# Simplified Chinese homepage localisation

## Source and content

**PASS** — The sole design and commercial source was `elementor-7086-2026-12-03.json`, the uploaded native Elementor export titled `unifi-fibre-homepage-eg`, version `0.4`, type `page`. Its SHA-256 was `dc75caf4dc6d4d2bd29ae4d8bed7e22b827841f9d5fd4b012f0dfa4497e99145`. It contained the updated promotional Hero, 11 sections, 90 Containers, 159 widgets, five home fibre plans, five Netflix packages, and eight FAQ entries.

**PASS** — All 11 sections were localised into Simplified Chinese for Malaysian readers. The translation covers the approved Hero, CTA labels, specifications, promotion controls, eight FAQ pairs, terms, seven image descriptions, and accessibility and fallback messages. The approved H1 preserves its two spans, line break, H1 tag, orange RM59 price, and the word “或” between the offers.

**PASS** — The recursive comparison verified the original 249 element IDs, nesting, widget types, classes, native layout and responsive controls, and page settings. The root retains Full Width, `width: 100%`, and `max-width: none`. Inner gutters and the 1280px shell cap are preserved. The protected Hero settings retain the row CTAs, mobile CTA centring, benefits parent at 100%, and benefit widths of 30/30/30% on desktop and 30/30/25% on mobile. The existing desktop and mobile picture URLs and all 26 image attachment IDs are unchanged. Public GET checks returned images for all 28 distinct source media URLs.

## Commercial data and runtime

**PASS** — The native package copy and embedded JavaScript preserve the source prices, speeds, contracts, router types, TV sizes and fees, Netflix prices and allowances, installation terms, service tax, and advance-payment conditions. The browser exercised all 12 home fibre offer states, including the two static plans, and checked Chinese labels and live price and contract updates. The underlying offer IDs, numeric data, events, template placeholders, DOM selectors, and radio exclusivity are preserved.

The source keeps the 1Gbps regular-price reference of RM249 for 24 months outside the selectable offers. The current public Chinese home fibre page advertises a three-month offer in its title. The export’s six-month offer and alternate 300Mbps RM59 introductory offer are the references for this delivery. The owner should confirm current commercial terms before publication.

## Typography and rendering

**PASS** — The Chinese runtime adds a scoped fallback stack under `.uf-home-v3` for Noto Sans SC, Noto Sans CJK SC, Microsoft YaHei, and PingFang SC. The Poppins and Inter preferences stay first. Headings and the Hero use normal letter spacing and a 1.18 Hero line height; no font download or container changes were added.

**PASS** — Chromium checked the local Elementor Full Width render and the standalone preview at all ten requested widths. The main-content backgrounds filled the available shell, the three Hero benefits remained on one row, and the checks found no horizontal overflow, clipped text in the measured elements, overlapping cards, or broken images. The local header and footer remained visible. Screenshot captures are available for [desktop](zh-screenshots/zh-desktop-1440.png), [tablet](zh-screenshots/zh-tablet-768.png), and [mobile](zh-screenshots/zh-mobile-390.png).

## Public Chinese links

| Destination | Result | Verified URL |
| --- | --- | --- |
| Home Fibre | PASS. HTTP 200 with `zh-CN` and the English homepage’s Chinese alternate. | [Chinese Home Fibre](https://unifi-fibre.co/zh/%e5%ae%b6%e5%ba%ad-fibre/) |
| Coverage check | PASS. HTTP 200. The Chinese Home Fibre page links here and the coverage content is in Chinese. The page declares `en-US` in its HTML. | [Chinese coverage check](https://unifi-fibre.co/unifi-%e8%a6%86%e7%9b%96%e6%9f%a5%e8%af%a2/) |
| Apply online | PASS. HTTP 200 with `zh-CN` and a Chinese application heading. | [Chinese Unifi application](https://unifi-fibre.co/zh/%e7%94%b3%e8%af%b7unifi%e5%ae%b6%e5%ba%ad/) |
| Terms and conditions | PARTIAL. The Chinese form’s terms link redirects to the existing English page. The template retains that source URL pending owner confirmation of a separate Chinese version. | [Existing terms](https://unifi-fibre.co/terms-conditions/) |

The existing `#home-fibre-plans` jump was verified in both renders. Production access was limited to public read-only link and media checks.

## Elementor compatibility

**PASS** — The isolated WordPress 6.9.4 and Elementor Core 4.4.2 instance imported all 249 elements through the native library importer. Elementor’s editor insertion command rendered all 11 sections and 159 widgets in a local draft. The WordPress Full Width render and the standalone preview passed keyboard FAQ and offer-selection checks.

**NOT TESTED** — The destination theme, Elementor Pro, and the manual My Templates click-through. See the [import instructions](ZH-IMPORT-INSTRUCTIONS.md) for the destination Full Width check.
