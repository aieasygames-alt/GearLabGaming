/**
 * GearLabGaming - Gaming Gear Reviews & Guides
 *
 * SonicJS Headless CMS Application
 * Multi-language Support: EN, ZH, FR, ES, RU
 */

import { Hono } from 'hono'
import { finalizeAffiliateHTML } from './affiliate'
import { reviewedAmazonProduct } from './amazon-products'
import type { AffiliateSettings } from './affiliate'
import { renderContact, renderPrivacy } from './templates/legal'
import { createSonicJSApp, registerCollections } from '@sonicjs-cms/core'
import type { SonicJSConfig } from '@sonicjs-cms/core'

// Import custom collections
import categoriesCollection from './collections/categories.collection'
import productsCollection from './collections/products.collection'
import articlesCollection from './collections/articles.collection'
import authorsCollection from './collections/authors.collection'
import priceHistoryCollection from './collections/price-history.collection'
import commentsCollection from './collections/comments.collection'
import { toSonicCollectionConfig } from './collection-config'
import { INDEXNOW_KEY, INDEXNOW_KEY_PATH } from './indexnow'
import { ARTICLE_REDIRECTS, hasChineseArticle, hasChineseReview, rewriteArticleLinks } from './seo-policy'

// Modular domain imports
import {
  BASE_URL,
  COLLECTIONS,
  PRODUCT_SLUG_REDIRECTS,
  ARTICLE_SLUG_REDIRECTS,
  COMMENT_RATE_LIMIT_WINDOW_MS,
  COMMENT_RATE_LIMIT_MAX_REQUESTS,
  COMMENT_MAX_BODY_BYTES
} from './constants'
import {
  SUPPORTED_LOCALES,
  DEFAULT_LOCALE,
  LOCALE_NAMES,
  TRANSLATIONS,
  getLocale,
  t,
  getLocalizedContent,
  detectLocale,
  isValidLocale
} from './i18n'
import type { Locale } from './i18n'
import {
  formatSitemapDate,
  formatContentDate,
  toIsoDate,
  toAbsoluteUrl
} from './utils/format'
import {
  escapeHtml,
  escapeJsonForHtml,
  sanitizeRichText,
  stripHtml
} from './utils/html'
import {
  preparePublicContent,
  getContent,
  getContentBySlug,
  isIndexableProduct,
  isIndexableArticle,
  isIndexableCategory,
  getRelatedProductIdentifiers,
  getCategorySlug,
  areSameCategory,
  getCategoryIcon,
  getCategoryIconBySlug,
  getArticleCover,
  getProductImage
} from './utils/content'
import {
  SEOOptions,
  getLanguageSwitcher,
  getHreflangTags,
  generateSchemaOrg,
  generateBreadcrumbSchema
} from './seo'
import {
  wrapHTML,
  renderAbout,
  renderDisclosure
} from './templates/layout'
import {
  ARTICLE_TYPE_LABELS,
  renderBuySkipBox,
  renderEditorialHomepage,
  renderEvaluationMethodBox,
  renderJumpToBar,
  renderProductVisualFallback,
  renderQuickPicksBox,
  renderRecentUpdatesBox
} from './templates/editorial'
import {
  TOOLS_CATALOG,
  getToolBySlug,
  renderContextualArticleTool,
  renderToolDetailContent,
  renderToolsHubContent
} from './templates/tools'

// Register all custom collections
registerCollections([
  categoriesCollection,
  productsCollection,
  articlesCollection,
  authorsCollection,
  priceHistoryCollection,
  commentsCollection
].map(toSonicCollectionConfig))

// Application configuration
const config: SonicJSConfig = {
  collections: {
    autoSync: true
  },
  plugins: {
    autoLoad: true,
    disableAll: false
  }
}

// Create the core application
const coreApp = createSonicJSApp(config)

// Create main app with custom routes
type AppBindings = AffiliateSettings & { DB: any; MEDIA_BUCKET: R2Bucket; ENVIRONMENT?: string }

const app = new Hono<{ Bindings: AppBindings }>()

app.use('*', async (c, next) => {
  const url = new URL(c.req.url)
  if (url.hostname === 'www.gearlabgaming.com') {
    url.hostname = 'gearlabgaming.com'
    url.protocol = 'https:'
    url.port = ''
    return c.redirect(url.toString(), 301)
  }
  await next()
})

// Centralize link attribution and prominent disclosure for every public HTML response.
app.use('*', async (c, next) => {
  await next()
  if (!c.res.headers.get('content-type')?.includes('text/html') || /^\/(admin|auth)(?:\/|$)/.test(c.req.path)) return
  const html = await c.res.text()
  c.res = new Response(finalizeAffiliateHTML(html, c.env), {
    status: c.res.status, statusText: c.res.statusText, headers: c.res.headers
  })
  c.res.headers.delete('Content-Length')
})

const commentRateLimits = new Map<string, { count: number; resetAt: number }>()

function getClientKey(request: Request): string {
  const forwardedFor = request.headers.get('CF-Connecting-IP') || request.headers.get('X-Forwarded-For') || ''
  return forwardedFor.split(',')[0].trim() || 'unknown'
}

function isCommentRateLimited(request: Request): boolean {
  const now = Date.now()
  const clientKey = getClientKey(request)
  const current = commentRateLimits.get(clientKey)
  if (!current || current.resetAt <= now) {
    commentRateLimits.set(clientKey, { count: 1, resetAt: now + COMMENT_RATE_LIMIT_WINDOW_MS })
    return false
  }
  current.count += 1
  return current.count > COMMENT_RATE_LIMIT_MAX_REQUESTS
}

// Apply a conservative browser security baseline to HTML, API, and media responses.
app.use('*', async (c, next) => {
  await next()
  if (/^\/(admin|auth)(?:\/|$)/.test(c.req.path)) {
    c.header('X-Robots-Tag', 'noindex, nofollow, noarchive')
    c.header('Cache-Control', 'private, no-store')
  }
  c.header('Content-Security-Policy', "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline' https://fonts.googleapis.com; font-src 'self' https://fonts.gstatic.com; img-src 'self' data: https:; connect-src 'self'; object-src 'none'; base-uri 'self'; frame-ancestors 'none'; form-action 'self'; upgrade-insecure-requests")
  c.header('Permissions-Policy', 'camera=(), geolocation=(), microphone=(), payment=(), usb=()')
  c.header('Referrer-Policy', 'strict-origin-when-cross-origin')
  c.header('Strict-Transport-Security', 'max-age=31536000')
  c.header('X-Content-Type-Options', 'nosniff')
  c.header('X-Frame-Options', 'DENY')
})

// ============================================
// ROOT REDIRECT
// ============================================

app.get('/', (c) => {
  c.header('Impact-Site-Verification', 'e60bc137-e4e6-4bd4-8237-e457834f8ae0')
  c.header('Location', `/${DEFAULT_LOCALE}`)
  return c.html(`<!DOCTYPE html><html><head><meta name="Impact-Site-Verification" value="e60bc137-e4e6-4bd4-8237-e457834f8ae0"><!-- Impact-Site-Verification: e60bc137-e4e6-4bd4-8237-e457834f8ae0 --></head><body>Impact-Site-Verification: e60bc137-e4e6-4bd4-8237-e457834f8ae0<p>Redirecting to <a href="/${DEFAULT_LOCALE}">/${DEFAULT_LOCALE}</a></p></body></html>`, 301)
})

// Keep each document on one URL. Without this, trailing-slash paths fall
// through to the locale homepage route and create duplicate 200 responses.
app.use('*', async (c, next) => {
  const requestUrl = new URL(c.req.url)
  const normalizedPath = requestUrl.pathname.replace(/\/{2,}/g, '/').replace(/\/$/, '') || '/'
  if (normalizedPath !== requestUrl.pathname) {
    return c.redirect(`${normalizedPath}${requestUrl.search}`, 301)
  }
  return next()
})

// Chinese product reviews and translated guides have editorial localization. French, Spanish, and
// Russian still fall back to English until their content is translated.
app.use('*', async (c, next) => {
  const requestUrl = new URL(c.req.url)
  const match = requestUrl.pathname.match(/^\/(fr|es|ru)(?=\/|$)/)
  if (match) {
    const pathname = requestUrl.pathname.replace(/^\/(zh|fr|es|ru)(?=\/|$)/, `/${DEFAULT_LOCALE}`)
    return c.redirect(`${pathname}${requestUrl.search}`, 301)
  }
  return next()
})

// Do not serve English fallback content as independently indexable Chinese pages.
app.use('/zh/*', async (c, next) => {
  const url = new URL(c.req.url)
  const productMatch = url.pathname.match(/^\/zh\/product\/([^/]+)$/)
  if (productMatch) {
    const product = await getContentBySlug(c.env.DB, COLLECTIONS.products, productMatch[1])
    if (hasChineseReview(product)) return next()
  }
  const articleMatch = url.pathname.match(/^\/zh\/article\/([^/]+)$/)
  if (articleMatch) {
    const article = await getContentBySlug(c.env.DB, COLLECTIONS.articles, articleMatch[1])
    if (hasChineseArticle(article)) return next()
  }
  return c.redirect(`${url.pathname.replace(/^\/zh(?=\/|$)/, '/en')}${url.search}`, 301)
})
app.get('/zh', (c) => c.redirect('/en', 301))

app.use('/api/*', async (c, next) => {
  await next()
  c.header('X-Robots-Tag', 'noindex, follow')
})

// ============================================
// HEALTH & API ENDPOINTS
// ============================================

app.get('/health', (c) => {
  return c.json({ status: 'ok' })
})

// IndexNow verifies that this public file contains the key before accepting
// notifications for URLs on this host.
app.get(INDEXNOW_KEY_PATH, (c) => c.text(INDEXNOW_KEY, 200, {
  'Cache-Control': 'public, max-age=31536000, immutable',
  'Content-Type': 'text/plain; charset=utf-8'
}))

app.get('/api/info', (c) => {
  return c.json({
    name: 'GearLabGaming API',
    description: 'Gaming Gear Reviews & Guides'
  })
})

// Institutional and transparency pages
for (const page of ['about', 'affiliate-disclosure', 'privacy-policy', 'contact'] as const) {
  app.get(`/${page}`, (c) => c.redirect(`/en/${page}`, 301))
  app.get(`/:lang{en|zh|fr|es|ru}/${page}`, (c) => {
    if (c.req.param('lang') !== 'en') return c.redirect(`/en/${page}`, 301)
    if (page === 'about') return c.html(renderAbout('en'))
    if (page === 'affiliate-disclosure') return c.html(renderDisclosure('en'))
    if (page === 'privacy-policy') return c.html(renderPrivacy('en', c.env))
    return c.html(renderContact('en', c.env))
  })
}

// Canonical root redirects for unlocalized public routes
app.get('/products', (c) => c.redirect('/en/products', 301))
app.get('/articles', (c) => c.redirect('/en/articles', 301))
app.get('/guides', (c) => c.redirect('/en/guides', 301))
app.get('/categories', (c) => c.redirect('/en/categories', 301))
app.get('/tools', (c) => c.redirect('/en/tools', 301))
app.get('/tools/:slug', (c) => c.redirect(`/en/tools/${c.req.param('slug')}`, 301))
app.get('/compare', (c) => c.redirect('/en/compare', 301))
app.get('/search', (c) => {
  const url = new URL(c.req.url)
  return c.redirect(`/en/search${url.search}`, 301)
})
app.get('/product/:slug', (c) => {
  const slug = c.req.param('slug')
  const target = PRODUCT_SLUG_REDIRECTS[slug] || slug
  const url = new URL(c.req.url)
  return c.redirect(`/en/product/${target}${url.search}`, 301)
})
app.get('/article/:slug', (c) => {
  const slug = c.req.param('slug')
  const target = ARTICLE_SLUG_REDIRECTS[slug] || slug
  const url = new URL(c.req.url)
  return c.redirect(`/en/article/${target}${url.search}`, 301)
})
app.get('/category/:slug', (c) => {
  const slug = c.req.param('slug')
  const url = new URL(c.req.url)
  return c.redirect(`/en/category/${slug}${url.search}`, 301)
})

// ============================================
// BLACK FRIDAY DEALS HUB (EVERGREEN)
// ============================================

const renderDealsHub = async (c: any, locale: Locale) => {
  const products = (await getContent(c.env.DB, COLLECTIONS.products, { limit: 100 }))
    .filter((p: any) => isIndexableProduct(p) && !PRODUCT_SLUG_REDIRECTS[p.slug])
  const cards = products.map((p: any) => {
    const localized = getLocalizedContent(p, locale)
    const image = getProductImage(p)
    return `<article class="bg-white dark:bg-gray-800 rounded-xl p-6">
      ${image ? `<img src="${escapeHtml(image)}" alt="${escapeHtml(localized.title)}" class="w-full h-48 object-contain mb-4" loading="lazy">` : `<div class="h-44 rounded-lg overflow-hidden mb-4">${renderProductVisualFallback(p, 'card')}</div>`}
      <h2 class="text-xl font-bold mb-3">${escapeHtml(localized.title)}</h2>
      <p class="text-sm text-gray-500 dark:text-gray-400 mb-4">Editorial selection, not a verified sale. Check the exact model, seller and current price before buying.</p>
      <div class="flex flex-wrap gap-2">
        <a href="/${locale}/product/${encodeURIComponent(p.slug)}" class="px-4 py-2 bg-purple-600 text-white rounded-lg">Read editorial assessment</a>
        ${p.data?.affiliateLinks?.amazon ? `<a href="${escapeHtml(p.data.affiliateLinks.amazon)}" target="_blank" rel="sponsored nofollow noopener noreferrer" class="px-4 py-2 bg-orange-600 text-white rounded-lg">View price on Amazon</a>` : ''}
        ${p.data?.affiliateLinks?.bestBuy ? `<a href="${escapeHtml(p.data.affiliateLinks.bestBuy)}" target="_blank" rel="sponsored nofollow noopener noreferrer" class="px-4 py-2 bg-blue-600 text-white rounded-lg">View on Best Buy</a>` : ''}
        ${p.data?.affiliateLinks?.official ? `<a href="${escapeHtml(p.data.affiliateLinks.official)}" target="_blank" rel="sponsored nofollow noopener noreferrer" class="px-4 py-2 bg-gray-700 text-white rounded-lg">Visit manufacturer</a>` : ''}
      </div>
      ${p.data?.affiliateLinks?.amazon ? `<p class="text-sm text-gray-500 dark:text-gray-400 mt-2">Amazon listing: ${escapeHtml(reviewedAmazonProduct(p.slug)?.variant || '')}. Check the selected variant before ordering.</p>` : ''}
    </article>`
  }).join('')
  return c.html(wrapHTML('Black Friday Gaming Gear 2026: Buying Guides', `
    <section class="py-12 px-4"><div class="max-w-7xl mx-auto">
      <header class="text-center mb-10"><h1 class="text-4xl font-bold mb-4">Black Friday Gaming Gear 2026</h1>
      <p class="text-xl text-gray-500 dark:text-gray-400 mb-4">Choose the right gear before choosing a sale.</p>
      <p>Editorial buying guides for keyboards, mice, monitors and headsets. This page is not a live price feed and does not verify historical lows or provide stock alerts.</p></header>
      <section class="bg-white dark:bg-gray-800 rounded-xl p-6 mb-8"><h2 class="text-2xl font-bold mb-4">Start with your buying checklist</h2>
      <div class="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-4">
        <p><a href="/en/article/7-black-friday-gaming-gear-traps-2026" class="text-purple-400 hover:text-purple-300 font-medium">⚠️ 7 holiday traps to avoid before buying</a></p>
        <p><a href="/en/article/black-friday-vs-cyber-monday-gaming-gear-2026" class="text-purple-400 hover:text-purple-300 font-medium">📅 Black Friday vs Cyber Monday timing strategy</a></p>
        <p><a href="/en/article/secretlab-black-friday-buying-guide-2026" class="text-purple-400 hover:text-purple-300 font-medium">💺 Secretlab chairs & desks: sizing & fabric guide</a></p>
        <p><a href="/en/article/best-black-friday-oled-gaming-monitor-deals-2026" class="text-purple-400 hover:text-purple-300 font-medium">🖥️ OLED monitors: model, connections & warranty</a></p>
        <p><a href="/en/article/black-friday-rapid-trigger-keyboard-deals-2026" class="text-purple-400 hover:text-purple-300 font-medium">⌨️ Rapid-trigger keyboards: layout, switches & software</a></p>
        <p><a href="/en/article/steelseries-apex-pro-tkl-gen-3-vs-razer-huntsman-v3-pro-tkl" class="text-purple-400 hover:text-purple-300 font-medium">⚔️ Apex Pro Gen 3 vs Huntsman V3 Pro showdown</a></p>
        <p><a href="/en/article/steelseries-arctis-nova-7-vs-razer-blackshark-v2-pro" class="text-purple-400 hover:text-purple-300 font-medium">🎙️ Nova 7 vs BlackShark V2 Pro audio showdown</a></p>
        <p><a href="/en/article/best-black-friday-gaming-headset-deals-2026" class="text-purple-400 hover:text-purple-300 font-medium">🎧 Wireless headsets: battery, mic & platform dongles</a></p>
        <p><a href="/en/article/best-black-friday-gaming-mice-deals-2026" class="text-purple-400 hover:text-purple-300 font-medium">🖱️ Esports mice: optical switches, weight & grip fit</a></p>
      </div>
      <p class="text-sm text-gray-500 dark:text-gray-400">Compare total delivered cost, condition, return terms and seller identity. Normal availability is not a discount. Holiday return policies vary; read the retailer's applicable terms.</p></section>
      <section class="bg-purple-500/10 border border-purple-500/30 rounded-xl p-6 mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 class="text-xl font-bold mb-1">Looking for year-round recommendations?</h2>
          <p class="text-sm text-gray-600 dark:text-gray-300">After the holiday window, use our interactive tuning tools and evergreen buying guides instead of waiting on seasonal sales.</p>
        </div>
        <div class="flex flex-wrap gap-3">
          <a href="/en/tools" class="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-sm font-semibold">Open Interactive Tools →</a>
          <a href="/en/guides" class="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg text-sm font-semibold hover:border-purple-500">Browse Evergreen Guides</a>
        </div>
      </section>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">${cards}</div>
    </div></section>`, locale, `/${locale}/black-friday-gaming-deals`, {
      description: 'Prepare for Black Friday with editorial gaming gear guides. Compare exact models and purchase terms; check current prices directly at the retailer.',
      schemaType: 'ItemList', schemaData: { name: 'Black Friday Gaming Gear Buying Guides', items: products, itemPath: 'product' }
    }))
}

app.get('/black-friday-gaming-deals', (c) => c.redirect(`/${DEFAULT_LOCALE}/black-friday-gaming-deals`, 301))
app.get('/:lang{en|zh|fr|es|ru}/black-friday-gaming-deals', async (c) => {
  const locale = getLocale(c.req.param('lang'))
  if (locale !== 'en') return c.redirect('/en/black-friday-gaming-deals', 301)
  return renderDealsHub(c, locale)
})

// ============================================
// SEO: SITEMAP & ROBOTS.TXT
// ============================================

app.get('/sitemap.xml', async (c) => {
  const db = c.env.DB

  // Get all content
  const [products, articles, categories] = await Promise.all([
    getContent(db, COLLECTIONS.products, { limit: 500 }),
    getContent(db, COLLECTIONS.articles, { limit: 500 }),
    getContent(db, COLLECTIONS.categories, { limit: 100 })
  ])

  // Submit English content and only Chinese reviews with complete editorial translations.
  let urls = ''
  const addUrl = (path: string, lastmod: string | undefined, priority: string) => {
    urls += `
  <url>
    <loc>${BASE_URL}${path}</loc>
    ${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}
    <priority>${priority}</priority>
  </url>`
  }

  addUrl(`/${DEFAULT_LOCALE}`, undefined, '1.0')

  // Static indexable pages.
  const staticPages = ['products', 'articles', 'guides', 'categories']
  for (const page of staticPages) addUrl(`/${DEFAULT_LOCALE}/${page}`, undefined, '0.8')
  addUrl(`/${DEFAULT_LOCALE}/black-friday-gaming-deals`, undefined, '0.9')
  addUrl(`/${DEFAULT_LOCALE}/tools`, '2026-12-31', '0.9')
  for (const tool of TOOLS_CATALOG) addUrl(`/${DEFAULT_LOCALE}/tools/${tool.slug}`, '2026-12-31', '0.85')
  addUrl(`/${DEFAULT_LOCALE}/about`, undefined, '0.4')
  addUrl(`/${DEFAULT_LOCALE}/affiliate-disclosure`, undefined, '0.3')

  addUrl('/en/privacy-policy', '2026-11-03', '0.3')
  addUrl('/en/contact', '2026-11-03', '0.3')

  // Product pages.
  for (const product of products) {
    if (isIndexableProduct(product) && !PRODUCT_SLUG_REDIRECTS[product.slug]) {
      addUrl(`/${DEFAULT_LOCALE}/product/${product.slug}`, formatSitemapDate(product.updated_at || product.created_at), '0.7')
      if (hasChineseReview(product)) addUrl(`/zh/product/${product.slug}`, formatSitemapDate(product.updated_at || product.created_at), '0.7')
    }
  }

  // Article pages.
  for (const article of articles) {
    if (isIndexableArticle(article) && !ARTICLE_SLUG_REDIRECTS[article.slug]) {
      addUrl(`/${DEFAULT_LOCALE}/article/${article.slug}`, formatSitemapDate(article.updated_at || article.created_at), '0.6')
      if (hasChineseArticle(article)) addUrl(`/zh/article/${article.slug}`, formatSitemapDate(article.updated_at || article.created_at), '0.6')
    }
  }

  // Category pages: only include categories that have published indexable products or articles.
  for (const category of categories) {
    const categorySlug = String(category.data?.slug || category.slug || '')
    if (isIndexableCategory(category)) {
      const hasProducts = products.some((p: any) => isIndexableProduct(p) && !PRODUCT_SLUG_REDIRECTS[p.slug] && areSameCategory(p.data?.category, categorySlug, categories))
      const hasArticles = articles.some((a: any) => isIndexableArticle(a) && !ARTICLE_SLUG_REDIRECTS[a.slug] && areSameCategory(a.data?.category, categorySlug, categories))
      if (hasProducts || hasArticles) {
        addUrl(`/${DEFAULT_LOCALE}/category/${categorySlug}`, formatSitemapDate(category.updated_at || category.created_at), '0.5')
      }
    }
  }

  const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"
        xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls}
</urlset>`

  return c.text(sitemap, 200, {
    'Content-Type': 'application/xml; charset=utf-8',
    'Cache-Control': 'public, max-age=3600'
  })
})

app.get('/robots.txt', (c) => {
  const robots = `User-agent: *
Allow: /

Sitemap: https://gearlabgaming.com/sitemap.xml

# Disallow CMS admin, APIs and internal query endpoints
Disallow: /admin/
Disallow: /api/
Disallow: /*/search
Disallow: /search
Disallow: /*/compare
Disallow: /compare
`

  return c.text(robots, 200, {
    'Content-Type': 'text/plain; charset=utf-8'
  })
})

// ============================================
// SEARCH API & PAGE
// ============================================

// Search API endpoint
app.get('/api/search', async (c) => {
  const db = c.env.DB
  const q = c.req.query('q') || ''
  const requestedType = c.req.query('type') || 'all'
  const type = requestedType === 'products' || requestedType === 'articles' ? requestedType : 'all'
  const requestedLimit = Number.parseInt(c.req.query('limit') || '20', 10)
  const limit = Number.isFinite(requestedLimit) ? Math.min(Math.max(requestedLimit, 1), 20) : 20

  if (!q || q.length < 2) {
    return c.json({ results: [], query: q, total: 0 })
  }

  const searchQuery = `%${q.toLowerCase()}%`
  let results: any[] = []

  // Search products
  if (type === 'all' || type === 'products') {
    const productResults = await db.prepare(`
      SELECT id, title, slug, data, created_at, updated_at, 'product' as type
      FROM content
      WHERE collection_id = ?
      AND status = 'published'
      AND (LOWER(title) LIKE ? OR LOWER(data) LIKE ?)
      ORDER BY created_at DESC
      LIMIT ?
    `).bind(COLLECTIONS.products, searchQuery, searchQuery, limit).all()

    results = results.concat(productResults.results?.map((r: any) => preparePublicContent({
      ...r,
      data: typeof r.data === 'string' ? JSON.parse(r.data) : r.data
    })).filter(isIndexableProduct) || [])
  }

  // Search articles
  if (type === 'all' || type === 'articles') {
    const articleResults = await db.prepare(`
      SELECT id, title, slug, data, created_at, updated_at, 'article' as type
      FROM content
      WHERE collection_id = ?
      AND status = 'published'
      AND (LOWER(title) LIKE ? OR LOWER(data) LIKE ?)
      ORDER BY created_at DESC
      LIMIT ?
    `).bind(COLLECTIONS.articles, searchQuery, searchQuery, limit).all()

    results = results.concat(articleResults.results?.map((r: any) => preparePublicContent({
      ...r,
      data: typeof r.data === 'string' ? JSON.parse(r.data) : r.data
    })).filter(isIndexableArticle) || [])
  }

  return c.json({
    results,
    query: q,
    total: results.length
  })
})

// ============================================
// PRICE HISTORY API
// ============================================

// Price tracking is intentionally unavailable without a separately reviewed permission/data path.
app.all('/api/price-history', (c) => c.json({ success: false, error: 'Price tracking is unavailable' }, 410))
app.all('/api/price-history/*', (c) => c.json({ success: false, error: 'Price tracking is unavailable' }, 410))

// ============================================
// COMMENTS API
// ============================================

app.get('/api/comments/:contentType/:contentId', async (c) => {
  const contentType = c.req.param('contentType')
  const contentId = c.req.param('contentId')
  const db = c.env.DB

  if (contentType !== 'product' && contentType !== 'article') {
    return c.json({ success: false, error: 'Invalid content type' }, 400)
  }

  try {
    const allComments = await db.prepare(`
      SELECT * FROM content
      WHERE collection_id = ?
      AND status = 'published'
      ORDER BY created_at DESC
    `).bind(COLLECTIONS.comments).all()

    const comments = (allComments.results || []).filter((item: any) => {
      try {
        const data = typeof item.data === 'string' ? JSON.parse(item.data) : item.data
        const idField = contentType === 'product' ? 'product' : 'article'
        return data[idField] === contentId
      } catch (e) {
        return false
      }
    })

    return c.json({
      success: true,
      data: comments.map((item: any) => {
        const data = typeof item.data === 'string' ? JSON.parse(item.data) : item.data
        return {
          id: item.id,
          author: { name: typeof data.author === 'object' ? String(data.author?.name || 'Anonymous') : 'Anonymous' },
          content: data.content,
          rating: data.rating,
          createdAt: item.created_at
        }
      })
    })
  } catch (error) {
    return c.json({ success: true, data: [] })
  }
})

app.post('/api/comments', async (c) => {
  const db = c.env.DB
  try {
    const contentLength = Number(c.req.header('Content-Length') || 0)
    if (contentLength > COMMENT_MAX_BODY_BYTES) {
      return c.json({ success: false, error: 'Comment payload is too large' }, 413)
    }
    if (isCommentRateLimited(c.req.raw)) {
      c.header('Retry-After', String(COMMENT_RATE_LIMIT_WINDOW_MS / 1000))
      return c.json({ success: false, error: 'Too many comment submissions. Please try again later.' }, 429)
    }
    const body = await c.req.json()
    if (!body || typeof body !== 'object') {
      return c.json({ success: false, error: 'Invalid comment payload' }, 400)
    }

    const { product, article, author, content, rating } = body
    const productId = typeof product === 'string' ? product.trim() : ''
    const articleId = typeof article === 'string' ? article.trim() : ''
    if (Boolean(productId) === Boolean(articleId)) {
      return c.json({ success: false, error: 'Select exactly one published product or article' }, 400)
    }

    const authorName = typeof author?.name === 'string' ? author.name.trim() : ''
    const authorEmail = typeof author?.email === 'string' ? author.email.trim().toLowerCase() : ''
    const commentContent = typeof content === 'string' ? content.trim() : ''
    const normalizedRating = Number(rating)

    if (!authorName || authorName.length > 80 || !commentContent || commentContent.length > 2000) {
      return c.json({ success: false, error: 'Name or comment content is invalid' }, 400)
    }
    if (authorEmail && (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(authorEmail) || authorEmail.length > 254)) {
      return c.json({ success: false, error: 'Email address is invalid' }, 400)
    }
    if (!Number.isInteger(normalizedRating) || normalizedRating < 1 || normalizedRating > 5) {
      return c.json({ success: false, error: 'Rating must be an integer from 1 to 5' }, 400)
    }

    const targetId = productId || articleId
    const targetCollection = productId ? COLLECTIONS.products : COLLECTIONS.articles
    const target = await db.prepare(`
      SELECT id FROM content
      WHERE id = ? AND collection_id = ? AND status = 'published'
    `).bind(targetId, targetCollection).first()
    if (!target) {
      return c.json({ success: false, error: 'Comment target was not found' }, 404)
    }

    const commentId = `comment-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
    const now = Math.floor(Date.now() / 1000)
    const commentData = {
      ...(productId ? { product: productId } : { article: articleId }),
      author: { name: authorName, ...(authorEmail ? { email: authorEmail } : {}) },
      content: commentContent,
      rating: normalizedRating
    }

    await db.prepare(`
      INSERT INTO content (id, collection_id, slug, title, data, status, author_id, created_at, updated_at)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `).bind(
      commentId,
      COLLECTIONS.comments,
      commentId,
      `Comment by ${authorName}`,
      JSON.stringify(commentData),
      'pending',
      null,
      now,
      now
    ).run()

    return c.json({ success: true, data: { id: commentId }, message: 'Comment submitted for moderation' }, 201)
  } catch (error) {
    return c.json({ success: false, error: 'Failed to create comment' }, 500)
  }
})

// Search page
app.get('/:lang{en|zh|fr|es|ru}/search', async (c) => {
  c.header('X-Robots-Tag', 'noindex, nofollow')
  const locale = getLocale(c.req.param('lang'))
  const db = c.env.DB
  const q = c.req.query('q') || ''
  const requestedType = c.req.query('type') || 'all'
  const type = requestedType === 'products' || requestedType === 'articles' ? requestedType : 'all'

  let results: any[] = []

  if (q && q.trim().length >= 2) {
    const tokens = q.trim().toLowerCase().split(/\s+/).filter(Boolean).slice(0, 8)
    const matchesTokens = (text: string) => {
      const hay = text.toLowerCase()
      return tokens.every(tok => hay.includes(tok))
    }

    // Search products
    if (type === 'all' || type === 'products') {
      const allProducts = (await getContent(db, COLLECTIONS.products, { limit: 200 }))
        .filter((item: any) => isIndexableProduct(item) && !PRODUCT_SLUG_REDIRECTS[item.slug])
      const matchedProducts = allProducts
        .filter((item: any) => matchesTokens(`${item.title} ${item.data?.brand || ''} ${item.data?.verdict || ''} ${item.data?.reviewContent || ''} ${JSON.stringify(item.data?.specs || {})}`))
        .slice(0, 20)
        .map((item: any) => ({ ...item, type: 'product' }))
      results = results.concat(matchedProducts)
    }

    // Search articles
    if (type === 'all' || type === 'articles') {
      const allArticles = (await getContent(db, COLLECTIONS.articles, { limit: 200 }))
        .filter((item: any) => isIndexableArticle(item) && !ARTICLE_SLUG_REDIRECTS[item.slug])
      const matchedArticles = allArticles
        .filter((item: any) => matchesTokens(`${item.title} ${item.data?.excerpt || ''} ${item.data?.seo?.keywords || ''} ${item.data?.content || ''}`))
        .slice(0, 20)
        .map((item: any) => ({ ...item, type: 'article' }))
      results = results.concat(matchedArticles)
    }
  }

  const resultsHTML = results.map((item: any) => {
    const localized = getLocalizedContent(item, locale)
    if (item.type === 'product') {
      return `
      <a href="/${locale}/product/${item.slug}" class="bg-white dark:bg-gray-800 rounded-xl p-4 hover:bg-gray-100 dark:hover:bg-gray-700 transition flex gap-4">
        <div class="w-20 h-20 bg-gray-700 rounded-lg flex items-center justify-center text-3xl flex-shrink-0">${getCategoryIcon(item.data?.category)}</div>
        <div class="flex-1">
          <div class="flex items-center gap-2 mb-1">
            <span class="text-xs bg-purple-500/20 text-purple-400 px-2 py-0.5 rounded">Product</span>
            <span class="text-xs text-gray-500">${item.data?.brand || ''}</span>
          </div>
          <h3 class="font-bold">${localized.title}</h3>
          <p class="text-sm text-gray-400 line-clamp-2">${(localized.data?.verdict || '').substring(0, 100)}...</p>
        </div>
      </a>`
    } else {
      return `
      <a href="/${locale}/article/${item.slug}" class="bg-white dark:bg-gray-800 rounded-xl p-4 hover:bg-gray-100 dark:hover:bg-gray-700 transition flex gap-4">
        <div class="w-20 h-20 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg flex-shrink-0"></div>
        <div class="flex-1">
          <div class="flex items-center gap-2 mb-1">
            <span class="text-xs bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded">Article</span>
            <span class="text-xs text-gray-500">${item.data?.type || 'article'}</span>
          </div>
          <h3 class="font-bold">${localized.title}</h3>
          <p class="text-sm text-gray-400 line-clamp-2">${localized.data?.excerpt || ''}</p>
        </div>
      </a>`
    }
  }).join('') || (q ? `<p class="text-gray-400 text-center py-8">${t(locale, 'search.noResults')}</p>` : '')

  const searchTitle = q ? `${t(locale, 'search.title')}: "${escapeHtml(q)}"` : t(locale, 'search.title')

  return c.html(wrapHTML(searchTitle, `
    <section class="py-12 px-4">
      <div class="max-w-3xl mx-auto">
        <!-- Search Form -->
        <form method="get" class="mb-8">
          <div class="flex gap-4">
            <div class="flex-1 relative">
              <input
                type="text"
                name="q"
                value="${escapeHtml(q)}"
                placeholder="${t(locale, 'search.placeholder')}"
                class="w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-3 pl-12 focus:outline-none focus:border-purple-500"
              />
              <svg class="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
              </svg>
            </div>
            <select name="type" class="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg px-4 py-3 focus:outline-none focus:border-purple-500">
              <option value="all" ${type === 'all' ? 'selected' : ''}>${t(locale, 'search.all')}</option>
              <option value="products" ${type === 'products' ? 'selected' : ''}>${t(locale, 'nav.products')}</option>
              <option value="articles" ${type === 'articles' ? 'selected' : ''}>${t(locale, 'nav.articles')}</option>
            </select>
            <button type="submit" class="bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded-lg font-medium">
              ${t(locale, 'search.search')}
            </button>
          </div>
        </form>

        <!-- Results -->
        <div class="space-y-4">
          ${resultsHTML}
        </div>

        ${results.length > 0 ? `<p class="text-gray-500 dark:text-gray-400 text-sm mt-4">${results.length} ${t(locale, 'search.resultsFound')}</p>` : ''}
      </div>
    </section>
  `, locale, `/${locale}/search`, {
    robots: 'noindex,follow'
  }))
})

// ============================================
// PRODUCT COMPARISON PAGE
// ============================================

app.get('/:lang{en|zh|fr|es|ru}/compare', async (c) => {
  const locale = getLocale(c.req.param('lang'))
  const db = c.env.DB
  const slugs = c.req.query('products')?.split(',').filter(Boolean).map(slug => PRODUCT_SLUG_REDIRECTS[slug] || slug).slice(0, 4) || []

  // Get all products for selection dropdown
  const allProducts = (await getContent(db, COLLECTIONS.products, { limit: 100 })).filter(isIndexableProduct)

  // Get selected products
  const selectedProducts = slugs.length > 0
    ? allProducts.filter((p: any) => slugs.includes(p.slug))
    : []

  // Build product selector HTML
  const productOptions = allProducts.map((p: any) =>
    `<option value="${p.slug}" ${slugs.includes(p.slug) ? 'selected' : ''}>${p.data?.brand || ''} ${p.title}</option>`
  ).join('')

  // Build comparison table HTML
  let compareHTML = ''

  if (selectedProducts.length >= 2) {
    // Header row
    compareHTML = `
    <div class="overflow-x-auto">
      <table class="w-full">
        <thead>
          <tr class="border-b border-gray-200 dark:border-gray-700">
            <th class="text-left p-4 bg-gray-50 dark:bg-gray-800 font-semibold">${t(locale, 'compare.specs')}</th>
            ${selectedProducts.map((p: any) => `
              <th class="text-center p-4 min-w-[200px]">
                <a href="/${locale}/product/${p.slug}" class="hover:text-purple-400">
                  <div class="text-4xl mb-2">${getCategoryIcon(p.data?.category)}</div>
                  <div class="font-bold">${p.title}</div>
                  <div class="text-sm text-purple-400">${p.data?.brand || ''}</div>
                </a>
              </th>
            `).join('')}
          </tr>
        </thead>
        <tbody>
          <!-- Overall Rating Row -->
          <tr class="border-b border-gray-200 dark:border-gray-700">
            <td class="p-4 font-medium bg-gray-50 dark:bg-gray-800">${t(locale, 'compare.rating')}</td>
            ${selectedProducts.map((p: any) => {
              const rating = p.data?.rating?.overall
              if (typeof rating !== 'number' || rating <= 0) return '<td class="p-4 text-center text-gray-400">Not scored</td>'
              const isBest = rating === Math.max(...selectedProducts.map((x: any) => x.data?.rating?.overall || 0))
              return `<td class="p-4 text-center ${isBest ? 'text-green-500 font-bold' : ''}">
                ⭐ ${rating}/10
                ${isBest ? `<span class="block text-xs text-green-400">${t(locale, 'compare.best')}</span>` : ''}
              </td>`
            }).join('')}
          </tr>
          <!-- Build Quality Row -->
          <tr class="border-b border-gray-200 dark:border-gray-700">
            <td class="p-4 font-medium bg-gray-50 dark:bg-gray-800">${t(locale, 'detail.buildQuality')}</td>
            ${selectedProducts.map((p: any) => {
              const rating = p.data?.rating?.buildQuality
              if (typeof rating !== 'number' || rating <= 0) return '<td class="p-4 text-center text-gray-400">Not scored</td>'
              const maxRating = Math.max(...selectedProducts.map((x: any) => x.data?.rating?.buildQuality || 0))
              const isBest = rating === maxRating
              return `<td class="p-4 text-center">
                <div class="flex items-center justify-center gap-2">
                  <div class="w-24 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div class="h-full bg-blue-500 ${isBest ? 'bg-green-500' : ''}" style="width: ${rating * 10}%"></div>
                  </div>
                  <span class="${isBest ? 'text-green-500 font-bold' : ''}">${rating}</span>
                </div>
              </td>`
            }).join('')}
          </tr>
          <!-- Performance Row -->
          <tr class="border-b border-gray-200 dark:border-gray-700">
            <td class="p-4 font-medium bg-gray-50 dark:bg-gray-800">${t(locale, 'detail.performance')}</td>
            ${selectedProducts.map((p: any) => {
              const rating = p.data?.rating?.performance
              if (typeof rating !== 'number' || rating <= 0) return '<td class="p-4 text-center text-gray-400">Not scored</td>'
              const maxRating = Math.max(...selectedProducts.map((x: any) => x.data?.rating?.performance || 0))
              const isBest = rating === maxRating
              return `<td class="p-4 text-center">
                <div class="flex items-center justify-center gap-2">
                  <div class="w-24 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div class="h-full bg-blue-500 ${isBest ? 'bg-green-500' : ''}" style="width: ${rating * 10}%"></div>
                  </div>
                  <span class="${isBest ? 'text-green-500 font-bold' : ''}">${rating}</span>
                </div>
              </td>`
            }).join('')}
          </tr>
          <!-- Value Row -->
          <tr class="border-b border-gray-200 dark:border-gray-700">
            <td class="p-4 font-medium bg-gray-50 dark:bg-gray-800">${t(locale, 'detail.value')}</td>
            ${selectedProducts.map((p: any) => {
              const rating = p.data?.rating?.value
              if (typeof rating !== 'number' || rating <= 0) return '<td class="p-4 text-center text-gray-400">Not scored</td>'
              const maxRating = Math.max(...selectedProducts.map((x: any) => x.data?.rating?.value || 0))
              const isBest = rating === maxRating
              return `<td class="p-4 text-center">
                <div class="flex items-center justify-center gap-2">
                  <div class="w-24 h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
                    <div class="h-full bg-blue-500 ${isBest ? 'bg-green-500' : ''}" style="width: ${rating * 10}%"></div>
                  </div>
                  <span class="${isBest ? 'text-green-500 font-bold' : ''}">${rating}</span>
                </div>
              </td>`
            }).join('')}
          </tr>
          <!-- Weight Row -->
          <tr class="border-b border-gray-200 dark:border-gray-700">
            <td class="p-4 font-medium bg-gray-50 dark:bg-gray-800">Weight</td>
            ${selectedProducts.map((p: any) => {
              const weight = p.data?.specs?.weight || '-'
              return `<td class="p-4 text-center">${weight}</td>`
            }).join('')}
          </tr>
          <!-- Connectivity Row -->
          <tr class="border-b border-gray-200 dark:border-gray-700">
            <td class="p-4 font-medium bg-gray-50 dark:bg-gray-800">Connectivity</td>
            ${selectedProducts.map((p: any) => {
              const conn = p.data?.specs?.connectivity || '-'
              return `<td class="p-4 text-center capitalize">${conn}</td>`
            }).join('')}
          </tr>
          <!-- Pros Row -->
          <tr class="border-b border-gray-200 dark:border-gray-700">
            <td class="p-4 font-medium bg-gray-50 dark:bg-gray-800">${t(locale, 'detail.pros')}</td>
            ${selectedProducts.map((p: any) => {
              const pros = p.data?.pros || []
              return `<td class="p-4 text-left">
                <ul class="space-y-1">
                  ${pros.slice(0, 5).map((pro: string) => `<li class="flex items-center gap-2 text-sm"><span class="text-green-400">✓</span> ${pro}</li>`).join('')}
                </ul>
              </td>`
            }).join('')}
          </tr>
          <!-- Cons Row -->
          <tr class="border-b border-gray-200 dark:border-gray-700">
            <td class="p-4 font-medium bg-gray-50 dark:bg-gray-800">${t(locale, 'detail.cons')}</td>
            ${selectedProducts.map((p: any) => {
              const cons = p.data?.cons || []
              return `<td class="p-4 text-left">
                <ul class="space-y-1">
                  ${cons.slice(0, 5).map((con: string) => `<li class="flex items-center gap-2 text-sm"><span class="text-red-400">✗</span> ${con}</li>`).join('')}
                </ul>
              </td>`
            }).join('')}
          </tr>
          <!-- Actions Row -->
          <tr>
            <td class="p-4 font-medium bg-gray-50 dark:bg-gray-800"></td>
            ${selectedProducts.map((p: any) => `
              <td class="p-4 text-center">
                <div class="flex flex-col gap-2">
                  <a href="/${locale}/product/${p.slug}" class="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg text-sm font-medium">
                    ${t(locale, 'products.readReview')}
                  </a>
                  ${p.data?.affiliateLinks?.amazon ? `<a href="${p.data.affiliateLinks.amazon}" target="_blank" rel="sponsored nofollow noopener noreferrer" class="bg-orange-600 hover:bg-orange-700 px-4 py-2 rounded-lg text-sm font-medium">
                    ${t(locale, 'detail.buyAmazon')}
                  </a><span class="text-sm">Amazon listing: ${escapeHtml(reviewedAmazonProduct(p.slug)?.variant || '')}</span>` : ''}
                  ${p.data?.affiliateLinks?.bestBuy ? `<a href="${p.data.affiliateLinks.bestBuy}" target="_blank" rel="sponsored nofollow noopener noreferrer" class="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg text-sm font-medium">
                    ${t(locale, 'detail.buyBestBuy')}
                  </a>` : ''}
                </div>
              </td>
            `).join('')}
          </tr>
        </tbody>
      </table>
    </div>`
  } else {
    compareHTML = `
    <div class="text-center py-16">
      <div class="text-6xl mb-4">⚖️</div>
      <h2 class="text-2xl font-bold mb-4">${t(locale, 'compare.selectMore')}</h2>
      <p class="text-gray-500 dark:text-gray-400">${t(locale, 'compare.noProducts')}</p>
    </div>`
  }

  return c.html(wrapHTML(t(locale, 'compare.title'), `
    <section class="py-12 px-4">
      <div class="max-w-7xl mx-auto">
        <h1 class="text-3xl font-bold mb-8">${t(locale, 'compare.title')}</h1>

        <!-- Product Selector -->
        <form method="get" class="bg-white dark:bg-gray-800 rounded-xl p-6 mb-8">
          <div class="flex flex-wrap gap-4 items-end">
            <div class="flex-1 min-w-[300px]">
              <label class="block text-sm text-gray-500 dark:text-gray-400 mb-2">${t(locale, 'compare.add')}</label>
              <select name="products" multiple class="w-full bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 focus:outline-none focus:border-purple-500 h-32">
                ${productOptions}
              </select>
              <p class="text-xs text-gray-400 mt-1">Hold Ctrl/Cmd to select multiple (max 4)</p>
            </div>
            <div class="flex gap-2">
              <button type="submit" class="bg-purple-600 hover:bg-purple-700 px-6 py-2 rounded-lg font-medium">${t(locale, 'filter.apply')}</button>
              <a href="/${locale}/compare" rel="nofollow" class="bg-gray-700 hover:bg-gray-600 px-6 py-2 rounded-lg font-medium">${t(locale, 'compare.clear')}</a>
            </div>
          </div>
        </form>

        <!-- Comparison Table -->
        ${compareHTML}
      </div>
    </section>
  `, locale, `/${locale}/compare`, {
    robots: 'noindex,follow'
  }))
})

// ============================================
// LOCALIZED HOMEPAGE
// ============================================


// ============================================
// LOCALIZED PRODUCTS LIST WITH FILTERS
// ============================================

app.get('/:lang{en|zh|fr|es|ru}/products', async (c) => {
  const locale = getLocale(c.req.param('lang'))
  const db = c.env.DB

  // Get query parameters for filtering and sorting
  const categoryFilter = c.req.query('category') || ''
  const brandFilter = c.req.query('brand') || ''
  const sortBy = c.req.query('sort') || 'newest'
  const ratingMin = parseFloat(c.req.query('rating') || '0')

  // Get all products
  let products = (await getContent(db, COLLECTIONS.products, { limit: 100 })).filter(isIndexableProduct)

  // Get categories for filter dropdown
  const categories = (await getContent(db, COLLECTIONS.categories, { limit: 20 })).filter(isIndexableCategory)

  // Get unique brands
  const productBrands: string[] = products
    .map((p: any): unknown => p.data?.brand)
    .filter((brand: unknown): brand is string => typeof brand === 'string')
  const brands = [...new Set(productBrands)].sort()

  // Apply filters
  if (categoryFilter) {
    products = products.filter((p: any) => {
      return getCategorySlug(p.data?.category, categories) === categoryFilter
    })
  }

  if (brandFilter) {
    products = products.filter((p: any) => p.data?.brand === brandFilter)
  }

  if (ratingMin > 0) {
    products = products.filter((p: any) => (p.data?.rating?.overall || 0) >= ratingMin)
  }

  // Apply sorting
  switch (sortBy) {
    case 'rating':
      products.sort((a: any, b: any) => (b.data?.rating?.overall || 0) - (a.data?.rating?.overall || 0))
      break
    case 'name':
      products.sort((a: any, b: any) => a.title.localeCompare(b.title))
      break
    default: // newest
      products.sort((a: any, b: any) => (b.created_at || 0) - (a.created_at || 0))
  }

  const productsHTML = products.map((p: any) => {
    const localized = getLocalizedContent(p, locale)
    const image = getProductImage(p)
    return `
    <article class="bg-white dark:bg-gray-800 rounded-xl overflow-hidden hover:ring-2 hover:ring-purple-500 transition relative">
      <label class="absolute top-3 right-3 z-10 bg-gray-900/80 px-2 py-1 rounded text-xs text-white cursor-pointer"><input type="checkbox" class="compare-choice mr-1" value="${escapeHtml(p.slug)}"> Compare</label>
      <a href="/${locale}/product/${encodeURIComponent(p.slug)}" class="block">
      <div class="aspect-video bg-gray-200 dark:bg-gray-700 flex items-center justify-center overflow-hidden">${image ? `<img src="${escapeHtml(image)}" alt="${escapeHtml(localized.title)}" class="w-full h-full object-contain" loading="lazy">` : renderProductVisualFallback(p, 'card')}</div>
      <div class="p-4">
        <div class="flex justify-between items-center mb-2">
          <span class="text-sm text-purple-400">${escapeHtml(p.data?.brand)}</span>
          <span class="text-sm bg-green-500/20 text-green-400 px-2 py-0.5 rounded">${p.data?.rating?.overall ? `⭐ ${p.data.rating.overall}/10` : 'Not scored'}</span>
        </div>
        <h3 class="font-bold mb-2">${escapeHtml(localized.title)}</h3>
        <p class="text-gray-500 dark:text-gray-400 text-sm mb-3">${escapeHtml((localized.data?.verdict || '').substring(0, 80))}...</p>
        <div class="flex justify-between items-center">
          <span class="text-sm text-gray-500 dark:text-gray-400">Check retailer pricing</span>
          <span class="text-purple-400">${t(locale, 'products.readReview')} →</span>
        </div>
      </div>
      </a>
    </article>
  `}).join('') || `<p class="col-span-3 text-gray-400">${t(locale, 'products.notFound')}</p>`

  // Build filter options HTML
  const categoryOptions = categories.map((cat: any) =>
    `<option value="${escapeHtml(cat.data?.slug || cat.slug)}" ${categoryFilter === (cat.data?.slug || cat.slug) ? 'selected' : ''}>${escapeHtml(cat.data?.name || cat.title)}</option>`
  ).join('')

  const brandOptions = brands.map((brand: string) =>
    `<option value="${escapeHtml(brand)}" ${brandFilter === brand ? 'selected' : ''}>${escapeHtml(brand)}</option>`
  ).join('')

  return c.html(wrapHTML(t(locale, 'products.title'), `
    <section class="py-12 px-4">
      <div class="max-w-7xl mx-auto">
        <h1 class="text-3xl font-bold mb-8">${t(locale, 'products.title')}</h1>

        <div class="flex flex-wrap gap-2 mb-6">
          <a href="/${locale}/products?category=mice&rating=8&sort=rating" class="px-3 py-2 text-sm bg-gray-800 hover:bg-purple-600 rounded-lg">Top-rated mice</a>
          <a href="/${locale}/products?category=keyboards&sort=rating" class="px-3 py-2 text-sm bg-gray-800 hover:bg-purple-600 rounded-lg">Best keyboards</a>
          <a href="/${locale}/products?category=monitors&sort=rating" class="px-3 py-2 text-sm bg-gray-800 hover:bg-purple-600 rounded-lg">High-refresh monitors</a>
        </div>

        <!-- Filters -->
        <form method="get" class="bg-white dark:bg-gray-800 rounded-xl p-6 mb-8">
          <div class="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label class="block text-sm text-gray-400 mb-2">${t(locale, 'filter.category')}</label>
              <select name="category" class="w-full bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 focus:outline-none focus:border-purple-500">
                <option value="">${t(locale, 'filter.allCategories')}</option>
                ${categoryOptions}
              </select>
            </div>
            <div>
              <label class="block text-sm text-gray-400 mb-2">${t(locale, 'filter.brand')}</label>
              <select name="brand" class="w-full bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 focus:outline-none focus:border-purple-500">
                <option value="">${t(locale, 'filter.allBrands')}</option>
                ${brandOptions}
              </select>
            </div>
            <div>
              <label class="block text-sm text-gray-400 mb-2">${t(locale, 'filter.minRating')}</label>
              <select name="rating" class="w-full bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 focus:outline-none focus:border-purple-500">
                <option value="">${t(locale, 'filter.anyRating')}</option>
                <option value="9" ${ratingMin === 9 ? 'selected' : ''}>9+</option>
                <option value="8" ${ratingMin === 8 ? 'selected' : ''}>8+</option>
                <option value="7" ${ratingMin === 7 ? 'selected' : ''}>7+</option>
                <option value="6" ${ratingMin === 6 ? 'selected' : ''}>6+</option>
              </select>
            </div>
            <div>
              <label class="block text-sm text-gray-400 mb-2">${t(locale, 'filter.sortBy')}</label>
              <select name="sort" class="w-full bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 focus:outline-none focus:border-purple-500">
                <option value="newest" ${sortBy === 'newest' ? 'selected' : ''}>${t(locale, 'filter.sortNewest')}</option>
                <option value="rating" ${sortBy === 'rating' ? 'selected' : ''}>${t(locale, 'filter.sortRating')}</option>
                <option value="name" ${sortBy === 'name' ? 'selected' : ''}>${t(locale, 'filter.sortName')}</option>
              </select>
            </div>
          </div>
          <div class="mt-4 flex gap-4">
            <button type="submit" class="bg-purple-600 hover:bg-purple-700 px-6 py-2 rounded-lg font-medium">${t(locale, 'filter.apply')}</button>
            <a href="/${locale}/products" class="bg-gray-700 hover:bg-gray-600 px-6 py-2 rounded-lg font-medium">${t(locale, 'filter.reset')}</a>
          </div>
        </form>

        <!-- Results count -->
        <p class="text-gray-400 mb-4">${products.length} ${t(locale, 'products.resultsCount')}</p>

        <!-- Products Grid -->
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">${productsHTML}</div>
      </div>
    </section>
    <div id="compare-bar" class="fixed bottom-5 left-1/2 -translate-x-1/2 hidden z-40 bg-gray-900 border border-purple-500 rounded-lg px-4 py-3 shadow-xl">
      <span id="compare-count" class="text-sm mr-3">0 selected</span><button id="compare-go" class="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg text-sm font-medium">Compare selected</button>
    </div>
    <script>
      (() => {
        const choices = Array.from(document.querySelectorAll('.compare-choice'));
        const bar = document.getElementById('compare-bar');
        const count = document.getElementById('compare-count');
        const go = document.getElementById('compare-go');
        const refresh = () => {
          const selected = choices.filter(item => item.checked).map(item => item.value).slice(0, 4);
          bar.classList.toggle('hidden', selected.length < 2);
          count.textContent = selected.length + ' selected';
          go.onclick = () => location.href = '/${locale}/compare?products=' + encodeURIComponent(selected.join(','));
        };
        choices.forEach(item => item.addEventListener('change', () => {
          if (choices.filter(choice => choice.checked).length > 4) item.checked = false;
          refresh();
        }));
      })();
    </script>
  `, locale, `/${locale}/products`, {
    description: 'Browse independent gaming gear reviews with practical ratings, pros, cons, and buying guidance for mice, keyboards, headsets, monitors, chairs, and desks.',
    keywords: 'gaming gear reviews, gaming mouse reviews, gaming keyboard reviews, gaming headset reviews, gaming monitor reviews',
    image: getProductImage(products[0]),
    schemaType: 'ItemList',
    schemaData: { name: 'Gaming Gear Reviews', items: products, itemPath: 'product' },
    breadcrumbs: [
      { name: 'Home', path: '' },
      { name: 'Products', path: '/products' }
    ],
    robots: categoryFilter || brandFilter || c.req.query('priceMin') || c.req.query('priceMax') || ratingMin > 0 || sortBy !== 'newest'
      ? 'noindex,follow'
      : undefined
  }))
})

// ============================================
// LOCALIZED PRODUCT DETAIL
// ============================================

app.get('/:lang{en|zh|fr|es|ru}/product/:slug', async (c) => {
  const locale = getLocale(c.req.param('lang'))
  const slug = c.req.param('slug')
  const redirectSlug = PRODUCT_SLUG_REDIRECTS[slug]
  if (redirectSlug) return c.redirect(`/${locale}/product/${redirectSlug}`, 301)
  const db = c.env.DB
  const p = await getContentBySlug(db, COLLECTIONS.products, slug)

  if (!p) {
    return c.html(wrapHTML(t(locale, 'detail.productNotFound'), `
      <section class="py-20 px-4 text-center">
        <h1 class="text-4xl font-bold mb-4">${t(locale, 'detail.productNotFound')}</h1>
        <a href="/${locale}/products" class="text-purple-400">${t(locale, 'detail.backProducts')}</a>
      </section>
    `, locale, `/${locale}/product/${slug}`), 404)
  }

  const localized = getLocalizedContent(p, locale)
  const productImages = Array.isArray(p.data?.images) ? p.data.images : []
  const productImage = productImages[0]
  const productMediaClass = !productImage ? 'py-8 px-6' : 'aspect-video'
  const prosHTML = localized.data?.pros?.map((pro: string) => `<li class="flex items-center gap-2"><span class="text-green-400">✓</span> ${escapeHtml(pro)}</li>`).join('') || ''
  const consHTML = localized.data?.cons?.map((con: string) => `<li class="flex items-center gap-2"><span class="text-red-400">✗</span> ${escapeHtml(con)}</li>`).join('') || ''
  const bestFor = Array.isArray(localized.data?.bestFor) ? localized.data.bestFor : []
  const additionalSpecs = localized.data?.specs?.additionalSpecs
  const buyingNotes = Array.isArray(localized.data?.buyingNotes) ? localized.data.buyingNotes : []
  const faq = Array.isArray(localized.data?.faq) ? localized.data.faq : []
  const reviewContent = rewriteArticleLinks(sanitizeRichText(localized.data?.reviewContent || p.data?.reviewContent || ''))
  const [allProducts, allArticles, allCategories] = await Promise.all([
    getContent(db, COLLECTIONS.products, { limit: 100 }),
    getContent(db, COLLECTIONS.articles, { limit: 100 }),
    getContent(db, COLLECTIONS.categories, { limit: 100 })
  ])
  const relatedProducts = allProducts
    .filter((item: any) => isIndexableProduct(item) && item.slug !== p.slug && !PRODUCT_SLUG_REDIRECTS[item.slug] && areSameCategory(item.data?.category, p.data?.category, allCategories))
    .sort((a: any, b: any) => (b.data?.rating?.overall || 0) - (a.data?.rating?.overall || 0))
    .slice(0, 3)
  const editorialGuides = allArticles
    .filter((article: any) => {
      const references = getRelatedProductIdentifiers(article.data?.featuredProducts)
      return isIndexableArticle(article) && !ARTICLE_SLUG_REDIRECTS[article.slug] && (references.includes(p.id) || references.includes(p.slug))
    })
    .sort((left: any, right: any) => Number(right.updated_at || right.created_at || 0) - Number(left.updated_at || left.created_at || 0))
    .slice(0, 3)
  const productCategorySlug = getCategorySlug(p.data?.category, allCategories)
  const productCategory = allCategories.find((category: any) =>
    getCategorySlug(category.data?.slug || category.slug, allCategories) === productCategorySlug
  )
  const productCategoryName = productCategory?.data?.name || productCategory?.title || productCategorySlug

  const productSeo = locale === 'zh'
    ? { title: `${localized.data?.name || localized.title} - 产品评测`, description: stripHtml(localized.data?.verdict) }
    : p.data?.seo || {}

  const buyIfItems: string[] = Array.isArray(p.data?.buyIf) && p.data.buyIf.length
    ? p.data.buyIf
    : (Array.isArray(localized.data?.pros) ? localized.data.pros.slice(0, 3) : [])
  const skipIfItems: string[] = Array.isArray(p.data?.skipIf) && p.data.skipIf.length
    ? p.data.skipIf
    : (Array.isArray(localized.data?.cons) ? localized.data.cons.slice(0, 3) : [])

  const productJumpItems = [
    { id: 'specs', label: t(locale, 'detail.specs') },
    ...(buyIfItems.length || skipIfItems.length ? [{ id: 'who-should-buy', label: 'Buy / Skip' }] : []),
    ...(reviewContent ? [{ id: 'full-review', label: 'Assessment' }] : []),
    ...(p.data?.rating?.overall ? [{ id: 'rating-breakdown', label: t(locale, 'detail.rating') }] : []),
    { id: 'pros-cons', label: `${t(locale, 'detail.pros')} & ${t(locale, 'detail.cons')}` },
    ...(buyingNotes.length > 0 ? [{ id: 'buying-checklist', label: 'Checklist' }] : []),
    { id: 'methodology', label: 'Methodology' },
    ...(faq.length > 0 ? [{ id: 'faq', label: 'FAQ' }] : []),
    { id: 'comments', label: t(locale, 'comments.title') }
  ]

  return c.html(wrapHTML(productSeo.title || localized.title, `
    <section class="py-12 px-4">
      <div class="max-w-4xl mx-auto">
        <div class="flex flex-wrap gap-x-4 gap-y-2 mb-4 text-sm">
          <a href="/${locale}" class="text-purple-400">${t(locale, 'nav.home')}</a>
          <a href="/${locale}/products" class="text-purple-400">${t(locale, 'detail.backProducts')}</a>
          ${productCategorySlug ? `<a href="/${locale}/category/${encodeURIComponent(productCategorySlug)}" class="text-purple-400">Browse ${escapeHtml(productCategoryName)}</a>` : ''}
        </div>

        ${renderJumpToBar(productJumpItems)}

        <div class="bg-white dark:bg-gray-800 rounded-xl overflow-hidden">
          <div class="${productMediaClass} bg-gray-200 dark:bg-gray-700 flex items-center justify-center overflow-hidden">
            ${productImage ? `<img src="${escapeHtml(productImage)}" alt="${escapeHtml(localized.title)}" class="w-full h-full object-contain" loading="eager">` : renderProductVisualFallback(p, 'hero')}
          </div>
          <div class="p-8">
            <div class="flex items-center gap-4 mb-4">
              <span class="text-purple-400">${escapeHtml(p.data?.brand)}</span>
              <span class="bg-green-500/20 text-green-400 px-3 py-1 rounded-full font-bold">${p.data?.rating?.overall ? `⭐ ${p.data.rating.overall}/10` : 'Not scored'}</span>
              ${p.data?.featured ? `<span class="bg-yellow-500/20 text-yellow-400 px-3 py-1 rounded-full">${t(locale, 'detail.featured')}</span>` : ''}
            </div>

            <h1 class="text-3xl font-bold mb-4">${escapeHtml(localized.title)}</h1>

            <p class="text-sm text-gray-500 dark:text-gray-400 mb-6">Current prices and availability are shown by the retailer. This is an editorial assessment, not a live offer.</p>

            <p class="text-xl text-gray-600 dark:text-gray-300 mb-8">${escapeHtml(localized.data?.verdict)}</p>

            <div class="grid sm:grid-cols-3 gap-3 mb-8 text-sm">
              <div class="bg-gray-100 dark:bg-gray-900 rounded-lg p-4"><div class="text-purple-400 font-semibold mb-1">Assessment criteria</div><div class="text-gray-500 dark:text-gray-400">Gaming performance, comfort, build, and value</div></div>
              <div class="bg-gray-100 dark:bg-gray-900 rounded-lg p-4"><div class="text-purple-400 font-semibold mb-1">Review status</div><div class="text-gray-500 dark:text-gray-400">Independent editorial assessment</div></div>
              <div class="bg-gray-100 dark:bg-gray-900 rounded-lg p-4"><div class="text-purple-400 font-semibold mb-1">Last updated</div><div class="text-gray-500 dark:text-gray-400">${formatContentDate(p.updated_at || p.created_at, locale)}</div></div>
            </div>

            <!-- Specs -->
            <div id="specs" class="scroll-mt-24 bg-gray-100 dark:bg-gray-900 rounded-lg p-6 mb-8">
              <h2 class="text-xl font-bold mb-4">${t(locale, 'detail.specs')}</h2>
              <div class="grid grid-cols-2 gap-4 text-sm">
                ${p.data?.specs?.weight ? `<div><span class="text-gray-400">Weight:</span> <span class="font-medium">${escapeHtml(p.data.specs.weight)}</span></div>` : ''}
                ${p.data?.specs?.dimensions ? `<div><span class="text-gray-400">Dimensions:</span> <span class="font-medium">${escapeHtml(p.data.specs.dimensions)}</span></div>` : ''}
                ${p.data?.specs?.connectivity ? `<div><span class="text-gray-400">Connectivity:</span> <span class="font-medium">${escapeHtml(p.data.specs.connectivity)}</span></div>` : ''}
                ${p.data?.specs?.sensor ? `<div><span class="text-gray-400">Sensor:</span> <span class="font-medium">${escapeHtml(p.data.specs.sensor)}</span></div>` : ''}
                ${Object.entries(p.data?.specs || {}).filter(([key]) => !['weight', 'dimensions', 'connectivity', 'sensor', 'additionalSpecs'].includes(key)).map(([key, value]) => `<div><span class="text-gray-400">${escapeHtml(key.replace(/([A-Z])/g, ' $1'))}:</span> <span class="font-medium">${escapeHtml(String(value))}</span></div>`).join('')}
                ${additionalSpecs ? `<div class="col-span-2"><span class="text-gray-400">Key details:</span> <span class="font-medium">${escapeHtml(additionalSpecs)}</span></div>` : ''}
              </div>
            </div>

            ${bestFor.length > 0 ? `<div class="bg-purple-500/10 border border-purple-500/30 rounded-lg p-6 mb-8"><h2 class="text-xl font-bold mb-3">Who it is for</h2><div class="flex flex-wrap gap-2">${bestFor.map((item: string) => `<span class="px-3 py-1 bg-purple-500/20 text-purple-600 dark:text-purple-300 rounded-full text-sm font-semibold">${escapeHtml(item)}</span>`).join('')}</div></div>` : ''}

            ${renderBuySkipBox(buyIfItems, skipIfItems)}

            ${reviewContent ? `<div id="full-review" class="scroll-mt-24 bg-white dark:bg-gray-800 rounded-xl p-6 md:p-8 shadow-lg border border-gray-700/60 mb-8"><div class="prose prose-lg dark:prose-invert max-w-none prose-headings:text-white prose-headings:font-bold prose-h2:text-2xl prose-h2:mt-8 prose-h2:mb-4 prose-h2:pb-2 prose-h2:border-b prose-h2:border-gray-700 prose-p:text-gray-300 prose-p:leading-relaxed prose-p:mb-4 prose-strong:text-white prose-ul:my-4 prose-ol:my-4 prose-li:text-gray-300 prose-li:my-1">${reviewContent}</div></div>` : ''}

            <!-- Rating Breakdown -->
            ${p.data?.rating?.overall ? `<div id="rating-breakdown" class="scroll-mt-24 bg-gray-100 dark:bg-gray-900 rounded-lg p-6 mb-8">
              <h2 class="text-xl font-bold mb-4">${t(locale, 'detail.rating')}</h2>
              <div class="space-y-3">
                <div class="flex items-center gap-4">
                  <span class="w-32 text-gray-400">${t(locale, 'detail.overall')}</span>
                  <div class="flex-1 h-3 bg-gray-700 rounded-full overflow-hidden">
                    <div class="h-full bg-purple-500" style="width: ${(p.data?.rating?.overall || 0) * 10}%"></div>
                  </div>
                  <span class="font-bold">${p.data?.rating?.overall}/10</span>
                </div>
                <div class="flex items-center gap-4">
                  <span class="w-32 text-gray-400">${t(locale, 'detail.buildQuality')}</span>
                  <div class="flex-1 h-3 bg-gray-700 rounded-full overflow-hidden">
                    <div class="h-full bg-blue-500" style="width: ${(p.data?.rating?.buildQuality || 0) * 10}%"></div>
                  </div>
                  <span class="font-bold">${p.data?.rating?.buildQuality}/10</span>
                </div>
                <div class="flex items-center gap-4">
                  <span class="w-32 text-gray-400">${t(locale, 'detail.performance')}</span>
                  <div class="flex-1 h-3 bg-gray-700 rounded-full overflow-hidden">
                    <div class="h-full bg-green-500" style="width: ${(p.data?.rating?.performance || 0) * 10}%"></div>
                  </div>
                  <span class="font-bold">${p.data?.rating?.performance}/10</span>
                </div>
                <div class="flex items-center gap-4">
                  <span class="w-32 text-gray-400">${t(locale, 'detail.value')}</span>
                  <div class="flex-1 h-3 bg-gray-700 rounded-full overflow-hidden">
                    <div class="h-full bg-yellow-500" style="width: ${(p.data?.rating?.value || 0) * 10}%"></div>
                  </div>
                  <span class="font-bold">${p.data?.rating?.value}/10</span>
                </div>
              </div>
            </div>` : ''}

            ${renderEvaluationMethodBox(productCategoryName || 'gaming gear', locale)}

            <!-- Pros & Cons -->
            <div id="pros-cons" class="scroll-mt-24 grid md:grid-cols-2 gap-6 mb-8">
              <div class="bg-gray-100 dark:bg-gray-900 rounded-lg p-6">
                <h2 class="text-xl font-bold mb-4 text-green-400">${t(locale, 'detail.pros')}</h2>
                <ul class="space-y-2">${prosHTML}</ul>
              </div>
              <div class="bg-gray-100 dark:bg-gray-900 rounded-lg p-6">
                <h2 class="text-xl font-bold mb-4 text-red-400">${t(locale, 'detail.cons')}</h2>
                <ul class="space-y-2">${consHTML}</ul>
              </div>
            </div>

            ${buyingNotes.length > 0 ? `<div id="buying-checklist" class="scroll-mt-24 bg-gray-100 dark:bg-gray-900 rounded-lg p-6 mb-8"><h2 class="text-xl font-bold mb-4">Buying checklist</h2><ul class="space-y-3">${buyingNotes.map((note: string) => `<li class="flex gap-3"><span class="text-purple-400">•</span><span>${note}</span></li>`).join('')}</ul></div>` : ''}

            <!-- Buy Links -->
            <div class="flex flex-wrap gap-4 mb-6">
              <a href="/${locale}/compare?products=${p.slug}" rel="nofollow" class="px-6 py-3 bg-purple-600 hover:bg-purple-700 rounded-lg font-semibold">Compare products</a>
              ${p.data?.affiliateLinks?.amazon ? `<a href="${p.data.affiliateLinks.amazon}" target="_blank" rel="sponsored nofollow noopener noreferrer" class="px-6 py-3 bg-orange-600 hover:bg-orange-700 rounded-lg font-semibold">${t(locale, 'detail.buyAmazon')}</a>` : ''}
              ${p.data?.affiliateLinks?.bestBuy ? `<a href="${p.data.affiliateLinks.bestBuy}" target="_blank" rel="sponsored nofollow noopener noreferrer" class="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold">${t(locale, 'detail.buyBestBuy')}</a>` : ''}
              ${p.data?.affiliateLinks?.official ? `<a href="${p.data.affiliateLinks.official}" target="_blank" rel="sponsored nofollow noopener noreferrer" class="px-6 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg font-semibold">${t(locale, 'detail.buyDirect')}</a>` : ''}
              <button onclick="toggleWishlist('${p.id}')" id="wishlist-btn-${p.id}" class="px-6 py-3 bg-gray-700 hover:bg-gray-600 rounded-lg font-semibold">❤️ ${t(locale, 'wishlist.add')}</button>
            </div>
            ${p.data?.affiliateLinks?.amazon ? `<p class="text-sm text-gray-500 dark:text-gray-400 mb-6">Amazon listing: ${escapeHtml(reviewedAmazonProduct(p.slug)?.variant || '')}. Check the selected variant, seller and current terms on Amazon before ordering.</p>` : ''}

            ${relatedProducts.length > 0 ? `<div class="bg-gray-100 dark:bg-gray-900 rounded-lg p-6 mb-8"><div class="flex items-center justify-between gap-4 mb-4"><h2 class="text-xl font-bold">Compare with similar products</h2><a href="/${locale}/compare?products=${[p.slug, ...relatedProducts.slice(0, 2).map((item: any) => item.slug)].join(',')}" rel="nofollow" class="text-purple-400 text-sm">Open comparison</a></div><div class="grid sm:grid-cols-3 gap-3">${relatedProducts.map((item: any) => `<a href="/${locale}/product/${item.slug}" class="p-3 rounded-lg bg-white dark:bg-gray-800 hover:ring-1 hover:ring-purple-500"><div class="font-medium text-sm">${item.title}</div><div class="text-purple-400 text-sm mt-1">${item.data?.rating?.overall ? `${item.data.rating.overall}/10 editorial score` : 'Not scored'}</div></a>`).join('')}</div></div>` : ''}

            ${editorialGuides.length > 0 ? `<section class="bg-gray-100 dark:bg-gray-900 rounded-lg p-6 mb-8"><h2 class="text-xl font-bold mb-4">Related guides and comparisons</h2><div class="grid sm:grid-cols-3 gap-3">${editorialGuides.map((article: any) => { const guide = getLocalizedContent(article, locale); return `<a href="/${locale}/article/${article.slug}" class="p-3 rounded-lg bg-white dark:bg-gray-800 hover:ring-1 hover:ring-purple-500"><span class="text-xs uppercase text-purple-400">${article.data?.type || 'article'}</span><div class="font-medium text-sm mt-1">${guide.title}</div><p class="text-gray-400 text-sm mt-2 line-clamp-2">${guide.data?.excerpt || ''}</p></a>` }).join('')}</div></section>` : ''}

            ${faq.length > 0 ? `<div id="faq" class="scroll-mt-24 bg-gray-100 dark:bg-gray-900 rounded-lg p-6 mb-8"><h2 class="text-xl font-bold mb-4">Frequently asked questions</h2><div class="space-y-5">${faq.map((item: any) => `<div><h3 class="font-semibold mb-1">${escapeHtml(item.question)}</h3><p class="text-gray-400">${escapeHtml(item.answer)}</p></div>`).join('')}</div></div>` : ''}

            <div class="border-t border-gray-700 pt-6 mt-2 text-sm text-gray-500 dark:text-gray-400">
              <p>We may earn a commission from qualifying purchases. This does not affect our ratings or editorial recommendations.</p>
              <p class="mt-2">Ratings combine performance, build quality, usability, and value for the product's intended audience.</p>
            </div>

            <!-- Comments Section -->
            <div id="comments" class="scroll-mt-24 bg-gray-100 dark:bg-gray-900 rounded-lg p-6">
              <h2 class="text-xl font-bold mb-4">${t(locale, 'comments.title')}</h2>
              <div id="comments-list" class="space-y-4 mb-6">
                <p class="text-gray-400">${t(locale, 'comments.noComments')}</p>
              </div>
              <form id="comment-form" class="space-y-4"><p class="text-sm text-gray-500 dark:text-gray-400">Your display name and approved comment may be public. Email is optional and is not published. <a href="/${locale}/privacy-policy" class="text-purple-400">Privacy Policy</a></p>
                <h3 class="font-bold">${t(locale, 'comments.add')}</h3>
                <input type="text" name="name" placeholder="${t(locale, 'comments.name')}" required class="w-full px-4 py-2 bg-white dark:bg-gray-800 rounded-lg border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-purple-500 outline-none">
                <input type="email" name="email" placeholder="${t(locale, 'comments.email')}" class="w-full px-4 py-2 bg-white dark:bg-gray-800 rounded-lg border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-purple-500 outline-none">
                <select name="rating" class="w-full px-4 py-2 bg-white dark:bg-gray-800 rounded-lg border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-purple-500 outline-none">
                  <option value="5">⭐⭐⭐⭐⭐ 5</option>
                  <option value="4">⭐⭐⭐⭐ 4</option>
                  <option value="3">⭐⭐⭐ 3</option>
                  <option value="2">⭐⭐ 2</option>
                  <option value="1">⭐ 1</option>
                </select>
                <textarea name="content" placeholder="${t(locale, 'comments.content')}" required rows="3" class="w-full px-4 py-2 bg-white dark:bg-gray-800 rounded-lg border border-gray-300 dark:border-gray-600 focus:ring-2 focus:ring-purple-500 outline-none"></textarea>
                <button type="submit" class="px-6 py-2 bg-purple-600 hover:bg-purple-700 rounded-lg font-semibold">${t(locale, 'comments.submit')}</button>
              </form>
            </div>
          </div>
        </div>
      </div>

      <script>
        // Translations (injected at server-side)
        const TRANSLATIONS = {
          wishlistAdd: '${t(locale, 'wishlist.add')}',
          wishlistRemove: '${t(locale, 'wishlist.remove')}',
          commentSuccess: '${t(locale, 'comments.success')}'
        };

        // Wishlist functionality
        function toggleWishlist(productId) {
          let wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
          const index = wishlist.indexOf(productId);
          if (index > -1) {
            wishlist.splice(index, 1);
            document.getElementById('wishlist-btn-' + productId).textContent = '❤️ ' + TRANSLATIONS.wishlistAdd;
          } else {
            wishlist.push(productId);
            document.getElementById('wishlist-btn-' + productId).textContent = '💖 ' + TRANSLATIONS.wishlistRemove;
          }
          localStorage.setItem('wishlist', JSON.stringify(wishlist));
        }

        // Initialize wishlist button
        (function() {
          let wishlist = JSON.parse(localStorage.getItem('wishlist') || '[]');
          if (wishlist.includes('${p.id}')) {
            document.getElementById('wishlist-btn-${p.id}').textContent = '💖 ' + TRANSLATIONS.wishlistRemove;
          }

          // Load comments
          fetch('/api/comments/product/${p.id}')
            .then(r => r.json())
            .then(data => {
              if (data.success && data.data.length > 0) {
                const commentsList = document.getElementById('comments-list');
                commentsList.replaceChildren();
                data.data.forEach(comment => {
                  let author = comment.author;
                  if (typeof author === 'string') {
                    try { author = JSON.parse(author); } catch (e) { author = null; }
                  }
                  const authorName = typeof author?.name === 'string' && author.name.trim()
                    ? author.name.trim()
                    : 'Anonymous';
                  const rating = Math.max(0, Math.min(5, Number.parseInt(comment.rating, 10) || 0));
                  const card = document.createElement('div');
                  card.className = 'bg-white dark:bg-gray-800 rounded-lg p-4';
                  const meta = document.createElement('div');
                  meta.className = 'flex items-center gap-2 mb-2';
                  const name = document.createElement('span');
                  name.className = 'font-bold';
                  name.textContent = authorName;
                  const stars = document.createElement('span');
                  stars.className = 'text-yellow-400';
                  stars.textContent = '⭐'.repeat(rating);
                  const text = document.createElement('p');
                  text.className = 'text-gray-300';
                  text.textContent = typeof comment.content === 'string' ? comment.content : '';
                  meta.append(name, stars);
                  card.append(meta, text);
                  commentsList.append(card);
                });
              }
            });

          // Submit comment
          document.getElementById('comment-form').addEventListener('submit', function(e) {
            e.preventDefault();
            const formData = new FormData(this);
            fetch('/api/comments', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({
                product: '${p.id}',
                author: { name: formData.get('name'), email: formData.get('email') },
                content: formData.get('content'),
                rating: parseInt(formData.get('rating'))
              })
            })
            .then(r => r.json())
            .then(data => {
              if (data.success) {
                alert(TRANSLATIONS.commentSuccess);
                this.reset();
                location.reload();
              } else {
                alert(data.error || 'Failed to submit comment');
              }
            })
            .catch(err => {
              alert('Error submitting comment: ' + err.message);
            });
          });
        })();
      </script>
    </section>
  `, locale, `/${locale}/product/${slug}`, {
    description: productSeo.description || localized.data?.verdict || localized.title,
    keywords: productSeo.keywords,
    image: productImage,
    type: 'product',
    robots: isIndexableProduct(p) ? undefined : 'noindex,follow',
    schemaType: 'Product',
    schemaData: p,
    breadcrumbs: [
      { name: 'Home', path: '' },
      { name: 'Products', path: '/products' },
      ...(productCategorySlug ? [{ name: productCategoryName, path: `/category/${productCategorySlug}` }] : []),
      { name: localized.title, path: `/product/${slug}` }
    ]
  }))
})

// ============================================
// LOCALIZED ARTICLES LIST
// ============================================

app.get('/:lang{en|zh|fr|es|ru}/articles', async (c) => {
  const locale = getLocale(c.req.param('lang'))
  const db = c.env.DB
  const typeFilter = c.req.query('type') || ''
  const hasUnsupportedFilters = Boolean(c.req.query('author'))
  const allArticles = (await getContent(db, COLLECTIONS.articles, { limit: 100 }))
    .filter((item: any) => isIndexableArticle(item) && !ARTICLE_SLUG_REDIRECTS[item.slug])
  const validTypes = new Set(Object.keys(ARTICLE_TYPE_LABELS))
  const activeType = validTypes.has(typeFilter) ? typeFilter : ''
  const articles = activeType
    ? allArticles.filter((a: any) => a.data?.type === activeType)
    : allArticles

  const filterPills = [
    { key: '', label: 'All Articles' },
    ...Object.entries(ARTICLE_TYPE_LABELS).map(([key, info]) => ({ key, label: info.label }))
  ].map(tab => {
    const isCurrent = tab.key === activeType
    const href = tab.key ? `/${locale}/articles?type=${tab.key}` : `/${locale}/articles`
    return `<a href="${href}" class="px-4 py-2 rounded-lg text-sm font-semibold transition ${isCurrent ? 'bg-purple-600 text-white' : 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300 hover:border-purple-500'}">${escapeHtml(tab.label)}</a>`
  }).join('')

  const articlesHTML = articles.map((a: any) => {
    const localized = getLocalizedContent(a, locale)
    const cover = getArticleCover(a)
    return `
    <a href="/${locale}/article/${a.slug}" class="group bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden hover:ring-2 hover:ring-purple-500 transition block">
      <div class="h-48 bg-gray-700 overflow-hidden">${cover ? `<img src="${cover}" alt="${localized.title}" class="w-full h-full object-cover group-hover:scale-105 transition duration-500" loading="lazy">` : `<div class="w-full h-full bg-gradient-to-br from-purple-600 to-blue-600"></div>`}</div>
      <div class="p-5">
        <div class="flex items-center gap-2 mb-2">
          <span class="text-xs text-purple-400 uppercase font-medium">${escapeHtml(ARTICLE_TYPE_LABELS[a.data?.type]?.badge || a.data?.type || 'article')}</span>
          <span class="text-xs text-gray-500">${a.data?.readingTime || 5} ${t(locale, 'articles.minRead')}</span>
        </div>
        <h3 class="font-bold text-lg mb-2">${localized.title}</h3>
        <p class="text-gray-500 dark:text-gray-400 text-sm line-clamp-2">${localized.data?.excerpt || ''}</p>
      </div>
    </a>
  `}).join('') || `<p class="col-span-3 text-gray-400">${t(locale, 'articles.notFound')}</p>`

  return c.html(wrapHTML(t(locale, 'articles.title'), `
    <section class="py-12 px-4">
      <div class="max-w-7xl mx-auto">
        <div class="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <h1 class="text-3xl font-bold">${t(locale, 'articles.title')}</h1>
            <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">Buying checklists, side-by-side comparisons, setup tutorials, and hardware trend updates.</p>
          </div>
          <a href="/${locale}/guides" class="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-sm font-semibold transition">Open Guides Hub →</a>
        </div>
        <div class="flex flex-wrap gap-2 mb-8">${filterPills}</div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">${articlesHTML}</div>
      </div>
    </section>
  `, locale, `/${locale}/articles`, {
    description: 'Read gaming gear buying guides, comparisons, setup tutorials, and hardware updates covering FPS mice, keyboards, headsets, monitors, chairs, and desks.',
    keywords: 'gaming gear buying guides, gaming gear comparisons, gaming setup guides, gaming peripheral reviews',
    image: getArticleCover(articles[0] || allArticles[0]),
    schemaType: 'ItemList',
    schemaData: { name: 'Gaming Gear Buying Guides', items: articles, itemPath: 'article' },
    breadcrumbs: [
      { name: 'Home', path: '' },
      { name: 'Articles', path: '/articles' }
    ],
    robots: (hasUnsupportedFilters || activeType) ? 'noindex,follow' : undefined
  }))
})

// ============================================
// INTERACTIVE GEAR LAB TOOLS
// ============================================

app.get('/:lang{en|zh|fr|es|ru}/tools', (c) => {
  const locale = getLocale(c.req.param('lang'))
  if (locale !== 'en') return c.redirect('/en/tools', 301)
  return c.html(wrapHTML('Interactive Gaming Gear Tools & Checklists', renderToolsHubContent('en'), 'en', '/en/tools', {
    description: 'Free browser-based gaming gear tools: Rapid Trigger settings configurator, mouse hand-size fit finder, OLED setup checklist, and $200 peripheral budget allocator.',
    keywords: 'gaming gear tools, rapid trigger configurator, mouse fit finder, oled setup checklist, gaming peripheral budget calculator',
    schemaType: 'ItemList',
    schemaData: {
      name: 'GearLabGaming Interactive Tools',
      items: TOOLS_CATALOG.map(tool => ({ title: tool.name, slug: tool.slug })),
      itemPath: 'tools'
    },
    breadcrumbs: [
      { name: 'Home', path: '' },
      { name: 'Tools', path: '/tools' }
    ]
  }))
})

app.get('/:lang{en|zh|fr|es|ru}/tools/:slug', (c) => {
  const locale = getLocale(c.req.param('lang'))
  const slug = c.req.param('slug')
  if (locale !== 'en') return c.redirect(`/en/tools/${slug}`, 301)
  const tool = getToolBySlug(slug)
  if (!tool) {
    return c.html(wrapHTML('Tool Not Found', `
      <section class="py-20 px-4 text-center">
        <h1 class="text-4xl font-bold mb-4">Tool Not Found</h1>
        <p class="text-gray-500 dark:text-gray-400 mb-6">This interactive tool does not exist.</p>
        <a href="/en/tools" class="text-purple-400 font-semibold">← Back to Interactive Tools</a>
      </section>
    `, 'en', `/en/tools/${slug}`), 404)
  }
  return c.html(wrapHTML(tool.seoTitle, renderToolDetailContent(tool, 'en'), 'en', `/en/tools/${tool.slug}`, {
    description: tool.description,
    keywords: tool.keywords,
    schemaType: 'WebApplication',
    schemaData: {
      slug: tool.slug,
      name: tool.name,
      description: tool.description,
      url: `${BASE_URL}/en/tools/${tool.slug}`,
      faq: tool.faq
    },
    breadcrumbs: [
      { name: 'Home', path: '' },
      { name: 'Tools', path: '/tools' },
      { name: tool.shortTitle, path: `/tools/${tool.slug}` }
    ]
  }))
})

// ============================================
// LOCALIZED GUIDES & SPEC MATRICES HUB
// ============================================

app.get('/:lang{en|zh|fr|es|ru}/guides', async (c) => {
  const locale = getLocale(c.req.param('lang'))
  const db = c.env.DB
  const allArticles = (await getContent(db, COLLECTIONS.articles, { limit: 100 }))
    .filter((item: any) => isIndexableArticle(item) && !ARTICLE_SLUG_REDIRECTS[item.slug])

  const setupGuides = allArticles.filter((a: any) => a.data?.type === 'guide')
  const comparisons = allArticles.filter((a: any) => a.data?.type === 'comparison')
  const bestLists = allArticles.filter((a: any) => a.data?.type === 'list')
  const hardwareNews = allArticles.filter((a: any) => a.data?.type === 'news')

  const renderSection = (id: string, heading: string, subtitle: string, items: any[]) => {
    if (!items.length) return ''
    return `
      <section id="${id}" class="scroll-mt-24 mb-12">
        <div class="flex flex-wrap items-center justify-between gap-2 mb-5">
          <div>
            <h2 class="text-2xl font-bold">${heading}</h2>
            <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">${subtitle}</p>
          </div>
          <span class="text-xs font-semibold text-purple-400">${items.length} guides</span>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          ${items.map((a: any) => {
            const localized = getLocalizedContent(a, locale)
            const cover = getArticleCover(a)
            return `
              <a href="/${locale}/article/${encodeURIComponent(a.slug)}" class="group bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden hover:ring-2 hover:ring-purple-500 transition block">
                <div class="h-44 bg-gray-700 overflow-hidden">${cover ? `<img src="${escapeHtml(cover)}" alt="${escapeHtml(localized.title)}" class="w-full h-full object-cover group-hover:scale-105 transition duration-500" loading="lazy">` : `<div class="w-full h-full bg-gradient-to-br from-purple-600 to-blue-600"></div>`}</div>
                <div class="p-5">
                  <div class="flex items-center justify-between gap-2 mb-2 text-xs">
                    <span class="text-purple-400 uppercase font-semibold">${escapeHtml(ARTICLE_TYPE_LABELS[a.data?.type]?.badge || a.data?.type || 'guide')}</span>
                    <span class="text-gray-500">${a.data?.readingTime || 5} ${t(locale, 'articles.minRead')}</span>
                  </div>
                  <h3 class="font-bold text-lg mb-2">${escapeHtml(localized.title)}</h3>
                  <p class="text-gray-500 dark:text-gray-400 text-sm line-clamp-2">${escapeHtml(localized.data?.excerpt || '')}</p>
                </div>
              </a>
            `
          }).join('')}
        </div>
      </section>
    `
  }

  return c.html(wrapHTML('Gaming Gear Guides, Setup Tutorials & Spec Matrices', `
    <section class="py-12 px-4">
      <div class="max-w-7xl mx-auto">
        <header class="mb-8">
          <span class="inline-block px-3 py-1 bg-purple-500/20 text-purple-400 rounded-full text-xs font-bold uppercase mb-3">Editorial Hub</span>
          <h1 class="text-4xl font-extrabold mb-3">Gaming Gear Guides, Tutorials &amp; Spec Matrices</h1>
          <p class="text-lg text-gray-500 dark:text-gray-400 max-w-3xl">Practical setup tutorials, side-by-side hardware comparisons, specification matrices, and curated buying checklists across mice, rapid-trigger keyboards, OLED monitors, and headsets.</p>
        </header>

        ${renderJumpToBar([
          ...(setupGuides.length ? [{ id: 'setup-guides', label: 'Setup & Tuning Guides' }] : []),
          ...(comparisons.length ? [{ id: 'matrices', label: 'Comparisons & Matrices' }] : []),
          ...(bestLists.length ? [{ id: 'buying-lists', label: 'Best-of Lists' }] : []),
          ...(hardwareNews.length ? [{ id: 'hardware-updates', label: 'Hardware Trends' }] : [])
        ])}

        ${renderSection('setup-guides', 'Setup, Tuning & Care Guides', 'Optimize actuation, OLED longevity, ergonomics, and peripheral compatibility.', setupGuides)}
        ${renderSection('matrices', 'Comparisons & Spec Matrices', 'Head-to-head showdowns and multi-product specification breakdowns.', comparisons)}
        ${renderSection('buying-lists', 'Curated Best-of Buying Lists', 'Shortlists organized by hand size, grip style, panel tech, and budget caps.', bestLists)}
        ${renderSection('hardware-updates', 'Hardware Updates & Trends', 'Editorial analysis on peripheral generations, firmware changes, and spec trade-offs.', hardwareNews)}

        ${renderEvaluationMethodBox('gaming peripherals', locale)}
      </div>
    </section>
  `, locale, `/${locale}/guides`, {
    description: 'Browse GearLabGaming setup guides, rapid-trigger and OLED calibration tutorials, side-by-side comparisons, and gaming peripheral spec matrices.',
    keywords: 'gaming gear guides, rapid trigger setup guide, oled burn in guide, gaming mouse spec matrix, peripheral comparisons',
    image: getArticleCover(setupGuides[0] || comparisons[0] || allArticles[0]),
    schemaType: 'ItemList',
    schemaData: { name: 'Gaming Gear Guides & Spec Matrices', items: allArticles.slice(0, 20), itemPath: 'article' },
    breadcrumbs: [
      { name: 'Home', path: '' },
      { name: 'Guides', path: '/guides' }
    ]
  }))
})

// ============================================
// LOCALIZED ARTICLE DETAIL
// ============================================

app.get('/:lang{en|zh|fr|es|ru}/article/:slug', async (c) => {
  const locale = getLocale(c.req.param('lang'))
  const slug = c.req.param('slug')
  const redirectSlug = ARTICLE_SLUG_REDIRECTS[slug]
  if (redirectSlug) return c.redirect(`/${locale}/article/${redirectSlug}`, 301)
  const db = c.env.DB
  const a = await getContentBySlug(db, COLLECTIONS.articles, slug)

  if (!a) {
    return c.html(wrapHTML(t(locale, 'detail.articleNotFound'), `
      <section class="py-20 px-4 text-center">
        <h1 class="text-4xl font-bold mb-4">${t(locale, 'detail.articleNotFound')}</h1>
        <a href="/${locale}/articles" class="text-purple-400">${t(locale, 'detail.backArticles')}</a>
      </section>
    `, locale, `/${locale}/article/${slug}`), 404)
  }

  const localized = getLocalizedContent(a, locale)
  const articleCover = getArticleCover(a)

  // Get author info
  let author: any = null
  if (a.data?.author) {
    const authorResult = await db.prepare(`
      SELECT * FROM content WHERE id = ? AND collection_id = ?
    `).bind(a.data.author, COLLECTIONS.authors).first()
    if (authorResult) {
      const authorData = typeof authorResult.data === 'string' ? JSON.parse(authorResult.data) : (authorResult.data || {})
      author = {
        name: authorResult.title,
        title: authorData.title,
        bio: authorData.bio,
        avatar: authorData.avatar,
        expertise: Array.isArray(authorData.expertise) ? authorData.expertise : [],
        yearsExperience: authorData.yearsExperience
      }
    }
  }

  // Default author if not found
  if (!author) {
    author = {
      name: 'GearLabGaming Team',
      title: 'Peripherals & Hardware Editorial',
      bio: 'Independent gaming gear buying guides and specification-based comparisons.',
      avatar: null,
      expertise: ['mice', 'keyboards', 'monitors', 'headsets'],
      yearsExperience: undefined
    }
  }

  const [allProducts, allArticles, allCategories] = await Promise.all([
    getContent(db, COLLECTIONS.products, { limit: 100 }),
    getContent(db, COLLECTIONS.articles, { limit: 100 }),
    getContent(db, COLLECTIONS.categories, { limit: 100 })
  ])

  // Accept both legacy string IDs and the current relation-object format.
  const featuredProductIds = getRelatedProductIdentifiers(a.data?.featuredProducts)
  const featuredProducts = allProducts.filter((product: any) =>
    isIndexableProduct(product) && !PRODUCT_SLUG_REDIRECTS[product.slug] && (featuredProductIds.includes(product.id) || featuredProductIds.includes(product.slug))
  )

  const explicitRelatedIds = Array.isArray(a.data?.relatedArticles) ? a.data.relatedArticles : []
  const relatedArticles = [...allArticles]
    .filter((article: any) => isIndexableArticle(article) && article.id !== a.id && !ARTICLE_SLUG_REDIRECTS[article.slug])
    .sort((left: any, right: any) => {
      const explicitDifference = Number(explicitRelatedIds.includes(right.id) || explicitRelatedIds.includes(right.slug)) - Number(explicitRelatedIds.includes(left.id) || explicitRelatedIds.includes(left.slug))
      if (explicitDifference) return explicitDifference
      const leftMatchesCategory = areSameCategory(left.data?.category, a.data?.category, allCategories) ? 1 : 0
      const rightMatchesCategory = areSameCategory(right.data?.category, a.data?.category, allCategories) ? 1 : 0
      return rightMatchesCategory - leftMatchesCategory || Number(right.updated_at || 0) - Number(left.updated_at || 0)
    })
    .slice(0, 3)

  // Generate TOC from content headings
  const content = rewriteArticleLinks(sanitizeRichText(localized.data?.content || ''))
  const tocItems: { level: number; text: string; id: string }[] = []
  const contentWithIds = content.replace(/<h([2-4])>(.*?)<\/h\1>/g, (match: string, level: string, text: string) => {
    const cleanText = text.replace(/<[^>]+>/g, '')
    const slugId = cleanText.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
    const id = slugId || `section-${tocItems.length + 1}`
    tocItems.push({ level: parseInt(level), text: cleanText, id })
    return `<h${level} id="${id}">${text}</h${level}>`
  })

  // Article tags
  const tags = a.data?.seo?.keywords?.split(',').map((k: string) => k.trim()).slice(0, 5) || []

  // Article type badge
  const typeBadge: Record<string, string> = {
    'list': '📋 List',
    'comparison': '⚖️ Comparison',
    'guide': '📚 Guide',
    'review': '⭐ Review',
    'news': '📰 News'
  }

  const articleSeo = locale === 'zh'
    ? { title: localized.title, description: stripHtml(localized.data?.excerpt) }
    : a.data?.seo || {}
  const articleCategorySlug = getCategorySlug(a.data?.category, allCategories)
  const articleCategory = allCategories.find((category: any) =>
    getCategorySlug(category.data?.slug || category.slug, allCategories) === articleCategorySlug
  )
  const articleCategoryName = articleCategory?.data?.name || articleCategory?.title || articleCategorySlug
  const quickPicksHTML = renderQuickPicksBox(a, allProducts, locale)
  const contextualToolHTML = renderContextualArticleTool(slug, locale)
  const articleJumpItems = [
    ...(a.data?.quickVerdict ? [{ id: 'quick-verdict', label: t(locale, 'detail.quickVerdict') }] : []),
    ...(quickPicksHTML ? [{ id: 'quick-picks', label: 'Quick Picks' }] : []),
    ...(contextualToolHTML ? [{ id: 'interactive-tool', label: locale === 'zh' ? '交互工具' : 'Interactive Tool' }] : []),
    ...tocItems.filter(item => item.level === 2).slice(0, 5).map(item => ({ id: item.id, label: item.text })),
    ...(Array.isArray(a.data?.faq) && a.data.faq.length > 0 ? [{ id: 'faq', label: 'FAQ' }] : []),
    { id: 'methodology', label: 'How We Evaluate' }
  ]

  return c.html(wrapHTML(articleSeo.title || localized.title, `
    <article class="py-12 px-4">
      <div class="max-w-4xl mx-auto">
        <!-- Breadcrumb -->
        <nav class="mb-6 text-sm">
          <a href="/${locale}" class="text-gray-400 hover:text-purple-400">${t(locale, 'nav.home')}</a>
          <span class="mx-2 text-gray-600">/</span>
          <a href="/${locale}/articles" class="text-gray-400 hover:text-purple-400">${t(locale, 'nav.articles')}</a>
          ${articleCategorySlug ? `<span class="mx-2 text-gray-600">/</span><a href="/${locale}/category/${encodeURIComponent(articleCategorySlug)}" class="text-gray-400 hover:text-purple-400">${escapeHtml(articleCategoryName)}</a>` : ''}
          <span class="mx-2 text-gray-600">/</span>
          <span class="text-gray-300">${escapeHtml(localized.title.substring(0, 50))}...</span>
        </nav>

        <!-- Article Header -->
        <header class="mb-10">
          ${articleCover ? `<div class="mb-8 rounded-2xl overflow-hidden border border-gray-700 shadow-2xl"><img src="${escapeHtml(articleCover)}" alt="${escapeHtml(localized.title)}" class="w-full max-h-[420px] object-cover" loading="eager"></div>` : ''}
          <!-- Type Badge -->
          <div class="mb-4">
            <span class="inline-block px-3 py-1 bg-purple-500/20 text-purple-400 rounded-full text-sm font-medium">
              ${typeBadge[a.data?.type] || '📄 Article'}
            </span>
            ${a.data?.featured ? '<span class="ml-2 inline-block px-3 py-1 bg-yellow-500/20 text-yellow-400 rounded-full text-sm font-medium">⭐ Featured</span>' : ''}
          </div>

          <!-- Title -->
          <h1 class="text-4xl md:text-5xl font-bold mb-6 leading-tight">${escapeHtml(localized.title)}</h1>

          <!-- Excerpt -->
          <p class="text-xl text-gray-400 mb-6 leading-relaxed">${escapeHtml(localized.data?.excerpt)}</p>

          <!-- Meta Info -->
          <div class="flex flex-wrap items-center gap-6 text-sm text-gray-500 border-b border-gray-700 pb-6">
            <!-- Author -->
            <div class="flex items-center gap-3">
              <div class="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white font-bold">
                ${author.avatar ? `<img src="${escapeHtml(author.avatar)}" alt="" class="w-full h-full rounded-full object-cover">` : escapeHtml(author.name.charAt(0))}
              </div>
              <div>
                <div class="text-white font-medium">${escapeHtml(author.name)}${author.title ? ` <span class="text-purple-400 text-xs">· ${escapeHtml(author.title)}</span>` : ''}</div>
                <div class="text-xs">${escapeHtml(author.bio || 'Editorial Reviewer')}</div>
              </div>
            </div>

            <span class="text-gray-600">|</span>

            <!-- Reading Time -->
            <div class="flex items-center gap-2">
              <span>📖</span>
              <span>${a.data?.readingTime || 5} ${t(locale, 'articles.minRead')}</span>
            </div>

            <span class="text-gray-600">|</span>

            <!-- Date -->
            <div class="flex items-center gap-2">
              <span>📅</span>
              <span>${formatContentDate(a.created_at, locale)}</span>
            </div>

            <span class="text-gray-600">|</span>

            <!-- Updated -->
            <div class="flex items-center gap-2">
              <span>🔄</span>
              <span>${t(locale, 'detail.updated')} ${formatContentDate(a.updated_at || a.created_at, locale)}</span>
            </div>
          </div>

          <!-- Share Buttons -->
          <div class="flex items-center gap-4 mt-6">
            <span class="text-sm text-gray-400">${t(locale, 'detail.share')}:</span>
            <a href="https://twitter.com/intent/tweet?text=${encodeURIComponent(localized.title)}&url=${encodeURIComponent('https://gearlabgaming.com/' + locale + '/article/' + slug)}" target="_blank" rel="noopener noreferrer" class="p-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition" title="Twitter">
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>
            </a>
            <a href="https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent('https://gearlabgaming.com/' + locale + '/article/' + slug)}" target="_blank" rel="noopener noreferrer" class="p-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition" title="Facebook">
              <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
            </a>
            <button onclick="navigator.clipboard.writeText(window.location.href)" class="p-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition" title="Copy Link">
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/></svg>
            </button>
          </div>
        </header>

        ${renderJumpToBar(articleJumpItems)}

        <!-- Two Column Layout -->
        <div class="lg:grid lg:grid-cols-[1fr_280px] lg:gap-12">
          <!-- Main Content -->
          <div>
            <!-- Quick Verdict Box (if exists) -->
            ${a.data?.quickVerdict ? `
            <div id="quick-verdict" class="scroll-mt-24 bg-purple-500/10 dark:bg-gray-900/60 border border-purple-500/30 rounded-xl p-6 mb-8">
              <h2 class="text-lg font-bold mb-3 flex items-center gap-2">
                <span>⚡</span> ${t(locale, 'detail.quickVerdict')}
              </h2>
              <p class="text-gray-900 dark:text-gray-300 mb-4">${escapeHtml(a.data.quickVerdict.summary)}</p>
              ${featuredProducts.length > 0 ? `
              <div class="flex flex-wrap gap-2">
                <span class="text-sm text-gray-500 dark:text-gray-400">${t(locale, 'detail.topPicks')}:</span>
                ${featuredProducts.slice(0, 3).map((p: any, i: number) => `
                  <a href="/${locale}/product/${encodeURIComponent(p.slug)}" class="text-purple-600 dark:text-purple-400 hover:text-purple-400 font-semibold text-sm">${i === 0 ? '🏆 ' : ''}${escapeHtml(p.title)}</a>
                `).join('<span class="text-gray-600">•</span>')}
              </div>
              ` : ''}
              <div class="mt-4 pt-6 border-t border-purple-500/30 flex items-center justify-between text-xs text-purple-600 dark:text-purple-300 font-semibold">
                <span>🎯 Explore Guides, Setup Tutorials &amp; Spec Matrices</span>
                <a href="/${locale}/guides" class="text-purple-600 dark:text-purple-300 hover:text-purple-400 font-bold">Browse Guides Hub →</a>
              </div>
            </div>
            ` : ''}

            ${quickPicksHTML}

            ${renderRecentUpdatesBox(a, locale)}

            ${contextualToolHTML}

            <!-- Article Content -->
            <div class="bg-white dark:bg-gray-800 rounded-2xl p-6 md:p-10 shadow-lg border border-gray-700/60">
              <div class="prose prose-lg dark:prose-invert max-w-none
                prose-headings:text-white prose-headings:font-bold
                prose-h2:text-2xl prose-h2:mt-10 prose-h2:mb-4 prose-h2:pb-2 prose-h2:border-b prose-h2:border-gray-700
                prose-h3:text-xl prose-h3:mt-8 prose-h3:mb-3
                prose-h4:text-lg prose-h4:mt-6 prose-h4:mb-2
                prose-p:text-gray-300 prose-p:leading-relaxed prose-p:mb-4
                prose-a:text-purple-400 prose-a:no-underline hover:prose-a:text-purple-300
                prose-strong:text-white prose-strong:font-semibold
                prose-ul:my-4 prose-ol:my-4
                prose-li:text-gray-300 prose-li:my-1
                prose-blockquote:border-l-4 prose-blockquote:border-purple-500 prose-blockquote:bg-purple-900/20 prose-blockquote:py-2 prose-blockquote:px-4 prose-blockquote:rounded-r
                prose-code:bg-gray-700 prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-purple-300
                prose-pre:bg-gray-900 prose-pre:border prose-pre:border-gray-700
                prose-img:rounded-xl prose-img:shadow-lg
                prose-table:border-collapse
                prose-th:bg-gray-700 prose-th:text-white prose-th:p-3
                prose-td:border prose-td:border-gray-700 prose-td:p-3
              ">
                ${contentWithIds || `<p class="text-gray-400">${t(locale, 'detail.contentSoon')}</p>`}
              </div>
            </div>

            ${Array.isArray(a.data?.faq) && a.data.faq.length > 0 ? `
            <section id="faq" class="scroll-mt-24 mt-8 rounded-xl border border-gray-700 bg-gray-800/50 p-6 md:p-8">
              <h2 class="text-2xl font-bold mb-5">Frequently asked questions</h2>
              <div class="space-y-5">${a.data.faq.map((item: any) => `<div><h3 class="font-semibold text-white">${escapeHtml(item.question)}</h3><p class="mt-2 text-gray-300 leading-relaxed">${escapeHtml(item.answer)}</p></div>`).join('')}</div>
            </section>
            ` : ''}

            <div class="mt-8">
              ${renderEvaluationMethodBox(articleCategoryName || 'gaming gear', locale)}
            </div>

            <!-- Tags -->
            ${tags.length > 0 ? `
            <div class="mt-8">
              <h3 class="text-sm font-medium text-gray-400 mb-3">${t(locale, 'detail.tags')}</h3>
              <div class="flex flex-wrap gap-2">
                ${tags.map((tag: string) => `
                  <a href="/${locale}/search?q=${encodeURIComponent(tag)}" rel="nofollow" class="px-3 py-1.5 bg-gray-700 hover:bg-gray-600 rounded-lg text-sm text-gray-300 transition">
                    #${tag}
                  </a>
                `).join('')}
              </div>
            </div>
            ` : ''}

            <!-- Author Bio Card -->
            <div class="mt-10 p-6 bg-gray-800/50 rounded-xl border border-gray-700">
              <div class="flex items-start gap-4">
                <div class="w-16 h-16 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white text-2xl font-bold flex-shrink-0">
                  ${author.avatar ? `<img src="${escapeHtml(author.avatar)}" alt="" class="w-full h-full rounded-full object-cover">` : escapeHtml(author.name.charAt(0))}
                </div>
                <div>
                  <div class="flex flex-wrap items-center gap-2">
                    <h3 class="font-bold text-lg">${escapeHtml(author.name)}</h3>
                    ${author.title ? `<span class="text-xs px-2 py-0.5 rounded bg-purple-500/20 text-purple-300">${escapeHtml(author.title)}</span>` : ''}
                    ${author.yearsExperience ? `<span class="text-xs text-gray-400">${escapeHtml(String(author.yearsExperience))}+ yrs experience</span>` : ''}
                  </div>
                  <p class="text-gray-400 text-sm mt-1">${escapeHtml(author.bio || 'Gaming gear editor covering specifications, ergonomics, and peripheral comparisons.')}</p>
                  ${Array.isArray(author.expertise) && author.expertise.length > 0 ? `<div class="flex flex-wrap gap-2 mt-3">${author.expertise.map((area: string) => `<span class="text-xs px-2 py-0.5 rounded bg-gray-700 text-gray-300">${escapeHtml(area)}</span>`).join('')}</div>` : ''}
                </div>
              </div>
            </div>
          </div>

          <!-- Sidebar -->
          <aside class="hidden lg:block">
            <!-- Table of Contents -->
            ${tocItems.length > 0 ? `
            <div class="sticky top-8 bg-gray-800/50 rounded-xl border border-gray-700 p-6 mb-6">
              <h3 class="font-bold mb-4 flex items-center gap-2">
                <span>📑</span> ${t(locale, 'detail.toc')}
              </h3>
              <nav class="space-y-2 text-sm">
                ${tocItems.map(item => `
                  <a href="#${item.id}" class="block py-1 ${item.level === 2 ? 'text-gray-300' : item.level === 3 ? 'text-gray-400 pl-4' : 'text-gray-500 pl-8'} hover:text-purple-400 transition">
                    ${item.text}
                  </a>
                `).join('')}
              </nav>
            </div>
            ` : ''}

            <!-- Featured Products -->
            ${featuredProducts.length > 0 ? `
            <div class="bg-gray-800/50 rounded-xl border border-gray-700 p-6">
              <h3 class="font-bold mb-4 flex items-center gap-2">
                <span>🎮</span> ${t(locale, 'detail.featuredProducts')}
              </h3>
              <div class="space-y-4">
                ${featuredProducts.slice(0, 3).map((p: any) => `
                  <a href="/${locale}/product/${p.slug}" class="block p-3 bg-gray-700/50 hover:bg-gray-700 rounded-lg transition">
                    <div class="flex items-center gap-3">
                      <div class="w-12 h-12 bg-gray-600 rounded-lg flex items-center justify-center overflow-hidden">
                        ${Array.isArray(p.data?.images) && p.data.images[0] ? `<img src="${p.data.images[0]}" alt="${p.title}" class="w-full h-full object-contain">` : getCategoryIcon(p.data?.category)}
                      </div>
                      <div class="flex-1 min-w-0">
                        <div class="font-medium text-sm truncate">${p.title}</div>
                        <div class="text-gray-400 text-sm">Check retailer pricing</div>
                      </div>
                      <div class="text-green-400 text-sm">${p.data?.rating?.overall ? `⭐ ${p.data.rating.overall}/10` : 'Not scored'}</div>
                    </div>
                  </a>
                `).join('')}
              </div>
            </div>
            ` : ''}
          </aside>
        </div>

        ${relatedArticles.length > 0 ? `
        <!-- Related Articles -->
        <section class="mt-16">
          <h2 class="text-2xl font-bold mb-6">${t(locale, 'detail.relatedArticles')}</h2>
          <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            ${relatedArticles.map((article: any) => {
              const related = getLocalizedContent(article, locale)
              return `<a href="/${locale}/article/${article.slug}" class="block rounded-xl border border-gray-700 bg-gray-800/50 p-5 hover:border-purple-500 hover:bg-gray-800 transition">
                <span class="text-xs font-medium uppercase text-purple-400">${article.data?.type || 'article'}</span>
                <h3 class="mt-2 font-bold text-white">${related.title}</h3>
                <p class="mt-2 text-sm text-gray-400 line-clamp-3">${related.data?.excerpt || ''}</p>
              </a>`
            }).join('')}
          </div>
        </section>
        ` : ''}
      </div>
    </article>
  `, locale, `/${locale}/article/${slug}`, {
    description: articleSeo.description || localized.data?.excerpt || localized.title,
    keywords: articleSeo.keywords,
    image: articleCover,
    type: 'article',
    robots: isIndexableArticle(a) ? undefined : 'noindex,follow',
    schemaType: 'Article',
    schemaData: a,
    breadcrumbs: [
      { name: 'Home', path: '' },
      { name: 'Articles', path: '/articles' },
      ...(articleCategorySlug ? [{ name: articleCategoryName, path: `/category/${articleCategorySlug}` }] : []),
      { name: localized.title, path: `/article/${slug}` }
    ]
  }))
})

// ============================================
// LOCALIZED CATEGORIES LIST
// ============================================

app.get('/:lang{en|zh|fr|es|ru}/categories', async (c) => {
  const locale = getLocale(c.req.param('lang'))
  const db = c.env.DB
  const categories = (await getContent(db, COLLECTIONS.categories, { limit: 20 })).filter(isIndexableCategory)

  const categoriesHTML = categories.map((cat: any) => {
    const localized = getLocalizedContent(cat, locale)
    return `
    <a href="/${locale}/category/${cat.data?.slug || cat.slug}" class="bg-white dark:bg-gray-800 rounded-xl p-8 text-center hover:bg-gray-100 dark:hover:bg-gray-700 transition block">
      <div class="text-purple-400 flex justify-center mb-4">${getCategoryIcon(cat.data?.slug || cat.slug)}</div>
      <h3 class="text-xl font-bold mb-2">${localized.data?.name || localized.title}</h3>
      <p class="text-gray-500 dark:text-gray-400 text-sm">${localized.data?.description || ''}</p>
    </a>
  `}).join('') || ''

  return c.html(wrapHTML(t(locale, 'categories.title'), `
    <section class="py-12 px-4">
      <div class="max-w-7xl mx-auto">
        <h1 class="text-3xl font-bold mb-8">${t(locale, 'categories.title')}</h1>
        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">${categoriesHTML}</div>
      </div>
    </section>
  `, locale, `/${locale}/categories`, {
    description: 'Browse gaming gear categories for mice, keyboards, headsets, monitors, chairs, and desks, with independent reviews and buying guidance for every setup.',
    keywords: 'gaming gear categories, gaming mice, gaming keyboards, gaming headsets, gaming monitors, gaming chairs, gaming desks',
    schemaType: 'ItemList',
    schemaData: { name: 'Gaming Gear Categories', items: categories, itemPath: 'category' },
    breadcrumbs: [
      { name: 'Home', path: '' },
      { name: 'Categories', path: '/categories' }
    ]
  }))
})

// ============================================
// LOCALIZED CATEGORY DETAIL
// ============================================

const CATEGORY_BUYING_OVERVIEWS: Record<string, { summary: string; tips: string[]; guideLinks: Array<{ label: string; href: string }> }> = {
  keyboards: {
    summary: 'When choosing a gaming keyboard, balance switch responsiveness with your everyday typing needs. Magnetic Hall Effect and analog optical switches allow fine-tuning actuation depth and Rapid Trigger reset points, but layout selection (60%, 80% TKL, or full-size) dictates daily convenience.',
    tips: [
      'Prioritize layout ergonomics: 60% keyboards maximize desk space for low-sensitivity mouse movement, while 80% / TKL preserves dedicated arrow and navigation keys.',
      'Rapid Trigger reset tuning is valuable for fast counter-strafing in FPS games, but start with moderate sensitivity to avoid unintended keystrokes.',
      'Check software support and onboard profile storage if you travel or switch between operating systems.'
    ],
    guideLinks: [
      { label: '2026 Rapid Trigger & Keyboard Spec Matrix', href: '/en/article/rapid-trigger-keyboard-specs-matrix-2026' },
      { label: 'Rapid Trigger & Actuation Settings Guide (2026)', href: '/en/article/rapid-trigger-settings-and-actuation-guide-2026' },
      { label: 'Wooting 80HE vs Razer Huntsman V3 Pro: Rapid Trigger TKL Battle (2026)', href: '/en/article/wooting-80he-vs-razer-huntsman-v3-pro' },
      { label: 'Wooting 60HE vs Razer Huntsman V3 Pro: Which to Buy? (2026)', href: '/en/article/wooting-60he-vs-razer-huntsman-v3-pro' },
      { label: 'Wooting 60HE V2 vs Razer Huntsman V3 Pro Mini (2026)', href: '/en/article/wooting-60he-v2-vs-razer-huntsman-v3-pro-mini' },
      { label: 'Razer BlackWidow V4 vs Wooting 60HE: Mechanical vs Hall Effect', href: '/en/article/razer-blackwidow-v4-vs-wooting-60he' }
    ]
  },
  mice: {
    summary: 'Hand size, grip style, and shell shape dictate aiming consistency far more than maximum DPI or polling rate headlines. Ultralight wireless mice reduce fatigue during long sessions, but the shell must support your grip without forced hand tension.',
    tips: [
      'Match grip style to shell shape: claw and fingertip grips thrive on shorter, low-hump shells, while palm grip requires fuller rear palm support.',
      'Look for balanced weight distribution (50g - 65g) and reliable wireless connectivity with low click latency.',
      'Verify optical switches if double-click prevention is a priority, and confirm PTFE glide quality on your pad.'
    ],
    guideLinks: [
      { label: '2026 Gaming Mouse Spec Matrix', href: '/en/article/gaming-mouse-specs-comparison-matrix-2026' },
      { label: 'Best Gaming Mouse Under $200 (2026): Flagship & Value Tiers', href: '/en/article/best-gaming-mouse-under-200-2026' },
      { label: 'Mouse Grip, Hand Size & Polling Rate Guide (2026)', href: '/en/article/mouse-grip-dpi-and-polling-rate-guide-2026' },
      { label: 'Best Gaming Mouse for Small Hands: Claw & Fingertip Picks', href: '/en/article/best-gaming-mouse-for-small-hands-2026' },
      { label: 'Best Compact & Kid-Friendly Gaming Mouse (2026)', href: '/en/article/best-compact-and-kid-friendly-gaming-mouse-2026' },
      { label: 'Gaming Mousepad Surface Guide (2026)', href: '/en/article/gaming-mousepad-surface-and-control-guide-2026' }
    ]
  },
  headsets: {
    summary: 'A gaming headset should provide spatial audio clarity and long-session comfort without fatigue. Low-latency 2.4GHz wireless dongles eliminate cable clutter, while battery life and microphone clarity determine daily usability.',
    tips: [
      'Weigh comfort above raw frequency response: ear cushion depth, headband clamping force, and weight determine long-term wearability.',
      'Look for dependable 2.4GHz USB wireless dongles for PC and console, and consider battery systems (such as 70–300 hour wireless endurance or wired GameDAC desk setups).',
      'Ensure the microphone has adequate background noise rejection for Discord and game party communication.'
    ],
    guideLinks: [
      { label: '2026 Gaming Headset Spec Matrix', href: '/en/article/wireless-gaming-headset-specs-matrix-2026' },
      { label: 'Gaming Headset EQ & Mic Setup Guide (2026)', href: '/en/article/gaming-headset-eq-and-mic-setup-guide-2026' },
      { label: 'Best Wireless Gaming Headsets (2026): Low-Latency & Battery Picks', href: '/en/article/best-wireless-gaming-headsets-2026' },
      { label: 'SteelSeries Arctis Nova 7 vs Razer BlackShark V2 Pro', href: '/en/article/steelseries-arctis-nova-7-vs-razer-blackshark-v2-pro' }
    ]
  },
  monitors: {
    summary: 'Monitor panel choice involves balancing motion clarity, contrast, and mixed-use desktop safety. Fast IPS panels remain dependable for bright rooms and office productivity, while QD-OLED and WOLED panels deliver instantaneous pixel response and true blacks.',
    tips: [
      'Choose resolution based on your graphics card capability: 1440p (2560x1440) is the current sweet spot for competitive high-frame-rate gaming.',
      'OLED panels provide exceptional motion clarity and HDR contrast, but consider room lighting, subpixel text rendering, and static desktop usage patterns.',
      'Confirm HDMI 2.1 support if you intend to connect current-generation gaming consoles at 4K 120Hz or 1440p 120Hz.'
    ],
    guideLinks: [
      { label: '2026 Gaming Monitor Spec Matrix (OLED vs Fast IPS)', href: '/en/article/gaming-monitor-specs-comparison-matrix-2026' },
      { label: 'OLED Gaming Monitor Setup & Care Guide (2026)', href: '/en/article/oled-gaming-monitor-setup-burn-in-prevention-guide-2026' },
      { label: 'ASUS ROG Swift PG27AQDM vs LG 27GS95QE-B', href: '/en/article/asus-pg27aqdm-vs-lg-27gs95qe-b' },
      { label: 'LG 27GS95QE-B vs Alienware AW2723DF (OLED vs IPS)', href: '/en/article/lg-27gs95qe-b-vs-alienware-aw2723df' }
    ]
  },
  chairs: {
    summary: 'Ergonomic chairs and motorized desks work together as one posture system. Size chairs by torso height so integrated lumbar curves align properly, and match desk height to relaxed 90-degree elbows.',
    tips: [
      'Select chair sizing by height range before weight rating so lumbar support hits your lower back accurately.',
      'Keep monitor height at eye level and leave cable slack when configuring motorized sit-stand desks.',
      'Choose breathable fabric upholstery if your setup runs warm or if pets share your room.'
    ],
    guideLinks: [
      { label: 'Ergonomic Gaming Chair & Desk Setup Guide (2026)', href: '/en/article/ergonomic-gaming-chair-and-desk-setup-guide-2026' },
      { label: 'Secretlab TITAN Evo & MAGNUS Pro XL Buying Guide', href: '/en/article/secretlab-black-friday-buying-guide-2026' }
    ]
  },
  accessories: {
    summary: 'Complete setups depend on the supporting gear between your core peripherals: mousepads, PC controllers, desk microphones, software drivers, and sensible budget allocation across components.',
    tips: [
      'Prioritize individual component quality over cheap all-in-one peripheral bundles.',
      'Match mousepad surface friction and size to your sensitivity and shooter genre.',
      'Prefer lightweight web configurators or clean onboard profile storage when peripheral software feels bloated.'
    ],
    guideLinks: [
      { label: 'Best PC Gaming Peripherals Under $200 (2026)', href: '/en/article/best-gaming-setup-under-200' },
      { label: 'PC Gaming Controller & Desk Mic Buying Guide (2026)', href: '/en/article/pc-gaming-controller-and-desk-mic-buying-guide-2026' },
      { label: 'Peripheral Software & Firmware Checklist (2026)', href: '/en/article/peripheral-software-and-firmware-checklist-2026' },
      { label: 'What to Watch Going Into 2027: PC Gaming Gear', href: '/en/article/what-to-watch-pc-gaming-gear-2027' }
    ]
  }
}

app.get('/:lang{en|zh|fr|es|ru}/category/:slug', async (c) => {
  const locale = getLocale(c.req.param('lang'))
  const slug = c.req.param('slug')
  const db = c.env.DB

  // Get all categories and find the one matching the slug
  const allCategories = await getContent(db, COLLECTIONS.categories, { limit: 100 })
  const category = allCategories.find((cat: any) =>
    isIndexableCategory(cat) && (cat.data?.slug === slug || cat.slug === slug)
  )

  if (!category) {
    return c.html(wrapHTML(t(locale, 'detail.categoryNotFound'), `
      <section class="py-20 px-4 text-center">
        <h1 class="text-4xl font-bold mb-4">${t(locale, 'detail.categoryNotFound')}</h1>
        <a href="/${locale}/categories" class="text-purple-400">${t(locale, 'detail.backCategories')}</a>
      </section>
    `, locale, `/${locale}/category/${slug}`, { robots: 'noindex, follow' }), 404)
  }

  const localizedCat = getLocalizedContent(category, locale)
  const catName = localizedCat.data?.name || localizedCat.title || slug
  const categorySeo = category.data?.seo || {}

  // Connect category hubs to both commercial reviews and supporting editorial content.
  const [allProducts, allArticles] = await Promise.all([
    getContent(db, COLLECTIONS.products, { limit: 100 }),
    getContent(db, COLLECTIONS.articles, { limit: 100 })
  ])
  const filteredProducts = allProducts.filter((p: any) => {
    return isIndexableProduct(p) && !PRODUCT_SLUG_REDIRECTS[p.slug] && areSameCategory(p.data?.category, slug, allCategories)
  })
  const categoryArticles = allArticles
    .filter((article: any) => isIndexableArticle(article) && !ARTICLE_SLUG_REDIRECTS[article.slug] && areSameCategory(article.data?.category, slug, allCategories))
    .sort((left: any, right: any) => Number(right.updated_at || right.created_at || 0) - Number(left.updated_at || left.created_at || 0))
    .slice(0, 12)

  // Prevent Soft 404 on categories with no indexable products and no articles
  if (filteredProducts.length === 0 && categoryArticles.length === 0) {
    return c.html(wrapHTML(t(locale, 'detail.categoryNotFound'), `
      <section class="py-20 px-4 text-center">
        <h1 class="text-4xl font-bold mb-4">${t(locale, 'detail.categoryNotFound')}</h1>
        <p class="text-gray-400 mb-6">No published products or guides are available in this category yet.</p>
        <a href="/${locale}/categories" class="text-purple-400">${t(locale, 'detail.backCategories')}</a>
      </section>
    `, locale, `/${locale}/category/${slug}`, { robots: 'noindex, follow' }), 404)
  }

  const overview = CATEGORY_BUYING_OVERVIEWS[slug]

  const productsHTML = filteredProducts.map((p: any) => {
    const localized = getLocalizedContent(p, locale)
    const image = getProductImage(p)
    return `
    <a href="/${locale}/product/${p.slug}" class="bg-white dark:bg-gray-800 rounded-xl overflow-hidden hover:ring-2 hover:ring-purple-500 transition block">
      <div class="aspect-video bg-gray-200 dark:bg-gray-700 flex items-center justify-center overflow-hidden">${image ? `<img src="${image}" alt="${localized.title}" class="w-full h-full object-contain" loading="lazy">` : renderProductVisualFallback(p, 'card')}</div>
      <div class="p-4">
        <span class="text-sm text-purple-400">${p.data?.brand || ''}</span>
        <h3 class="font-bold mt-1">${localized.title}</h3>
        <div class="flex justify-between items-center mt-2">
          <span class="text-sm text-gray-500 dark:text-gray-400">Check retailer pricing</span>
          <span class="text-sm text-green-400">${p.data?.rating?.overall ? `⭐ ${p.data.rating.overall}/10` : 'Not scored'}</span>
        </div>
      </div>
    </a>
  `}).join('') || `<p class="col-span-3 text-gray-400">${t(locale, 'detail.noProducts')}</p>`

  const articlesHTML = categoryArticles.map((article: any) => {
    const localized = getLocalizedContent(article, locale)
    return `<a href="/${locale}/article/${article.slug}" class="block rounded-xl border border-gray-700 bg-gray-800/50 p-5 hover:border-purple-500 hover:bg-gray-800 transition">
      <span class="text-xs font-medium uppercase text-purple-400">${article.data?.type || 'article'}</span>
      <h3 class="mt-2 font-bold text-white">${localized.title}</h3>
      <p class="mt-2 text-sm text-gray-400 line-clamp-3">${localized.data?.excerpt || ''}</p>
    </a>`
  }).join('')

  const articlesSectionClass = filteredProducts.length > 0 ? 'mt-16' : ''
  return c.html(wrapHTML(categorySeo.title || catName, `
    <section class="py-12 px-4">
      <div class="max-w-7xl mx-auto">
        <a href="/${locale}/categories" class="text-purple-400 mb-4 inline-block">${t(locale, 'detail.backCategories')}</a>
        <div class="flex items-center gap-4 mb-8">
          <span class="text-purple-400">${getCategoryIcon(category.data?.slug || category.slug)}</span>
          <div>
            <h1 class="text-3xl font-bold">${catName}</h1>
            <p class="text-gray-400 mt-1">${localizedCat.data?.description || ''}</p>
          </div>
        </div>

        ${overview ? `
        <section class="mb-10 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-6">
          <h2 class="text-xl font-bold mb-3">${escapeHtml(catName)} Buying Considerations</h2>
          <p class="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-4">${escapeHtml(overview.summary)}</p>
          <ul class="space-y-2 text-sm text-gray-600 dark:text-gray-300 mb-6">
            ${overview.tips.map(t => `<li class="flex items-start gap-2"><span class="text-purple-400 font-bold">•</span><span>${escapeHtml(t)}</span></li>`).join('')}
          </ul>
          <div class="border-t border-gray-200 dark:border-gray-700 pt-6">
            <div class="text-xs font-semibold uppercase text-purple-400 mb-2">Featured Guides & Comparisons:</div>
            <div class="flex flex-wrap gap-4">
              ${overview.guideLinks.map(g => `<a href="${g.href}" class="text-sm text-purple-400 hover:text-purple-300 font-medium">${escapeHtml(g.label)} →</a>`).join('')}
            </div>
          </div>
        </section>
        ` : ''}

        ${filteredProducts.length > 0 ? `
        <h2 class="text-xl font-bold mb-6">${filteredProducts.length} ${t(locale, 'detail.productsCount')}</h2>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">${productsHTML}</div>
        ` : ''}
        ${categoryArticles.length > 0 ? `<section class="${articlesSectionClass}">
          <div class="flex items-center justify-between gap-4 mb-6">
            <h2 class="text-2xl font-bold">Guides and comparisons</h2>
            <a href="/${locale}/articles" class="text-sm text-purple-400 hover:text-purple-300">Browse all articles →</a>
          </div>
          <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">${articlesHTML}</div>
        </section>` : ''}
      </div>
    </section>
  `, locale, `/${locale}/category/${slug}`, {
    description: categorySeo.description || localizedCat.data?.description || `${catName} gaming gear reviews and recommendations.`,
    keywords: categorySeo.keywords,
    image: getProductImage(filteredProducts[0]) || getArticleCover(categoryArticles[0]),
    schemaType: 'ItemList',
    schemaData: {
      name: catName,
      items: filteredProducts.length > 0 ? filteredProducts : categoryArticles,
      itemPath: filteredProducts.length > 0 ? 'product' : 'article'
    },
    breadcrumbs: [
      { name: 'Home', path: '' },
      { name: 'Categories', path: '/categories' },
      { name: catName, path: `/category/${slug}` }
    ]
  }))
})
const renderHomepage = async (c: any, locale: Locale) => {
  const db = c.env.DB

  const [rawProducts, rawArticles, allCategories, allAuthors] = await Promise.all([
    getContent(db, COLLECTIONS.products, { limit: 100 }),
    getContent(db, COLLECTIONS.articles, { limit: 100 }),
    getContent(db, COLLECTIONS.categories, { limit: 100 }),
    getContent(db, COLLECTIONS.authors, { limit: 20 })
  ])

  const byFeaturedThenRecent = (left: any, right: any) => {
    const featuredDifference = Number(Boolean(right.data?.featured)) - Number(Boolean(left.data?.featured))
    return featuredDifference || Number(right.updated_at || right.created_at || 0) - Number(left.updated_at || left.created_at || 0)
  }
  const byMostRecent = (left: any, right: any) =>
    Number(right.updated_at || right.created_at || 0) - Number(left.updated_at || left.created_at || 0)

  const indexableProducts = rawProducts
    .filter((item: any) => isIndexableProduct(item) && !PRODUCT_SLUG_REDIRECTS[item.slug])
    .sort(byFeaturedThenRecent)
  const indexableArticles = rawArticles
    .filter((item: any) => isIndexableArticle(item) && !ARTICLE_SLUG_REDIRECTS[item.slug])
    .sort(byMostRecent)
  const featuredArticles = [...indexableArticles].sort(byFeaturedThenRecent)

  const products = indexableProducts.slice(0, 6)
  const categories = allCategories.filter(isIndexableCategory).slice(0, 6)
  const activeAuthors = allAuthors.filter((author: any) => author.data?.isActive !== false)

  const body = renderEditorialHomepage({
    locale,
    products,
    allProducts: indexableProducts,
    articles: featuredArticles,
    allArticles: indexableArticles,
    categories,
    authors: activeAuthors
  })

  return c.html(wrapHTML(t(locale, 'home.hero'), body, locale, `/${locale}`, {
    description: 'Independent gaming gear reviews, spec matrices, comparisons, and buying guides for mice, keyboards, headsets, monitors, chairs, desks, and complete setups.',
    keywords: 'gaming gear reviews, gaming gear comparisons, gaming buying guides, spec matrices, gaming peripherals',
    image: getArticleCover(featuredArticles[0]) || getProductImage(products[0])
  }))
}

for (const locale of SUPPORTED_LOCALES) {
  app.get(`/${locale}`, (c) => renderHomepage(c, locale))
}


// Static assets routes (served from R2)
app.get('/favicon.webp', async (c) => {
  const object = await c.env.MEDIA_BUCKET.get('favicon.webp')
  if (!object) return c.text('Not found', 404)

  const headers = new Headers()
  object.writeHttpMetadata(headers)
  headers.set('Cache-Control', 'public, max-age=86400')

  return new Response(object.body, { headers })
})

app.get('/favicon-256.png', async (c) => {
  const object = await c.env.MEDIA_BUCKET.get('favicon-256.png')
  if (!object) return c.text('Not found', 404)

  const headers = new Headers()
  object.writeHttpMetadata(headers)
  headers.set('Cache-Control', 'public, max-age=86400')

  return new Response(object.body, { headers })
})

app.get('/og-image.webp', async (c) => {
  const object = await c.env.MEDIA_BUCKET.get('og-image.webp')
  if (!object) return c.text('Not found', 404)

  const headers = new Headers()
  object.writeHttpMetadata(headers)
  headers.set('Cache-Control', 'public, max-age=86400')

  return new Response(object.body, { headers })
})

// Product media served from the configured R2 bucket.
app.get('/media/:key{.+}', async (c) => {
  const key = c.req.param('key')
  const object = await c.env.MEDIA_BUCKET.get(key)
  if (!object) return c.notFound()
  const headers = new Headers()
  object.writeHttpMetadata(headers)
  headers.set('cache-control', 'public, max-age=31536000, immutable')
  return new Response(object.body, { headers })
})

// Mount core app (catch-all)
app.route('/', coreApp)

export default {
  async fetch(request: Request, env: AppBindings, ctx: ExecutionContext) {
    const url = new URL(request.url)
    if (url.pathname.startsWith('/media/')) {
      const key = url.pathname.slice('/media/'.length)
      const object = await env.MEDIA_BUCKET.get(key)
      if (!object) return new Response('Not found', { status: 404 })
      const headers = new Headers()
      object.writeHttpMetadata(headers)
      headers.set('cache-control', 'public, max-age=31536000, immutable')
      return new Response(object.body, { headers })
    }
    return app.fetch(request, env, ctx)
  }
}
