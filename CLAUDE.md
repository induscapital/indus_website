# Indus Capital website

Website for Indus Capital, Sandip's search fund, live at https://induscapital.de. Anmol and Sandip both work on it, each with their own Claude Code.

**This repo is PUBLIC, and everything pushed goes live within minutes.** Status, decisions, open items and anything internal live in the private repo `induscapital/indus_notes`. Read its `STATUS.md` first.

## Rules
- Never put confidential or internal details in this repo: no investor terms, PPM details, consent notes, fact-check notes, raw material, personal data, or to-do notes, not even in HTML comments or commit messages. Those go in `indus_notes`.
- Before starting: `git pull` here and in `indus_notes`. After every change: commit with a short plain message, then `git push` straight away, no need to ask. Check the page in a browser first, since a push goes live.
- Commit with your GitHub no-reply email, not a personal one (`git config user.email <id>+<username>@users.noreply.github.com`).
- At the end of a session, update `STATUS.md` in `indus_notes` and push it.
- Sandip decides content and look. Suggest options; don't change agreed decisions without him.

## Tech
- Static site: 9 pages (`index.html`, `about.html`, `why-me.html`, `criteria.html`, `process.html`, `faq.html`, `contact.html`, `impressum.html`, `resources.html`) plus `datenschutz.html`, sharing `styles.css`, `google-style.css` and `main.js`. German twins of all pages live in `de/` (same file names, paths prefixed `../`). Header and footer are repeated in every page: change them all together, and make every text change in both languages.
- Hosting: Cloudflare Pages (project `indus-website`, account on sc@induscapital.de) builds from `main` on every push. `build.sh` copies only the public files (pages, css, js, favicon, `assets/`, `de/`) into `public/`, which is all that goes online; a new top-level file must be added to `build.sh` to be published. Cloudflare shortens URLs (`/faq.html` → `/faq`). Main address https://www.induscapital.de; induscapital.de redirects to it. DNS for induscapital.de is at Cloudflare too. Contact form: Forminit (see `main.js`).
- Follow the brand kit: colours and fonts are the tokens at the top of `styles.css`; don't add new colours. Preview by opening `index.html` in a browser.
- Images go in `assets/`. Raw material (`raw/`) is never committed.
