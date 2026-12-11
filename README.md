# Putuo Village 普陀村 — static HTML copy

Open `index.html` to start. The pages use the live site's own markup, class names and style rules. They run on the same libraries as the original: jQuery, Bootstrap 4, slick and Flickity. Those libraries are bundled in `assets/vendor/`, so no outside servers are needed for them.

## Pages

| File | Original page |
|---|---|
| `index.html` | `/` |
| `bodhi-sanctuary.html` | `/pu-ti-gang/index/` |
| `bodhi-about.html` | `/pu-ti-gang/aboutus/` |
| `bodhi-latest-events.html` | `/pu-ti-gang/latest-news/` |
| `bodhi-cafe.html` | `/pu-ti-gang/cafe/` |
| `bamboo-valley.html` | `/bamboo-forest/index/` |
| `bamboo-about.html` | `/bamboo-forest/aboutus/` |
| `bamboo-cafe.html` | `/bamboo-forest/cafe/` |
| `village-exploration.html` | `/village-exploration/` |
| `contribution.html` | `/contribution/` (`?section=bamboo_forest` gives the Purple Bamboo Valley version) |
| `offering.html` | `/offering/` |
| `login.html`, `signup.html`, `forgot-password.html` | `/accounts/...` |
| `basket.html` | `/basket/` (still blank) |

## Not connected yet (visual only)

- **Donation form (`contribution.html`):** CONTRIBUTE checks the fields, then shows a "preview only" note. Nothing is sent.
- **Product popups:** 添加 shows a "preview only" note. Nothing is added to a cart.
- **Login, sign-up and password reset:** the forms show a "preview only" note when submitted.
- **Section buttons on the home pages:** 我要布施, 我要育竹 and the 更多 under the products don't go anywhere yet.

## Text to replace

Anything marked `<!-- Stand-in ... -->` in the HTML is placeholder text for you to replace with the original wording:

- the long paragraphs on the home, About and café pages, and on the donation page
- the product descriptions
- the review texts (short excerpts for now)

## Files

- `assets/css/site.css`: the live site's style rules for these pages.
- `assets/css/oscar-overrides.css`: the places where the live site's Bootstrap build differs from stock Bootstrap.
- `assets/css/i18n.css`: the 中/EN switch and the "preview only" notes.
- `assets/js/main.js`: the menu, carousels, popups, fundraising poster, language switch and form checks.

## Images and fonts

- **Images** load from putuovillage.com.my. Each page has `<meta name="referrer" content="no-referrer">` because that server blocks images requested by other websites. To make the copy self-contained, copy `/static/img/` and `/media/` from the live server and replace `https://putuovillage.com.my` in the HTML.
- **Chinese mode** uses the PingFang font, the same as the live site.
- **English mode** uses ValueSerifPro, which is licensed to Putuo Village. Put `ValueSerifProRegular.ttf` and `ValueSerifBold.ttf` in `assets/fonts/` to use it. Without them it falls back to Vollkorn, which is the live site's own backup font.
- **YouTube videos** only play when the page has a web address (http:// or https://). When you double-click an .html file, the address starts with `file://`, the browser tells YouTube nothing about the page, and YouTube shows "Error 153". In that case the copy shows the video's picture with a play button that opens it on YouTube. To watch it inside the page on your own computer, open the folder in VS Code and use the Live Server extension, or run `python -m http.server 8000` in this folder and go to http://localhost:8000.

## Small differences from the live site (on purpose)

- **Café photo strip:** on the live site the third photo is slightly taller than the first two (only the first two have side padding). Here all three are the same size.
