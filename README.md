# Leul Abiti — Portfolio

Personal portfolio for Leul Abiti, web developer and video editor in Addis Ababa.

Live site: https://leul-cpu.github.io/My-Portifolio/

## Overview

Plain HTML, CSS, and JavaScript with no framework and no build step. Deploys to GitHub Pages via `.github/workflows/static.yml` on pushes to `main`.

- `index.html` — All page content, metadata, structured data, and commented HTML templates for adding software projects, social accounts, and videos.
- `styles.css` — Light palette (`#F7F6F0`, `#B4C2A9`, `#E1E7DA`, `#CC3420`, `#1E261D`, `#4A5A45`), 12-column grid, self-hosted Archivo variable font and subsetted Noto Sans Ethiopic.
- `script.js` — Mobile menu, Selected work preview stage + playhead, and email copy button.
- `download_thumbnails.py` — Fetches TikTok video cover images via TikTok's oEmbed API.

## Adding a new video

1. Open `download_thumbnails.py` and add an entry to the `videos` list with the target filename (for example `edit-thumb-4.jpg`), the full TikTok video URL, and a title.
2. Run the script to download the cover:
   ```sh
   python download_thumbnails.py
   ```
   Existing covers are skipped unless you pass `--force`. Note that TikTok oEmbed only returns covers for public videos.
3. Convert or optimize the downloaded cover to WebP in `assets/` (e.g., `assets/edit-thumb-4.webp`), then copy the commented video template inside `index.html` under the matching account block and update the title, details, link, and image attributes.

## Local preview

Open `index.html` in a browser or serve the folder locally:

```sh
python -m http.server 8080
```

## Contact

- Telegram: [@llEUlllll](https://t.me/llEUlllll)
- Email: leulabiti97@gmail.com
- GitHub: [leul-cpu](https://github.com/leul-cpu)
- Instagram: [@leul_my2](https://instagram.com/leul_my2)
- X: [@leulleo8](https://x.com/leulleo8)
