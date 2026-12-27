# TEEZROX CORPORATION — Website

A responsive static website for TEEZROX Corporation, positioned as a technology and digital solutions company spanning custom software, data analytics and digital experiences. Built with HTML, CSS and vanilla JavaScript for direct GitHub Pages publishing.

## Files
- `index.html` — website content and page structure
- `styles.css` — responsive styling, layout and animations
- `script.js` — navigation, scroll reveals and contact form interaction
- `assets/teezrox-logo.webp` — cropped from the supplied official logo image
- `assets/teezrox-mark.png` — favicon mark cropped from the supplied logo

## Publish with GitHub Pages
1. Download and extract this ZIP.
2. Open your GitHub repository.
3. Upload **the contents of this folder** (not the outer ZIP and not an extra nested folder) to the repository's root.
4. Commit the files to the `main` branch.
5. Open **Settings → Pages**.
6. Under **Build and deployment**, choose **Deploy from a branch**.
7. Select **main** and **/(root)**, then Save.
8. Wait for GitHub Pages to finish deploying. Open the URL shown in Settings → Pages.

The homepage file must be named exactly `index.html` and sit at the published root.

## Before publishing
- Open `script.js` and set `CONTACT_EMAIL` to the real business email address. Until then, the form validates the fields and explains that the recipient address needs configuration; it does not send anything.
- Add the official Instagram URL if/when you want a social link shown. No social handle or phone number was supplied, so none has been invented.
- Portfolio cards distinguish prototypes, concepts and project previews. Add live links only when a project is publicly available and approved to showcase.
- The Google Fonts import uses an online font service. The site still falls back to system sans-serif fonts if it is unavailable.

## Contact form behaviour
The form uses a `mailto:` draft after `CONTACT_EMAIL` is configured. It does not have a backend, does not store submissions and cannot guarantee delivery. For reliable enquiries later, connect a form service or a server-side endpoint.

## Updating content
Edit the text directly in `index.html`. Services are individual `.service-card` blocks; portfolio items are `.work-card` blocks. Keep image assets in `assets/` and use relative paths so GitHub Pages can serve them.

## Brand positioning
The website reflects the supplied Instagram identity: deep black and dark violet, the TEEZROX logo, and the three brand pillars — **Innovate Boldly**, **Analyse Deeply**, and **Build for the Future**. The core positioning is software solutions, business data analysis and digital solutions; website development is presented as one capability rather than the company’s entire focus.
