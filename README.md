# Vizag Travels website

React + Vite + React Router. Plain CSS. Enquiry form uses Formspree.

## Run locally
```
npm install
npm run dev
```
Open the address it prints (usually http://localhost:5173).

## 1. Add your photos (no code changes)
Put photos in `src/assets/images/` with these exact names (.jpg, .jpeg, .png, .webp or .avif):

| File name | Used for | Suggested size |
|---|---|---|
| hero-1, hero-2, hero-3 | The three hero slides | 2400 x 1400, landscape |
| dest-araku, dest-lambasingi, dest-borra, dest-beaches | Destination cards and packages | 1200 x 1500, portrait works best |
| about | About page | 1200 x 1500, portrait |

Missing photos show a labelled placeholder block. Compress photos (under 400 KB each) for a fast site.

## 2. Edit your details and content
Everything editable is in `src/siteConfig.js`: business name, phone, WhatsApp number (digits only, with country code), Instagram link, address, packages, services, reviews and hero text. Packages marked `sample: true` are dummy data. Replace the sample reviews with real ones. Change the About text in `src/pages/About.jsx`.

## 3. Connect the enquiry form (Formspree)
1. Create a free form at formspree.io and copy its form ID (the part after `/f/` in the form URL).
2. Copy `.env.example` to `.env` and set `VITE_FORMSPREE_FORM_ID=yourid`.
3. Restart `npm run dev`.

The form ID is not a secret key. It is safe in the browser, and Formspree's spam filtering and the hidden honeypot field handle bots. Never put a Formspree API key or any secret in this project.

## Deploy
Run `npm run build`; the `dist` folder is the site. On Netlify or Vercel, set `VITE_FORMSPREE_FORM_ID` under Environment Variables before building. `public/_redirects` (Netlify) and `vercel.json` make page links like /packages work after a refresh.

## Later: Spring Boot
Content in `siteConfig.js` can be replaced with API calls without changing the components.
