# A Little Universe Made for You ❤️

A romantic, interactive, mobile-first web experience built with React, Vite, Tailwind CSS, Framer Motion, and Lucide icons.

---

## 1. Personalize Everything in One File

Open **`src/config/loveConfig.js`** to customize:

- **Her name & your name** (`girlfriendName`, `yourName`)
- **Your anniversary / special date** (`anniversaryDate`) for the live relationship counter
- **Welcome screen** (`welcome`)
- **Romantic introduction messages** (`intro`)
- **Our Memories Polaroid gallery** (`memories`)
  - Place your real photos inside `public/memories/` (e.g., `public/memories/photo-1.jpg`)
  - Update each memory's `image` path to `'/memories/photo-1.jpg'`
  - Set `isSamplePlaceholder: false` to hide the `"Sample Photo"` tag
  - Customize `caption`, `date`, `location`, and the hidden back-of-card `note`
- **Love letter** (`loveLetter`)
- **5-question Love Quiz** (`quiz`)
- **Reasons Why I Love You** (`reasons`)
- **Final Surprise & Interactive Question** (`finalSurprise`)
- **Background Music** (`music`)
  - Put an `.mp3` / `.m4a` file in `public/music/our-song.mp3` and set `audioUrl: '/music/our-song.mp3'`
  - Or leave `audioUrl: ''` to use the built-in gentle romantic music-box melody

---

## 2. Run Locally

```bash
npm install
npm run dev
```

---

## 3. Publish & Get One Shareable Public URL

### Option A: Vercel (Fastest — ~2 minutes)
1. Push this folder to a GitHub repository (or install Vercel CLI: `npm i -g vercel`).
2. Go to [vercel.com](https://vercel.com) → **Add New Project** → import your repository.
3. Framework Preset is auto-detected as **Vite** (`npm run build`, output `dist`).
4. Click **Deploy**. Vercel gives you a single public URL (e.g., `https://little-universe-for-you.vercel.app`) to text to her!

### Option B: Netlify (Drag-and-Drop or Git)
1. Run `npm run build` locally to generate the `dist/` folder.
2. Go to [app.netlify.com/drop](https://app.netlify.com/drop) and drag the `dist/` folder directly onto the page — OR connect your GitHub repo on Netlify (`npm run build`, publish directory `dist`).
3. Netlify immediately gives you a shareable HTTPS link!
# Surprise_link_Random-
