/**
 * Black Friday 2026 - Phase 2 Priority Content Expansion:
 *
 * 1. SteelSeries Arctis Nova 7 vs Razer BlackShark V2 Pro (2023) Showdown
 * 2. Secretlab Black Friday 2026 Buying Guide (TITAN Evo & MAGNUS Pro XL)
 * 3. Black Friday vs Cyber Monday (2026): When Should You Buy Gaming Gear?
 *
 * Usage:
 *   npx tsx scripts/add-priority-cluster-round2.ts                # Preview & generate SQL migration file
 *   npx tsx scripts/add-priority-cluster-round2.ts --apply-local  # Apply directly to local SQLite DB
 *   npx tsx scripts/add-priority-cluster-round2.ts --apply-remote # Apply to Cloudflare D1 via wrangler
 */

import { execFileSync } from 'node:child_process'
import { writeFileSync, mkdirSync, existsSync } from 'node:fs'
import { COLLECTIONS } from '../src/constants'

const applyLocal = process.argv.includes('--apply-local')
const applyRemote = process.argv.includes('--apply-remote')
const now = Math.floor(Date.now() / 1000)

const esc = (value: string) => value.replaceAll("'", "''")
const json = (value: unknown) => esc(JSON.stringify(value))

const dealsHubLink = '<a href="/en/black-friday-gaming-deals">Black Friday Deals Hub</a>'
const productLink = (slug: string, label: string) => `<a href="/en/product/${slug}">${label}</a>`

export const PRIORITY_ARTICLES = [
  // =========================================================================
  // Article 1: Arctis Nova 7 vs BlackShark V2 Pro 2023
  // =========================================================================
  {
    id: 'art-steelseries-arctis-nova-7-vs-razer-blackshark-v2-pro',
    slug: 'steelseries-arctis-nova-7-vs-razer-blackshark-v2-pro',
    title: 'SteelSeries Arctis Nova 7 vs Razer BlackShark V2 Pro (2023): Black Friday Headset Showdown',
    data: {
      title: 'SteelSeries Arctis Nova 7 vs Razer BlackShark V2 Pro (2023): Black Friday Headset Showdown',
      slug: 'steelseries-arctis-nova-7-vs-razer-blackshark-v2-pro',
      type: 'comparison',
      category: 'cat-headsets',
      readingTime: 8,
      featuredImage: '/media/articles/best-wireless-gaming-headsets-2026.webp',
      featuredProducts: [
        'prod-steelseries-arctis-nova-7-wireless',
        'prod-razer-blackshark-v2-pro-2023'
      ],
      relatedArticles: [
        'best-black-friday-gaming-headset-deals-2026',
        'best-wireless-gaming-headsets-2026',
        '7-black-friday-gaming-gear-traps-2026'
      ],
      quickVerdict: {
        summary: 'The SteelSeries Arctis Nova 7 and Razer BlackShark V2 Pro (2023) are the two heavyweight wireless headsets competing for holiday buyers in the $130-$180 range. Choose the Arctis Nova 7 if you need simultaneous 2.4GHz and Bluetooth audio mixing (chatting on phone Discord while listening to PC or console game audio) and ski-goggle headband comfort. Choose the BlackShark V2 Pro (2023) if competitive microphone clarity is your priority, thanks to its class-leading 32kHz wideband mic, longer 70-hour battery life, and superior passive noise isolation.',
        topPick: 'prod-steelseries-arctis-nova-7-wireless',
        valuePick: 'prod-razer-blackshark-v2-pro-2023'
      },
      seo: {
        title: 'Arctis Nova 7 vs BlackShark V2 Pro 2023 (Black Friday)',
        description: 'Direct comparison of SteelSeries Arctis Nova 7 vs Razer BlackShark V2 Pro (2023). Compare microphone clarity, simultaneous Bluetooth, battery, and comfort.',
        keywords: 'steelseries arctis nova 7 vs razer blackshark v2 pro 2023, arctis nova 7 vs blackshark v2 pro, best black friday wireless headset, wireless gaming headset showdown 2026',
        focusKeyword: 'steelseries arctis nova 7 vs razer blackshark v2 pro 2023'
      },
      excerpt: 'Comparing the two premier mid-to-high-end wireless gaming headsets for Black Friday 2026. We break down simultaneous Bluetooth mixing, 32kHz broadcast microphone performance, battery life, and holiday retail pitfalls.',
      content: `<h2>Quick Overview: The Benchmark $150 Wireless Headset Battle</h2>
<p>In the mid-tier wireless gaming audio market, two models dominate community discussions and holiday wishlists: the <strong>${productLink('steelseries-arctis-nova-7-wireless-review', 'SteelSeries Arctis Nova 7 Wireless')}</strong> and the <strong>${productLink('razer-blackshark-v2-pro-2023-review', 'Razer BlackShark V2 Pro (2023 Revision)')}</strong>.</p>
<p>Both models retail with standard MSRPs between $180 and $200 and frequently receive promotional holiday discounts pushing them into the $130 to $160 range. However, their engineering priorities address completely different gaming lifestyles. For cross-category purchasing checklists, visit our ${dealsHubLink} and the <a href="/en/article/best-black-friday-gaming-headset-deals-2026">Black Friday Headsets Buying Checklist</a>.</p>

<h2>Key Specification Comparison</h2>
<table>
  <thead>
    <tr>
      <th>Feature</th>
      <th>SteelSeries Arctis Nova 7</th>
      <th>Razer BlackShark V2 Pro (2023)</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Wireless Connectivity</strong></td>
      <td>Simultaneous 2.4GHz + Bluetooth</td>
      <td>2.4GHz OR Bluetooth (Switchable)</td>
    </tr>
    <tr>
      <td><strong>Microphone Architecture</strong></td>
      <td>ClearCast Gen 2 (Retractable, 16kHz)</td>
      <td>HyperClear Super Wideband (Detachable, 32kHz)</td>
    </tr>
    <tr>
      <td><strong>Battery Endurance</strong></td>
      <td>Up to 38 Hours (Fast charge: 15 min = 6h)</td>
      <td>Up to 70 Hours (USB-C)</td>
    </tr>
    <tr>
      <td><strong>Ear Cushion Material</strong></td>
      <td>AirWeave breathable fabric</td>
      <td>Ultra-soft breathable memory foam</td>
    </tr>
    <tr>
      <td><strong>Noise Isolation</strong></td>
      <td>Moderate (Open feel)</td>
      <td>High (Deep oval closed-back seal)</td>
    </tr>
    <tr>
      <td><strong>Weight</strong></td>
      <td>325g</td>
      <td>320g</td>
    </tr>
  </tbody>
</table>

<h2>1. Audio Connectivity: Simultaneous Mixing vs Switched Modes</h2>
<p>The single most defining operational difference lies in Bluetooth implementation:</p>
<ul>
  <li><strong>SteelSeries Arctis Nova 7:</strong> Supports <em>simultaneous dual-audio streaming</em>. You can play a game on your PC or PlayStation over the 2.4GHz USB-C dongle while simultaneously connected via Bluetooth to your smartphone. This allows you to answer phone calls, listen to podcasts, or chat on mobile Discord without interrupting in-game sound.</li>
  <li><strong>Razer BlackShark V2 Pro (2023):</strong> Uses a switchable SmartSwitch button. It can store both connections, but you cannot hear both audio streams at the same time; tapping the button toggles between your PC and phone.</li>
</ul>

<h2>2. Squad Communication and Microphone Clarity</h2>
<p>If you play competitive team shooters (Valorant, CS2, Rainbow Six Siege) where your callouts must cut through chaotic voice channels, the <strong>BlackShark V2 Pro (2023) is the decisive winner</strong>. Its 32kHz sampling capsule captures a full vocal frequency spectrum, matching the fidelity of entry-level dedicated USB desktop microphones.</p>
<p>The Arctis Nova 7 uses a retractable ClearCast Gen 2 bidirectional microphone. It features onboard AI background noise suppression, making it competent for general Discord sessions, but it sounds noticeably more compressed than the Razer capsule.</p>

<h2>3. Comfort, Fit, and Daily Ergonomics</h2>
<p>Comfort is subjective and depends on your head shape:</p>
<ul>
  <li><strong>Arctis Nova 7:</strong> Features SteelSeries' signature ski-goggle elastic suspension band. The weight is evenly distributed across your skull without pressure points, and the AirWeave cloth ear pads keep ears cool during long sessions. The earcups also swivel completely flat around your neck when resting.</li>
  <li><strong>BlackShark V2 Pro (2023):</strong> Uses traditional slider wire arms with deep, plush memory foam earcups. It creates a tighter acoustic seal that passively isolates household noise, but exerts slightly more lateral clamping force.</li>
</ul>

<h2>4. Holiday Buying Advice: Avoid the 2020 Revision Trap</h2>
<p>When searching for Black Friday deals on the BlackShark V2 Pro, beware of deep discounts on older inventory. Retailers frequently discount the original 2020 version. The older model features an outdated Micro-USB charging port and a standard 16kHz microphone. Always check that the listing explicitly specifies the <strong>2023 edition with USB-C and Bluetooth</strong>.</p>

<h2>Holiday Verdict: Which Headset Should You Buy?</h2>
<ul>
  <li><strong>Buy the SteelSeries Arctis Nova 7</strong> if you want cross-device audio mixing, love the ski-goggle suspension comfort, and need a discreet retractable mic that tucks completely inside the earcup for casual listening.</li>
  <li><strong>Buy the Razer BlackShark V2 Pro (2023)</strong> if you want tour-grade microphone broadcast clarity, passive noise isolation, and a 70-hour battery life that easily lasts over a week between charges.</li>
</ul>`,
      author: 'author-editor',
      status: 'published',
      publishedAt: now,
      updatedAt: now,
      featured: true
    }
  },

  // =========================================================================
  // Article 2: Secretlab Black Friday 2026 Buying Guide
  // =========================================================================
  {
    id: 'art-secretlab-black-friday-buying-guide-2026',
    slug: 'secretlab-black-friday-buying-guide-2026',
    title: 'Secretlab Black Friday 2026 Buying Guide: TITAN Evo & MAGNUS Pro XL Deals',
    data: {
      title: 'Secretlab Black Friday 2026 Buying Guide: TITAN Evo & MAGNUS Pro XL Deals',
      slug: 'secretlab-black-friday-buying-guide-2026',
      type: 'guide',
      category: 'cat-chairs-001',
      readingTime: 9,
      featuredImage: '/media/products/secretlab-titan-evo-review.webp',
      featuredProducts: [
        'prod-secretlab-titan-evo',
        'prod-secretlab-magnus-pro-xl'
      ],
      relatedArticles: [
        'best-gaming-accessories-for-pc-2026',
        '7-black-friday-gaming-gear-traps-2026',
        'gaming-peripherals-for-pc-buying-guide-2026'
      ],
      quickVerdict: {
        summary: 'Secretlab runs its most aggressive annual promotions during Black Friday, discounting both the flagship TITAN Evo ergonomic gaming chair and the motorized MAGNUS Pro / Pro XL metal desk. Our guide details critical buying choices before ordering: SoftWeave Plus fabric versus NEO Hybrid leatherette, Regular versus XL sizing boundaries, and essential versus optional magnetic cable management accessories.',
        topPick: 'prod-secretlab-titan-evo',
        valuePick: 'prod-secretlab-magnus-pro-xl'
      },
      seo: {
        title: 'Secretlab Black Friday 2026 Deals: TITAN Evo & MAGNUS Pro',
        description: 'Maximize Secretlab Black Friday 2026 discounts. We audit TITAN Evo chair fabric vs leatherette, Regular vs XL sizing, and MAGNUS Pro XL motorized desk upgrades.',
        keywords: 'secretlab black friday 2026, secretlab titan evo black friday, secretlab magnus pro xl deal, secretlab holiday sale, best gaming chair black friday',
        focusKeyword: 'secretlab black friday 2026'
      },
      excerpt: 'Upgrading your battlestation ergonomics this holiday? Here is our comprehensive guide to Secretlab Black Friday discounts on the TITAN Evo chair and MAGNUS Pro XL desk, covering upholstery, sizing, and cable management.',
      content: `<h2>Secretlab Holiday Promotions: What to Expect in 2026</h2>
<p>Unlike peripheral makers who distribute inventory across dozens of big-box retailers, Secretlab primarily operates on a direct-to-consumer model. As a result, <strong>Black Friday and Cyber Monday represent their single largest official promotional cycle of the calendar year</strong>, typically offering direct price reductions between $50 and $150 alongside accessory bundling offers.</p>
<p>If you are planning to invest in a premium ergonomic gaming chair or an all-metal motorized sit-to-stand desk, use this editorial guide to make informed configuration choices. Track all holiday deals on our ${dealsHubLink}.</p>

<h2>1. Secretlab TITAN Evo: Upholstery & Size Selection</h2>
<p>The ${productLink('secretlab-titan-evo-review', 'Secretlab TITAN Evo')} is one of the most widely recognized premium gaming chairs on the market, combining firm ergonomic posture correction with a 4-way internal lumbar support system and magnetic memory foam head pillow.</p>

<h3>SoftWeave Plus Fabric vs NEO Hybrid Leatherette</h3>
<ul>
  <li><strong>SoftWeave Plus Fabric:</strong> Engineered from high-tensile yarn fibers inspired by performance athletic footwear. It is substantially more breathable than faux leather, making it the superior choice if you live in warm climates or tend to sit for 8+ hour stretches without air conditioning. It is also significantly more scratch-resistant if you have pets.</li>
  <li><strong>NEO Hybrid Leatherette:</strong> Mimics the supple texture of Nappa leather while offering 12x the durability of standard PU leather. It is virtually impervious to liquid spills and wipes clean in seconds, making it ideal if you consume snacks or drinks at your desk.</li>
</ul>

<h3>Size Matters: Small vs Regular vs XL</h3>
<p>Never pick a size based purely on seat width; choose based on height and spinal fit to ensure the integrated lumbar curve aligns with your lower back:</p>
<table>
  <thead>
    <tr>
      <th>Size</th>
      <th>Recommended Height</th>
      <th>Recommended Weight</th>
      <th>Wheelbase & Gas Lift</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>Small</strong></td>
      <td>Under 5'6" (&lt;169 cm)</td>
      <td>Under 200 lbs (&lt;90 kg)</td>
      <td>Shorter hydraulic piston</td>
    </tr>
    <tr>
      <td><strong>Regular</strong></td>
      <td>5'7" – 6'2" (170 – 189 cm)</td>
      <td>Under 220 lbs (&lt;100 kg)</td>
      <td>Standard class-4 piston</td>
    </tr>
    <tr>
      <td><strong>XL</strong></td>
      <td>5'11" – 6'9" (181 – 205 cm)</td>
      <td>175 – 395 lbs (80 – 180 kg)</td>
      <td>Heavy-duty reinforced piston & wide base</td>
    </tr>
  </tbody>
</table>

<h2>2. Secretlab MAGNUS Pro & Pro XL: The Motorized Desk Benchmark</h2>
<p>The ${productLink('secretlab-magnus-pro-xl-review', 'Secretlab MAGNUS Pro XL')} sets the benchmark for clean desk setups by integrating an internal electrical power column through its left desk leg. You plug a single power cord into the wall at the floor level, and an outlet strip on the desktop powers your entire rig.</p>

<h3>Key Features to Consider</h3>
<ul>
  <li><strong>Full-Length Cable Tray:</strong> A concealed rear hinged cover conceals power strips, power bricks, and cable clutter entirely out of sight.</li>
  <li><strong>Magnetic Ecosystem:</strong> The entire steel desk surface accommodates magnetic desk mats (MAGPAD), magnetic cable anchors, and under-desk headphone hangers.</li>
  <li><strong>Standard (59") vs XL (70"):</strong> If you run dual 27-inch monitors, the standard 59-inch MAGNUS Pro is adequate. If you use a 34-inch ultrawide or triple-monitor setup with large studio monitor speakers, the 70-inch Pro XL provides essential surface freedom.</li>
</ul>

<h2>3. Secretlab Accessories: What to Buy vs What to Skip</h2>
<ul>
  <li><strong>Essential Add-on:</strong> The <em>Secretlab Magnetic Cable Management Bundle</em> (magnetic anchors + cable sheaths) is critical to getting the full value out of the MAGNUS tray.</li>
  <li><strong>Essential for Monitors:</strong> The <em>Secretlab Single/Dual Heavy Duty Monitor Arm</em>. Because the rear cable tray has a narrow clamp access gap, third-party monitor arms often do not fit cleanly.</li>
  <li><strong>Safe to Skip:</strong> Premium RGB lighting strips and branded magnetic skin covers carry high price markups and can be added later without missing core functionality.</li>
</ul>

<h2>Holiday Shipping and Lead Times</h2>
<p>Because chairs and metal desks are heavy freight items (the MAGNUS Pro XL ships in two heavy boxes exceeding 150 lbs total), warehouse fulfillment queues fill rapidly during Black Friday week. If you need your chair or desk assembled before the Christmas holidays, submit your order during the early Black Friday promotional tier rather than waiting for Cyber Monday clearance.</p>`,
      author: 'author-editor',
      status: 'published',
      publishedAt: now,
      updatedAt: now,
      featured: true
    }
  },

  // =========================================================================
  // Article 3: Black Friday vs Cyber Monday (2026)
  // =========================================================================
  {
    id: 'art-black-friday-vs-cyber-monday-gaming-gear-2026',
    slug: 'black-friday-vs-cyber-monday-gaming-gear-2026',
    title: 'Black Friday vs Cyber Monday (2026): When Should You Buy Gaming Gear?',
    data: {
      title: 'Black Friday vs Cyber Monday (2026): When Should You Buy Gaming Gear?',
      slug: 'black-friday-vs-cyber-monday-gaming-gear-2026',
      type: 'guide',
      category: 'cat-accessories',
      readingTime: 7,
      featuredImage: '/media/articles/best-gaming-accessories-pc-2026.webp',
      featuredProducts: [
        'prod-logitech-g502-x-lightspeed',
        'prod-steelseries-apex-pro-tkl-gen-3',
        'prod-gigabyte-m27q-x',
        'prod-steelseries-arctis-nova-7-wireless'
      ],
      relatedArticles: [
        '7-black-friday-gaming-gear-traps-2026',
        'best-black-friday-oled-gaming-monitor-deals-2026',
        'black-friday-rapid-trigger-keyboard-deals-2026'
      ],
      quickVerdict: {
        summary: 'Should you buy on Black Friday or hold out for Cyber Monday? For physical PC gaming hardware—OLED monitors, esports mice, magnetic keyboards, and wireless headsets—Black Friday is the definitive window. Retail inventory is at peak depth, and premier models rarely see steeper cuts on Cyber Monday. Delaying until Cyber Monday risks stockouts, backorders, and settling for secondary colorways or switches.',
        topPick: 'prod-logitech-g502-x-lightspeed',
        valuePick: 'prod-gigabyte-m27q-x'
      },
      seo: {
        title: 'Black Friday vs Cyber Monday 2026: When to Buy PC Gear?',
        description: 'Deciding between Black Friday and Cyber Monday for PC gear? Learn when to buy monitors, mice, and keyboards to avoid holiday stockouts and backorders.',
        keywords: 'black friday vs cyber monday gaming gear 2026, should i wait for cyber monday pc deals, cyber monday vs black friday monitors, gaming peripherals holiday sale timing',
        focusKeyword: 'black friday vs cyber monday gaming gear 2026'
      },
      excerpt: 'Wondering whether to pull the trigger on Black Friday or hold out for Cyber Monday? We break down historical retail inventory patterns, price match guarantees, and category timing strategies.',
      content: `<h2>The Dilemma: Buy Now or Wait for Cyber Monday?</h2>
<p>Every November, PC gamers face the same hesitation: <em>"If I buy this monitor or keyboard on Black Friday, will it drop another $30 on Cyber Monday?"</em></p>
<p>Historically, the distinction between Black Friday and Cyber Monday has evolved. What began as an in-store versus online division has merged into a unified 10-day promotional event. However, inventory dynamics between hardware categories differ sharply. Below is our strategic timing guide for holiday shoppers. Track all verified gear checklists on the ${dealsHubLink}.</p>

<h2>The General Rule: Black Friday for Hardware, Cyber Monday for Digital</h2>
<p>For high-demand, physical PC hardware—flagship OLED gaming monitors, ultralight wireless mice, magnetic rapid-trigger keyboards, and premium headsets—<strong>Black Friday is virtually always the superior purchasing window</strong>.</p>
<p>Cyber Monday primarily specializes in digital software, digital game store sales (Steam, Epic Games), software subscriptions, entry-level accessory bundles, and warehouse clearance of remaining configurations. Retailers rarely lower prices further on high-demand flagship hardware between Friday and Monday.</p>

<h2>Category-by-Category Timing Strategy</h2>

<h3>1. Gaming Monitors (OLED & High-Refresh 1440p) -> BUY ON BLACK FRIDAY</h3>
<p>Monitors require significant warehouse freight space. Retailers like Amazon and Best Buy aggressively price their allocations for ${productLink('lg-ultragear-27gs95qe-b-review', 'LG OLEDs')} and ${productLink('gigabyte-m27q-x-review', 'Gigabyte 240Hz Fast IPS')} panels leading into Black Friday. Popular displays routinely sell out before Sunday evening. If a monitor reaches your pre-determined budget target on Black Friday, purchase it immediately.</p>

<h3>2. Flagship Esports Mice & Keyboards -> BUY ON BLACK FRIDAY</h3>
<p>Specific hardware variants—such as white colorways, ANSI layouts, or models with bundled 8000Hz dongles (like the ${productLink('razer-viper-v3-pro-review', 'Viper V3 Pro')} or ${productLink('steelseries-apex-pro-tkl-gen-3-review', 'Apex Pro TKL Gen 3')})—experience sharp supply depletion. By Cyber Monday, buyers are frequently forced to settle for secondary switch types or face extended backorders.</p>

<h3>3. Budget Peripherals & General Accessories -> SAFE TO WAIT</h3>
<p>If you are shopping for basic desk pads, replacement cables, USB microphones, or entry-level secondary mice under $30, Cyber Monday frequently introduces flash coupons or multi-item volume discounts.</p>

<h2>Why You Don't Need to Fear Post-Black Friday Price Drops</h2>
<p>Many shoppers hesitate out of fear of buyer's remorse. However, major holiday retailer terms significantly reduce this risk:</p>
<ul>
  <li><strong>Extended Holiday Return Windows:</strong> Major authorized merchants (including Amazon and Best Buy) typically extend return windows for items purchased in November until mid-to-late January.</li>
  <li><strong>Automated Holiday Price Matching:</strong> Many retailers offer price adjustment guarantees. If the exact same SKU drops in price between Black Friday and Cyber Monday, you can request a price adjustment refund through customer support without returning the physical box.</li>
</ul>

<h2>The 4-Step Action Plan for Holiday Week</h2>
<ol>
  <li><strong>Set a Target Price Cap:</strong> Determine the maximum delivered price you are willing to spend on your target display, mouse, or keyboard before sale week begins.</li>
  <li><strong>Verify the Exact Model Revision:</strong> Consult our <a href="/en/article/7-black-friday-gaming-gear-traps-2026">7 Black Friday Gaming Gear Traps</a> to ensure you are not buying outdated Micro-USB inventory or BGR subpixel panels.</li>
  <li><strong>Pull the Trigger When Target Hits:</strong> If your target hardware drops into your acceptable budget range on Black Friday, order it immediately to lock in stock.</li>
  <li><strong>Check Cyber Monday Morning:</strong> Perform a quick check on Cyber Monday. If an unexpected additional discount appears, request an automated price match adjustment.</li>
</ol>`,
      author: 'author-editor',
      status: 'published',
      publishedAt: now,
      updatedAt: now,
      featured: true
    }
  }
]

async function main() {
  console.log('=== Black Friday 2026 Priority Round 2 Seeding ===')
  console.log(`Adding ${PRIORITY_ARTICLES.length} new high-priority articles...`)

  const statements: string[] = []

  for (const article of PRIORITY_ARTICLES) {
    statements.push(`DELETE FROM content WHERE collection_id = '${COLLECTIONS.articles}' AND slug = '${article.slug}';
INSERT INTO content (id, collection_id, slug, title, data, status, author_id, created_at, updated_at)
VALUES ('${article.id}', '${COLLECTIONS.articles}', '${article.slug}', '${esc(article.title)}', '${json(article.data)}', 'published', 'usr-admin-001', ${now}, ${now});`)
  }

  const migrationSql = `-- Migration 0003: Priority Content Expansion Round 2\n` + statements.join('\n\n')

  mkdirSync('migrations', { recursive: true })
  const migrationPath = 'migrations/0003_priority_content_expansion.sql'
  writeFileSync(migrationPath, migrationSql)
  console.log(`\nGenerated migration file: ${migrationPath} (${statements.length} statements)`)

  const localSqlitePath = '.wrangler/state/v3/d1/miniflare-D1DatabaseObject/53b4230d3f6017c80380121fc62b26caf3987ca5bc7ccc887bd246b35552c82a.sqlite'
  if (applyLocal && existsSync(localSqlitePath)) {
    console.log(`\n[Apply Local] Applying statements to local SQLite: ${localSqlitePath}...`)
    execFileSync('sqlite3', [localSqlitePath, `.read ${migrationPath}`], { encoding: 'utf8' })
    console.log('[Apply Local] Successfully executed migration on local database!')

    const countCheck = execFileSync('sqlite3', [localSqlitePath, "SELECT collection_id, count(*) FROM content GROUP BY collection_id;"], { encoding: 'utf8' })
    console.log('[Apply Local] Current local database content summary:\n' + countCheck.trim())
  } else if (applyLocal) {
    console.warn(`[Apply Local] Local SQLite path not found: ${localSqlitePath}`)
  }

  if (applyRemote) {
    console.log('\n[Apply Remote] Executing on remote Cloudflare D1...')
    const wranglerArgs = ['d1', 'execute', 'DB', '--remote', '--file', migrationPath]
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
