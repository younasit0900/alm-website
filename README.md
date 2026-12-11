# ALM — Car seat upholstery website

Static website for ALM (ا ل م) car seat upholstery, Riyadh.
Arabic by default, with an English switch in the top menu.

## Pages

| File | Page |
|---|---|
| `index.html` | Home: services, why us, our work, steps, Sanaiyah Musa banner |
| `about.html` | About us, mission, vision, values, who we work with |
| `production.html` | Sanaiyah Musa production site and warehouse (coming soon) |
| `contact.html` | Phone, WhatsApp, address, contact form (opens WhatsApp), map at the bottom |

## Add your own photos

Put JPG photos in these folders with exactly these names. They appear automatically;
until then a styled placeholder is shown.

- `images/gallery/work-1.jpg` to `work-6.jpg` (Home page, "Our work")
- `images/production/production-1.jpg` to `production-3.jpg` (Production page)

Landscape photos (4:3) look best. Keep each under about 500 KB for fast loading.

## Publish free on GitHub Pages

1. Create a new public repository on GitHub, for example `alm-website`.
2. Upload **all files and folders** from this folder (keep the same structure).
3. In the repository: **Settings → Pages → Source: Deploy from a branch → Branch: main / (root) → Save**.
4. After 1–2 minutes the site is live at `https://<your-username>.github.io/alm-website/`.

## Please check before going live

- The contact form sends to WhatsApp number **+966 56 701 5017**. If your WhatsApp Business uses a different number, change it in `js/main.js` (search for `966567015017`).
- The spelling of **Sanaiyah Musa / صناعية موسى** on the production page.
- The map pin on the contact page uses the address "Zaid Ibn Harithah St, Al Sina'iyah, Riyadh". The "Get directions" button opens your exact Google Maps link.

## Credits

- Fonts: Cairo and Lalezar (SIL Open Font License, files in `vendor/fonts`).
- Icons: Font Awesome Free (license in `vendor/fontawesome`).
- Everything is self-hosted, so the site works without outside font or icon services.
