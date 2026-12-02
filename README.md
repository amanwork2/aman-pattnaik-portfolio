# Aman Pattnaik — Building trust into finance

Aman Pattnaik's personal portfolio site. It showcases three products:

- **ACO** (Aman's Compliance Office), the featured project
- **PITstop**, an India insider-trading copilot
- **Bharosa**, a UPI fraud-safety layer

It's a plain static site: HTML, CSS and JavaScript. There's no framework, no `npm install` and no build step, so it deploys to Vercel as-is.

---

## What's in this folder

```
aman-pattnaik-portfolio/
├── index.html            Landing page: neural-network hero, projects, About (from the resume), Contact
├── project.html          Project detail page (opened as project.html?p=aco|pitstop|bharosa)
├── css/site.css          All styles
├── js/projects.js        Project names, descriptions, stats, icons and live links
├── assets/
│   ├── aco.svg, aco-mark.svg
│   ├── pitstop.svg       PITstop icon
│   ├── bharosa.svg       Bharosa icon
│   ├── iiml.png          IIM Lucknow logo (About → Education)
│   └── aman-240.jpg, aman-800.jpg   Aman's photo
├── favicon.svg / favicon.ico / apple-touch-icon.png   Browser and phone icons (ACO mark)
├── og-image.png          Preview image shown when the link is shared (1200×630)
├── vercel.json           Caching and security headers
└── .gitignore
```

---

## Already filled in

- Live links for all three products: ACO, PITstop (https://pitstop-woad.vercel.app/home) and Bharosa
- The About section (experience, skills, certifications, education), written from Aman's resume
- Contact: amanpattnaik123s@gmail.com and https://www.linkedin.com/in/aman-pattnaik/

## Still to replace (optional)

| What | File and location |
|---|---|
| ACO product screenshot | `js/projects.js`: the ACO visual on its project page shows `[ADD A PRODUCT SCREENSHOT]` |
| Bharosa source note | `js/projects.js`: the note under the Bharosa visual says *"to be replaced with the official Sansad link."* |

All project text (descriptions, stats, tags, links) lives in **`js/projects.js`**. The About and Contact text is in **`index.html`**, in the sections with `id="about"` and `id="contact"`.

---

## Deploy to Vercel

### Option A: through GitHub (recommended, auto-redeploys on every change)

1. Create a new GitHub repository, for example `aman-pattnaik-portfolio`.
2. Upload the **contents** of this folder to the repository root, so that `index.html` sits at the top level and not inside a subfolder.
3. Go to **vercel.com → Add New… → Project** and import the repository.
4. Use these settings:
   - **Framework Preset:** `Other`
   - **Root Directory:** `./`
   - **Build Command:** leave empty
   - **Output Directory:** leave empty (or `.`)
   - **Install Command:** leave empty
5. Click **Deploy**. The site will be live at `https://<project-name>.vercel.app`.

Every later push to the repository redeploys the site automatically.

### Option B: Vercel CLI (no GitHub)

```bash
npm i -g vercel        # one-time install
cd aman-pattnaik-portfolio
vercel                 # first run: log in, accept the defaults, it detects a static site
vercel --prod          # publish to the production URL
```

---

## After the first deploy

1. **Make the link preview work everywhere.** LinkedIn and WhatsApp need a full URL for the preview image. In `index.html`, change
   ```html
   <meta property="og:image" content="/og-image.png">
   ```
   to
   ```html
   <meta property="og:image" content="https://YOUR-DOMAIN/og-image.png">
   ```
   Then redeploy. You can check the result with LinkedIn's Post Inspector (linkedin.com/post-inspector).
2. **Custom domain (optional).** Go to Vercel → Project → **Settings → Domains** and add a domain such as `amanpattnaik.com`. Vercel shows the DNS records to set at your registrar.
3. **Check the pages:**
   - `/`: the landing page
   - `/project.html?p=aco`, `?p=pitstop` and `?p=bharosa`: the detail pages
   - the hero icons open each live product in a new tab

---

## Notes

- **Fonts:** Fraunces (headings) and Instrument Sans (text and labels) load from Google Fonts, so no font files are bundled.
- **Performance.** The neural-network animation runs on a canvas. On low-power devices, or when the visitor has turned on *reduce motion*, the site automatically shows a lighter static version.
- **Live product links:**
  - ACO: https://t-aman-s-compliance-office-v2.vercel.app/kyo
  - PITstop: https://pitstop-woad.vercel.app/home
  - Bharosa: https://paytm-bharosa.vercel.app
- **Icon credits.** The PITstop and Bharosa icons use artwork adapted from Microsoft's Fluent Emoji, which is under the MIT licence and free for personal and commercial use.
