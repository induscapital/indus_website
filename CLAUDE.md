# Indus Capital website

Website for Indus Capital, Sandip's search fund, live at https://induscapital.de. Anmol and Sandip both work on it, each with their own Claude Code.

**This repo is PUBLIC, and everything pushed goes live within minutes.** Status, decisions, open items and anything internal live in the private repo `Anmol-Chorgasti/indus_notes`. Read its `STATUS.md` first.

## Rules
- Never put confidential or internal details in this repo: no investor terms, PPM details, consent notes, fact-check notes, raw material, personal data, or to-do notes, not even in HTML comments or commit messages. Those go in `indus_notes`.
- Before starting: `git pull` here and in `indus_notes`. After every change: commit with a short plain message, then `git push` straight away, no need to ask. Check the page in a browser first, since a push goes live.
- Commit with your GitHub no-reply email, not a personal one (`git config user.email <id>+<username>@users.noreply.github.com`).
- At the end of a session, update `STATUS.md` in `indus_notes` and push it.
- Sandip decides content and look. Suggest options; don't change agreed decisions without him.

## Tech
- Static site: 10 pages (`index.html`, `about.html`, `criteria.html`, `process.html`, `why-me.html`, `faq.html`, `advisers.html`, `contact.html`, `impressum.html`, `resources.html`) plus `datenschutz.html`, sharing `styles.css`, `google-style.css` and `main.js`. German twins of all pages live in `de/` (same file names, paths prefixed `../`). Header and footer are repeated in every page: change them all together, and make every text change in both languages. No build step.
- Hosting: GitHub Pages from `main` (custom domain in `CNAME`; `_config.yml` keeps the .md files off the site). Contact form: Forminit (see `main.js`).
- Follow the brand kit: colours and fonts are the tokens at the top of `styles.css`; don't add new colours. Preview by opening `index.html` in a browser.
- Images go in `assets/`. Raw material (`raw/`) is never committed.
