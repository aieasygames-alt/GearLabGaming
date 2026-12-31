import assert from 'node:assert/strict'
import worker from '../src/index'

// Minimal public-content fixtures keep route tests independent of live D1 access.
const rows = [
  { id: 'mouse', collection_id: 'col-products-ce613aa5', slug: 'pulsar-x2v2-mini-review', title: 'Pulsar X2V2 Mini', data: { price: 129, affiliateLinks: { amazon: 'https://www.amazon.com/dp/B093MTSTKD?tag=stale-20' }, reviewContent: '<p>' + 'Review '.repeat(100) + '</p>', translations: { zh: { name: 'Pulsar 中文评测', verdict: '小巧鼠标的购买建议', reviewContent: '<p>' + '中文产品评测内容'.repeat(30) + '</p>' } } } },
  { id: 'public-comment', collection_id: 'col-comments-e81245abf7e0bf66081d56c5c90c75f2', slug: 'public-comment', title: 'Comment', data: { product: 'mouse', author: { name: 'Reader', email: 'private@example.org' }, content: 'A public comment', rating: 4 } },
  { id: 'keyboard', collection_id: 'col-products-ce613aa5', slug: 'keychron-q1-pro-review', title: 'Keychron', data: { reviewContent: 'Review '.repeat(100) } },
  { id: 'verified-mouse', collection_id: 'col-products-ce613aa5', slug: 'logitech-g305-lightspeed-review', title: 'Logitech G305', data: { affiliateLinks: {}, reviewContent: 'Review '.repeat(100) } },
  { id: 'prod-lg-27gp850', collection_id: 'col-products-ce613aa5', slug: 'lg-27gp850-b-review', title: 'LG 27GP850-B UltraGear', data: { affiliateLinks: {}, reviewContent: '<h2>LG 27GP850-B Overview</h2><p>' + 'Monitor '.repeat(80) + '</p>' } },
  { id: 'guide', collection_id: 'col-articles-f7a0326f', slug: 'wooting-60he-vs-razer-huntsman-v3-pro', title: 'Keyboard comparison', data: { content: '<h2>Comparison</h2><p>' + 'Guide '.repeat(180) + '</p>' } },
  { id: 'setup-guide', collection_id: 'col-articles-f7a0326f', slug: 'best-gaming-setup-under-200', title: 'Setup Guide', data: { category: 'cat-accessories', content: '<h2>Start with controls</h2><p>' + 'Guide '.repeat(180) + '</p>' } },
  { id: 'cat-accessories', collection_id: 'col-categories-d8563a2b', slug: 'accessories', title: 'Accessories & Setups', data: { slug: 'accessories', name: 'Accessories & Setups', isActive: true } },
  { id: 'small-hands-guide', collection_id: 'col-articles-f7a0326f', slug: 'best-gaming-mouse-for-small-hands-2026', title: 'Small Hands Guide', data: { content: '<h2>Small mice</h2><p>' + 'Guide '.repeat(180) + '</p>', translations: { zh: { title: '2026 小手游戏鼠标推荐', excerpt: '适合小手和抓握玩家的无线鼠标建议。', content: '<h2>小手鼠标选购要点</h2><p>' + '面向中小手和抓握指握玩家的鼠标尺寸、重心与微动对比说明。'.repeat(20) + '</p>' } } } },
  { id: 'headsets-guide', collection_id: 'col-articles-f7a0326f', slug: 'best-wireless-gaming-headsets-2026', title: 'Headsets Guide', data: { productIdentityReferencesUpdated: 1, featuredProducts: ['prod-hyperx-cloud-iii-wireless', 'prod-hyperx-cloud-alpha-wireless'], content: '<h2>Headsets</h2><p>' + 'Guide '.repeat(180) + '</p>' } },
  { id: 'wooting-80he-guide', collection_id: 'col-articles-f7a0326f', slug: 'wooting-80he-vs-razer-huntsman-v3-pro', title: 'Wooting 80HE Guide', data: { type: 'comparison', featuredProducts: ['logitech-g305-lightspeed-review'], comparisonTable: [{ product: 'verified-mouse', rank: 1, badge: 'best-overall' }], recentUpdates: [{ date: '2026-12-03', note: 'Added Quick Picks verification.' }], content: '<h2>Wooting 80HE</h2><p>' + 'Guide '.repeat(180) + '</p>', translations: { zh: { title: 'Wooting 80HE 对比 Razer Huntsman V3 Pro TKL（2026）', excerpt: '80% 磁轴与模拟光轴键盘对比指南。', content: '<h2>Wooting 80HE 核心对比</h2><p>' + '面向竞技玩家与日常办公需求的 80% 磁轴与第二代模拟光轴详细对比说明。'.repeat(18) + '</p>' } } } },
  { id: 'rt-guide', collection_id: 'col-articles-f7a0326f', slug: 'rapid-trigger-settings-and-actuation-guide-2026', title: 'Rapid Trigger & Actuation Guide (2026)', data: { type: 'guide', category: 'cat-keyboards', content: '<h2>Why Default 0.1mm Hurts</h2><p>' + 'Rapid trigger actuation setup guidance. '.repeat(30) + '</p>', translations: { zh: { title: '2026 Rapid Trigger 快速触发设置指南', excerpt: 'Valorant、CS2 与音游快速触发参数指南。', content: '<h2>中文驱动术语对照</h2><p>' + '覆盖连续快速触发、全区群组设置与触发行程调试起点说明。'.repeat(18) + '</p>' } } } },
  { id: 'oled-guide', collection_id: 'col-articles-f7a0326f', slug: 'oled-gaming-monitor-setup-burn-in-prevention-guide-2026', title: 'OLED Gaming Monitor Setup & Burn-In Prevention Guide (2026)', data: { type: 'guide', category: 'cat-monitors', content: '<h2>OLED Setup</h2><p>' + 'Windows HDR calibration and burn-in prevention. '.repeat(30) + '</p>' } },
  { id: 'duplicate', collection_id: 'col-articles-f7a0326f', slug: 'best-small-gaming-mouse', title: 'Duplicate', data: { content: 'Guide '.repeat(180) } },
  { id: 'test', collection_id: 'col-categories-d8563a2b', slug: 'test-product-category', title: 'Test category', data: { slug: 'test-product-category', isActive: true } }
].map(row => ({ ...row, status: 'published', created_at: 1792150000, updated_at: 1792150000, data: JSON.stringify(row.data) }))
const env: any = {
  DB: { prepare(sql: string) {
    let args: any[] = []
    const statement: any = {
      bind(...values: any[]) { args = values; return statement },
      async all() {
        let result = rows.filter((row: any) => row.collection_id === args[0])
        if (sql.includes('AND slug = ?')) result = result.filter((row: any) => row.slug === args[1])
        return { results: result }
      },
      async first() { return null }
    }
    return statement
  } },
  MEDIA_BUCKET: {}, ENVIRONMENT: 'production'
}
const ctx: any = { waitUntil() {}, passThroughOnException() {} }
const request = (path: string) => worker.fetch(new Request(`https://gearlabgaming.com${path}`), env, ctx)
for (const protocol of ['http', 'https']) {
  const response = await worker.fetch(new Request(`${protocol}://www.gearlabgaming.com/en/article/how-to-choose-gaming-mouse-2026?ref=test`), env, ctx)
  assert.equal(response.status, 301)
  assert.equal(response.headers.get('location'), 'https://gearlabgaming.com/en/article/how-to-choose-gaming-mouse-2026?ref=test')
}
for (const path of ['/zh/category/mice', '/zh/articles', '/zh/product/keychron-q1-pro-review']) {
  const response = await request(path)
  assert.equal(response.status, 301, path)
  assert.equal(response.headers.get('location'), path.replace(/^\/zh/, '/en'))
}
for (const [source, target] of Object.entries((await import('../src/seo-policy')).ARTICLE_REDIRECTS)) {
  const response = await request(`/en/article/${source}`)
  assert.equal(response.status, 301)
  assert.equal(response.headers.get('location'), `/en/article/${target}`)
}
const chinese = await request('/zh/product/pulsar-x2v2-mini-review')
assert.equal(chinese.status, 200)
const chineseHTML = await chinese.text()
assert.ok(chineseHTML.includes('hreflang="zh"'))
assert.ok(chineseHTML.includes('中文产品评测内容'), 'Localized review body must render')
assert.ok(chineseHTML.includes('rel="canonical" href="https://gearlabgaming.com/zh/product/pulsar-x2v2-mini-review"'))
const chineseArticle = await request('/zh/article/best-gaming-mouse-for-small-hands-2026')
assert.equal(chineseArticle.status, 200)
const chineseArticleHTML = await chineseArticle.text()
assert.ok(chineseArticleHTML.includes('hreflang="zh"'))
assert.ok(chineseArticleHTML.includes('小手鼠标选购要点'))
assert.ok(chineseArticleHTML.includes('rel="canonical" href="https://gearlabgaming.com/zh/article/best-gaming-mouse-for-small-hands-2026"'))
assert.equal((await request('/zh/article/best-wireless-gaming-headsets-2026')).status, 301)
const sitemap = await (await request('/sitemap.xml')).text()
assert.ok(sitemap.includes('/zh/product/pulsar-x2v2-mini-review'))
assert.ok(sitemap.includes('/zh/article/best-gaming-mouse-for-small-hands-2026'))
assert.ok(sitemap.includes('/zh/article/wooting-80he-vs-razer-huntsman-v3-pro'))
assert.ok(sitemap.includes('/en/guides</loc>'))
assert.ok(sitemap.includes('/en/black-friday-gaming-deals</loc>'))
assert.ok(!sitemap.includes('/article/best-small-gaming-mouse</loc>'))

const dealRedirect = await request('/black-friday-gaming-deals')
assert.equal(dealRedirect.status, 301)
assert.equal(dealRedirect.headers.get('location'), '/en/black-friday-gaming-deals')

const dealsResponse = await request('/en/black-friday-gaming-deals')
assert.equal(dealsResponse.status, 200)
const dealsHTML = await dealsResponse.text()
assert.ok(dealsHTML.includes('rel="canonical" href="https://gearlabgaming.com/en/black-friday-gaming-deals"'))
assert.ok(dealsHTML.includes('Black Friday Gaming Gear 2026'))
assert.ok(dealsHTML.includes('Start with your buying checklist'))
assert.ok(dealsHTML.includes('best-black-friday-gaming-headset-deals-2026'))
assert.ok(dealsHTML.includes('best-black-friday-gaming-mice-deals-2026'))
assert.ok(dealsHTML.includes('7-black-friday-gaming-gear-traps-2026'))
assert.ok(dealsHTML.includes('steelseries-apex-pro-tkl-gen-3-vs-razer-huntsman-v3-pro-tkl'))
assert.ok(dealsHTML.includes('steelseries-arctis-nova-7-vs-razer-blackshark-v2-pro'))
assert.ok(dealsHTML.includes('secretlab-black-friday-buying-guide-2026'))
assert.ok(dealsHTML.includes('black-friday-vs-cyber-monday-gaming-gear-2026'))
assert.ok(!dealsHTML.includes('90-Day Low Verified'))
assert.ok(!dealsHTML.includes('Verified Low'))
assert.ok(!dealsHTML.includes('Black Friday Drop'))
assert.ok(!dealsHTML.includes('B0EXAMPLE'))
assert.ok(!dealsHTML.includes('As an Amazon Associate'))
for (const page of ['privacy-policy', 'contact']) {
  const response = await request(`/en/${page}`)
  assert.equal(response.status, 200)
  const html = await response.text()
  assert.ok(html.includes(`rel="canonical" href="https://gearlabgaming.com/en/${page}"`))
  assert.equal((await request(`/zh/${page}`)).status, 301)
}
assert.equal((await request('/api/price-history/mouse')).status, 410)
const productHTML = await (await request('/en/product/pulsar-x2v2-mini-review')).text()
assert.ok(!productHTML.includes('price-history-chart'))
assert.ok(!productHTML.includes("fetch('/api/price-history/"))
assert.ok(!productHTML.includes('Tested for'))
assert.ok(productHTML.includes('Assessment criteria'))
assert.ok(productHTML.includes('Privacy Policy'))
assert.ok(!productHTML.includes('"offers"'))
assert.ok(!productHTML.includes('$129'))
assert.ok(!productHTML.includes('tag=stale-20'))
const comments = await (await request('/api/comments/product/mouse')).json() as any
assert.equal(comments.data[0].author.name, 'Reader')
assert.ok(!JSON.stringify(comments).includes('private@example.org'))
const configuredEnv = { ...env, AMAZON_ASSOCIATES_ENABLED: 'true', AMAZON_ASSOCIATES_TAG: 'test-only-20', CONTACT_EMAIL: 'editor@example.org' }
const wrongModelHTML = await (await worker.fetch(new Request('https://gearlabgaming.com/en/product/pulsar-x2v2-mini-review'), configuredEnv, ctx)).text()
assert.ok(!wrongModelHTML.includes('/dp/B093MTSTKD'), 'Do not attribute a monitor link on a mouse page')
const configuredHTML = await (await worker.fetch(new Request('https://gearlabgaming.com/en/product/logitech-g305-lightspeed-review'), configuredEnv, ctx)).text()
assert.ok(configuredHTML.includes('tag=test-only-20'))
assert.ok(configuredHTML.includes('https://www.amazon.com/dp/B07CMS5Q6P?tag=test-only-20'))
assert.ok(configuredHTML.includes('As an Amazon Associate I earn from qualifying purchases.'))
assert.ok(configuredHTML.indexOf('Retail links may earn') < configuredHTML.indexOf('tag=test-only-20'))
const contactHTML = await (await worker.fetch(new Request('https://gearlabgaming.com/en/contact'), configuredEnv, ctx)).text()
assert.ok(contactHTML.includes('mailto:editor@example.org'))
assert.ok(sitemap.includes('/en/privacy-policy</loc>'))
assert.ok(sitemap.includes('/en/contact</loc>'))
assert.equal((await request('/en/category/test-product-category')).status, 404)
const accessoriesCatRes = await request('/en/category/accessories')
assert.equal(accessoriesCatRes.status, 200)
const accessoriesCatHTML = await accessoriesCatRes.text()
assert.ok(accessoriesCatHTML.includes('Accessories &amp; Setups'))
assert.ok(!accessoriesCatHTML.includes('0 Products'))
assert.ok(sitemap.includes('/en/category/accessories</loc>'))
assert.equal((await request('/api/info')).headers.get('x-robots-tag'), 'noindex, follow')
const articleHTML = await (await request('/en/article/wooting-60he-vs-razer-huntsman-v3-pro')).text()
assert.ok(articleHTML.includes('rel="canonical" href="https://gearlabgaming.com/en/article/wooting-60he-vs-razer-huntsman-v3-pro"'))
assert.ok(articleHTML.includes('<h2 id="comparison">Comparison</h2>'), 'Sanitized article body must render')
assert.ok(!articleHTML.includes('Content coming soon...'))
assert.ok(!articleHTML.includes('href="/admin"'), 'Public navigation must not advertise admin')
assert.ok(!articleHTML.includes('nav.home'), 'Breadcrumb home label must be translated')
assert.ok(articleHTML.includes('class="site-nav-links '), 'Navigation must support mobile wrapping')
const aboutHTML = await (await request('/en/about')).text()
assert.ok(aboutHTML.includes('Specifications are not hands-on test results'))
const privateResponse = await worker.fetch(new Request('https://gearlabgaming.com/admin'), {
  ...env, JWT_SECRET: 'test-only-random-secret-for-private-route-regression-tests'
}, ctx)
assert.equal(privateResponse.status, 401, 'Anonymous admin requests must require authentication, not fail with 500')
assert.equal(privateResponse.headers.get('x-robots-tag'), 'noindex, nofollow, noarchive')
assert.equal(privateResponse.headers.get('cache-control'), 'private, no-store')

// Canonical root redirect checks for institutional and content routes
for (const [barePath, expectedRedirect] of [
  ['/about', '/en/about'],
  ['/affiliate-disclosure', '/en/affiliate-disclosure'],
  ['/zh/about', '/en/about'],
  ['/zh/affiliate-disclosure', '/en/affiliate-disclosure'],
  ['/products', '/en/products'],
  ['/articles', '/en/articles'],
  ['/guides', '/en/guides'],
  ['/categories', '/en/categories'],
  ['/compare', '/en/compare'],
  ['/search', '/en/search'],
  ['/product/pulsar-x2v2-mini-review', '/en/product/pulsar-x2v2-mini-review'],
  ['/article/wooting-60he-vs-razer-huntsman-v3-pro', '/en/article/wooting-60he-vs-razer-huntsman-v3-pro'],
  ['/category/mice', '/en/category/mice']
]) {
  const res = await request(barePath)
  assert.equal(res.status, 301, `Bare path ${barePath} must 301 redirect`)
  assert.equal(res.headers.get('location'), expectedRedirect)
}

// Robots.txt verification
const robotsText = await (await request('/robots.txt')).text()
assert.ok(robotsText.includes('Disallow: /admin/'))
assert.ok(robotsText.includes('Disallow: /api/'))
assert.ok(robotsText.includes('Disallow: /*/search'))
assert.ok(robotsText.includes('Disallow: /search'))
assert.ok(robotsText.includes('Disallow: /*/compare'))
assert.ok(robotsText.includes('Disallow: /compare'))

// Search route robots tag & long multi-word query safety
const searchRes = await request('/en/search?q=mouse')
assert.equal(searchRes.headers.get('x-robots-tag'), 'noindex, nofollow')
const longSearchRes = await request('/en/search?q=steelseries%20arctis%20nova%207%20vs%20razer%20blackshark%20v2%20pro%202023%20%22%3E%3Cscript%3E')
assert.equal(longSearchRes.status, 200)
const longSearchHTML = await longSearchRes.text()
assert.ok(!longSearchHTML.includes('"><script>'))

// Homepage WebSite Schema SearchAction
const homeHTML = await (await request('/en')).text()
assert.ok(homeHTML.includes('"@type":"EntryPoint"'))
assert.ok(homeHTML.includes('/en/search?q={search_term_string}'))

// Content enrichment and internal link checks
assert.ok(productHTML.includes('Ergonomics and small-hand grip fit'))
assert.ok(productHTML.includes('best-gaming-mouse-for-small-hands-2026'))

// Sitewide Buying Hub banner, trending bar & editorial homepage modules
assert.ok(homeHTML.includes('GearLabGaming Buying Hub:'))
assert.ok(homeHTML.includes('Explore Guides →'))
assert.ok(homeHTML.includes('Popular:'))
assert.ok(homeHTML.includes('Latest Updates &amp; Guides'))
assert.ok(homeHTML.includes('Top Buying Guides'))
assert.ok(homeHTML.includes('Top Rated Gear'))
assert.ok(homeHTML.includes('Curated by GearLabGaming'))

// Guides hub & article type filter checks
assert.equal((await request('/zh/guides')).status, 301)
const guidesRes = await request('/en/guides')
assert.equal(guidesRes.status, 200)
const guidesHTML = await guidesRes.text()
assert.ok(guidesHTML.includes('rel="canonical" href="https://gearlabgaming.com/en/guides"'))
assert.ok(guidesHTML.includes('Gaming Gear Guides, Tutorials &amp; Spec Matrices'))
const filteredArticlesHTML = await (await request('/en/articles?type=comparison')).text()
assert.ok(filteredArticlesHTML.includes('name="robots" content="noindex,follow"'))

// Product detail Jump To & Buy/Skip decision boxes
assert.ok(productHTML.includes('Jump To:'))
assert.ok(productHTML.includes('How GearLabGaming evaluates'))

// Task 1 & 2: CTR & Answer-First optimizations for key articles
const setupHTML = await (await request('/en/article/best-gaming-setup-under-200')).text()
assert.ok(setupHTML.includes('Best PC Gaming Peripherals Under $200 (2026): What to Buy vs Skip'))
assert.ok(setupHTML.includes('Quick answer: Best PC gaming peripherals under $200'))
assert.ok(setupHTML.includes('Logitech G305 Lightspeed'))
assert.ok(setupHTML.includes('As a budget-conscious gamer, what are the best gaming peripherals for PC under $200?'))
assert.ok(setupHTML.includes('best-gaming-mouse-under-200-2026'))
assert.ok(setupHTML.includes('"@type":"FAQPage"'))

const smallHandsHTML = await (await request('/en/article/best-gaming-mouse-for-small-hands-2026')).text()
assert.ok(smallHandsHTML.includes('Best Gaming Mouse for Small Hands (2026): Claw &amp; Fingertip Picks'))
assert.ok(smallHandsHTML.includes('Quick answer: Best wireless gaming mice for small hands and claw grip'))
assert.ok(smallHandsHTML.includes('Women &amp; Compact Grips'))
assert.ok(smallHandsHTML.includes('Which wireless gaming mice fit small hands and a claw grip best?'))
assert.ok(smallHandsHTML.includes('What is the best gaming mouse for women and players with very small hands?'))
assert.ok(smallHandsHTML.includes('"@type":"FAQPage"'))

const headsetsHTML = await (await request('/en/article/best-wireless-gaming-headsets-2026')).text()
assert.ok(headsetsHTML.includes('Best Wireless Gaming Headsets (2026): Low-Latency &amp; Battery Picks'))
assert.ok(headsetsHTML.includes('Quick answer: Best wireless gaming headsets in 2026'))
assert.ok(headsetsHTML.includes('HyperX Cloud III Wireless'))
assert.ok(headsetsHTML.includes('HyperX Cloud Alpha Wireless'))
assert.ok(headsetsHTML.includes('outside the wireless shortlist'))
assert.ok(headsetsHTML.includes('What is the best wireless gaming headset in 2026?'))
assert.ok(headsetsHTML.includes('"@type":"FAQPage"'))

const wooting80HTML = await (await request('/en/article/wooting-80he-vs-razer-huntsman-v3-pro')).text()
assert.ok(wooting80HTML.includes('Wooting 80HE vs Razer Huntsman V3 Pro: Rapid Trigger TKL Battle (2026)'))
assert.ok(wooting80HTML.includes('Quick verdict: Wooting 80HE vs Razer Huntsman V3 Pro TKL'))
assert.ok(wooting80HTML.includes('Quick Picks: At a Glance'))
assert.ok(wooting80HTML.includes('Best Overall'))
assert.ok(wooting80HTML.includes('Recent Updates'))
assert.ok(wooting80HTML.includes('Added Quick Picks verification.'))
assert.ok(wooting80HTML.includes('Jump To:'))
assert.ok(wooting80HTML.includes('Should I choose the Wooting 80HE or Razer Huntsman V3 Pro TKL?'))
assert.ok(wooting80HTML.includes('"@type":"FAQPage"'))

assert.ok(articleHTML.includes('Wooting 60HE vs Razer Huntsman V3 Pro: Which to Buy? (2026)'))
assert.ok(articleHTML.includes('Quick verdict: Wooting 60HE vs Razer Huntsman V3 Pro'))
assert.ok(articleHTML.includes('Black Friday 2026 Availability Notice'))
assert.ok(articleHTML.includes('Does Wooting have Black Friday sales on the 60HE or 80HE?'))
assert.ok(articleHTML.includes('"@type":"FAQPage"'))

const zhWooting80Res = await request('/zh/article/wooting-80he-vs-razer-huntsman-v3-pro')
assert.equal(zhWooting80Res.status, 200)
const zhWooting80HTML = await zhWooting80Res.text()
assert.ok(zhWooting80HTML.includes('hreflang="zh"'))
assert.ok(zhWooting80HTML.includes('Wooting 80HE 核心对比'))
assert.ok(zhWooting80HTML.includes('rel="canonical" href="https://gearlabgaming.com/zh/article/wooting-80he-vs-razer-huntsman-v3-pro"'))

const lg27gpHTML = await (await request('/en/product/lg-27gp850-b-review')).text()
assert.ok(lg27gpHTML.includes('Recommended OSD settings'))
assert.ok(lg27gpHTML.includes('"@type":"FAQPage"'))

// Interactive Gear Lab Tools routes, redirects, sitemap & schema
for (const [source, expected] of [
  ['/tools', '/en/tools'],
  ['/tools/mouse-fit-finder', '/en/tools/mouse-fit-finder'],
  ['/zh/tools', '/en/tools'],
  ['/zh/tools/rapid-trigger-calculator', '/en/tools/rapid-trigger-calculator']
]) {
  const res = await request(source)
  assert.equal(res.status, 301, `${source} must 301 redirect`)
  assert.equal(res.headers.get('location'), expected)
}

const toolsHubRes = await request('/en/tools')
assert.equal(toolsHubRes.status, 200)
const toolsHubHTML = await toolsHubRes.text()
assert.ok(toolsHubHTML.includes('rel="canonical" href="https://gearlabgaming.com/en/tools"'))
const toolSlugs = [
  'rapid-trigger-calculator',
  'mouse-fit-finder',
  'oled-setup-checklist',
  'budget-setup-builder'
]
for (const toolSlug of toolSlugs) {
  assert.ok(toolsHubHTML.includes(`/en/tools/${toolSlug}`), `Tools hub must link ${toolSlug}`)
  assert.ok(sitemap.includes(`/en/tools/${toolSlug}</loc>`), `Sitemap must include ${toolSlug}`)
  const toolRes = await request(`/en/tools/${toolSlug}`)
  assert.equal(toolRes.status, 200, `${toolSlug} must return 200`)
  const toolHTML = await toolRes.text()
  assert.ok(toolHTML.includes(`rel="canonical" href="https://gearlabgaming.com/en/tools/${toolSlug}"`))
  assert.ok(toolHTML.includes('"@type":"WebApplication"'))
  assert.ok(toolHTML.includes('"@type":"FAQPage"'))
  assert.ok(!toolHTML.includes('90-Day Low Verified'))
  assert.ok(!toolHTML.includes('Black Friday Drop'))
}
assert.ok(sitemap.includes('/en/tools</loc>'))
assert.equal((await request('/en/tools/unknown-tool')).status, 404)

// Homepage surfaces interactive tools section
assert.ok(homeHTML.includes('Interactive Gear Lab Tools'))
assert.ok(homeHTML.includes('/en/tools/rapid-trigger-calculator'))

// Contextual embedded tools & query-driven enrichments on key articles
const rtEnHTML = await (await request('/en/article/rapid-trigger-settings-and-actuation-guide-2026')).text()
assert.ok(rtEnHTML.includes('data-tool-widget="rapid-trigger"'))
assert.ok(rtEnHTML.includes('Geometry Dash'))
assert.ok(rtEnHTML.includes('SOCD'))
assert.ok(rtEnHTML.includes('全区群组设置'))

const rtZhRes = await request('/zh/article/rapid-trigger-settings-and-actuation-guide-2026')
assert.equal(rtZhRes.status, 200)
const rtZhHTML = await rtZhRes.text()
assert.ok(rtZhHTML.includes('data-tool-widget="rapid-trigger"'))
assert.ok(rtZhHTML.includes('交互工具：Rapid Trigger 与触发行程配置器'))

const oledEnHTML = await (await request('/en/article/oled-gaming-monitor-setup-burn-in-prevention-guide-2026')).text()
assert.ok(oledEnHTML.includes('data-tool-widget="oled-checklist"'))
assert.ok(oledEnHTML.includes('Can the LG UltraGear OLED 27GS95QE-B handle 4K?'))
assert.ok(oledEnHTML.includes('downsampling'))

assert.ok(smallHandsHTML.includes('data-tool-widget="mouse-fit"'))
assert.ok(smallHandsHTML.includes('Are there good small-hand MMO gaming mice?'))
assert.ok(setupHTML.includes('data-tool-widget="budget-builder"'))
assert.ok(wooting80HTML.includes('Which has better Windows compatibility: Wooting 80HE or Razer Huntsman V3 Pro?'))
assert.ok(wooting80HTML.includes('Which style is easier to clean: exposed aluminum top plate or gasket-mount case?'))

console.log('SEO route integration tests passed.')
