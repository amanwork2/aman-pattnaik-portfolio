# Aman Pattnaik — Building trust into finance

Aman Pattnaik's personal portfolio site, live at **https://aman-pattnaik-portfolio-g55p.vercel.app**

It showcases three products:

- **ACO** (Aman's Compliance Office), the featured project
- **PITstop**, an India insider-trading copilot
- **Bharosa**, a UPI fraud-safety layer

It's a plain static site: HTML, CSS and JavaScript. There's no framework, no `npm install` and no build step, so it deploys to Vercel as-is.

---

## What's in this folder

```
aman-pattnaik-portfolio/
├── index.html            Landing page: network hero, projects, About, Contact
├── project.html          Project detail page (project.html?p=aco|pitstop|bharosa)
├── css/site.css          All styles
├── js/projects.js        Project names, one-liners, descriptions, stats, icons and live links
├── assets/               Project icons, IIM Lucknow logo, Aman's photo
├── favicon.svg / favicon.ico / apple-touch-icon.png   Browser and phone icons (ACO mark)
├── og-image.png          Preview image shown when the link is shared (1200×630)
├── vercel.json           Caching and security headers
└── .gitignore
```

---

## What's new in this version (v6)

- **Hero labels:** the middle icon reads *Aman's Compliance Office*, and each icon has a one-liner:
  - Aman's Compliance Office: *All your compliance, one platform.*
  - PITstop: *Insider-trading checks before you trade.*
  - Bharosa: *Safer UPI payments, every time.*
- **Continuous scroll:** the hero shrinks exactly as fast as you scroll and fades into the projects. There are no divider lines between sections.
- **Soft top bar:** once the hero has shrunk into the bar, the bar fades into the page instead of ending in a hard edge.
- **The bar works as a guide:** the icon and name of the project on screen light up (PITstop and Bharosa light up together because they sit side by side).
- **Section line:** a thin line on the left fills in as you scroll, with clickable dots for Projects, About and Contact. It's hidden on screens narrower than 1100px.
- **Magnetic buttons:** *Get in touch*, the menu links, and the Email/LinkedIn buttons drift slightly toward the cursor. This is mouse only, and it's off when the visitor has turned on *reduce motion*.
- **Smoother scrolling:** the network animation does less work once it's in the bar.

---

## Update the live site (local repository + GitHub Desktop)

1. Unzip the new version.
2. Copy everything **inside** the `aman-pattnaik-portfolio` folder into your local repository folder, and choose **Replace** when asked.
3. In GitHub Desktop, check the changed files, write a short summary (for example, "v6: hero labels, continuous scroll"), then click **Commit to main** and **Push origin**.
4. Vercel redeploys on its own in about a minute. Open the site and press **Ctrl + Shift + R** (Mac: **Cmd + Shift + R**) once.

Terminal alternative, from inside the repository folder:

```bash
git add .
git commit -m "v6: hero labels, continuous scroll"
git push
```

### Important: bump the version when you change CSS or JS

`index.html` and `project.html` load the styles and script as `css/site.css?v=6` and `js/projects.js?v=6`. Whenever you edit `site.css` or `projects.js`, change `v=6` to `v=7` (and so on) in **both** HTML files. Otherwise some visitors may keep an old copy of the styles and see a broken layout.

---

## Editing content

- **Project text** (names, one-liners, descriptions, stats, tags, links) is in `js/projects.js`. The hero one-liner for each project is its `tag` field.
- **About and Contact text** is in `index.html`, in the sections with `id="about"` and `id="contact"`.

## Still to replace (optional)

| What | Where |
|---|---|
| Bharosa source note | `js/projects.js`: the note under the Bharosa visual still says *"to be replaced with the official Sansad link."* |
| ACO product screenshot | `js/projects.js`: the ACO project page visual shows `[ADD A PRODUCT SCREENSHOT]` |

---

## First-time deploy (for reference)

1. Create a GitHub repository and put the **contents** of this folder at its root (`index.html` at the top level).
2. On **vercel.com**, go to **Add New… → Project**, import the repository, set **Framework Preset: Other**, and leave the build settings empty.
3. Click **Deploy**.

## Checks after each deploy

- `/`: the landing page. Scroll from the top to Contact and watch the bar, the section line and the hero.
- `/project.html?p=aco`, `?p=pitstop`, `?p=bharosa`: the detail pages.
- Link preview: paste the site URL into linkedin.com/post-inspector.

---

## Notes

- **Fonts:** Fraunces (headings) and Instrument Sans (text) load from Google Fonts.
- **Performance:** on low-power devices, or when *reduce motion* is on, the site shows a lighter, static hero.
- **Live product links:**
  - ACO: https://t-aman-s-compliance-office-v2.vercel.app/kyo
  - PITstop: https://pitstop-woad.vercel.app/home
  - Bharosa: https://paytm-bharosa.vercel.app
- **Icon credits:** the PITstop and Bharosa icons use artwork adapted from Microsoft's Fluent Emoji (MIT licence).
