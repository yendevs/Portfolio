# G2 Night City OS: what improved over G

Files: `index.html` (static, no scripts), `interactive.html` (inline plain JS, no libraries, no CDN), `style.css` (shared). Images come from `../assets-r3`, `../../assets`, `../../public/assets`; logo from `../logo-r3`.

## Look
- Hero is now a cinematic scene: striped synthwave sun, two skyline layers with slowly twinkling windows, neon haze, and a perspective grid floor that travels toward the viewer. Layers parallax on pointer and scroll (transform only).
- Subtle film noise, scanlines and a vignette over everything.
- Bigger type scale: display face (Bahnschrift, then Segoe UI) at up to 112px, outlined section numerals, gradient surname, one spacing rhythm (8, 16, 24, 40, 72).
- Cyberpunk logo from `logo-r3` used in the nav, the boot screen and as the favicon.
- Real screenshots now sit in glowing browser-style device frames with a title bar and glass sheen.

## Interaction
- Boot screen shows the lockup logo and a short log; once per session, skip with click or Enter. Off with reduced motion.
- Typed terminal intro, glitch name (one brief burst every 7 s, under 3 flashes a second).
- Counters animate only real numbers: 5 roles, 3 years since Jun 2023, 16 projects shown, 8 seminars.
- Magnetic buttons with a light glint sweep; card tilt with a light sheen that follows the pointer; ID card tilt.
- Section progress HUD: top progress bar, a right-hand rail with a 0N / 05 counter (wide screens), a bottom dock on phones.
- Ctrl K command palette (borrowed from H): sections, resume, email, copy email, GitHub, every project.
- Career track (borrowed idea from H): a month-accurate bar chart of the 5 roles, Jun 2023 to May 2026; each row opens its log entry.
- Kept from G: skill explorer, work filter with live count, JERSA Admin / Employee segmented toggle, screenshot tabs, lightbox with prev/next.

## Mobile
- Bottom dock nav instead of a hidden menu, with a pink Hire tab.
- Compact horizontal ID card (photo left, details right), 2x2 stats, filter chips scroll sideways inside their own row, full-width contact buttons.

## Accessibility and safety
- Text colours chosen for WCAG AA on the dark background (checked by value, not measured).
- Reduced motion turns off boot, glitch, parallax, scan, grid travel, counters, typing and reveal travel.
- Keyboard: skip link, focus rings, native buttons, details and dialog elements, Esc closes palette and lightbox.
- No horizontal page scroll intended at 360px (not measured).

## Content rules followed
- Location shown only as "Philippines". No phone number, no street or city.
- Only facts from the resume and existing files. The 3 years is Jun 2023 to May 2026 from the resume dates.
- Vitech CRM stays a labelled mock with sample data.

## Not verified
Screenshots could not be taken (the approved Edge commands used `%20` in the output path, which Edge does not decode, so nothing was written). Nothing here has been seen in a browser. Fix for a rerun: pass the output as `"--screenshot=C:/Users/jeoff/Downloads/Github Website/Portfolio/design/dir-g2-night-city/shots/desktop.png"` (real spaces, quoted).
