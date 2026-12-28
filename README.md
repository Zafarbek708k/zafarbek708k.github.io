# Zafarbek Karimov — portfolio & developer website

Responsive, English-only portfolio: **https://zafarbek708k.github.io/**.
Static HTML, CSS and JavaScript. No framework, build step, analytics, cookies,
contact-form backend, API keys, or third-party scripts. Assets are served locally.

## Public pages

- `/`: portfolio, 11 projects, experience, skills, education, contact.
- `/Zafarbek-Karimov-CV.pdf`: downloadable two-page English CV.
- `/resume.html`: printable CV source; export on A4 without browser headers/footers.
- `/gridarena.html`: preserved GridArena product landing page.
- `/support.html`: GridArena support.
- `/privacy-policy.html`: current GridArena privacy policy.
- `/app-ads.txt`: AdMob seller declaration. Keep this exact path.

## Edit the portfolio

`index.html` contains a complete English page usable without JavaScript.
`portfolio.css` contains the responsive design and reduced-motion support.
`portfolio-data.js` contains English copy, project descriptions, contributions,
store links, technologies, and optional screenshot paths.
`portfolio.js` adds filters, expandable projects, accessible detail dialogs,
mobile navigation, and email copying. Email and phone actions use native links.

Keep the static content in `index.html` consistent when changing the project data.
For experience or contact changes, update `resume.html` and re-export the PDF too.
Employer projects are team contributions; the qualified 1M+ figure is the combined
reach of contributed products from the owner's CV, not individual app downloads.

## Add real project screenshots

Put optimized images in `assets/portfolio/`. Add a `cover` property to the matching
project in `portfolio-data.js`, for example:

```js
"cover": "assets/portfolio/oddiy-cover.webp"
```

The real screenshot replaces the decorative icon cover when loaded. On failure,
the original cover remains. A 1200 × 800 landscape composition works well. Several
portrait screenshots can be arranged on one canvas. For a no-JavaScript fallback,
add the screenshot to the matching static card in `index.html` too.

Current covers use public app icons where available and initials elsewhere. They
are decorative project identifiers, not fabricated app screenshots. Attribution
and font licensing are documented in `CREDITS.md`.

## Publish

Push reviewed changes to `main` in `Zafarbek708k/zafarbek708k.github.io`.
GitHub Pages publishes from the root `/`; preserve `.nojekyll`.
No Flutter build is involved. Preview using any local static server, then check
mobile layout, project links, dialogs, CV download and preserved app pages.

## Preserve AdMob and app support

Keep `app-ads.txt`, `privacy-policy.html`, `support.html`, and their URLs stable.
The existing `styles.css`, `policy.css`, favicon and game illustrations serve the
GridArena pages and are separate from the portfolio design.

The seller file must remain UTF-8 without a BOM, with this line and a final newline:

```text
google.com, pub-8502761848934138, DIRECT, f08c47fec0942fa0
```

Google Play developer **Website**: `https://zafarbek708k.github.io/`.
Google Play **Privacy policy**: `https://zafarbek708k.github.io/privacy-policy.html`.
These are separate fields. This repository cannot change Play Console settings
or guarantee AdMob approval. The portfolio footer links to all app support pages.

Do not commit identity documents, signing keys, SDK secrets, private employer
files, Flutter application source, or build artifacts to this public website.
