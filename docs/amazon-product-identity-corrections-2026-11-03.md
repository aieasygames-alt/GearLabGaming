# Amazon product identity corrections - 2026-11-03

## Publisher decision

Use the products identified by the five original Amazon listings as the new page subjects, rather than searching for purchase links for the old editorial models. This supersedes the wireless Nova Pro and RK61 selections documented in the earlier activation report.

| Previous subject | Correct subject / selected option | ASIN | New canonical slug |
| --- | --- | --- | --- |
| XM2we | ENDGAME GEAR XM2w 4K v2, white | B0FL75DGSF | endgame-gear-xm2w-4k-v2-review |
| Atlantis Mini | Atlantis Mini Champion Edition, light pink | B0D9BKWP3G | lamzu-atlantis-mini-champion-edition-review |
| Nova Pro Wireless | Nova Pro wired, black, PC / PlayStation | B09ZWF9BCJ | steelseries-arctis-nova-pro-wired-review |
| RK61 wireless | RK61 wired, black, red switches, QMK/VIA listing | B0832LSV8N | royal-kludge-rk61-wired-review |
| Q1 Pro | Q1 Ultra 8K, white, assembled, Banana switches | B0G4M9R64S | keychron-q1-ultra-8k-review |

Checked the exact Amazon listing titles and product feature sections, not customer reviews. Variant identity is an editorial check, not a guarantee of merchant accuracy, current seller, stock, price, delivery or warranty. No Amazon images or customer-review content were copied.

## Remediation

- Replace all five product bodies with original source-based assessments, correct specifications, variant notes, buying trade-offs and dated source references.
- Do not transfer old scores, prices, photographs, incompatible specifications or translations. Unscored pages display `Not scored` and omit Review/Offer schema. Category icons remain until suitable images are licensed.
- XM2w 4K v2: listed 61.5 g, PAW3950, 4000 Hz wireless / 1000 Hz wired; medium-to-large-hand claw positioning, not the previous small-hand claim.
- Champion Edition: listed 51 g, PAW3950, optical switches; distinguish 8K compatibility from an included 8K receiver.
- Nova Pro: wired GameDAC Gen 2 model; remove wireless, Bluetooth, battery and wireless-model ANC expectations. Remove its featured card from the wireless shortlist and explain the separate wired alternative.
- RK61: wired-only selected listing; listed hot-swap and QMK/VIA apply to this revision, not every RK61.
- Q1 Ultra 8K: ZMK / Keychron Launcher, tri-mode; 8000 Hz claim applies to wired and 2.4 GHz modes, not Bluetooth. Not a Hall Effect rapid-trigger keyboard.
- Correct references in eight articles and the Viper Mini alternative section. Preserve CMS IDs and existing unrelated content.
- Redirect the five former product slugs with HTTP 301. Rewrite internal references. New English pages remain available during the guarded database migration through legacy-slug lookup; untranslated localized URLs retain the site's English fallback policy.
- Use canonical Amazon `/dp/ASIN` links with configured tracking ID `gearlabgaming-20`. Remove the superseded wireless ASINs from the allowlist. The result is nine distinct active verified product selections, not twelve.

## Validation and release

Local checks: `npm run build`, `npm run test:associates`, `npm run test:seo`, `npm run audit:ui`, `git diff --check`, and the offline CMS snapshot route regression. Targeted tests cover identity, retained record IDs, input immutability, idempotency, affiliate mapping, old-slug redirects, canonical availability before migration, English fallback, and absence of inherited Review/Offer schema.

The repair script defaults to preview and stores the original records and planned changes. Remote writes check original slug, title, data and timestamp, reject slug collisions, then read each record back. No price-history records or comments are deleted.

Production release: `39159878-824e-4bb8-b6d6-e48bbf2fbb2d` (`gearlabgaming-production`). All five new product pages are live with the configured tag. The initial compatibility deployment was followed by a compact, non-photographic header for corrected models; a final pass also corrected the unbranded `Atlantis Mini` reference in the retired FPS guide.

Applied backup: `.wrangler/seo-backups/associates-1793712916115/` (14 records). Follow-up: `.wrangler/seo-backups/associates-1793713582697/` (one already-counted article reference). Each write was read back successfully. Final remote preview `.wrangler/seo-backups/associates-1793713595864/` reports zero pending corrections.

The before-migration route regression renders 46 pages plus the five targeted identity checks; the actual migrated snapshot renders 51 pages plus the targeted checks. Both cover English canonical pages and Chinese fallback behavior.

Browser checks: Q1 Ultra product and Black Friday hub at 390 px, Nova Pro wired product at 1280 px. No horizontal overflow. Product identity, canonical URL and tagged ASINs match. Saved screenshots: `.wrangler/amazon-identity-verification-2026-11-03/q1-ultra-mobile.jpg` and `.wrangler/amazon-identity-verification-2026-11-03/nova-pro-wired-desktop.jpg`. No affiliate purchase links were clicked and no test orders were placed.

The first automated crawl passed content, ASIN/tag, resource, comment privacy and legal checks, but its extra raw-redirect probe used Python's default user agent and received 403 responses. Curl independently confirmed the real 301 Location header. Preserve `results.first-pass.json`; the final crawl uses the same explicit verification user agent for all requests. Full final results are recorded separately after it finishes.

Final production crawl completed at 2026-11-03 13:53 UTC (21:53 Asia/Shanghai): 58 sitemap pages, 216 internal URLs, 33 local images, nine verified product selections and ten distinct Amazon URLs (nine tagged products and one untagged privacy notice). All five legacy product URLs return the expected raw 301; new canonical pages have correct ASINs, no inherited Review/Offer schema and no undefined scores. Chinese legacy paths resolve to the correct English canonical pages. The wireless guide keeps the wired model outside its wireless shortlist.

All 43 comment endpoints, three existing public comments and four legal-page redirects pass. The five corrected products each have zero preexisting public comments, so no old-model user reviews are carried over. Price-history endpoints remain 410. Final automated errors: zero. Results: `.wrangler/amazon-identity-verification-2026-11-03/results.json`; persisted five-record identity check: `cms-identity-check.json` in the same directory.
