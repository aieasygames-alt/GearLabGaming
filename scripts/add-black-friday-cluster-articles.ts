/**
 * Add Black Friday 2026 Thematic Buying Guide Articles:
 * 1. Black Friday Gaming Headsets 2026: Wireless Audio Buying Checklist
 * 2. Black Friday Gaming Mice 2026: Ergonomic and Esports Buying Checklist
 *
 * Usage:
 *   npx tsx scripts/add-black-friday-cluster-articles.ts          # Preview only
 *   npx tsx scripts/add-black-friday-cluster-articles.ts --apply  # Apply to local D1
 *   npx tsx scripts/add-black-friday-cluster-articles.ts --remote --apply # Apply to remote D1
 */

import { execFileSync } from 'node:child_process'
import { COLLECTIONS } from '../src/constants'

const apply = process.argv.includes('--apply')
const remote = process.argv.includes('--remote')
const now = Math.floor(Date.now() / 1000)

const esc = (value: string) => value.replaceAll("'", "''")
const json = (value: unknown) => esc(JSON.stringify(value))

const dealsHubLink = '<a href="/en/black-friday-gaming-deals">Black Friday Deals Hub</a>'
const productLink = (slug: string, label: string) => `<a href="/en/product/${slug}">${label}</a>`

export const ARTICLES = [
  // ==========================================
  // Article 1: Gaming Headsets
  // ==========================================
  {
    id: 'art-best-black-friday-gaming-headset-deals-2026',
    slug: 'best-black-friday-gaming-headset-deals-2026',
    title: 'Black Friday Gaming Headsets 2026: Wireless Audio Buying Checklist',
    data: {
      title: 'Black Friday Gaming Headsets 2026: Wireless Audio Buying Checklist',
      slug: 'best-black-friday-gaming-headset-deals-2026',
      type: 'guide',
      category: 'cat-headsets',
      readingTime: 8,
      featuredImage: '/media/products/steelseries-arctis-nova-7-wireless.webp',
      featuredProducts: [
        'prod-steelseries-arctis-nova-7-wireless',
        'prod-razer-blackshark-v2-pro-2023',
        'prod-hyperx-cloud-alpha-wireless'
      ],
      relatedArticles: [
        'best-wireless-gaming-headsets-2026',
        'best-black-friday-oled-gaming-monitor-deals-2026',
        'black-friday-rapid-trigger-keyboard-deals-2026'
      ],
      quickVerdict: {
        summary: 'The SteelSeries Arctis Nova 7 Wireless is our top versatile recommendation for players needing simultaneous Bluetooth and 2.4GHz audio across PC and consoles. Competitive FPS players who prioritize squad microphone clarity should shortlist the Razer BlackShark V2 Pro (2023), while gamers who want to charge their headset only a few times per year will find the 300-hour HyperX Cloud Alpha Wireless unmatched.',
        topPick: 'prod-steelseries-arctis-nova-7-wireless',
        valuePick: 'prod-hyperx-cloud-alpha-wireless'
      },
      seo: {
        title: 'Black Friday Gaming Headsets 2026: Wireless Audio Checklist',
        description: 'Prepare for Black Friday gaming headset deals. We compare SteelSeries Arctis Nova 7, Razer BlackShark V2 Pro, and HyperX 300-hour battery life.',
        keywords: 'black friday gaming headset deals 2026, wireless gaming headset deals, arctis nova 7 black friday, blackshark v2 pro holiday deal',
        focusKeyword: 'black friday gaming headset deals 2026'
      },
      excerpt: 'Shopping for a wireless gaming headset this holiday? Use our editorial buying checklist to compare battery workflows, microphone clarity, multi-platform console dongles, and delivered retailer terms.',
      content: `<h2>Quick Overview: How to Choose a Wireless Headset This Black Friday</h2>
<p>Wireless audio is one of the most heavily discounted categories during the holiday shopping season. However, high advertised discounts often mask discontinued inventory, Micro-USB charging ports, or limited platform compatibility. Before jumping on a markdown, use this editorial checklist to identify the exact feature set that matches your routine.</p>
<p>Track all our verified peripheral guides on the ${dealsHubLink}. Below are our top holiday headset recommendations ranked by use case:</p>

<h2>Key Wireless Headset Models to Watch</h2>
<table>
  <thead>
    <tr>
      <th>Model</th>
      <th>Primary Strength</th>
      <th>Battery Life</th>
      <th>Platform Fit</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>${productLink('steelseries-arctis-nova-7-wireless-review', 'SteelSeries Arctis Nova 7')}</strong></td>
      <td>Simultaneous 2.4GHz + Bluetooth mixing</td>
      <td>38 Hours (Fast charge)</td>
      <td>PC, Switch, PS5 (7X for Xbox)</td>
    </tr>
    <tr>
      <td><strong>${productLink('razer-blackshark-v2-pro-2023-review', 'Razer BlackShark V2 Pro (2023)')}</strong></td>
      <td>32kHz broadcast wideband microphone</td>
      <td>70 Hours</td>
      <td>PC, PS5, Switch</td>
    </tr>
    <tr>
      <td><strong>${productLink('hyperx-cloud-alpha-wireless-review', 'HyperX Cloud Alpha Wireless')}</strong></td>
      <td>Class-leading battery endurance</td>
      <td>300 Hours</td>
      <td>PC, PS5, PS4</td>
    </tr>
    <tr>
      <td><strong>${productLink('hyperx-cloud-iii-wireless-review', 'HyperX Cloud III Wireless')}</strong></td>
      <td>Straightforward comfort and reliability</td>
      <td>120 Hours</td>
      <td>PC, PS5, Switch</td>
    </tr>
  </tbody>
</table>

<h2>Essential Buying Checks Before Checkout</h2>
<h3>1. Dual Wireless vs Single 2.4GHz Connection</h3>
<p>If you want to answer phone calls or stream music from your smartphone while listening to PC game sound, prioritize simultaneous dual wireless on the ${productLink('steelseries-arctis-nova-7-wireless-review', 'SteelSeries Arctis Nova 7')}. If you only game on a desktop PC, dedicated single-dongle models like the ${productLink('hyperx-cloud-alpha-wireless-review', 'Cloud Alpha Wireless')} save cost while providing vastly longer battery reserves.</p>

<h3>2. Watch Out for Legacy Revisions</h3>
<p>Retailers frequently clear out older inventory during Black Friday. Always check the model suffix and release year. For example, ensure you are looking at the 2023 revision of the ${productLink('razer-blackshark-v2-pro-2023-review', 'BlackShark V2 Pro')} with USB-C and the 32kHz microphone capsule, rather than the 2020 Micro-USB model.</p>

<h3>3. Console Compatibility and Audio Security Chips</h3>
<p>Xbox requires a proprietary security protocol. Standard USB-C dongles will work on PlayStation and PC, but will not transmit audio to Xbox Series X|S. If you game across platforms, verify whether you need an Xbox-specific edition (such as Nova 7X).</p>

<h2>Holiday Purchasing Strategy</h2>
<p>Set a strict target price between $120 and $160 for premium wireless headsets. If merchant stock sells out, keep your existing audio setup rather than compromising on comfort. Check the retailer's holiday return window (many major retailers extend return deadlines into January).</p>`,
      author: 'author-editor',
      status: 'published',
      publishedAt: now,
      updatedAt: now,
      featured: true
    }
  },

  // ==========================================
  // Article 2: Gaming Mice
  // ==========================================
  {
    id: 'art-best-black-friday-gaming-mice-deals-2026',
    slug: 'best-black-friday-gaming-mice-deals-2026',
    title: 'Black Friday Gaming Mice 2026: Ergonomic and Esports Buying Checklist',
    data: {
      title: 'Black Friday Gaming Mice 2026: Ergonomic and Esports Buying Checklist',
      slug: 'best-black-friday-gaming-mice-deals-2026',
      type: 'guide',
      category: 'cat-mice',
      readingTime: 8,
      featuredImage: '/media/products/razer-deathadder-v3-pro.webp',
      featuredProducts: [
        'prod-razer-deathadder-v3-pro',
        'prod-logitech-g502-x-lightspeed',
        'prod-razer-viper-v3-pro',
        'prod-logitech-g-pro-x-superlight-2'
      ],
      relatedArticles: [
        'how-to-choose-gaming-mouse-2026',
        'best-gaming-mouse-for-small-hands-2026',
        'logitech-g-pro-x-superlight-2-vs-pulsar-x2v2-mini'
      ],
      quickVerdict: {
        summary: 'For tactical FPS players with medium-to-large hands seeking an ergonomic right-hand shell, the Razer DeathAdder V3 Pro is the standout holiday target. If you prefer a symmetrical shape with native 8000Hz polling, compare the Razer Viper V3 Pro with the proven Logitech G PRO X SUPERLIGHT 2. Players who need multi-button utility and daily productivity comfort should look for discounts on the Logitech G502 X LIGHTSPEED.',
        topPick: 'prod-razer-deathadder-v3-pro',
        valuePick: 'prod-logitech-g502-x-lightspeed'
      },
      seo: {
        title: 'Black Friday Gaming Mice 2026: Ergonomic & FPS Checklist',
        description: 'Holiday buying checklist for 2026 gaming mice. We compare Razer DeathAdder V3 Pro, Logitech G502 X, Viper V3 Pro, and Superlight 2 on weight and grip.',
        keywords: 'black friday gaming mouse deals 2026, best wireless mouse deals, deathadder v3 pro black friday, g502 x holiday sale',
        focusKeyword: 'black friday gaming mouse deals 2026'
      },
      excerpt: 'Upgrade your aim this Black Friday. Our editorial guide breaks down ergonomic palm mice versus ultralight symmetrical shapes, optical switch reliability, and retail holiday pitfalls.',
      content: `<h2>Quick Overview: Match Your Grip Before the Holiday Rush</h2>
<p>Gaming mice are the single most personal peripheral on your desk. A mouse discounted by 40% is wasted money if its hump position forces wrist strain or its dimensions do not suit your natural grip. This guide details what to look for when evaluating Black Friday deals across top-tier wireless mice.</p>
<p>For cross-category recommendations, browse our ${dealsHubLink}. Below is our curated shortlist of high-interest models:</p>

<h2>Top Holiday Mouse Models Compared</h2>
<table>
  <thead>
    <tr>
      <th>Model</th>
      <th>Form Factor</th>
      <th>Weight</th>
      <th>Key Strength</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td><strong>${productLink('razer-deathadder-v3-pro-review', 'Razer DeathAdder V3 Pro')}</strong></td>
      <td>Ergonomic right-hand</td>
      <td>63g</td>
      <td>Top-tier palm/claw ergonomic stability for FPS</td>
    </tr>
    <tr>
      <td><strong>${productLink('razer-viper-v3-pro-review', 'Razer Viper V3 Pro')}</strong></td>
      <td>Symmetrical esports</td>
      <td>54g</td>
      <td>True 8000Hz polling dongle included in box</td>
    </tr>
    <tr>
      <td><strong>${productLink('logitech-g-pro-x-superlight-2-review', 'Logitech GPX Superlight 2')}</strong></td>
      <td>Neutral symmetrical</td>
      <td>60g</td>
      <td>Universal safe shape and proven battery reliability</td>
    </tr>
    <tr>
      <td><strong>${productLink('logitech-g502-x-lightspeed-review', 'Logitech G502 X LIGHTSPEED')}</strong></td>
      <td>Ergonomic multi-button</td>
      <td>102g</td>
      <td>140h battery, optical switches, dual-mode scroll</td>
    </tr>
  </tbody>
</table>

<h2>Four Critical Checks Before You Buy</h2>
<h3>1. Shape and Weight Category</h3>
<p>Understand the trade-off between sub-60g competitive speed and 100g+ multi-button utility. If your priority is tactical shooters (Valorant, CS2, Apex Legends), the 54g ${productLink('razer-viper-v3-pro-review', 'Viper V3 Pro')} or 63g ${productLink('razer-deathadder-v3-pro-review', 'DeathAdder V3 Pro')} minimize hand fatigue during low-sensitivity arm swipes. If you play MMOs, MOBAs, or work extensively in productivity suites, the ${productLink('logitech-g502-x-lightspeed-review', 'G502 X LIGHTSPEED')} offers vastly superior control versatility.</p>

<h3>2. Optical Switches vs Mechanical Switches</h3>
<p>Mechanical switches can develop double-clicking over time as copper leaves oxidize. All of our primary recommendations utilize optical or hybrid optical-mechanical switches (Razer Gen-3 Optical and Logitech LIGHTFORCE). This physically prevents double-click debounce failures.</p>

<h3>3. High Polling Rate Realities</h3>
<p>While 4000Hz and 8000Hz polling rates are heavily marketed, they require a fast multi-core PC CPU and deplete wireless battery significantly faster. We recommend running 1000Hz or 2000Hz for regular sessions, reserving 4K/8K for competitive tournament play.</p>

<h3>4. Check Bundled Accessories and Colors</h3>
<p>Some merchant listings differentiate between standard 1000Hz bundles and high-polling accessory packages. Verify whether grip tape, replacement PTFE skates, or specialized receivers are included in the checkout cart.</p>`,
      author: 'author-editor',
      status: 'published',
      publishedAt: now,
      updatedAt: now,
      featured: true
    }
  }
]

async function main() {
  console.log(`[Black Friday Articles] Preparing ${ARTICLES.length} guide articles...`)

  const statements: string[] = []

  for (const article of ARTICLES) {
    statements.push(`DELETE FROM content WHERE collection_id = '${COLLECTIONS.articles}' AND slug = '${article.slug}';
INSERT INTO content (id, collection_id, slug, title, data, status, author_id, created_at, updated_at)
VALUES ('${article.id}', '${COLLECTIONS.articles}', '${article.slug}', '${esc(article.title)}', '${json(article.data)}', 'published', 'usr-admin-001', ${now}, ${now});`)
  }

  const sql = `SELECT 1;\n` + statements.join('\n')
  console.log(`Prepared ${statements.length} article statements. Mode: ${apply ? 'APPLY' : 'PREVIEW'} (${remote ? 'REMOTE' : 'LOCAL'}).`)

  if (!apply) {
    console.log('Preview only. Run with --apply to execute.')
    return
  }

  const wranglerArgs = ['d1', 'execute', 'DB', ...(remote ? ['--env', 'production', '--remote'] : ['--local']), '--command', sql]
  execFileSync('npx', ['wrangler', ...wranglerArgs], { stdio: 'inherit' })
  console.log(`[Black Friday Articles] Successfully seeded ${ARTICLES.length} articles!`)
}

main().catch(err => {
  console.error('[Black Friday Articles] Error:', err)
  process.exit(1)
})
