/**
 * Comprehensive Black Friday 2026 Content & SEO Seeding Suite
 *
 * Includes:
 * 1. 12 Hot Products across Mice, Keyboards, Headsets, Monitors
 * 2. 2 Core Buying Checklist Articles (Mice & Headsets)
 * 3. 2 High-Conversion Addition Articles:
 *    - 7 Black Friday Gaming Gear Traps to Avoid (2026)
 *    - SteelSeries Apex Pro TKL Gen 3 vs Razer Huntsman V3 Pro Showdown
 * 4. Content Freshness Updates for 5 Existing Top-Ranking Pillar Articles
 * 5. ASIN & Affiliate link verifications
 *
 * Usage:
 *   npx tsx scripts/seed-black-friday-complete.ts                # Preview & generate SQL migration file
 *   npx tsx scripts/seed-black-friday-complete.ts --apply-local  # Apply directly to local SQLite DB
 *   npx tsx scripts/seed-black-friday-complete.ts --apply-remote # Apply to Cloudflare D1 via wrangler
 */

import { execFileSync } from 'node:child_process'
import { readFileSync, writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { COLLECTIONS } from '../src/constants'
import { HOT_PRODUCTS, EXISTING_PRODUCT_UPDATES } from './add-black-friday-hot-products'
import { ARTICLES as CLUSTER_ARTICLES } from './add-black-friday-cluster-articles'

const applyLocal = process.argv.includes('--apply-local')
const applyRemote = process.argv.includes('--apply-remote')
const now = Math.floor(Date.now() / 1000)

const esc = (value: string) => value.replaceAll("'", "''")
const json = (value: unknown) => esc(JSON.stringify(value))

const dealsHubLink = '<a href="/en/black-friday-gaming-deals">Black Friday Deals Hub</a>'
const productLink = (slug: string, label: string) => `<a href="/en/product/${slug}">${label}</a>`

// =========================================================================
// 1. High-Conversion Addition Articles
// =========================================================================

export const NEW_ARTICLES = [
  // -----------------------------------------------------------------------
  // Article 1: 7 Black Friday Gaming Gear Traps to Avoid
  // -----------------------------------------------------------------------
  {
    id: 'art-7-black-friday-gaming-gear-traps-2026',
    slug: '7-black-friday-gaming-gear-traps-2026',
    title: '7 Black Friday Gaming Gear Traps to Avoid (2026): Fake Discounts, Old Revisions & Warranty Loopholes',
    data: {
      title: '7 Black Friday Gaming Gear Traps to Avoid (2026): Fake Discounts, Old Revisions & Warranty Loopholes',
      slug: '7-black-friday-gaming-gear-traps-2026',
      type: 'guide',
      category: 'cat-accessories',
      readingTime: 9,
      featuredImage: '/media/articles/gaming-peripherals-for-pc-buying-guide-2026.webp',
      featuredProducts: [
        'prod-logitech-g502-x-lightspeed',
        'prod-razer-blackshark-v2-pro-2023',
        'prod-gigabyte-m27q-x',
        'prod-steelseries-apex-pro-tkl-gen-3'
      ],
      relatedArticles: [
        'best-black-friday-oled-gaming-monitor-deals-2026',
        'black-friday-rapid-trigger-keyboard-deals-2026',
        'best-black-friday-gaming-headset-deals-2026',
        'best-black-friday-gaming-mice-deals-2026'
      ],
      quickVerdict: {
        summary: 'Holiday sales feature genuine price drops alongside warehouse clearances of outdated revisions, deceptive list prices, and warranty exclusions. Our 7-point checklist protects your budget: verify model revisions (Type-C vs Micro-USB), optical vs mechanical switches, standard RGB vs BGR monitor subpixels, OLED burn-in warranty terms, and realistic wireless polling battery consumption.',
        topPick: 'prod-logitech-g502-x-lightspeed',
        valuePick: 'prod-gigabyte-m27q-x'
      },
      seo: {
        title: '7 Black Friday Gaming Gear Traps to Avoid (2026)',
        description: 'Avoid costly Black Friday gaming peripheral traps. We break down fake discounts, obsolete Micro-USB hardware, switch double-clicks, and OLED warranty gaps.',
        keywords: 'black friday gaming gear traps 2026, fake black friday deals gaming, avoid bad black friday deals pc, gaming mouse deals to avoid, holiday gaming gear checklist',
        focusKeyword: 'black friday gaming gear traps 2026'
      },
      excerpt: 'Do not let aggressive holiday marketing mislead your setup. Here are the 7 most common hardware traps during Black Friday gaming sales, from discontinued cable standards to voided burn-in warranties.',
      content: `<h2>Why Holiday Discounts Require Careful Auditing</h2>
<p>Black Friday is the highest-volume shopping window of the year for PC gaming hardware. However, heavy percentage discounts often conceal older inventory, superseded revisions, or compromised components. Rather than chasing a strikethrough price tag, use this editorial checklist to verify that a deal genuinely represents modern, reliable hardware.</p>
<p>For model-specific purchasing checklists across all categories, visit our ${dealsHubLink}. Below are the seven critical pitfalls to avoid:</p>

<h2>Trap 1: The "Older Revision" Clearance (Micro-USB & Older Acoustic Hardware)</h2>
<p>Retailers frequently run 40% to 50% discounts on legacy stock that has been superseded by modern revisions. A classic example is wireless audio: the original 2020 edition of the Razer BlackShark V2 Pro relied on obsolete Micro-USB charging and a 16kHz microphone capsule. In contrast, the ${productLink('razer-blackshark-v2-pro-2023-review', '2023 BlackShark V2 Pro revision')} features USB-C fast charging, Bluetooth 5.2, and a vastly superior 32kHz wideband microphone.</p>
<p><strong>The Fix:</strong> Always inspect the exact model number, SKU suffix, and specification sheet. Verify that every wireless peripheral on your shopping list charges via standard USB-C.</p>

<h2>Trap 2: Mechanical Switch Double-Clicking on Discounted Mice</h2>
<p>High-volume classic gaming mice frequently drop under $40 during holiday sales. However, older mechanical microswitch designs rely on physical metal contact leaves that can oxidize over time, resulting in inadvertent double-clicking.</p>
<p><strong>The Fix:</strong> Look for mice with optical or hybrid optical-mechanical switches, such as the LIGHTFORCE switches on the ${productLink('logitech-g502-x-lightspeed-review', 'Logitech G502 X LIGHTSPEED')} or Razer Gen-3 Optical switches on the ${productLink('razer-deathadder-v3-pro-review', 'DeathAdder V3 Pro')}. Optical actuation physically eliminates debounce degradation and electrical double-clicking.</p>

<h2>Trap 3: OLED Burn-In Warranty Exclusions from Marketplace Sellers</h2>
<p>Self-lit OLED displays provide peerless contrast and 0.03ms pixel response times, making them the premier upgrade target this season. However, warranty coverage—specifically multi-year burn-in protection—varies drastically between official authorized retailers and third-party marketplace sellers.</p>
<p><strong>The Fix:</strong> Confirm that the seller is an authorized direct distributor (e.g., "Ships from and Sold by Amazon.com" or the manufacturer store). Check whether the specific brand covers burn-in under its standard 3-year warranty policy on models like the ${productLink('lg-ultragear-27gs95qe-b-review', 'LG 27GS95QE-B')} or ${productLink('asus-rog-swift-oled-pg27aqdm-review', 'ASUS PG27AQDM')}.</p>

<h2>Trap 4: Subpixel Layout Blunders on Budget 1440p Monitors (BGR vs RGB)</h2>
<p>Deeply discounted 1440p high-refresh gaming monitors often cut costs by utilizing older panel tooling. Older generations of budget 27-inch IPS panels used a BGR (Blue-Green-Red) subpixel layout instead of the standard RGB stripe. On Windows desktops, BGR subpixel layouts cause noticeable text color fringing and blurry font rendering in productivity applications.</p>
<p><strong>The Fix:</strong> Verify that the monitor uses a standard RGB subpixel layout. For example, the ${productLink('gigabyte-m27q-x-review', 'Gigabyte M27Q X')} resolved this issue by upgrading to standard RGB alongside a blistering 240Hz refresh rate and hardware KVM switch.</p>

<h2>Trap 5: The 8000Hz Polling Rate Overhead Trap</h2>
<p>8000Hz (8K) polling rates are marketed aggressively on modern flagship mice and keyboards. While 8K polling offers microscopic input latency reductions on high-end test benches, running 8000Hz in real-world games places substantial interrupt demands on your PC's CPU. On mid-range systems, it can cause stuttering and frame drops, while depleting wireless mouse battery life up to 400% faster.</p>
<p><strong>The Fix:</strong> Do not pay an exorbitant premium solely for an 8K dongle. Running 1000Hz or 2000Hz delivers tour-ready responsiveness with multi-day battery life on models like the ${productLink('razer-viper-v3-pro-review', 'Razer Viper V3 Pro')}.</p>

<h2>Trap 6: Gimmick "Fast Trigger" vs True Analog Magnetic Sensing</h2>
<p>With the rise of Rapid Trigger technology in tactical shooters, several budget manufacturers market standard mechanical keyboards with "fast actuation" or short mechanical travel. However, mechanical key switches cannot dynamically reset mid-stroke; only true continuous magnetic Hall Effect sensors (or analog optical sensors) support authentic Rapid Trigger.</p>
<p><strong>The Fix:</strong> Stick to verified analog magnetic implementations with established firmware support, such as the ${productLink('steelseries-apex-pro-tkl-gen-3-review', 'SteelSeries Apex Pro TKL Gen 3')}, ${productLink('drunkdeer-a75-review', 'DrunkDeer A75')}, or ${productLink('wooting-80he-review', 'Wooting 80HE')}.</p>

<h2>Trap 7: The "Inflated List Price" Strikethrough Illusion</h2>
<p>Retailers sometimes inflate reference MSRP figures shortly before November so that a routine seasonal price appears as a dramatic 40% reduction. Furthermore, official stock availability at normal MSRP is not a discount.</p>
<p><strong>The Fix:</strong> Evaluate the delivered total price against your allocated setup budget rather than admiring the advertised percentage off. If an item does not meet your specifications, keeping your existing peripheral setup is always the most economical choice.</p>`,
      author: 'author-editor',
      status: 'published',
      publishedAt: now,
      updatedAt: now,
      featured: true
    }
  },

  // -----------------------------------------------------------------------
  // Article 2: SteelSeries Apex Pro TKL Gen 3 vs Razer Huntsman V3 Pro
  // -----------------------------------------------------------------------
  {
    id: 'art-steelseries-apex-pro-tkl-gen-3-vs-razer-huntsman-v3-pro-tkl',
    slug: 'steelseries-apex-pro-tkl-gen-3-vs-razer-huntsman-v3-pro-tkl',
    title: 'SteelSeries Apex Pro TKL Gen 3 vs Razer Huntsman V3 Pro: Rapid Trigger Black Friday Showdown',
    data: {
      title: 'SteelSeries Apex Pro TKL Gen 3 vs Razer Huntsman V3 Pro: Rapid Trigger Black Friday Showdown',
      slug: 'steelseries-apex-pro-tkl-gen-3-vs-razer-huntsman-v3-pro-tkl',
      type: 'comparison',
      category: 'cat-keyboards',
      readingTime: 8,
      featuredImage: '/media/articles/black-friday-rapid-trigger-keyboard-deals-2026.webp',
      featuredProducts: [
        'prod-steelseries-apex-pro-tkl-gen-3',
        'prod-razer-huntsman-v3-pro'
      ],
      relatedArticles: [
        'wooting-80he-vs-razer-huntsman-v3-pro',
        'wooting-60he-vs-razer-huntsman-v3-pro',
        'black-friday-rapid-trigger-keyboard-deals-2026'
      ],
      quickVerdict: {
        summary: 'The SteelSeries Apex Pro TKL Gen 3 and Razer Huntsman V3 Pro TKL are the two most heavily discounted and widely stocked rapid-trigger flagship keyboards during Black Friday. Choose the Apex Pro Gen 3 for superior typing acoustics with three-layer sound dampening, an integrated OLED smart display, and versatile Hall Effect OmniPoint 3.0 switches. Choose the Razer Huntsman V3 Pro for dedicated physical volume/macro dials, tactile mechanical firmness, and optical immunity to magnetic interference.',
        topPick: 'prod-steelseries-apex-pro-tkl-gen-3',
        valuePick: 'prod-razer-huntsman-v3-pro'
      },
      seo: {
        title: 'Apex Pro TKL Gen 3 vs Razer Huntsman V3 Pro (2026)',
        description: 'Direct Black Friday comparison of SteelSeries Apex Pro TKL Gen 3 vs Razer Huntsman V3 Pro. Compare OmniPoint 3.0 Hall Effect vs Analog Optical switches.',
        keywords: 'steelseries apex pro tkl gen 3 vs razer huntsman v3 pro, apex pro tkl vs huntsman v3 pro tkl, best rapid trigger keyboard black friday, hall effect vs analog optical, rapid trigger keyboard showdown',
        focusKeyword: 'steelseries apex pro tkl gen 3 vs razer huntsman v3 pro'
      },
      excerpt: 'Comparing the two heavyweights of the retail rapid-trigger keyboard space. We break down OmniPoint 3.0 magnetic switches versus Razer Gen-2 analog optical sensors to help you choose the right board this holiday.',
      content: `<h2>Quick Overview: Two Flagship Approaches to Rapid Trigger</h2>
<p>If you play competitive tactical shooters like Counter-Strike 2, Valorant, or Overwatch 2, dynamic Rapid Trigger actuation has become the defining competitive keyboard capability. During Black Friday, the two most aggressively promoted and widely available retail boards are the <strong>${productLink('steelseries-apex-pro-tkl-gen-3-review', 'SteelSeries Apex Pro TKL (Gen 3)')}</strong> and the <strong>${productLink('razer-huntsman-v3-pro-review', 'Razer Huntsman V3 Pro')}</strong>.</p>
<p>While both support adjustable actuation and mid-stroke key resets, their underlying sensor architectures and acoustic designs differ substantially. For broader holiday advice, consult our ${dealsHubLink} and the <a href="/en/article/black-friday-rapid-trigger-keyboard-deals-2026">Rapid Trigger Keyboards Buying Checklist</a>.</p>

<h2>Key Specification Comparison</h2>
<table>
  <thead>
    <tr>
      <th>Feature</th>
      <th>SteelSeries Apex Pro TKL Gen 3</th>
      <th>Razer Huntsman V3 Pro TKL</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Sensing Technology</strong></td>
      <td>Hall Effect Magnetic (OmniPoint 3.0)</td>
      <td>Analog Optical (Gen-2 Optical)</td>
    </tr>
    <tr>
      <td><strong>Actuation Range</strong></td>
      <td>0.1 mm to 4.0 mm (40 discrete levels)</td>
      <td>0.1 mm to 4.0 mm (0.1 mm steps)</td>
    </tr>
    <tr>
      <td><strong>Rapid Trigger Support</strong></td>
      <td>Yes (down to 0.1 mm sensitivity)</td>
      <td>Yes (down to 0.1 mm sensitivity)</td>
    </tr>
    <tr>
      <td><strong>Special Modes</strong></td>
      <td>Rapid Tap & Protection Mode</td>
      <td>Snap Tap (SOCD priority)</td>
    </tr>
    <tr>
      <td><strong>Acoustic Dampening</strong></td>
      <td>3-layer acoustic foam + factory lubed switches</td>
      <td>Sound-dampening foam + aluminum top plate</td>
    </tr>
    <tr>
      <td><strong>Onboard Display / Controls</strong></td>
      <td>OLED Smart Display + clickable metal roller</td>
      <td>Multi-function digital dial + LED indicators</td>
    </tr>
  </tbody>
</table>

<h2>1. Switch Architecture: Hall Effect vs Analog Optical</h2>
<p>The <strong>SteelSeries Apex Pro TKL Gen 3</strong> utilizes OmniPoint 3.0 Hall Effect switches. Permanent magnets in the switch stems interact with sensors on the PCB to calculate precise travel depth. Hall Effect offers extraordinarily smooth, linear key action with no physical contacts.</p>
<p>The <strong>Razer Huntsman V3 Pro</strong> uses analog optical switches. As each key descends, it progressively blocks an infrared light beam, allowing the sensor to calculate key depth. Because actuation is light-based, it is completely immune to external magnetic interference and temperature fluctuations.</p>

<h2>2. Typing Acoustics and Daily Feel</h2>
<p>Previous generations of gaming keyboards were criticized for hollow, clattery typing acoustics. SteelSeries addressed this directly in the Gen 3 revision by implementing three layers of internal acoustic foam, upgraded per-key lubrication, and reinforced stabilizers. The result is a substantially deeper, more muted sound profile suitable for shared spaces.</p>
<p>The Razer Huntsman V3 Pro offers a firmer, more tactile bottom-out feel backed by a brushed 5052 aluminum top plate. It produces a crisper, louder acoustic signature that competitive gamers often favor for immediate auditory feedback.</p>

<h2>3. Software Ecosystem and Onboard Adjustments</h2>
<p>Both manufacturers provide software suites to customize actuation curves, dual-actuation key bindings, and SOCD priority:</p>
<ul>
  <li><strong>SteelSeries GG / Engine:</strong> Allows comprehensive actuation and Rapid Tap mapping. The integrated OLED smart screen allows you to adjust actuation levels and profile settings directly on the keyboard without opening software.</li>
  <li><strong>Razer Synapse:</strong> Highly granular actuation controls with dedicated LED step gauges above the arrow keys for on-the-fly adjustment via the multi-function digital dial.</li>
</ul>

<h2>Black Friday Holiday Buying Verdict</h2>
<p>Both models routinely receive seasonal holiday promotions at major retailers including Amazon and Best Buy:</p>
<ul>
  <li><strong>Choose the SteelSeries Apex Pro TKL Gen 3</strong> if you want superior acoustic dampening, an integrated OLED display for system readouts, and the silky smoothness of Hall Effect switches for both gaming and daily typing.</li>
  <li><strong>Choose the Razer Huntsman V3 Pro</strong> if you prioritize physical tactile dials, a rigid aluminum chassis, and optical switches that operate independently of magnetic calibration.</li>
</ul>`,
      author: 'author-editor',
      status: 'published',
      publishedAt: now,
      updatedAt: now,
      featured: true
    }
  }
]

// =========================================================================
// 2. Existing Article Freshness Updates (Black Friday Buying Advice Sections)
// =========================================================================

export const ARTICLE_FRESHNESS_UPDATES: Record<string, { section: string }> = {
  'wooting-80he-vs-razer-huntsman-v3-pro': {
    section: `<h2>Black Friday 2026 Buying Advice: Wooting vs Razer</h2>
<p>During the holiday shopping season, pricing dynamics between Wooting and Razer diverge significantly:</p>
<ul>
  <li><strong>Wooting pricing reality:</strong> Wooting generally maintains consistent standard pricing year-round due to high direct-to-consumer demand. If you encounter Wooting boards on third-party marketplaces advertising deep discounts, verify seller identity and batch delivery terms. Official availability is not a discount.</li>
  <li><strong>Razer holiday promotions:</strong> The Huntsman V3 Pro line regularly receives seasonal retail promotions through authorized dealers like Amazon and Best Buy. If your holiday priority is maximizing discount value, the Huntsman V3 Pro TKL is the more likely candidate for genuine price cuts.</li>
</ul>
<p>For more comparisons, consult our <a href="/en/article/steelseries-apex-pro-tkl-gen-3-vs-razer-huntsman-v3-pro-tkl">Apex Pro Gen 3 vs Huntsman V3 Pro Showdown</a> and the <a href="/en/article/black-friday-rapid-trigger-keyboard-deals-2026">Rapid Trigger Keyboards Buying Checklist</a>.</p>`
  },

  'asus-pg27aqdm-vs-lg-27gs95qe-b': {
    section: `<h2>Black Friday 2026 Buying Advice: OLED Monitor Pricing Strategy</h2>
<p>Both the LG UltraGear 27GS95QE-B and ASUS ROG Swift PG27AQDM represent marquee holiday discount targets in the 1440p 240Hz OLED space:</p>
<ul>
  <li><strong>LG 27GS95QE-B:</strong> Historically, LG panels receive competitive holiday promotional pricing as retail inventory peaks. If you require HDMI 2.1 for PS5 or Xbox Series X or want higher sustained full-screen MLA+ luminance under $650, track LG holiday listings closely.</li>
  <li><strong>ASUS PG27AQDM:</strong> ASUS models retain MSRP slightly firmer due to their custom heatsink design and aggressive ROG aesthetics. Look for bundle promotions or authorized retailer markdowns, and verify seller warranty terms.</li>
</ul>
<p>For our complete monitor buying criteria, read the <a href="/en/article/best-black-friday-oled-gaming-monitor-deals-2026">Black Friday OLED Gaming Monitors Buying Checklist</a> and browse the ${dealsHubLink}.</p>`
  },

  'best-gaming-mouse-for-small-hands-2026': {
    section: `<h2>Black Friday 2026 Buying Checklist for Small-Hand Gamers</h2>
<p>Small gaming mice experience distinct holiday discount patterns across different brand tiers:</p>
<ul>
  <li><strong>Boutique esports mice (Pulsar & LAMZU):</strong> Specialized lightweight models like the Pulsar X2V2 Mini and LAMZU Atlantis Mini Champion Edition rarely receive massive price slashes, but authorized retailers may offer modest holiday bundles. When ordering, verify whether the bundle includes standard 1K receivers or high-speed 4K/8K dongles.</li>
  <li><strong>Mainstream budget wireless:</strong> If your holiday budget is under $40, entry-level wireless workhorses like the Logitech G305 frequently hit deep promotional lows.</li>
</ul>
<p>Compare broader palm and claw options in our <a href="/en/article/best-black-friday-gaming-mice-deals-2026">Black Friday Gaming Mice Buying Checklist</a>.</p>`
  },

  'best-wireless-gaming-headsets-2026': {
    section: `<h2>Black Friday 2026 Buying Advice: Wireless Headset Pitfalls</h2>
<p>Holiday audio shopping requires careful feature verification before checkout:</p>
<ul>
  <li><strong>Avoid discontinued revisions:</strong> Retailers frequently clear older Micro-USB headsets or 2020 editions at steep discounts. Always confirm the product model number and ensure contemporary USB-C fast charging.</li>
  <li><strong>Battery champions vs multi-device convenience:</strong> The HyperX Cloud Alpha Wireless offers an unmatched 300-hour battery reserve, while the SteelSeries Arctis Nova 7 delivers simultaneous phone and PC audio mixing. Decide your charging and usage routine before choosing a discount.</li>
</ul>
<p>Read our complete buying guide in the <a href="/en/article/best-black-friday-gaming-headset-deals-2026">Black Friday Gaming Headsets 2026 Buying Checklist</a>.</p>`
  },

  'best-1440p-gaming-monitor-2026': {
    section: `<h2>Black Friday 2026 Buying Advice: 1440p High-Refresh Sweet Spots</h2>
<p>The 27-inch 1440p category is the most contested battleground during holiday sales:</p>
<ul>
  <li><strong>OLED vs High-Refresh IPS:</strong> 1440p 240Hz OLEDs (such as LG 27GS95QE-B) deliver unmatched motion clarity and deep blacks, but require panel care. For users seeking zero burn-in anxiety with dual-PC productivity, Fast IPS models like the Gigabyte M27Q X or Alienware AW2723DF provide superb 240Hz+ gaming performance for less than half the cost.</li>
  <li><strong>Subpixel layout:</strong> Avoid discontinued budget panels with BGR layouts that blur desktop text; confirm standard RGB subpixel alignment.</li>
</ul>
<p>Track all monitor recommendations on the ${dealsHubLink}.</p>`
  }
}

// =========================================================================
// Main Execution
// =========================================================================

async function main() {
  console.log('=== Black Friday 2026 Seeding Suite ===')
  console.log(`Hot Products: ${HOT_PRODUCTS.length}`)
  console.log(`Cluster Articles: ${CLUSTER_ARTICLES.length}`)
  console.log(`New Articles: ${NEW_ARTICLES.length}`)
  console.log(`Article Freshness Updates: ${Object.keys(ARTICLE_FRESHNESS_UPDATES).length}`)
  console.log(`ASIN Updates: ${Object.keys(EXISTING_PRODUCT_UPDATES).length}`)

  const statements: string[] = []

  // 1. Products
  for (const product of HOT_PRODUCTS) {
    statements.push(`DELETE FROM content WHERE collection_id = '${COLLECTIONS.products}' AND slug = '${product.slug}';
INSERT INTO content (id, collection_id, slug, title, data, status, author_id, created_at, updated_at)
VALUES ('${product.id}', '${COLLECTIONS.products}', '${product.slug}', '${esc(product.title)}', '${json(product.data)}', 'published', 'usr-admin-001', ${now}, ${now});`)
  }

  // 2. Existing Product ASINs
  for (const [slug, update] of Object.entries(EXISTING_PRODUCT_UPDATES)) {
    statements.push(`UPDATE content 
SET data = json_set(data, '$.affiliateLinks.amazon', 'https://www.amazon.com/dp/${update.asin}'),
    updated_at = ${now}
WHERE collection_id = '${COLLECTIONS.products}' AND slug = '${slug}';`)
  }

  // 3. Cluster Articles (Mice & Headsets)
  for (const article of CLUSTER_ARTICLES) {
    statements.push(`DELETE FROM content WHERE collection_id = '${COLLECTIONS.articles}' AND slug = '${article.slug}';
INSERT INTO content (id, collection_id, slug, title, data, status, author_id, created_at, updated_at)
VALUES ('${article.id}', '${COLLECTIONS.articles}', '${article.slug}', '${esc(article.title)}', '${json(article.data)}', 'published', 'usr-admin-001', ${now}, ${now});`)
  }

  // 4. New Articles (Traps Guide & Showdown)
  for (const article of NEW_ARTICLES) {
    statements.push(`DELETE FROM content WHERE collection_id = '${COLLECTIONS.articles}' AND slug = '${article.slug}';
INSERT INTO content (id, collection_id, slug, title, data, status, author_id, created_at, updated_at)
VALUES ('${article.id}', '${COLLECTIONS.articles}', '${article.slug}', '${esc(article.title)}', '${json(article.data)}', 'published', 'usr-admin-001', ${now}, ${now});`)
  }

  // 5. Existing Article Freshness Updates
  for (const [slug, update] of Object.entries(ARTICLE_FRESHNESS_UPDATES)) {
    // Append the section to existing content if not already present
    statements.push(`UPDATE content
SET data = json_set(data, '$.content', json_extract(data, '$.content') || '\n' || '${esc(update.section)}'),
    updated_at = ${now}
WHERE collection_id = '${COLLECTIONS.articles}' AND slug = '${slug}' AND instr(data, 'Black Friday 2026 Buying Advice') = 0;`)
  }

  const migrationSql = `-- Migration 0002: Black Friday 2026 Content Expansion\n` + statements.join('\n\n')

  // Write migration file
  mkdirSync('migrations', { recursive: true })
  const migrationPath = 'migrations/0002_black_friday_expansion.sql'
  writeFileSync(migrationPath, migrationSql)
  console.log(`\nGenerated migration file: ${migrationPath} (${statements.length} statements)`)

  // Local SQLite execution
  const localSqlitePath = '.wrangler/state/v3/d1/miniflare-D1DatabaseObject/53b4230d3f6017c80380121fc62b26caf3987ca5bc7ccc887bd246b35552c82a.sqlite'
  if (applyLocal && existsSync(localSqlitePath)) {
    console.log(`\n[Apply Local] Applying statements to local SQLite: ${localSqlitePath}...`)
    execFileSync('sqlite3', [localSqlitePath, `.read ${migrationPath}`], { encoding: 'utf8' })
    console.log('[Apply Local] Successfully executed migration on local database!')
    
    // Quick verification
    const countCheck = execFileSync('sqlite3', [localSqlitePath, "SELECT collection_id, count(*) FROM content GROUP BY collection_id;"], { encoding: 'utf8' })
    console.log('[Apply Local] Current local database content summary:\n' + countCheck.trim())
  } else if (applyLocal) {
    console.warn(`[Apply Local] Local SQLite path not found: ${localSqlitePath}`)
  }

  // Remote D1 execution
  if (applyRemote) {
    console.log('\n[Apply Remote] Executing on remote Cloudflare D1...')
    const wranglerArgs = ['d1', 'execute', 'DB', '--env', 'production', '--remote', '--file', migrationPath]
    execFileSync('npx', ['wrangler', ...wranglerArgs], { stdio: 'inherit' })
    console.log('[Apply Remote] Remote execution complete!')
  }

  if (!applyLocal && !applyRemote) {
    console.log('\nDry-run complete. Run with --apply-local to apply locally, or --apply-remote to deploy to Cloudflare D1.')
  }
}

main().catch(err => {
  console.error('[Error]:', err)
  process.exit(1)
})
