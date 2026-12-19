# utkalamanisevasangha.org

Bilingual (English / Odia) **frontend-only** website for **Utkala Mani Seva Sangha**, Khallingi, Ganjam, Odisha.

Stack: React 18 + Vite, Tailwind CSS 3, React Router 6, Framer Motion, Lucide icons, Context API for language.
Fonts (Inter and Noto Sans Oriya) are bundled via Fontsource, so no external font requests are needed.

## Quick start

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # production build in /dist
npm run preview    # serve the production build locally
npm run check:i18n # verify English and Odia dictionaries match
```

Requires Node.js 18 or newer.

## Deploy (no code changes needed)

**Vercel:** import the repo, framework preset *Vite*. `vercel.json` already handles SPA routing.
**Netlify:** build command `npm run build`, publish directory `dist`. `netlify.toml` and `public/_redirects` handle SPA routing.

## Where to edit things

| What | File |
|---|---|
| WhatsApp number, email, phone, social links, UPI ID, payee name, QR image, organisation details, impact figures | `src/config/siteConfig.js` |
| All English text | `src/translations/en.js` |
| All Odia text (keep the same structure) | `src/translations/or.js` |
| Campaigns (targets, raised, status, category) | `src/data/campaigns.js` |
| Photographs (one central registry) | `src/data/images.js` |
| Gallery items / events / stories | `src/data/gallery.js`, `events.js`, `stories.js` |
| Logos | `src/assets/logos/logo-english.png`, `logo-odia.png` |
| Colours | `tailwind.config.js` |

After changing either translation file run `npm run check:i18n`.

### Replace placeholders before going live

- `whatsappNumber` is `REPLACE_WITH_OFFICIAL_NUMBER`. Use international format without `+`, e.g. `919090807060`.
- `payment.upiId`, `payment.payeeName` and `payment.qrImage`: add the verified UPI ID and QR. Put the QR image in `src/assets/images/upi-qr.png`, then in `siteConfig.js` add `import upiQr from '../assets/images/upi-qr.png'` and set `qrImage: upiQr`. The red "placeholder" warning disappears automatically once the UPI ID is real and a QR is set.
- Social media URLs: replace the `REPLACE_WITH_...` values.
- `organisation.*`: add registration number, year, legal status and tax status only when verified. Nothing is invented; unset values show "To be updated".
- Replace demonstration campaign amounts, impact figures, stories, events and stock photographs with real ones. They are labelled as demonstration content on the site.
- Have a native Odia speaker proofread `or.js`, and a legal professional review the Privacy Policy and Terms.

### Images

Initial photographs are hotlinked royalty-free Pexels images listed in `src/data/images.js`. If one fails to load, a neutral placeholder is shown. To use your own photos, import them from `src/assets/images/` and use them in `images.js`; nothing else needs to change.

## Frontend-only: what needs a backend later

This project deliberately has no backend. These features are demonstrations only:

- **Payment processing and verification**: the QR and UPI details are placeholders. The site never confirms a payment or issues a tax receipt.
- **Donor records**: the donation form validates in the browser and shows a *demo* reference number. Nothing is sent or stored. No donor data is written to browser storage.
- **Volunteer applications** and **contact messages**: validated and acknowledged in the browser only. Email delivery needs a backend or form service.
- **Campaign management**: campaign data is static. A demo donation only raises a campaign's progress *in memory* so you can see a campaign auto-complete and lose its Donate button; this resets on reload.

Only the chosen language is stored in `localStorage` (`umss-lang`). A session flag (`umss-intro-seen`) prevents the intro loader from repeating.

## Project structure

```
src/
  assets/logos|images|icons   components/{common,home,campaigns,donation,volunteer,programmes,forms}
  pages/                      context/ (Language, Campaign)
  translations/ (en, or)      data/   config/   hooks/   utils/
scripts/check-i18n.mjs
```
# UtkalaMani-Seva-Sangha
