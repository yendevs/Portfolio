# G3 Sell: client-facing edition of G2 New Year

Base: `design/dir-g2-newyear/` and `design/dir-g2-night-city/` (both untouched). Neon cyberpunk look and New Year effects kept.

## Files
- `interactive.html`: full page with scripts. CONFIG object sits at the top of the first `<script>` near the end of the file.
- `index.html`: static copy, no scripts (sample countdown digits, both currencies shown as `PHP / USD`, subset of projects).
- `style.css`: imports the G2 stylesheet, adds the G3 rules.
- `shots/`: desktop.png, mobile.png, full.png.

## Fill-in status (real details applied)
Filled, in the CONFIG object (interactive.html) and in the static `index.html`:
- Prices (starting at): Business Website PHP 15,000 / USD 400; Custom CRM / Admin System PHP 40,000 / USD 1,200; Maintenance and IT Support PHP 5,000 / USD 150 per month. Shown as ₱15,000 / $400 etc.
- `EMAIL` = jeoffreysherren01@gmail.com (form sends a mailto to it).
- `WHATSAPP_URL` = https://wa.me/639245794150 (shown as +63 924 579 4150).
- `[STACK_VITECH_SITE]`, `[STACK_VITECH_CRM]`: TypeScript, Next.js, Node.js, Prisma, Supabase, GitHub, plus a Tools row: Windsurf (AI IDE).
- `[STACK_PRIMO]`: React, HTML, CSS, Supabase, GitHub.

- `MESSENGER_URL` = https://m.me/jeoffxera (Messenger card, Hire me menu item and Ctrl K entry now show; static index.html has the card too).

Still open: nothing. All contact tokens are filled, none remain.

Removed: `BOOKING_URL`, the booking channel, and every "Book a free call" / "Book a call" (hero, nav, About, contact, Hire me menu, Ctrl K, FAQ, meta). "Get a quote" is the primary pink hero CTA and the nav button. Process step 1 is now "Message me" (free consultation chat).

## What changed vs G2 New Year
1. Full name JEOFFREY / SHERREN (smaller, between) / SARMIENTO in the hero, About, title, meta, footer. ID card stays `SARMIENTO, J.S.`
2. Hero headline and "Get a quote" (scrolls to the form). Countdown strip is smaller and sits under the CTAs. The typed terminal was removed from the hero to keep the sales message first.
3. Services section (Business Website, Custom CRM / Admin System, Maintenance and IT Support) with PHP / USD toggle. Choice stored in `localStorage` key `g3cur`. Default PHP for `en-PH` or `fil*`, otherwise USD.
4. Case studies (Problem, What I built, Stack) for Vitech Solar website, Vitech Solar CRM, Primo Trading Club, JERSA ERP. Only facts already on the page. No metrics, no testimonials. Other projects follow under "More client and project work".
5. Process section, 4 steps.
6. FAQ, 6 accordion items. Payment answer (50% down, 50% on launch) is marked `editable`.
7. Contact section with channel buttons for Email and WhatsApp (Messenger hidden while unset; inline SVG neon icons), quote form (name, email, need, budget range) that opens `mailto:` to `[EMAIL]` on submit, and a floating "Hire me" menu. Real email and WhatsApp number are now filled in (see above).
8. Fireworks canvas now sits behind the hero content (z-index 1, content z-index 2). Click bursts only on empty hero space (not on text, buttons, strip or ID card).
9. Nav: About, Services, Work, Process, FAQ, Contact, FX toggle, Get a quote. Ctrl K palette includes all sections, quote, email, WhatsApp (Messenger when set), currency switch and projects. Career and Stack sections remain (in the rail and palette, after Process).

Kept: Vitech In-house IT entry, logo, counters, career track, stack explorer, filters, lightbox, `#ny-test` hook, FX toggle (`g2fx`), seasonal window, reduced-motion handling.
