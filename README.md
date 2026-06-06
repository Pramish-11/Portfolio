# Pramish Neupane — QA Engineer Portfolio

Built with **React + Vite**. Ready for local dev and Vercel deployment.

## Getting Started

```bash
# Install dependencies
npm install

# Run locally
npm run dev
```

Open http://localhost:5173 in your browser.

## Build for Production

```bash
npm run build
```

## Deploy to Vercel

### Option 1 — Vercel CLI
```bash
npm install -g vercel
vercel
```

### Option 2 — Vercel Dashboard
1. Push this project to GitHub
2. Go to https://vercel.com → New Project
3. Import your GitHub repo
4. Vercel auto-detects Vite — just click **Deploy**

## Environment Variables

Copy `.env.example` to `.env.local` for local dev.
Add the same keys in Vercel: **Project → Settings → Environment Variables**.

## Project Structure

```
src/
  components/
    Navbar.jsx
    Hero.jsx
    Skills.jsx
    Projects.jsx
    Education.jsx
    Certifications.jsx
    Contact.jsx
    Footer.jsx
    SectionHeader.jsx
    useReveal.js      ← scroll animation hook
  data/
    portfolio.js      ← all your content lives here
  App.jsx
  main.jsx
  index.css
```

## Customization

All personal data is in **`src/data/portfolio.js`** — edit that file to update your info, skills, projects, etc.
