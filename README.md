# J-Techtronic Solutions Company Ltd. — Website & Admin Panel

Multipage company website built with clean **HTML, CSS, and JavaScript** featuring:
- High-contrast **VX-inspired** layout blended with J-Techtronic's **orange-gold, jet-black, and electric blue** brand accents
- Animated circuit-particle hero canvas, floating emblem, marquee strip, scroll reveals, and rolling KPI counters
- **Interactive Solutions Catalog** (`services.html`) with live search, category filter pills, sorting, **USD/KES currency toggle**, detail modals, and a slide-out **Quote Cart drawer**
- **Built-in Admin Panel** (`admin.html`, default demo passcode: `jtech2026`) to edit Company Info, Hero text, Stats, Services, Catalog, Projects, Pricing Plans, Team Members, Testimonials, and view Contact Inquiries

## Folder Structure
- `index.html` — Home page
- `about.html` — About, Vision & Mission, Work Process, Offices & Team
- `services.html` — Services & Interactive Filterable Catalog
- `projects.html` — Portfolio / Case Studies
- `pricing.html` — Pricing Plans (USD/KES switcher) & FAQ
- `contact.html` — Contact & Quote Request form (saves to Admin Inquiries)
- `admin.html` — Content Management Admin Panel
- `data/site-data.json` — Default editable data schema
- `assets/css/` & `assets/js/` — Styles, store, animations, and admin logic

## How to Edit & Publish Changes on Netlify or Vercel
1. Open `admin.html` in your browser and unlock with `jtech2026` (you can change this passcode under **Company & Hero**).
2. Edit any section—changes appear instantly in your browser via `localStorage`.
3. To make edits visible to **all visitors globally** on Netlify or Vercel:
   - Go to **Admin Panel → Publish / Export**
   - Click **Download `site-data.json`**
   - Replace `data/site-data.json` (and copy updated defaults into `assets/js/store.js` if hosting purely statically) and redeploy!

## Deploying Free
- **Netlify:** Drag and drop this entire `J-Tech Site` folder onto [app.netlify.com/drop](https://app.netlify.com/drop) — instant live URL with SSL.
- **Vercel:** Push this folder to GitHub and import it on [vercel.com](https://vercel.com) with Framework Preset set to **Other**.
