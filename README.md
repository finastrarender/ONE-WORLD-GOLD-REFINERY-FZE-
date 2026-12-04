# One World Gold Refinery FZE — Website

This package has the website in two forms. Use whichever suits how you host.

---

## 1. `ready-to-host/` — upload as it is (no build needed)

Plain HTML, CSS and JavaScript. Upload the **contents** of this folder to any web host:

- **Netlify:** go to app.netlify.com/drop and drag the `ready-to-host` folder onto the page.
- **cPanel / Hostinger / GoDaddy:** upload everything inside `ready-to-host` into `public_html`.
- **Vercel / GitHub Pages / any static host:** publish the folder as a static site.

`index.html` must be at the top level of your site. Keep `images/`, `videos/`, `hero-gold.mp4`
and `hero-gold-poster.jpg` next to it.

React, Lenis and the fonts load from public CDNs, so visitors need an internet connection
(normal for any website).

---

## 2. `one-world-react/` — the React source project (Vite)

Use this to keep editing the site as a React project.

Requirements: Node.js 18 or newer.

```bash
cd one-world-react
npm install       # install React, Lenis and Vite
npm run dev       # local preview at http://localhost:5173
npm run build     # production build in the dist/ folder
```

Upload the contents of `dist/` to your host (same steps as above).
On Vercel or Netlify you can also connect the project from Git:
build command `npm run build`, output folder `dist`.

### Where things are

| What | File |
|---|---|
| Text, FAQ, steps, principles, icons, video file names | `src/data.jsx` |
| Pages | `src/pages/Home.jsx`, `About.jsx`, `Activities.jsx`, `Contact.jsx` |
| Navbar, footer, banners, call-to-action | `src/components/` |
| Page switching + Lenis smooth scroll | `src/App.jsx` |
| All styles (colours, fonts, layout) | `src/styles.css` |
| Images and videos | `public/images/`, `public/videos/`, `public/hero-gold.mp4` |

---

## Before going live

- Replace the placeholders `[Official email]`, `[Contact number]`, `[Registered address]`
  (Footer and Contact page).
- Add the real social links in the footer (LinkedIn, Instagram, X, WhatsApp — currently `#`).
- The enquiry form and footer currently show a thank-you message only; connect the form to
  an email service (e.g. Formspree, EmailJS, or Netlify Forms) so enquiries are delivered.
- Remove the small ✦ watermark from the AI-generated images, or replace them with real photos.
