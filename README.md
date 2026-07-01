# MatchPoint — Job Portal

A student-company matching portal built with React + Tailwind CSS.

## Setup

1. Unzip this project and open a terminal inside the `job-portal` folder.
2. Install dependencies:
   ```
   npm install
   ```
3. Start the dev server:
   ```
   npm start
   ```
4. Open http://localhost:3000 in your browser.

## What's inside

- `src/App.jsx` — the entire app (navbar, home page, student page, company page, contact page, match modal)
- `src/index.js` — React entry point
- `src/index.css` — Tailwind directives
- `tailwind.config.js` / `postcss.config.js` — Tailwind setup

## Notes

- Icons are powered by `lucide-react` (already listed in `package.json`).
- All data (students/companies) is held in React state and seeded with sample
  records — there's no backend, so it resets on page refresh. Hook it up to
  an API by replacing the `useState` calls in `App.jsx` with your own data
  fetching if you need persistence.
