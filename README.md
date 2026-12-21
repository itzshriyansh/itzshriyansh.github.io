# Shriyansh Singh | Portfolio

A dotted, Gen-Z-flavoured developer portfolio for **Shriyansh Singh**, Software Engineer II at Philips India Limited (HL7, FHIR, Rhapsody, EMR workflows).

The home page draws a **66,000-dot portrait** in WebGL that looks at your cursor. The other pages share the same dotted design language: pointer-lit dot grids, draggable stickers, scrolling tape and a prompt-driven chat guide.

It is a **100% static site**. No build step, no framework, no server code, no API keys.

---

## Pages

| Page | File | What it has |
|---|---|---|
| Home | `index.html` | 66,000-dot WebGL portrait, loader ring, cursor light, full-screen menu |
| About | `about.html` | Story, journey timeline (school to Philips), Hire Snapshot |
| Experience | `experience.html` | Live full-time work counter since 11 May 2023, role timeline |
| Projects | `projects.html` | Filterable case-study cards, spotlight project |
| Skills | `skills.html` | Skill orbit, categories, tech-stack explorer |
| Certifications | `certifications.html` | Certificates, awards, Spoken English link |
| AI | `assistant.html` | Prompt playground, prompt coach, example prompts |
| Resume | `resume.html` | Preview, download, print |
| Contact | `contact.html` | Validated form, LinkedIn card and QR code |
| 404 | `404.html` | Friendly not-found page |

**Ask Shri** (ShriBot) floats on every inner page. It is a local, rule-based guide: it answers from the content in `script.js` and never sends what you type anywhere. It can also fill and send the contact form for you.

---

## File structure

```
Portfolio/
├── index.html  about.html  experience.html  projects.html
├── skills.html  certifications.html  assistant.html
├── resume.html  contact.html  404.html
│
├── guard.js              Security layer, loaded first on every page
├── home.js               Home page: builds the dot portrait (three.js)
├── home-ui.js            Home page: menu, sound, tagline, clock, offline
├── home.css              Home page styles
├── script.js             Inner pages: behaviour, Ask Shri, chat knowledge
├── dots.js / dots.css    Dotted theme layer for the inner pages
├── styles.css            Base styles for the inner pages
├── email_script.js       Contact form (Formspree)
├── portfolio-source.js   Single source of truth: contact info, links, endpoint
├── sw.js                 Service worker (offline support)
├── manifest.webmanifest  Installable web app info
│
├── Images/               Photos, certificates, LinkedIn card, resume PDF
│   ├── portrait-photo.jpg   Source photo for the dot portrait
│   ├── portrait-map.png     Baked depth / tone / glasses map for the portrait
│   └── ShriyanshResume_2026.pdf
│
├── vendor/               Self-hosted libraries (nothing loads from a CDN)
│   ├── three.module.min.js   three.js 0.170.0
│   ├── gsap.min.js, ScrollTrigger.min.js   GSAP 3.12.5
│   ├── fonts/                Geist, Geist Mono, Instrument Serif
│   └── fontawesome/          Font Awesome 6.4.0 (css + woff2 only)
│
├── robots.txt  sitemap.xml  .nojekyll  .gitignore
├── README.md
│
└── Unwanted/             NOT part of the website (git-ignored). See below
```

### `Unwanted/` folder
Everything that is **not needed to run the website** lives here, so the public site stays clean:

- `local-dev/` is a tiny Node.js preview server and Windows launchers. Double-click `Unwanted/local-dev/Launch Portfolio.bat` to preview at `http://127.0.0.1:5500`.
- `TextFile.txt` is old private notes (outdated phone and email).
- `Onload.gif` is an unused 3 MB image.

`Unwanted/` is in `.gitignore`, so it is never published. Don't delete the file; it is your local toolbox.

---

## Run it locally

Pick one:

```bash
# Option 1: the included preview server (Node.js)
node Unwanted/local-dev/local-portfolio-server.js     # then open http://127.0.0.1:5500

# Option 2: any static server
python -m http.server 5500                            # then open http://127.0.0.1:5500
```

Use a server rather than double-clicking `index.html`: the 3D portrait and the service worker need `http://`.

---

## Deploy to GitHub Pages

1. Create a repository (use `itzshriyansh.github.io` for the cleanest URL).
2. Upload everything **except** `Unwanted/` (git does this for you via `.gitignore`).
3. Go to **Settings, Pages**, choose branch `main` and folder `/ (root)`.
4. Wait a minute. Your site is at `https://itzshriyansh.github.io/`.

```bash
git add .
git commit -m "Publish portfolio"
git push origin main
```

After you know your final address, update the `<loc>` lines in `sitemap.xml` and the `Sitemap:` line in `robots.txt`.

---

## Customise

- **Contact details, links, form endpoint:** edit `portfolio-source.js` once. The pages read it.
- **Ask Shri answers and timeline:** `script.js` (`chatAgent`, `journey`).
- **Work counter start date:** `data-since` on the counter in `experience.html`.
- **Colours:** CSS variables at the top of `dots.css` and `home.css`.
- **New portrait:** replace `Images/portrait-photo.jpg` and rebuild `Images/portrait-map.png` (it stores depth, tone and the glasses mask in its R, G and B channels). Update the byte sizes in `EXPECTED_BYTES` at the top of `home.js` so the loader percentage stays accurate.
- **Resume:** replace `Images/ShriyanshResume_2026.pdf` (keep the filename, or update `portfolio-source.js`).
- **Contact form:** it posts to a [Formspree](https://formspree.io) endpoint set in `portfolio-source.js`.

---

## Safety and reliability (what is built in)

**Security**
- A strict **Content Security Policy** on every page: scripts, styles, fonts and images load only from this site. The only outside connections allowed are Formspree (the form) and the public GitHub API.
- **No third-party scripts, fonts or CDNs.** Everything is in `vendor/`.
- `guard.js` prevents the site being embedded in another site's frame (clickjacking), only trusts known `localStorage` values, and strips control characters from anything sent.
- All text from users or external APIs is inserted as text or HTML-escaped. There is no `eval`.
- Contact form: honeypot field, minimum fill time, 45-second cooldown, length limits, and a no-JavaScript fallback that posts straight to Formspree.
- **No secrets in the repo.** The old Spotify integration and its client secret were removed.
- Links to other sites use `rel="noreferrer"` or `rel="noopener noreferrer"`.

**Reliability**
- If WebGL or the portrait files fail, the home page falls back to the photo and stays fully usable.
- The service worker caches the whole site for **offline use**, and one missing file can never block installation.
- If JavaScript is off or breaks, content is never left hidden.
- The loader has a 30-second timeout, and WebGL context loss is handled.

**Limits to know about:** GitHub Pages cannot set HTTP security headers, so the CSP is delivered via `<meta>` (which cannot enforce `frame-ancestors`). `guard.js` covers framing in software. A static site cannot fully stop copying of its own source; there is nothing secret in it by design.

---

## Browser support

Current Chrome, Edge, Firefox and Safari. The 3D portrait needs WebGL; without it the photo fallback is shown.

## Credits

Built with [three.js](https://threejs.org), [GSAP](https://gsap.com), [Font Awesome Free](https://fontawesome.com), and the Geist and Instrument Serif typefaces. Hosting: GitHub Pages. Contact form: Formspree.

&copy; 2026 Shriyansh Singh. All rights reserved. The portrait photos, resume and certificates are personal content and are not licensed for reuse.
