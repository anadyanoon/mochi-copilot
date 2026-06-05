# mochi app — setup & install

## What you have

- **`index.html`** — the entire app baked into one file (135 KB). Works standalone.
- **`manifest.webmanifest`** — tells your phone/desktop this is an installable app.
- **`sw.js`** — keeps the app working offline.
- **`assets/`** — the mochi app icons.

## Install it (3 ways)

### 1. **On your phone** (easiest)
- **iPhone/iPad (Safari):** open `index.html` → tap **Share** → **Add to Home Screen**.
- **Android (Chrome):** open `index.html` → tap **⋮** (menu) → **Install app** / **Add to Home screen**.
- **Result:** app installs instantly, appears on your home screen with the mochi icon.

### 2. **On your desktop**
- **Chrome/Edge:** open `index.html` → click the **install icon** in the address bar (or menu → **Install app**).
- **Result:** standalone app window, can pin to taskbar.

### 3. **Host it online** (GitHub Pages, Vercel, Netlify, etc.)
Just upload these files to any static host. Done — your own URL, installable from there.

## Quick start (local)

**Double-click `index.html`** and it opens in your browser. Ready to go — no server needed.

## First run

Opens with a 2-step onboarding:
1. Paste your Anthropic or OpenAI API key in **Studio** (bottom-right).
2. Hit **Test connection** to verify.
3. Set your **Brand voice** (or skip, use the defaults).

Then you're ready — all 8 screens work: Write, Ideate, Campaign, Products, Insights, Library, Studio.

## Create button (fixed)

The **Create** button now sits at the top of the left sidebar on desktop, and floats above the bottom bar on mobile. Click it anytime to pick what to make.

## Notes

- Your data and API key live **only in your browser** (localStorage). Nothing sent to mochi servers — there isn't one.
- The app works offline for reading; AI calls need internet.
- All your saves (brand, catalog, library) can be exported/imported as JSON from Studio → Your data.

---

Enjoy. 🍡
