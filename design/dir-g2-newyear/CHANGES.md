# G2 Night City, New Year 2027 edition: what was added

Base: `design/dir-g2-night-city/` (untouched). All page content, the Vitech Solar In-house IT entry, logo, counters and sections are identical to G2.

## Files
- `interactive.html`: G2 interactive page plus a second `<script>` (New Year layer). Plain JS, no libraries, no outside links.
- `index.html`: static G2 plus a "T-MINUS 2027" strip with placeholder digits, a countdown terminal line with placeholder values, and an inline SVG of frozen neon firework bursts. No scripts.
- `style.css`: imports the unchanged G2 stylesheet (`@import "../dir-g2-night-city/style.css"`) and adds only the New Year rules. If this folder is ever moved on its own, replace the import with a copy of the G2 file.
- `shots/`: screenshots (desktop.png, mobile.png).

## Effects (interactive.html)
1. Countdown to 2027-01-01 00:00 Philippines time (`Date.UTC(2026,11,31,16,0,0)`): neon HUD strip "T-MINUS 2027" with DD : HH : MM : SS in the hero, plus a terminal line `> countdown --to 2027 : ...` with the live value.
2. Neon fireworks on a second canvas above the hero (pointer-events none). Click or tap in the hero launches a burst at that point. Calm auto bursts every 1.8 to 3 s. Colors cyan #00f0ff, magenta #ff2bd6, gold #ffc861. Trails and gravity. Particle count capped (480 desktop, 160 on screens under 700 px wide, smaller bursts on mobile).
3. After midnight (until 7 Jan 2027): glitch "HAPPY NEW YEAR 2027" banner replaces the strip, and a heavier show (double bursts, about 4 per second) runs for 10 seconds, then returns to calm bursts.
4. Test hook: add `#ny-test` to the URL to behave as if midnight just passed.
5. Nav toggle "FX ON / FX OFF", stored in `localStorage` key `g2fx`. Off hides fireworks and the glitch animation; countdown text stays.
6. Seasonal: everything is hidden and inactive outside 20 Dec 2026 to 7 Jan 2027 (Philippines time). Outside that the page looks like normal G2. `#ny-test` overrides this.
7. `prefers-reduced-motion`: no fireworks, no animation, the FX button is hidden, countdown is static text that updates once a minute (seconds shown as `--`), banner is static.
8. Fireworks pause when the hero is offscreen or the tab is hidden.
