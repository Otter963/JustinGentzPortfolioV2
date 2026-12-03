# Justin Gentz — Portfolio (GitHub Pages ready)

Dark-arcade game dev portfolio. Plain HTML / CSS / JavaScript — no build step, no frameworks.

## Put it on GitHub Pages

1. In GitHub Desktop: **File → New repository** → name it `JustinGentzPortfolioV2` → **Create repository**.
2. Copy `index.html`, `css/`, `js/`, `assets/` (and this README) into that new folder.
3. Write a commit summary (e.g. "First upload") → **Commit to main** → **Publish repository** (top bar).
4. On github.com → your repo → **Settings → Pages** → Source: *Deploy from a branch*, Branch `main`, Folder `/ (root)` → **Save**.
5. Your site is live in a minute or two at `https://otter963.github.io/JustinGentzPortfolioV2/`.

## Where do I edit things?

| I want to change...                    | Open...                              |
| -------------------------------------- | ------------------------------------ |
| Name, bio, email, stats, skills        | `js/data.js` → `SITE`                |
| Games (titles, descriptions, itch links, screenshots) | `js/data.js` → `PROJECTS` |
| Art pieces                             | `js/data.js` → `ARTWORK`             |
| Timeline / achievements                | `js/data.js` → `TIMELINE` / `ACHIEVEMENTS` |
| Devlog / patch notes feed              | `js/data.js` → `DEVLOG`              |
| Contact links (itch, GitHub, ArtStation, Twitter) | `js/data.js` → `SOCIALS` |
| Colours, spacing, animations           | `css/style.css` (tokens at the top)  |
| Page structure / sections              | `index.html`                         |

## Adding images

Drop your file into `assets/img/` (game screenshots) or `assets/art/` (artwork), then point to it in `js/data.js`, e.g. `thumb: "assets/img/myscreenshot.png"`. Relative paths (no leading `/`) are important for GitHub Pages project sites.
