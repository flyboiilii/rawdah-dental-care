# Rawdah Dental Care — unofficial website preview

A bilingual preview site (English at `/`, Arabic at `/ar`) for Rawdah Dental Care, عيادة روضة لطب الأسنان, Ar Rawdah, Riyadh. Made for the clinic's review. Not the clinic's official site, not indexed.

## What this page is built from

Two sources, both the clinic's own: its public Google listing, and its own Instagram account.

| Fact on the site | Value used | Source |
| --- | --- | --- |
| Name (English) | Rawdah Dental Care | Google listing name field |
| Name (Arabic) | عيادة روضة لطب الأسنان | The clinic's own Arabic name as used on its Instagram profile and listing |
| District | Ar Rawdah, Riyadh | Google listing |
| Address | Hafsah Bint Omar, Ar Rawdah, Riyadh 13211 | Google listing address field |
| Plus code | PQH9+RC | Google listing |
| Hours | 10:00–22:00, every day | Google listing hours payload |
| Booking number | +966 56 274 2499 (0562742499) | `wa.me/966562742499` resolves to the WhatsApp Business account "Dental Care Clinic", which is the positive evidence for the button. The same number is published by the clinic on its Instagram |
| Google rating | 4.8 from 45 reviews (5★ 42 · 4★ 1 · 3★ 0 · 2★ 0 · 1★ 2) | Google listing review panel, read 17 December 2026 |
| Price list | the figures in the price section | The clinic's own Instagram post of 1 October 2026, in Saudi riyals |
| Payment notice | Tamara accepted | The same Instagram post |
| Photographs | none on the site | The listing carries no photographs of the clinic's own interior. The house rule is the clinic's own public listing photographs only, so the page shows none rather than borrowing from anywhere else |

Google Maps place: <https://maps.google.com/?cid=3249985690768495829>

### Identifiers, and where they came from

- **cid `3249985690768495829`** — read from this clinic's own Google listing in a browser during the build. It is the only map identifier on the site: the page carries no map embed and no latitude/longitude pair, so there is no coordinate here that could belong to another clinic. Both the address block and the rating link out with this cid.
- **Plus code `PQH9+RC`** — copied from this clinic's listing, and used as text only.
- **No coordinates are stored or used.** If a map embed is ever added, pin it from this listing's own coordinates and record them here with the date they were read.

### The price list

Published by the clinic on its Instagram on 1 October 2026, in Saudi riyals: braces 500 a jaw with a cleaning included, each adjustment 100, adjustment with cleaning 150, filling 100, root canal 350–500, cleaning and polishing 100, panoramic X-ray 100, Hawley retainer 500, vacuum retainer 500, whitening 400, extraction 100, wisdom tooth 500–1,000, dentures 200–1,200, flexible dentures 1,200 a jaw, bridge 350 a tooth, 3D Emax veneers 4,500 for 16 teeth and 5,500 for 20. Tamara is accepted.

The "Costed" section adds three of those figures for one jaw — braces 500, adjustments 100 each, retainer 500 — and shows what twelve and eighteen visits come to at those rates. The visit counts are ours, not the clinic's: the clinic publishes no schedule of how many visits a case takes. The page says so by asking the reader to get the visit count from the clinic, and it prints no single total as if the clinic had quoted it.

### Reviews

The rating is shown as a rating, with a link to the reviews. No review is quoted: the listing's newest review is a one-star account of a filling, and quoting the friendlier older ones would misrepresent the listing. What the reviews come back to is the work and the people who do it.

### A second number that is deliberately not used

The listing also carries +966 56 913 2412. Opening `wa.me` on it resolves to a personal WhatsApp account ("Lorie parangat"), not to the clinic, so the page does not use it or offer it as a way to reach the clinic.

## Build

- `./build.sh` runs the Arabic numeral gate: every Arabic-Indic numeral in `ar/index.html` must sit inside a `.nw` span, and the build fails on a bare run. Latin digits are allowed only for phone numbers and the plus code.
- The CDN in front of GitHub Pages caches by path: change a CSS, JS or image file and rename it, or the old bytes stay live.
- The before/after illustrations are the shared component's twelve files in `ba/`, with the illustration note rendered under them in both languages. They are illustrations, not this clinic's patients, and the page says so.
