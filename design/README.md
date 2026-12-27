# Portfolio design directions (previews only)

Open each `index.html` directly in a browser. Static HTML and CSS, no scripts, system fonts, inline SVG. Real images come from `../../assets/`. Nothing in the live site was changed.

All three show: nav, hero ("View work" and "Hire me"), Selected Work with PawCare Pro, JERSA ERP, Infinite Beauty, Primo Trading Club, Vitech Solar website and Vitech Solar CRM, and a contact strip. Copy for existing projects comes from the current `index.html` and `projects-data.js`.

## A. Dark Editorial (`dir-a-editorial/`)
Mood: calm, premium, magazine-like. Near-black (#0e0e0d), off-white text, gold (#c8914a) as the single accent, hairline rules. Type: very large Georgia serif headlines with italic gold emphasis, system sans for body, monospace for labels. Work is an indexed list (01 to 06): one project per row with text on the left and a screenshot on the right, so each project gets room to be read. Best for a "hire me for serious work" tone. Inspiration (ideas only): https://www.awwwards.com/websites/portfolio/ , https://minimal.gallery/ , https://godly.website/ , and the 2026 trend note that typography is the hero element (https://line25.com/articles/web-design-trends-2026/).

## B. Dark Bento (`dir-b-bento/`)
Mood: modern, product-like, scannable. Same brand dark (#111 with #171717 cards) and gold, rounded 20px tiles, floating pill nav. Type: bold system sans with tight tracking. Hero is a bento of tiles (headline, a project count, an availability tile); Selected Work is an asymmetric grid where PawCare Pro gets the big tile. Contact is a gold block plus link tiles. Best for showing breadth at a glance. Watch point: bento grids need careful mobile ordering (done here with one-column fallback). Inspiration: https://dev.to/imran_khan_a3cc224344dbcf/web-design-trends-2026-the-complete-guide-for-developers-590l , https://colorlib.com/wp/portfolio-design-trends/ , https://www.land-book.com/ .

## C. Paper Light (`dir-c-paper-light/`)
Mood: confident, friendly, a little neo-brutalist; stands apart from the many dark developer sites. Warm off-white (#faf8f3), ink black borders and hard offset shadows, gold (#c8914a) used as a highlighter fill, darker gold (#9a6a26) for link text so contrast passes. Type: heavy system sans, tight tracking, mono labels. Cards are uniform and equal in weight. The current site already has a light mode with the same palette. Inspiration: the 2026 "anti-polish" trend (https://www.designrush.com/agency/website-design-development/trends/web-design-trends), https://www.behance.net/ , https://godly.website/ .

## Recommendation
Pick A if the goal is to win serious freelance clients, because it matches the dark editorial brief and the existing gold-on-dark brand and lets each case study breathe. Pick B if you want visitors to see range quickly. C is the memorable outlier. My pick: A, optionally borrowing B's hero stat tiles later.

## Open items (must be filled before build)
- Primo Trading Club and Vitech Solar website: live sites could not be fetched during this job, so their blurbs only say what is known (name, URL) and are marked "blurb to be confirmed". Please supply or approve a one-line description for each.
- Vitech Solar CRM: marked "Details pending", no link.
- No screenshots exist for JERSA ERP or the three new projects; the previews use inline SVG placeholders. Real screenshots are needed.
- No numbers, clients or testimonials were added.
- Search pages for inspiration were general trend articles; Awwwards, Godly, Land-book and Behance pages were not opened and are listed as idea sources only.
