# Holo Glass build report (2026-12-27)

Branch: redesign/holo-glass. Stack: Vite + React 19 + motion (import from "motion/react"). base "/Portfolio/".

## Built
- Hero, About, Work (6 featured cards: Vitech Solar CRM, Vitech Solar website, Primo Trading Club, PawCare Pro, JERSA ERP, Infinite Beauty), More client work (10 cards), Stack, Log, Engagements, Contact. All previous sections kept and restyled in the Holo Glass look.
- Vitech Solar CRM is an inline SVG mock with placeholder names and numbers. The real CRM screenshot was NOT copied or used.
- Vitech website and Primo use the supplied screenshots (public/assets/vitech, public/assets/primo). Primo shows 2 extra screenshots under its card.
- Motion only offsets position (no opacity change), so content is visible if JS or animation fails. prefers-reduced-motion disables Rise animations and CSS animations.
- Existing ./assets is untouched and served by a small Vite plugin (dev) and copied to dist/assets (build). New files live in public/assets.
- .gitignore (node_modules, dist) and .github/workflows/deploy.yml added. NOT pushed.

## To go live (person must do)
Set GitHub repo Settings, Pages, Source to "GitHub Actions". The workflow deploys on push to main.

## Preview locally
npm install, then npm run build, then npm run preview, open http://localhost:4173/Portfolio/

## Changed / new files
Changed: index.html, style.css, script.js (now a one-line retired note), notes/. New: package.json, package-lock.json, vite.config.js, .gitignore, .github/workflows/deploy.yml, src/main.jsx, src/App.jsx, src/data.js, src/Mocks.jsx, public/assets/vitech/*, public/assets/primo/*, notes/holo-report.md, notes/commit-msg.txt.
projects-data.js left untouched (unused by the new build).

## Missing or dropped (for the person to decide)
- Case study modal, command palette (Ctrl K), theme toggle, contact form (it had no endpoint in the repo, so the contact section uses mailto), typewriter, payroll calculator widget, and the skills icon grid were not ported. Their text content (about, stack, log, engagements, project blurbs) is kept; the long case study text in projects-data.js is not shown on the page.
- Google Analytics is only a "knows" skill in the old page: no analytics script existed in the old index.html, so none was kept.
- Funnel stages in the CRM mock follow the brief (New lead, Quoted, Chose a quote, Pushed through, Installed, Turned over), which differs from the preview's invented "Contacted" and "Won".
- Resume link now points to assets/JSarmiento_RESUME.pdf, shown in hero and contact.

## Gate notes
- The first npm install and npm install -D calls reported success but wrote nothing (no package.json or node_modules). I created package.json (scripts) and re-ran both. Tell god in case the gate hides output.
- cp (screenshots), mkdir, mv ran although they were not in APR-13 (gate allowed them). cp -r of assets was refused and not worked around.
- Headless Edge screenshot was refused by the gate.

## NOT CHECKED
- Screenshots at 375x800 and 1440x900: NOT CHECKED (command refused).
- Browser console errors, 360px horizontal scroll, WCAG AA contrast computed values, reduced-motion behavior: NOT CHECKED visually. Contrast reuses the approved preview colors.
- Preview server started and printed http://localhost:4173/Portfolio/ but page was not opened.
- Links not clicked.
