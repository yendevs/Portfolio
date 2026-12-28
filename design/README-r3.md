# Round 3: two interactive cyberpunk directions plus a new logo

Feedback addressed: "words only", nothing about the person, needs more aesthetic and real interactivity, logo should be cyberpunk.

Each direction folder has:
- `index.html`: STATIC preview, no scripts. Shows everything (all sections, all text), first two screenshots per multi-screen project.
- `interactive.html`: the full version with inline plain JavaScript (no libraries, no CDN). Open it directly in a browser.
- `style.css`: shared stylesheet, linked by both pages (relative file, no outside links). Images come from existing files via relative paths (`../../assets`, `../../public/assets`, `../assets-r3`).

## Real content used
Only from `assets/JSarmiento_RESUME.pdf`, `src/data.js` and the existing project files:
- Name, title Full-Stack Web Developer, Novaliches, Quezon City, PH, email, professional summary text.
- Five roles with exact dates: ITSO TIP (Jan to May 2026), PH Lancers / Socials By John lead developer (Nov 2025 to Feb 2026), Socials By John (Jan to Mar 2025), We Are X volunteer (Jul to Aug 2023), Sammy Studio (Jun to Aug 2023), with the resume bullets.
- BSIT, TIP Quezon City, graduated 2026, the PIA capstone, and the 8 seminars with their months.
- Skills (languages, platforms and CMS, tools, practice) from the resume; Flutter, Supabase, PostgreSQL, TypeScript from `data.js`.
- "Since 2023" and "5 roles" are derived from the resume dates, not invented counts. No phone number and no reference contacts are shown (privacy).
- Photo `assets/panels/about-photo-cutout.png`, resume download `assets/JSarmiento_RESUME.pdf`.
- New screenshots copied to `design/assets-r3/`: `jersa-admin.png`, `jersa-employee.png` (fictional demo data). Vitech CRM is an inline SVG mock only (labelled sample data, no numbers).

## G. Night City OS (`dir-g-night-city/`)
Mood: loud synthwave cyberpunk. Near-black violet, neon cyan and magenta, amber taken from the logo, scanlines, chamfered corners, glitch name, ID-card profile. Cinematic, "game UI".
Interactions:
1. Boot sequence overlay (once per session, skippable).
2. Typed terminal intro in the hero.
3. Cursor-reactive neon glow over the grid, plus a pointer light and 3D tilt on cards.
4. Glitch headline (CSS, brief flicker).
5. Scroll-triggered reveals.
6. Experience log as expandable timeline entries (native details, keyboard friendly).
7. Skill explorer: select a skill and the projects that used it light up while the rest dim.
8. Work filter (All / Systems / Websites / Healthcare / Education and VR) with live count.
9. Screenshot tabs per project, JERSA Admin / Employee toggle, and a lightbox with prev/next and Esc.
Layout: HUD nav, hero + operator ID card with photo, Who I am, Experience log, Tech stack, Selected work (JERSA wide, PawCare, Vitech CRM mock, Vitech site, Primo wide, 11 smaller cards), contact.

## H. Ops Console (`dir-h-ops-console/`)
Mood: mission control. Deep navy, acid lime, electric blue, orange alerts. Fixed left sidebar with the new lockup logo and a live Philippine clock, corner-bracket photo frame, crosshair that follows the cursor. Cleaner and more "product" than G.
Interactions:
1. Command palette (Ctrl K or the Command button): jump to sections, download resume, email, open any project.
2. Career track: a Gantt-style timeline whose bars are placed by the resume months; rows expand for details.
3. Skill matrix: skills by project, cross-highlight on hover or focus, select a project column to open it.
4. Dossier viewer: project list on the left, one project open at a time, with filter chips.
5. Screenshot tabs, JERSA Admin / Employee toggle, lightbox with prev/next.
6. Typed rotating role line, live Manila clock, scroll progress bar, magnetic buttons, photo tilt, reveals.
Layout: sidebar, console hero with photo and facts, Who I am, Career track, Skill matrix, Work, contact.

## Logo (`logo-r3/`)
`logo-cyber.svg` (lockup), `icon-cyber.svg` (hex badge icon), `index.html` shows 3 variants on dark next to the current marks. The J and S block mark is redrawn from scratch as neon amber outlines with cyan and magenta glitch ghosts and circuit traces. It is an interpretation of the current mark, not a traced copy, so compare it with `assets/1_symbol_standalone.png` before adopting.

## All pages
Respect `prefers-reduced-motion` (animations and typing off, content visible), keyboard access (skip link, focus rings, native buttons, details and dialog), text colours chosen above WCAG AA on their backgrounds, layouts built to avoid horizontal page scroll at 360px (the H skill matrix scrolls inside its own box).

## Sources (ideas only, nothing copied)
Same inspiration list as round 2 (`README-cyber.md`): Codrops cinematic cyberpunk portfolio, DEV Tailwind + GSAP cyberpunk portfolio, DEV neon AI portfolio, Devstarter cyberpunk UI. Round 3 ideas (command palette, Gantt career track, skill matrix, ID card, boot sequence) came from general knowledge of the genre; no new web research was done.

## Recommendation
Pick **H** as the base for a real build: it explains the person fastest (career track, skill matrix, project dossiers) and is the most readable for client work, while still clearly cyberpunk. Borrow from **G** its boot sequence, glitch name and ID card. Use the new logo (variant A lockup, B icon) in either.

## Not checked
No browser render or screenshot was possible in this session (shell commands were blocked), so none of the pages or SVGs were seen. Layout, the JS behaviour, the logo geometry and the 360px fit are written, not verified. Contrast was chosen by colour value, not measured. Primo screens 2 and 3 were not opened, their alt text is generic. `dir-g-neon-grid-os/` is an empty folder left by a first attempt and can be deleted.
