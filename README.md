# Sara Aljaddou — portfolio

Live at **https://saraaljaddou.is-a.dev/** (GitHub Pages, custom domain via `CNAME`).

A static site with no build step and no frameworks.

| File | What it holds |
| --- | --- |
| `index.html` | All content, in English |
| `i18n.js` | Arabic translations; swaps text and switches the page to RTL |
| `portfolio.css` | The single stylesheet (light + dark themes, LTR + RTL) |
| `portfolio.js` | Theme, menu, scroll reveals, hero animation, lightbox, contact form, live GitHub details |
| `images/` | WebP screenshots and `og-cover.png` (link preview image) |
| `certificates/` | Certificate PDFs |

## Editing text

- Change English text directly in `index.html`.
- Every translatable element has `data-i18n="someKey"`. Put the Arabic version under the same key in `i18n.js`.
- New element? Give it a new `data-i18n` key and add the key to `i18n.js`. If a key is missing in Arabic, the English text stays.

## Handy links

- Arabic version: `https://saraaljaddou.is-a.dev/?lang=ar`
- The site always opens in English; visitors switch to Arabic with the ع button. The theme choice is remembered.

## Motion

All animation turns off automatically for visitors who enable "reduce motion" on their device.
