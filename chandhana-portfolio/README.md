# A Chandhana — Portfolio

A cozy, pastel bento-grid portfolio built with **React + Vite + TypeScript + Tailwind CSS**.

---

## 1. What's inside

```
portfolio/
├── index.html
├── package.json
├── vite.config.ts
├── tailwind.config.js
├── src/
│   ├── App.tsx                 # page layout / section order
│   ├── data/portfolio.ts       # ⭐ ALL your content lives here (edit this!)
│   ├── data/accents.ts         # color mapping for cards
│   └── components/             # NameCard, AboutCard, Projects, Skills, etc.
└── public/
    └── assets/
        ├── resume.pdf          # ⭐ put your resume PDF here
        ├── projects/           # ⭐ project screenshots / demo files / PDFs
        └── certs/              # ⭐ certification files
```

You will almost never need to touch component code. To update text, links,
projects, skills, or certifications — edit **`src/data/portfolio.ts`** only.

---

## 2. Run it locally

You'll need [Node.js](https://nodejs.org) version 18 or later installed.

```bash
# 1. Unzip the project and open a terminal inside the "portfolio" folder
cd portfolio

# 2. Install dependencies
npm install

# 3. Start the dev server
npm run dev
```

Open the URL it prints (usually `http://localhost:5173`) in your browser.
The page hot-reloads as you edit files.

---

## 3. Add your content

1. **Resume** — drop your PDF at `public/assets/resume.pdf` (or change the
   path in `src/data/portfolio.ts` → `profile.resumeUrl`).
2. **LinkedIn / GitHub** — update `profile.linkedin` and `profile.github` in
   `src/data/portfolio.ts` with your real profile URLs.
3. **Projects** — each project's `link` currently points to a placeholder
   file in `public/assets/projects/`. Add your screenshots/GIFs/write-ups
   there (or link straight to a GitHub repo URL instead) and update the
   `link` field.
4. **Certifications** — same idea: drop files in `public/assets/certs/` and
   fill in the real `title`, `issuer`, and `link` for each one in the
   `certifications` array.

---

## 4. Deploying to GitHub Pages (step by step)

There are two ways to host on GitHub Pages. Pick **Option A** if you want a
URL exactly like the reference site (`https://<username>.github.io`).
Pick **Option B** if you want it under a project folder
(`https://<username>.github.io/<repo-name>`).

### Option A — Root domain (`username.github.io`)

1. On GitHub, create a **new repository** named **exactly**
   `<your-username>.github.io` (replace with your actual GitHub username).
2. In `vite.config.ts`, keep `base: "/"` (this is already the default —
   no change needed).
3. In your terminal, inside the `portfolio` folder:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio commit"
   git branch -M main
   git remote add origin https://github.com/<your-username>/<your-username>.github.io.git
   git push -u origin main
   ```
4. Install the deploy helper (already listed in `package.json`, just run):
   ```bash
   npm install
   npm run deploy
   ```
   This builds the site and pushes the `dist/` folder to a `gh-pages`
   branch automatically.
5. On GitHub, go to your repo → **Settings → Pages**.
   - Under **Source**, select branch `gh-pages` and folder `/ (root)`.
   - Click **Save**.
6. Wait 1–2 minutes, then visit `https://<your-username>.github.io` — your
   portfolio is live! 🎉

### Option B — Project page (`username.github.io/repo-name`)

1. Create a new repository on GitHub with any name, e.g. `my-portfolio`.
2. Open `vite.config.ts` and change:
   ```ts
   base: "/",
   ```
   to:
   ```ts
   base: "/my-portfolio/",
   ```
   (use your actual repo name, with slashes on both sides).
3. Push your code:
   ```bash
   git init
   git add .
   git commit -m "Initial portfolio commit"
   git branch -M main
   git remote add origin https://github.com/<your-username>/my-portfolio.git
   git push -u origin main
   ```
4. Deploy:
   ```bash
   npm install
   npm run deploy
   ```
5. On GitHub → **Settings → Pages** → set Source to branch `gh-pages`,
   folder `/ (root)` → **Save**.
6. Visit `https://<your-username>.github.io/my-portfolio` — live! 🎉

### Updating the site later

Whenever you make changes:

```bash
git add .
git commit -m "Update portfolio"
git push
npm run deploy
```

The `npm run deploy` step is what actually re-publishes the live site — the
`git push` just keeps your source code backed up on GitHub.

---

## 5. Customizing the look

- **Colors**: edit the pastel palette in `tailwind.config.js` under
  `theme.extend.colors` (lavender, peach, mint, blush, butter, violet, coral).
- **Fonts**: `Fraunces` (display/headings) and `Plus Jakarta Sans` (body) are
  loaded via Google Fonts in `index.html` — swap the `<link>` there and the
  `fontFamily` values in `tailwind.config.js` to change them.
- **Section order**: rearrange the components inside `src/App.tsx`.

---

Good luck with the job search — you've got this. 💪
