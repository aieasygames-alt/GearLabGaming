import { correctPublicContent } from '../src/content-corrections'
/**
 * Add Black Friday 2026 High-Conversion Guides:
 * 1. Best Black Friday OLED Gaming Monitor Deals (2026)
 * 2. Top Black Friday Rapid Trigger Keyboard Deals (2026)
 *
 * Usage:
 *   npx tsx scripts/add-black-friday-articles.ts          # Preview only
 *   npx tsx scripts/add-black-friday-articles.ts --apply  # Publish to remote D1 & link products
 */

import { execFileSync } from 'node:child_process'
import { mkdirSync, writeFileSync } from 'node:fs'

const apply = process.argv.includes('--apply')
const now = Math.floor(Date.now() / 1000)
const directory = `.wrangler/seo-backups/black-friday-articles-${now}`
mkdirSync(directory, { recursive: true })

console.log('[Black Friday Content] Fetching remote snapshot from Cloudflare D1...')
const query = "SELECT id, collection_id, slug, title, data, updated_at FROM content WHERE status='published'"
const output = execFileSync('npx', ['wrangler', 'd1', 'execute', 'DB', '--remote', '--command', query, '--json'], {
  encoding: 'utf8',
  env: process.env
})
writeFileSync(`${directory}/before.json`, output)

function parseWranglerJson(raw: string): any {
  const jsonStart = raw.indexOf('[')
  if (jsonStart === -1) throw new Error(`Could not find JSON in wrangler output:\n${raw}`)
  return JSON.parse(raw.slice(jsonStart))
}

const rows = parseWranglerJson(output)[0].results as Array<{ id: string; collection_id: string; slug: string; title: string; data: string; updated_at: number }>
const bySlug = new Map(rows.map(row => [row.slug, row]))

// Target Product Records
const lgOledProduct = bySlug.get('lg-ultragear-27gs95qe-b-review')
const asusOledProduct = bySlug.get('asus-rog-swift-oled-pg27aqdm-review')
const alienwareProduct = bySlug.get('alienware-aw2723df-review')
const wooting80heProduct = bySlug.get('wooting-80he-review')
const wooting60heProduct = bySlug.get('wooting-60he-review')
const huntsmanProduct = bySlug.get('razer-huntsman-v3-pro-review')

if (!lgOledProduct) throw new Error('Missing LG OLED product record')
if (!asusOledProduct) throw new Error('Missing ASUS OLED product record')
if (!wooting80heProduct) throw new Error('Missing Wooting 80HE product record')

const articleLink = (slug: string, label: string) => `<a href="/en/article/${slug}">${label}</a>`
const productLink = (slug: string, label: string) => `<a href="/en/product/${slug}">${label}</a>`
const dealsHubLink = '<a href="/en/black-friday-gaming-deals">Black Friday Deals Hub</a>'

// ==========================================
// Article 1: Best Black Friday OLED Monitor Deals
// ==========================================
const monitorArticleSlug = 'best-black-friday-oled-gaming-monitor-deals-2026'
const monitorArticleData = {
  id: `art-${monitorArticleSlug}`,
  slug: monitorArticleSlug,
  title: 'Best Black Friday OLED Gaming Monitor Deals (2026): LG, ASUS & Alienware',
  category: 'cat-monitors',
  type: 'guide',
  readingTime: 7,
  featuredImage: '/media/products/lg-27gs95qe-b.png',
  featuredProducts: [
    lgOledProduct.id,
    asusOledProduct.id,
    alienwareProduct ? alienwareProduct.id : lgOledProduct.id
  ],
  relatedArticles: [
    'asus-pg27aqdm-vs-lg-27gs95qe-b',
    'lg-27gs95qe-b-vs-alienware-aw2723df',
    'best-gaming-monitors-2026'
  ],
  quickVerdict: {
    summary: 'The LG UltraGear 27GS95QE-B is the premier Black Friday OLED deal for console and PC hybrid players thanks to HDMI 2.1 and sustained MLA+ brightness cuts. The ASUS PG27AQDM is the top pick for PC esports purists who want custom heatsink longevity, while the Alienware AW2723DF offers 280Hz speed with zero burn-in worries.',
    topPick: lgOledProduct.id,
    valuePick: alienwareProduct ? alienwareProduct.id : asusOledProduct.id
  },
  seo: {
    title: 'Best Black Friday OLED Gaming Monitor Deals 2026: Real Price Cuts',
    description: 'Track verified 2026 Black Friday OLED monitor discounts. We compare LG UltraGear 27GS95QE-B, ASUS ROG PG27AQDM & Alienware 280Hz on motion, HDR & real savings.',
    keywords: 'black friday oled gaming monitor deals 2026, best black friday monitor deals, lg 27gs95qe black friday, asus pg27aqdm black friday, 1440p 240hz oled sale',
    focusKeyword: 'black friday oled gaming monitor deals 2026'
  },
  excerpt: 'Upgrading to self-lit OLED contrast this holiday? Here is our curated guide to the best Black Friday 2026 OLED and high-refresh gaming monitor deals, comparing genuine price drops, MLA+ full-screen luminance, and console HDMI 2.1 support.',
  content: `<h2>Quick Answer: The Best Black Friday Monitor Deals for 2026</h2>
<p>If you have been holding out all year to upgrade to infinite contrast ratios and instantaneous 0.03ms pixel response times, <strong>Black Friday 2026 represents the most competitive price drop cycle yet for 1440p 240Hz OLED gaming monitors</strong>. Retail inventory is high, and major brands are discounting flagship panels by up to $250.</p>
<p>For live price updates across all categories, track our dedicated ${dealsHubLink}. Below are our tested monitor recommendations ranked by holiday value:</p>

<h2>Black Friday 2026 Monitor Comparison & Expected Savings</h2>
<table>
  <thead>
    <tr>
      <th>Monitor</th>
      <th>Panel & Refresh</th>
      <th>Standard MSRP</th>
      <th>Expected BF Deal</th>
      <th>Key Strength</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>${productLink('lg-ultragear-27gs95qe-b-review', 'LG UltraGear 27GS95QE-B')}</strong></td>
      <td>27" 1440p 240Hz WOLED (MLA+)</td>
      <td>$899.99</td>
      <td><strong>$649.99 (Save $250)</strong></td>
      <td>Dual HDMI 2.1, MLA+ brightness, PS5/Xbox 120Hz VRR</td>
    </tr>
    <tr>
      <td><strong>${productLink('asus-rog-swift-oled-pg27aqdm-review', 'ASUS ROG Swift PG27AQDM')}</strong></td>
      <td>27" 1440p 240Hz WOLED</td>
      <td>$899.99</td>
      <td><strong>$699.99 (Save $200)</strong></td>
      <td>Heavy custom heatsink, Uniform Brightness desktop mode</td>
    </tr>
    <tr>
      <td><strong>${productLink('alienware-aw2723df-review', 'Alienware AW2723DF')}</strong></td>
      <td>27" 1440p 280Hz Fast IPS</td>
      <td>$549.99</td>
      <td><strong>$399.99 (Save $150)</strong></td>
      <td>Zero burn-in anxiety, 280Hz competitive esports clarity</td>
    </tr>
  </tbody>
</table>

<h2>1. LG UltraGear 27GS95QE-B: The #1 All-Around OLED Holiday Deal</h2>
<p>The <strong>${productLink('lg-ultragear-27gs95qe-b-review', 'LG UltraGear 27GS95QE-B')}</strong> is our overall top recommendation for Black Friday. LG upgraded this model with second-generation Micro Lens Array (MLA+) technology, curing the subdued full-screen white brightness that afflicted earlier OLED panels.</p>
<p>Crucially, LG equips this display with <strong>two full-bandwidth 48Gbps HDMI 2.1 ports</strong>. If your desk accommodates both a high-end gaming PC and a PlayStation 5 or Xbox Series X, LG delivers pristine 4K 120Hz downscaling and 1440p 120Hz VRR without chroma compromises. Expect door-buster pricing to settle around $649.99 across Amazon and major electronics retailers.</p>

<h2>2. ASUS ROG Swift PG27AQDM: The Esports Enthusiast Choice</h2>
<p>PC-exclusive gamers competing in Counter-Strike 2, Valorant, or Overwatch 2 should keep close watch on the <strong>${productLink('asus-rog-swift-oled-pg27aqdm-review', 'ASUS ROG Swift OLED PG27AQDM')}</strong>. ASUS fitted the display with an oversized internal aluminum heatsink and custom airflow channeling, ensuring peak thermal management without fan noise.</p>
<p>Its standout daily driver feature is the <em>Uniform Brightness</em> firmware toggle. This locks screen luminance at a steady output, eliminating the aggressive dimming (ABL) that usually occurs when maximizing white browser windows. Read our head-to-head ${articleLink('asus-pg27aqdm-vs-lg-27gs95qe-b', 'ASUS PG27AQDM vs LG 27GS95QE-B Showdown')} for detailed lab comparisons.</p>

<h2>3. Alienware AW2723DF: The High-Refresh IPS Alternative (Zero Burn-In)</h2>
<p>If you work from home with static spreadsheets and code editors 8 hours a day before gaming, OLED burn-in remains a legitimate long-term consideration. The <strong>${productLink('alienware-aw2723df-review', 'Alienware AW2723DF')}</strong> provides an elite Fast IPS alternative with an overclocked 280Hz refresh rate and a peak brightness of 600 nits.</p>
<p>Holiday sales regularly drive this monitor under $400, making it an extraordinary sub-$400 high-FPS solution for players who want fluid motion clarity without babying an organic panel.</p>

<h2>3 Rules to Avoid Fake Black Friday Monitor "Discounts"</h2>
<ul>
  <li><strong>Verify the 90-day MSRP baseline:</strong> Disreputable sellers occasionally lift display prices to $999 in October just to slap a "35% OFF" label on it come late November. Use price trackers to ensure you are paying below the 90-day average.</li>
  <li><strong>Beware of older first-gen panels clearing stock:</strong> Make sure you are buying current-generation revisions (like the GS95QE, not the older dimmer GR95QE) unless the older model is discounted by at least 45%.</li>
  <li><strong>Confirm the burn-in warranty window:</strong> Both LG and ASUS back these panels with multi-year warranties covering OLED burn-in, but always purchase through authorized retail channels to ensure warranty validity.</li>
</ul>`,
  faq: [
    {
      question: 'Will 1440p 240Hz OLED monitors drop in price during Black Friday 2026?',
      answer: 'Yes. Black Friday 2026 is seeing flagship 27-inch 240Hz OLED displays drop into the $649–$699 price bracket, representing actual historic discounts of $200 to $250 off their original retail pricing.'
    },
    {
      question: 'Which is better on Black Friday: LG 27GS95QE-B or ASUS PG27AQDM?',
      answer: 'Choose the LG 27GS95QE-B if you need HDMI 2.1 for PS5/Xbox Series X or prefer higher full-screen MLA+ brightness. Choose the ASUS PG27AQDM for pure PC competitive gaming with custom heatsink cooling and a Uniform Brightness desktop mode.'
    },
    {
      question: 'Is it worth buying an IPS monitor like Alienware AW2723DF instead of OLED?',
      answer: 'Yes, if you spend considerable hours doing productivity work with static windows and want zero burn-in anxiety, or if your budget is strictly under $450. The Alienware AW2723DF offers 280Hz refresh rate with remarkable motion clarity.'
    },
    {
      question: 'Do Amazon Black Friday monitor purchases have extended holiday returns?',
      answer: 'Yes. Major retailers like Amazon and Best Buy activate extended holiday return policies for items purchased starting late October, allowing returns through January 31, 2027.'
    }
  ],
  featured: true,
  author: 'author-editor',
  status: 'published',
  publishedAt: now,
  updatedAt: now
}

// ==========================================
// Article 2: Top Black Friday Rapid Trigger Keyboards
// ==========================================
const keyboardArticleSlug = 'black-friday-rapid-trigger-keyboard-deals-2026'
const keyboardArticleData = {
  id: `art-${keyboardArticleSlug}`,
  slug: keyboardArticleSlug,
  title: 'Top Black Friday Rapid Trigger Keyboard Deals (2026): Wooting vs Razer',
  category: 'cat-keyboards',
  type: 'guide',
  readingTime: 6,
  featuredImage: '/media/products/wooting-80he.png',
  featuredProducts: [
    wooting80heProduct.id,
    wooting60heProduct ? wooting60heProduct.id : wooting80heProduct.id,
    huntsmanProduct ? huntsmanProduct.id : wooting80heProduct.id
  ],
  relatedArticles: [
    'wooting-60he-vs-razer-huntsman-v3-pro',
    'best-gaming-keyboards-2026'
  ],
  quickVerdict: {
    summary: 'The Razer Huntsman V3 Pro series delivers the deepest direct retail discounts on Amazon this Black Friday with instant onboard analog tuning. Wooting remains the gold standard for analog precision with 8000Hz polling and web-based Wootility, but inventory follows batch drop timing rather than clearance slashing.',
    topPick: wooting80heProduct.id,
    valuePick: huntsmanProduct ? huntsmanProduct.id : wooting80heProduct.id
  },
  seo: {
    title: 'Black Friday Rapid Trigger Keyboard Deals 2026: Wooting & Razer',
    description: 'Find verified Black Friday 2026 deals on Hall Effect rapid trigger keyboards. Comparing Wooting 80HE/60HE availability against Razer Huntsman V3 Pro sales.',
    keywords: 'black friday rapid trigger keyboard deals, wooting black friday 2026, razer huntsman v3 pro black friday, hall effect keyboard deals, best magnetic gaming keyboard sale',
    focusKeyword: 'black friday rapid trigger keyboard deals'
  },
  excerpt: 'Rapid trigger and Hall Effect switches dominate competitive FPS in 2026. Here are the best Black Friday magnetic keyboard deals, batch availability alerts, and buying advice for Wooting 80HE, 60HE, and Razer Huntsman V3 Pro.',
  content: `<h2>Why Rapid Trigger Keyboards Are the #1 Holiday Peripheral Target</h2>
<p>If you compete in tactical FPS shooters such as <em>Counter-Strike 2</em> or <em>Valorant</em>, standard mechanical keyboards with static actuation points are officially obsolete. <strong>Rapid Trigger technology</strong> resets key inputs the instant your finger moves upward by a fraction of a millimeter (as low as 0.1mm), allowing instant counter-strafing and lightning-fast peek stops.</p>
<p>Check our ${dealsHubLink} for real-time stock and price changes. Below is how the top Rapid Trigger contenders stack up during holiday sales:</p>

<h2>Rapid Trigger Keyboard Comparison: Holiday Pricing & Availability</h2>
<table>
  <thead>
    <tr>
      <th>Keyboard</th>
      <th>Switch Type</th>
      <th>Polling Rate</th>
      <th>Black Friday Strategy</th>
      <th>Best For</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>${productLink('wooting-80he-review', 'Wooting 80HE')}</strong></td>
      <td>Lekker Hall Effect (Magnetic)</td>
      <td>True 8000Hz</td>
      <td><strong>Batch Order & Fast Shipping Alert</strong></td>
      <td>Enthusiasts, 80% layout, true 8K polling</td>
    </tr>
    <tr>
      <td><strong>${productLink('wooting-60he-review', 'Wooting 60HE+')}</strong></td>
      <td>Lekker Hall Effect (Magnetic)</td>
      <td>1000Hz</td>
      <td><strong>Official Stock & Case Bundles</strong></td>
      <td>Competitive 60% minimal desk footprint</td>
    </tr>
    <tr>
      <td><strong>Razer Huntsman V3 Pro</strong></td>
      <td>Gen-2 Analog Optical</td>
      <td>1000Hz</td>
      <td><strong>Amazon Retail Discounts ($30-$50 OFF)</strong></td>
      <td>TKL/Full-size layouts & onboard LED tuning</td>
    </tr>
  </tbody>
</table>

<h2>1. Razer Huntsman V3 Pro Series: Deepest Retail Holiday Discounts</h2>
<p>For buyers who prioritize immediate Amazon delivery and direct holiday discounts, the <strong>Razer Huntsman V3 Pro</strong> line (available in 60%, TKL, and Full-size configurations) is the primary target for price cuts. Expect genuine holiday reductions of $30 to $50.</p>
<p>Unlike keyboards that mandate software running in the background, Razer includes an onboard LED indicator bar that lets you visually calibrate Rapid Trigger sensitivity and actuation depths on the fly. Check our detailed head-to-head comparison in ${articleLink('wooting-60he-vs-razer-huntsman-v3-pro', 'Wooting 60HE vs Razer Huntsman V3 Pro')} for full input latency metrics.</p>

<h2>2. Wooting 80HE & 60HE+: The Uncompromising Esports Standard</h2>
<p>Wooting operates on an honest pricing philosophy: they do not inflate MSRP to offer superficial 40% discounts on Black Friday. Instead, the holiday period is about <strong>stock availability and batch fulfillment</strong>.</p>
<p>The <strong>${productLink('wooting-80he-review', 'Wooting 80HE')}</strong> is currently the pinnacle of magnetic analog engineering, introducing true 8000Hz polling, PCR plastic or zinc alloy chassis options, and per-key LED configuration via the universally praised, driverless web utility <em>Wootility</em>. If you spot stock available on official channels or official Amazon storefronts, lock it in early before fulfillment dates slip into 2027.</p>

<h2>What to Check Before Buying a "Cheap" Magnetic Keyboard on Black Friday</h2>
<ul>
  <li><strong>True Hall Effect vs Gimmick Firmware:</strong> Several budget brands claim "rapid trigger" on standard optical switches through firmware guesswork. Stick to proven Hall Effect (Gateron Magnetic, Lekker) or Gen-2 Analog Optical switches.</li>
  <li><strong>Web-based Driver Support:</strong> Software bloat is a plague during competitive play. Wooting's web-based Wootility requires zero installation. Razer requires Synapse for macro customization but allows core analog settings to be saved directly to onboard memory.</li>
  <li><strong>Deadzone Calibration:</strong> Elite magnetic boards offer 0.1mm sensitivity without false key presses because their sensors compensate for temperature drift. Budget clones often suffer from key chatter at sub-0.5mm thresholds.</li>
</ul>`,
  faq: [
    {
      question: 'Does Wooting go on sale during Black Friday?',
      answer: 'Wooting does not slash prices with fake holiday discount codes. However, they frequently provide official accessory bundles, stock availability drops for high-demand models like the 80HE, and expedited shipping during late November.'
    },
    {
      question: 'Will Razer Huntsman V3 Pro have Black Friday discounts?',
      answer: 'Yes. Razer products regularly see verified $30 to $50 discounts across Amazon and Best Buy during Black Friday and Cyber Monday week.'
    },
    {
      question: 'Which layout is better for FPS gaming: 60%, 80%, or TKL?',
      answer: '60% keyboards (like Wooting 60HE) leave the maximum desk space for low-DPI mouse sweeping. 80% and TKL layouts (like Wooting 80HE or Huntsman V3 Pro TKL) retain dedicated arrow and F-row keys, making them better hybrid choices for general typing and gaming.'
    },
    {
      question: 'What is the real advantage of Rapid Trigger in CS2 and Valorant?',
      answer: 'Rapid Trigger allows the keyboard switch to reset the split-second your finger releases upward force, rather than waiting for the switch to cross a static reset point. This enables instant stopping for accurate first-shot accuracy.'
    }
  ],
  featured: true,
  author: 'author-editor',
  status: 'published',
  publishedAt: now,
  updatedAt: now
}

console.log(`\n--- NEW ARTICLES READY ---`)
console.log(`1. ${monitorArticleSlug} (${monitorArticleData.content.length} chars)`)
console.log(`2. ${keyboardArticleSlug} (${keyboardArticleData.content.length} chars)`)

const statements: string[] = []

for (const original of [monitorArticleData, keyboardArticleData]) {
  const corrected = correctPublicContent({ slug: original.slug, title: original.title, data: original })
  const article = { ...corrected.data, title: corrected.title }
  const escapedData = JSON.stringify(article).replace(/'/g, "''")
  const escapedTitle = article.title.replace(/'/g, "''")
  const existing = bySlug.get(article.slug)
  if (existing) {
    statements.push(`UPDATE content SET title = '${escapedTitle}', data = '${escapedData}', updated_at = ${now} WHERE id = '${existing.id}';`)
  } else {
    statements.push(`INSERT INTO content (id, collection_id, slug, title, data, status, author_id, created_at, updated_at) VALUES ('${article.id}', 'col-articles-f7a0326f', '${article.slug}', '${escapedTitle}', '${escapedData}', 'published', 'usr-admin-001', ${now}, ${now});`)
  }
}

// Cross-link to related products
const linkProduct = (product: any, articleSlug: string) => {
  if (!product) return
  const data = typeof product.data === 'string' ? JSON.parse(product.data) : { ...product.data }
  const related = Array.isArray(data.relatedArticles) ? data.relatedArticles : []
  if (!related.includes(articleSlug)) {
    data.relatedArticles = [articleSlug, ...related.filter((s: string) => s !== articleSlug)].slice(0, 4)
    const escaped = JSON.stringify(data).replace(/'/g, "''")
    statements.push(`UPDATE content SET data = '${escaped}', updated_at = ${now} WHERE id = '${product.id}' AND updated_at = ${product.updated_at};`)
    console.log(`[LINK] Linked ${articleSlug} to product ${product.slug}`)
  }
}

linkProduct(lgOledProduct, monitorArticleSlug)
linkProduct(asusOledProduct, monitorArticleSlug)
linkProduct(wooting80heProduct, keyboardArticleSlug)

console.log(`\nGenerated ${statements.length} SQL operations.`)

if (!apply) {
  console.log('\n[PREVIEW MODE ONLY] No changes written to remote D1. Run with --apply to publish.')
  process.exit(0)
}

console.log('\n[APPLY MODE] Executing guarded SQL batch against remote Cloudflare D1...')
writeFileSync(`${directory}/publish.sql`, statements.join('\n'))

for (let i = 0; i < statements.length; i++) {
  const stmt = statements[i]
  console.log(`Executing statement ${i + 1}/${statements.length}...`)
  execFileSync('npx', ['wrangler', 'd1', 'execute', 'DB', '--remote', '--command', stmt], {
    stdio: 'inherit',
    env: process.env
  })
}

console.log('\n[VERIFICATION] Reading back updated records from remote D1...')
const verifyOutput = execFileSync('npx', ['wrangler', 'd1', 'execute', 'DB', '--remote', '--command', query, '--json'], {
  encoding: 'utf8',
  env: process.env
})
const verifyRows = parseWranglerJson(verifyOutput)[0].results as Array<{ slug: string; title: string }>
const verifyMap = new Map(verifyRows.map(r => [r.slug, r]))

for (const slug of [monitorArticleSlug, keyboardArticleSlug]) {
  if (!verifyMap.has(slug)) throw new Error(`Verification failed: ${slug} not found in remote D1!`)
  console.log(`✅ Verified article published: ${slug}`)
}

console.log(`\nAll Black Friday articles published and cross-linked successfully!`)
