# Unifi Fibre Homepage — Premium V3

English homepage main content for the existing WordPress and Elementor site. The layout includes eleven sections, with five home fibre cards and five Netflix bundles. The standalone preview embeds its own CSS, JavaScript and verified media, so it opens locally without a build step or a network connection. Its external CTAs point to the existing public website.

## Files

| File | Purpose |
| --- | --- |
| `unifi-fibre-homepage-premium-v3.json` | Elementor page template for draft import |
| `unifi-fibre-homepage-preview.html` | Standalone review preview |
| `unifi-fibre-homepage.css` | Homepage-scoped stylesheet and manual installation source |
| `unifi-fibre-promotion-logic.js` | Home plan configuration, display logic and accessible controls |
| `MEDIA-ASSETS.json` | All 48 supplied URLs with HTTP, MIME and decode results |
| `IMPORT-INSTRUCTIONS.md` | Draft import and page-specific fallback setup |
| `QA-CHECKLIST.md` | Completed checks and draft acceptance checklist |
| `IMPLEMENTATION-REPORT.md` | Results, evidence, decisions and launch blockers |
| `unifi-fibre-preview-{1440,768,390}.png` | Full-page Chromium screenshots |
| `unifi-fibre-homepage-premium-v3.zip` | The nine implementation files and three screenshots |

## Local review

Open `unifi-fibre-homepage-preview.html` in a browser, or serve the checkout locally.

```sh
python -m http.server 3000 --bind 127.0.0.1
```

Open `http://127.0.0.1:3000/unifi-fibre-homepage-preview.html` on the computer running the server. To check the source files:

```sh
node --check unifi-fibre-promotion-logic.js
python -m json.tool unifi-fibre-homepage-premium-v3.json > /dev/null
python -m json.tool MEDIA-ASSETS.json > /dev/null
unzip -t unifi-fibre-homepage-premium-v3.zip
```

The standalone preview and Elementor template each embed a snapshot of the delivered CSS and JavaScript. If you change those companion files, update the embedded copies or follow the page-specific installation instructions for Elementor. If you change a plan’s default offer, update its initial visible copy in the preview and the Elementor widget as well.
