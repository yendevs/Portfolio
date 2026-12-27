# Round 2: cyberpunk directions (previews only)

Open each `index.html` directly in a browser. Static HTML and CSS, no scripts, no outside links, fonts or images. System and monospace fonts, inline SVG, existing images from `../../assets/`. Animations are CSS only and switch off under `prefers-reduced-motion`. Nothing in the live site was changed.

All three show: nav, hero ("View work", "Hire me"), Selected Work with Vitech Solar CRM (inline SVG mock dashboard, placeholder names and numbers), Vitech Solar website, PawCare Pro, JERSA ERP, Infinite Beauty, Primo Trading Club, then a contact strip. Hero line, project text and email come from the current `index.html` and `projects-data.js`.

## D. Neon Grid (`dir-d-neon-grid/`)
Mood: classic synthwave cyberpunk, loud and cinematic. Colors: near-black #05030d, cyan #19f3ff, magenta #ff2fd0, text #eaf6ff, muted #a9b4d6. Type: bold uppercase monospace headings, Segoe UI body. Hero has a striped sun over an animated perspective grid floor and a glitch headline (slices flicker briefly every 3 seconds). Cards have chamfered corners and cyan to magenta gradient borders; the CRM card is full width. Risk: most "expected" look of the three, so it needs good copy to avoid feeling like a template.

## E. Terminal HUD (`dir-e-terminal/`)
Mood: hacker console, game HUD. Colors: black #020403, acid green #3dff7a, amber #ffb000 for action and warnings, text #d4ffe0. Type: monospace everywhere. Scanline overlay and vignette, slow flicker, blinking cursor, boot-log line, corner brackets on panels. Work is a terminal list (`ls -l --selected`) with `./project-name` rows; the CRM mock sits inside a bracketed panel. Risk: the overlay lowers contrast slightly; it was kept subtle and text colors are all above AA. Best fit if clients are technical.

## F. Holo Glass (`dir-f-holo-glass/`)
Mood: modern, premium, neon-on-glass with holographic gradients. Colors: deep indigo #070717, iridescent cyan #38e8ff, violet #8b5cff, pink #ff5ccf, lime accent #b6ff6a, text #f4f3ff. Type: heavy Segoe UI sans, mono labels. Drifting blurred aurora behind frosted-glass panels, conic rainbow borders, chrome gradient headline, pill nav. Work is a stack of large alternating glass panels so each project gets room. Least "hacker", most "agency": reads as polished and trustworthy to non-technical clients.

## Sources (ideas only, nothing copied)
- Codrops, They Call Me Giulio, a cinematic cyberpunk portfolio: https://tympanus.net/codrops/2026/04/14/they-call-me-giulio-the-making-of-a-cinematic-cyberpunk-portfolio/
- DEV, cyberpunk portfolio with Tailwind and GSAP: https://dev.to/sarshijkarn/how-i-built-a-cyberpunk-portfolio-with-tailwind-gsap-from-scratch-pk4
- DEV, neon cyberpunk portfolio journey: https://dev.to/chetancodelrca/building-my-neon-cyberpunk-ai-portfolio-from-scratch-a-2nd-year-cs-students-glow-up-journey-1md8
- DEV, Devstarter cyberpunk UI (monospace, corner brackets, ping indicators): https://dev.to/jqueryscript/devstarter-nextjs-portfolio-template-with-cyberpunk-ui-58gc
- Lovable terminal developer portfolio template: https://lovable.dev/en/templates/websites/portfolio/terminal-developer-portfolio-website-template
Only search result summaries were read; the pages themselves were not opened. Direction F (glass and holographic) came from general knowledge of that trend, not from a specific source.

## Recommendation
For winning client work, pick F: it is striking but keeps text easy to read and does not look like a hacker template, which suits business clients (solar, clinics, retail). Pick D if you want the boldest first impression. Pick E if you mainly target technical buyers. Possible mix: F layout with D's glitch headline.

## Open items
- Primo Trading Club: blurb to be confirmed. Vitech Solar website: only the facts given in the brief are shown.
- CRM funnel mid-stages (Contacted, Quoted, Won) and all numbers and agent names are placeholders; only New lead and Turned over came from the brief.
- No real screenshots exist for Vitech, JERSA or Primo; inline SVG sketches stand in for JERSA and the Vitech website.
- Hire me links use the email already on the live site (mailto).

## Not checked
No browser render was run (no screenshots taken); layouts, glitch clipping and responsive breakpoints were written but not viewed. Contrast was chosen against AA by color values, not measured with a tool.
