# Minimalist Academic Homepage (`github.io`)

A clean, single-column academic personal homepage built with pure HTML, CSS, and vanilla JavaScript — zero dependencies, zero build step, and ready to publish directly to GitHub Pages.

## Directory Structure

```text
.
├── index.html          # Page layout & metadata
├── css/
│   └── style.css       # Minimalist academic theme (light/dark + print CV styles)
├── js/
│   ├── data.js         # Centralized content config (edit ONLY this file!)
│   └── main.js         # Lightweight DOM renderer & interactions
├── assets/
│   └── avatar.svg      # Replace with your own photo (e.g., avatar.jpg) & add cv.pdf
└── README.md
```

## Quick Customization (快速自定义)

1. **Edit your personal information**: Open `js/data.js` and update:
   - `profile`: name, title, affiliation, bio paragraphs, research interests, email, and social links.
   - `news`: chronological updates (`initialVisible` controls how many show before "Show all").
   - `publications`: papers with `selected: true/false`, optional `award` (e.g., `Oral`, `Spotlight`), optional `thumbnail`, `abstract`, and `bibtex` (your own name in `selfName` is highlighted automatically).
   - `projects`, `education`, `experience`, `service`, `honors`.
2. **Replace your photo & CV**:
   - Put your portrait photo in `assets/avatar.jpg` and set `avatar: "assets/avatar.jpg"` in `js/data.js`.
   - Put your PDF resume in `assets/cv.pdf`.
3. **Preview locally**:
   - Simply double-click `index.html` to open it in your browser (no local server required).

## Deploy to GitHub Pages (部署到 `JJho1314.github.io`)

1. Create a public GitHub repository named **`JJho1314.github.io`**.
2. Push all files from this folder to the `main` branch:

```bash
git init
git add .
git commit -m "Initial academic homepage"
git branch -M main
git remote add origin https://github.com/JJho1314/JJho1314.github.io.git
git push -u origin main
```

3. On GitHub, go to **Settings → Pages**, make sure **Source** is set to **Deploy from a branch** (`main` / `/ (root)`).
4. Within 1–2 minutes, your site will be live at `https://JJho1314.github.io/`.
