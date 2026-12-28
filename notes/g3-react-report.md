# G3 Sell React port report

Branch: redesign/g3-sell (from origin/main). Not pushed.

## Ported
- New: src/g3.css (G3 rules + reveal fallback), src/g3-base.css (G2 base), src/g3data.js, src/Particles.jsx, src/Fireworks.jsx (useNewYear hook + canvas), public/assets/g3/ (cyber logo, icon, two JERSA screenshots).
- Edited: src/App.jsx (full rewrite), src/main.jsx (css imports), index.html (title, meta, favicon, js class).
- Sections: hero (full name, client headline, Get a quote, stats, ID card), About, Services (PHP/USD, same prices), 4 case studies with stack chips, 12 more projects, filters, Process, Career track with Vitech In-house IT (NOV 2026 - PRESENT), Stack explorer, FAQ, Contact (email, Messenger, WhatsApp, mailto form), Hire me menu, Ctrl K palette, lightbox, boot screen.
- New Year: countdown, fireworks behind content, FX toggle, #ny-test, seasonal window 20 Dec to 7 Jan, reduced motion off.
- CRM shown as SVG mock only. No em dashes added.
- Reveal: content visible by default, hidden only after the observer is armed.

## Checked
- npm run build passes.
- Desktop and full-page Edge screenshots (notes/g3-react-*.png): hero, services, case studies, process, career, stack, FAQ, contact all render.

## Not checked
- Mobile layout, light interaction (palette, lightbox, form submit, USD toggle) in a real browser.
- Hero stat counters showed 0 in the headless shot (count-up under virtual time).
- Full-page PNG was only viewed downscaled.
- Old src/data.js, src/Mocks.jsx and root style.css are now unused, left in place.
