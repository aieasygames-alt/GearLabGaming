import { getLocalizedContent, t } from '../i18n'
import type { Locale } from '../i18n'
import { formatContentDate } from '../utils/format'
import { getArticleCover, getCategoryIcon, getCategorySlug, getProductImage } from '../utils/content'
import { escapeHtml } from '../utils/html'
import { TOOLS_CATALOG } from './tools'

export const ARTICLE_TYPE_LABELS: Record<string, { label: string; badge: string }> = {
  list: { label: 'Best Lists', badge: '📋 Best List' },
  comparison: { label: 'Comparisons', badge: '⚖️ Comparison' },
  guide: { label: 'Guides & Tutorials', badge: '📚 Guide' },
  review: { label: 'Reviews', badge: '⭐ Review' },
  news: { label: 'Hardware Updates', badge: '📰 News' }
}

const PICK_BADGES: Record<string, string> = {
  'best-overall': '🏆 Best Overall',
  'best-value': '💎 Best Value',
  'best-budget': '💰 Best Budget',
  'best-premium': '⚡ Best Premium',
  'runner-up': '🥈 Runner Up'
}

export function renderProductVisualFallback(product: any, variant: 'card' | 'hero' = 'card'): string {
  const specs = product?.data?.specs || {}
  const pills = [
    specs.weight,
    specs.panel || specs.formFactor || specs.layout,
    specs.refreshRate || specs.pollingRate,
    specs.sensor || specs.switches,
    specs.batteryLife,
    specs.connectivity
  ].filter(Boolean).slice(0, variant === 'hero' ? 4 : 2)

  if (variant === 'hero') {
    return `
      <div class="w-full flex flex-col items-center justify-center text-center gap-4">
        <div class="text-purple-400">${getCategoryIcon(product?.data?.category)}</div>
        <div class="text-xs font-bold uppercase text-purple-600 dark:text-purple-400">Editorial Spec Assessment · ${escapeHtml(product?.data?.brand || 'Gaming Gear')}</div>
        ${pills.length ? `<div class="flex flex-wrap justify-center gap-2">${pills.map((p: any) => `<span class="px-3 py-1 rounded-full text-xs font-semibold bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-300">${escapeHtml(String(p))}</span>`).join('')}</div>` : ''}
      </div>
    `
  }

  return `
    <div class="w-full h-full p-4 flex flex-col items-center justify-center text-center gap-2 bg-purple-500/10 dark:bg-gray-900/60">
      <div class="text-purple-400">${getCategoryIcon(product?.data?.category)}</div>
      ${pills.length ? `<div class="flex flex-wrap justify-center gap-2">${pills.map((p: any) => `<span class="px-2 py-0.5 rounded text-xs font-medium bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-700">${escapeHtml(String(p))}</span>`).join('')}</div>` : `<span class="text-xs font-semibold text-purple-600 dark:text-purple-400">Spec Assessment</span>`}
    </div>
  `
}

export function renderJumpToBar(items: Array<{ id: string; label: string }>): string {
  if (!items.length) return ''
  return `
    <nav aria-label="Jump to section" class="mb-8 bg-white dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-xl px-4 py-3 flex items-center gap-3 overflow-x-auto whitespace-nowrap text-sm">
      <span class="font-bold uppercase text-xs text-purple-600 dark:text-purple-400 shrink-0">Jump To:</span>
      ${items.map(item => `
        <a href="#${escapeHtml(item.id)}" class="px-2.5 py-1 rounded-lg bg-gray-100 dark:bg-gray-900/60 text-gray-600 dark:text-gray-300 hover:bg-purple-500/10 hover:text-purple-400 transition shrink-0">${escapeHtml(item.label)}</a>
      `).join('')}
    </nav>
  `
}

export function renderQuickPicksBox(
  article: any,
  allProducts: any[],
  locale: Locale
): string {
  const tableEntries: Array<{ product: any; badge?: string; rank?: number }> = []
  const rawTable = Array.isArray(article.data?.comparisonTable) ? article.data.comparisonTable : []

  for (const entry of rawTable) {
    const productRef = typeof entry?.product === 'string'
      ? entry.product
      : entry?.product?.id || entry?.product?.slug || entry?.productId
    const matched = allProducts.find((p: any) => p.id === productRef || p.slug === productRef)
    if (matched) {
      tableEntries.push({
        product: matched,
        badge: entry.badge,
        rank: entry.rank
      })
    }
  }

  if (tableEntries.length === 0 && ['list', 'comparison'].includes(article.data?.type)) {
    const featuredIds: string[] = Array.isArray(article.data?.featuredProducts)
      ? article.data.featuredProducts.map((item: any) => typeof item === 'string' ? item : item?.productId || item?.id || item?.slug).filter(Boolean)
      : []
    const fallbackProducts = allProducts.filter((p: any) => featuredIds.includes(p.id) || featuredIds.includes(p.slug)).slice(0, 4)
    fallbackProducts.forEach((p: any, idx: number) => {
      tableEntries.push({
        product: p,
        rank: idx + 1,
        badge: idx === 0 ? 'best-overall' : idx === 1 ? 'best-value' : undefined
      })
    })
  }

  if (tableEntries.length === 0) return ''

  tableEntries.sort((a, b) => (a.rank || 99) - (b.rank || 99))

  const cards = tableEntries.map(({ product, badge, rank }) => {
    const localized = getLocalizedContent(product, locale)
    const image = getProductImage(product)
    const specs = product.data?.specs || {}
    const specHighlights = [
      specs.weight,
      specs.sensor,
      specs.panel,
      specs.resolution,
      specs.refreshRate,
      specs.batteryLife,
      specs.connectivity
    ].filter(Boolean).slice(0, 3)

    const badgeLabel = badge ? (PICK_BADGES[badge] || badge) : (rank ? `#${rank} Pick` : 'Editor Pick')

    return `
      <div class="bg-white dark:bg-gray-900/60 border border-gray-200 dark:border-gray-700 rounded-xl p-4 flex flex-col justify-between gap-4 hover:border-purple-500/50 transition">
        <div>
          <div class="flex items-center justify-between gap-2 mb-3">
            <span class="px-2.5 py-1 rounded-full text-xs font-bold bg-purple-500/15 text-purple-600 dark:text-purple-300">${escapeHtml(badgeLabel)}</span>
            ${product.data?.rating?.overall ? `<span class="text-xs font-bold bg-green-500/20 text-green-600 dark:text-green-400 px-2 py-0.5 rounded">⭐ ${product.data.rating.overall}/10</span>` : ''}
          </div>
          <div class="flex items-center gap-3 mb-3">
            <div class="w-16 h-16 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center overflow-hidden shrink-0">
              ${image ? `<img src="${escapeHtml(image)}" alt="${escapeHtml(localized.title)}" class="w-full h-full object-contain" loading="lazy">` : getCategoryIcon(product.data?.category)}
            </div>
            <div class="min-w-0">
              <div class="text-xs text-purple-400 font-semibold">${escapeHtml(product.data?.brand || '')}</div>
              <a href="/${locale}/product/${encodeURIComponent(product.slug)}" class="font-bold text-sm hover:text-purple-400 block">${escapeHtml(localized.title)}</a>
            </div>
          </div>
          ${specHighlights.length ? `
          <div class="flex flex-wrap gap-2 mb-3 text-xs text-gray-500 dark:text-gray-400">
            ${specHighlights.map((s: any) => `<span class="px-2 py-0.5 bg-gray-100 dark:bg-gray-800 rounded">${escapeHtml(String(s))}</span>`).join('')}
          </div>
          ` : ''}
          ${localized.data?.verdict ? `<p class="text-xs text-gray-500 dark:text-gray-400 line-clamp-2">${escapeHtml(localized.data.verdict)}</p>` : ''}
        </div>
        <div class="flex flex-wrap gap-2 pt-4 border-t border-gray-200 dark:border-gray-700 text-xs font-semibold">
          <a href="/${locale}/product/${encodeURIComponent(product.slug)}" class="px-3 py-1.5 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition">Read assessment</a>
          ${product.data?.affiliateLinks?.amazon ? `<a href="${escapeHtml(product.data.affiliateLinks.amazon)}" target="_blank" rel="sponsored nofollow noopener noreferrer" class="px-3 py-1.5 bg-orange-600 hover:bg-orange-700 text-white rounded-lg transition">Check Amazon</a>` : ''}
        </div>
      </div>
    `
  }).join('')

  return `
    <section id="quick-picks" class="scroll-mt-24 bg-gray-100 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-2xl p-6 mb-8">
      <div class="flex flex-wrap items-center justify-between gap-2 mb-4">
        <h2 class="text-xl font-bold flex items-center gap-2"><span>🏆</span> Quick Picks: At a Glance</h2>
        <span class="text-xs text-gray-500 dark:text-gray-400">Editorial shortlist · Verify current price at retailer</span>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        ${cards}
      </div>
    </section>
  `
}

export function renderBuySkipBox(buyItems: string[], skipItems: string[], title = 'Buy if… / Skip if…'): string {
  if (!buyItems.length && !skipItems.length) return ''
  return `
    <section id="who-should-buy" class="scroll-mt-24 grid md:grid-cols-2 gap-4 mb-8" aria-label="${escapeHtml(title)}">
      <div class="bg-green-500/10 dark:bg-green-500/10 border border-green-500/30 rounded-xl p-5">
        <h2 class="text-lg font-bold text-green-600 dark:text-green-400 mb-3 flex items-center gap-2"><span>✓</span> Buy it if…</h2>
        <ul class="space-y-2 text-sm text-gray-600 dark:text-gray-300">
          ${buyItems.map(item => `<li class="flex items-start gap-2"><span class="text-green-400 font-bold">+</span><span>${escapeHtml(item)}</span></li>`).join('')}
        </ul>
      </div>
      <div class="bg-red-500/10 dark:bg-red-500/10 border border-red-500/30 rounded-xl p-5">
        <h2 class="text-lg font-bold text-red-600 dark:text-red-400 mb-3 flex items-center gap-2"><span>✕</span> Skip it if…</h2>
        <ul class="space-y-2 text-sm text-gray-600 dark:text-gray-300">
          ${skipItems.map(item => `<li class="flex items-start gap-2"><span class="text-red-400 font-bold">−</span><span>${escapeHtml(item)}</span></li>`).join('')}
        </ul>
      </div>
    </section>
  `
}

export function renderEvaluationMethodBox(categoryName: string, locale: Locale): string {
  return `
    <section id="methodology" class="scroll-mt-24 bg-white dark:bg-gray-900/60 border border-gray-200 dark:border-gray-700 rounded-xl p-6 mb-8">
      <div class="flex flex-wrap items-center justify-between gap-2 mb-3">
        <h2 class="text-lg font-bold">How GearLabGaming evaluates ${escapeHtml(categoryName || 'gaming gear')}</h2>
        <a href="/${locale}/about" class="text-xs font-semibold text-purple-600 dark:text-purple-400 hover:text-purple-300">Read our editorial method →</a>
      </div>
      <p class="text-sm text-gray-600 dark:text-gray-300 leading-relaxed mb-3">
        Assessments combine verified manufacturer specifications, ergonomics and grip/panel fit analysis, software and connectivity trade-offs, and category-specific value relative to alternatives.
      </p>
      <p class="text-xs text-gray-500 dark:text-gray-400">
        Note: Unless a page explicitly documents a test rig, sample, and measured procedure, specification tables reflect manufacturer documentation and editorial analysis rather than standardized lab measurements.
      </p>
    </section>
  `
}

export function renderRecentUpdatesBox(item: any, locale: Locale): string {
  const rawUpdates = Array.isArray(item.data?.recentUpdates) ? item.data.recentUpdates : []
  const lastUpdated = formatContentDate(item.updated_at || item.created_at, locale)
  const updates = rawUpdates.length > 0
    ? rawUpdates
    : [{ date: lastUpdated, note: 'Verified model revisions, spec details, and related editorial links.' }]

  return `
    <section class="bg-gray-100 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-xl p-5 mb-8">
      <div class="flex items-center justify-between gap-2 mb-3">
        <h3 class="text-sm font-bold uppercase text-purple-600 dark:text-purple-400">Recent Updates</h3>
        <span class="text-xs text-gray-500 dark:text-gray-400">Updated ${escapeHtml(lastUpdated)}</span>
      </div>
      <ul class="space-y-2 text-sm text-gray-600 dark:text-gray-300">
        ${updates.slice(0, 4).map((u: any) => `
          <li class="flex items-start gap-2">
            <span class="text-xs font-semibold text-purple-400 shrink-0 mt-1">${escapeHtml(String(u.date || lastUpdated))}</span>
            <span>${escapeHtml(String(u.note || ''))}</span>
          </li>
        `).join('')}
      </ul>
    </section>
  `
}

export function renderEditorialHomepage(params: {
  locale: Locale
  products: any[]
  allProducts: any[]
  articles: any[]
  allArticles: any[]
  categories: any[]
  authors: any[]
}): string {
  const { locale, products, allProducts, articles, allArticles, categories, authors } = params

  const leadArticle = articles[0]
  const streamArticles = articles.slice(1, 6)
  const guideAndComparisonArticles = allArticles
    .filter((a: any) => ['guide', 'comparison', 'news'].includes(a.data?.type))
    .slice(0, 6)
  const topGuideArticles = allArticles
    .filter((a: any) => ['list', 'guide', 'comparison'].includes(a.data?.type))
    .slice(0, 5)
  const topRatedProducts = [...allProducts]
    .sort((a: any, b: any) => (b.data?.rating?.overall || 0) - (a.data?.rating?.overall || 0))
    .slice(0, 5)

  const leadLocalized = leadArticle ? getLocalizedContent(leadArticle, locale) : null
  const leadCover = leadArticle ? getArticleCover(leadArticle) : undefined

  const leadHTML = leadArticle && leadLocalized ? `
    <article class="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl overflow-hidden shadow-lg flex flex-col justify-between">
      <a href="/${locale}/article/${encodeURIComponent(leadArticle.slug)}" class="block group">
        <div class="h-72 bg-gray-700 overflow-hidden">
          ${leadCover ? `<img src="${escapeHtml(leadCover)}" alt="${escapeHtml(leadLocalized.title)}" class="w-full h-full object-cover group-hover:scale-105 transition duration-500" loading="eager">` : `<div class="w-full h-full bg-gradient-to-br from-purple-600 to-blue-600"></div>`}
        </div>
        <div class="p-6">
          <div class="flex flex-wrap items-center gap-2 mb-3">
            <span class="px-2.5 py-1 rounded-full text-xs font-bold bg-purple-500/20 text-purple-600 dark:text-purple-300">${escapeHtml(ARTICLE_TYPE_LABELS[leadArticle.data?.type]?.badge || 'Editorial Guide')}</span>
            <span class="text-xs text-gray-500 dark:text-gray-400">Updated ${formatContentDate(leadArticle.updated_at || leadArticle.created_at, locale)}</span>
          </div>
          <h1 class="text-2xl md:text-3xl font-extrabold mb-3 leading-tight">${escapeHtml(leadLocalized.title)}</h1>
          <p class="text-gray-600 dark:text-gray-300 text-sm leading-relaxed mb-5 line-clamp-3">${escapeHtml(leadLocalized.data?.excerpt || '')}</p>
        </div>
      </a>
      <div class="px-6 pb-6 flex flex-wrap gap-3">
        <a href="/${locale}/article/${encodeURIComponent(leadArticle.slug)}" class="px-5 py-2.5 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-sm font-semibold transition">Read Full Guide →</a>
        <a href="/${locale}/guides" class="px-5 py-2.5 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg text-sm font-semibold transition">All Guides &amp; Matrices</a>
        <a href="/${locale}/compare" class="px-5 py-2.5 bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 rounded-lg text-sm font-semibold transition">Compare Gear</a>
      </div>
    </article>
  ` : `
    <section class="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-8">
      <h1 class="text-4xl font-extrabold mb-4">${t(locale, 'home.hero')}</h1>
      <p class="text-lg text-gray-500 dark:text-gray-400 mb-6">${t(locale, 'home.subtitle')}</p>
      <div class="flex flex-wrap gap-3">
        <a href="/${locale}/products" class="px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-lg font-semibold">${t(locale, 'home.browse')}</a>
        <a href="/${locale}/guides" class="px-6 py-3 bg-gray-100 dark:bg-gray-700 rounded-lg font-semibold">Browse Guides</a>
      </div>
    </section>
  `

  const streamHTML = streamArticles.map((a: any) => {
    const localized = getLocalizedContent(a, locale)
    return `
      <a href="/${locale}/article/${encodeURIComponent(a.slug)}" class="block py-3 hover:text-purple-400 transition">
        <div class="flex items-center justify-between gap-2 text-xs mb-1">
          <span class="font-bold uppercase text-purple-600 dark:text-purple-400">${escapeHtml(a.data?.type || 'article')}</span>
          <span class="text-gray-500 dark:text-gray-400">${formatContentDate(a.updated_at || a.created_at, locale)}</span>
        </div>
        <div class="font-semibold text-sm leading-tight line-clamp-2">${escapeHtml(localized.title)}</div>
      </a>
    `
  }).join('')

  const categoriesHTML = categories.map((cat: any) => {
    const localized = getLocalizedContent(cat, locale)
    return `
      <a href="/${locale}/category/${encodeURIComponent(cat.data?.slug || cat.slug)}" class="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-5 text-center hover:border-purple-500 transition block">
        <div class="text-purple-400 flex justify-center mb-2">${getCategoryIcon(cat.data?.slug || cat.slug)}</div>
        <div class="font-semibold text-sm">${escapeHtml(localized.data?.name || localized.title)}</div>
      </a>
    `
  }).join('')

  const topGuidesListHTML = topGuideArticles.map((a: any, idx: number) => {
    const localized = getLocalizedContent(a, locale)
    const cover = getArticleCover(a)
    return `
      <a href="/${locale}/article/${encodeURIComponent(a.slug)}" class="flex items-center gap-4 py-3 hover:text-purple-400 transition">
        <span class="w-8 h-8 rounded-lg bg-purple-500/15 text-purple-600 dark:text-purple-300 font-extrabold text-sm flex items-center justify-center shrink-0">${idx + 1}</span>
        ${idx === 0 && cover ? `<img src="${escapeHtml(cover)}" alt="${escapeHtml(localized.title)}" class="w-20 h-14 object-cover rounded-lg shrink-0" loading="lazy">` : ''}
        <div class="flex-1 min-w-0">
          <div class="text-xs uppercase text-purple-400 font-semibold">${escapeHtml(ARTICLE_TYPE_LABELS[a.data?.type]?.label || 'Guide')}</div>
          <div class="font-bold text-sm truncate">${escapeHtml(localized.title)}</div>
        </div>
        <span class="text-xs text-gray-500 dark:text-gray-400 shrink-0">${a.data?.readingTime || 5} ${t(locale, 'articles.minRead')}</span>
      </a>
    `
  }).join('')

  const topRatedListHTML = topRatedProducts.map((p: any, idx: number) => {
    const localized = getLocalizedContent(p, locale)
    const image = getProductImage(p)
    const catSlug = getCategorySlug(p.data?.category, categories)
    return `
      <a href="/${locale}/product/${encodeURIComponent(p.slug)}" class="flex items-center gap-4 py-3 hover:text-purple-400 transition">
        <span class="w-8 h-8 rounded-lg bg-green-500/20 text-green-600 dark:text-green-400 font-extrabold text-sm flex items-center justify-center shrink-0">${idx + 1}</span>
        ${idx === 0 && image ? `<img src="${escapeHtml(image)}" alt="${escapeHtml(localized.title)}" class="w-20 h-14 object-contain bg-gray-100 dark:bg-gray-900 rounded-lg shrink-0" loading="lazy">` : ''}
        <div class="flex-1 min-w-0">
          <div class="text-xs uppercase text-purple-400 font-semibold">${escapeHtml(p.data?.brand || '')}${catSlug ? ` · ${escapeHtml(catSlug)}` : ''}</div>
          <div class="font-bold text-sm truncate">${escapeHtml(localized.title)}</div>
        </div>
        <span class="text-xs font-bold bg-green-500/20 text-green-600 dark:text-green-400 px-2.5 py-1 rounded shrink-0">${p.data?.rating?.overall ? `⭐ ${p.data.rating.overall}/10` : 'Reviewed'}</span>
      </a>
    `
  }).join('')

  const productsHTML = products.map((p: any) => {
    const localized = getLocalizedContent(p, locale)
    const image = getProductImage(p)
    return `
      <a href="/${locale}/product/${encodeURIComponent(p.slug)}" class="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden hover:ring-2 hover:ring-purple-500 transition block">
        <div class="aspect-video bg-gray-200 dark:bg-gray-700 flex items-center justify-center overflow-hidden">${image ? `<img src="${escapeHtml(image)}" alt="${escapeHtml(localized.title)}" class="w-full h-full object-contain" loading="lazy">` : renderProductVisualFallback(p, 'card')}</div>
        <div class="p-4">
          <div class="flex justify-between items-center mb-2">
            <span class="text-sm text-purple-400 font-semibold">${escapeHtml(p.data?.brand || '')}</span>
            <span class="text-xs bg-green-500/20 text-green-600 dark:text-green-400 px-2 py-0.5 rounded font-bold">${p.data?.rating?.overall ? `⭐ ${p.data.rating.overall}/10` : 'Not scored'}</span>
          </div>
          <h3 class="font-bold mb-1">${escapeHtml(localized.title)}</h3>
          <p class="text-xs text-gray-500 dark:text-gray-400 line-clamp-2">${escapeHtml(localized.data?.verdict || 'Check retailer pricing')}</p>
        </div>
      </a>
    `
  }).join('') || `<p class="col-span-3 text-gray-400">${t(locale, 'products.notFound')}</p>`

  const guidesCards = (guideAndComparisonArticles.length ? guideAndComparisonArticles : articles).slice(0, 6).map((a: any) => {
    const localized = getLocalizedContent(a, locale)
    const cover = getArticleCover(a)
    return `
      <a href="/${locale}/article/${encodeURIComponent(a.slug)}" class="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden hover:ring-2 hover:ring-purple-500 transition block">
        <div class="h-32 bg-gray-700 overflow-hidden">${cover ? `<img src="${escapeHtml(cover)}" alt="${escapeHtml(localized.title)}" class="w-full h-full object-cover" loading="lazy">` : ''}</div>
        <div class="p-4">
          <div class="flex items-center justify-between gap-2 text-xs mb-1">
            <span class="text-purple-400 uppercase font-semibold">${escapeHtml(a.data?.type || 'article')}</span>
            <span class="text-gray-500 dark:text-gray-400">${a.data?.readingTime || 5} ${t(locale, 'articles.minRead')}</span>
          </div>
          <h3 class="font-bold text-sm leading-tight">${escapeHtml(localized.title)}</h3>
          <p class="text-gray-500 dark:text-gray-400 text-xs mt-2 line-clamp-2">${escapeHtml(localized.data?.excerpt || '')}</p>
        </div>
      </a>
    `
  }).join('')

  const fallbackStandardsCards = [
    `
      <div class="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-5">
        <div class="font-bold text-sm mb-1">Independent Spec &amp; Fit Criteria</div>
        <p class="text-xs text-gray-500 dark:text-gray-400">We compare verified manufacturer specs, grip/panel geometry, and firmware trade-offs rather than marketing claims.</p>
      </div>
    `,
    `
      <div class="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-5">
        <div class="font-bold text-sm mb-1">Transparent Evidence Boundaries</div>
        <p class="text-xs text-gray-500 dark:text-gray-400">Specification comparisons are clearly distinguished from hands-on lab benchmarks—no fabricated numbers or fake live prices.</p>
      </div>
    `,
    `
      <div class="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-5">
        <div class="font-bold text-sm mb-1">Continuous Revision Audits</div>
        <p class="text-xs text-gray-500 dark:text-gray-400">Guides are updated when hardware revisions, subpixel layouts, or switch generations change buying recommendations.</p>
      </div>
    `
  ]

  const renderedAuthors = authors.slice(0, 3).map((auth: any) => `
    <div class="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-5 flex items-start gap-4">
      <div class="w-12 h-12 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white font-bold shrink-0">
        ${auth.data?.avatar ? `<img src="${escapeHtml(auth.data.avatar)}" alt="" class="w-full h-full rounded-full object-cover">` : escapeHtml((auth.title || 'G').charAt(0))}
      </div>
      <div class="min-w-0">
        <div class="font-bold text-sm">${escapeHtml(auth.title || 'GearLabGaming Editor')}</div>
        <div class="text-xs text-purple-400 mb-1">${escapeHtml(auth.data?.title || 'Gaming Peripherals Editorial')}</div>
        <p class="text-xs text-gray-500 dark:text-gray-400 line-clamp-2">${escapeHtml(auth.data?.bio || 'Editorial assessments focused on specs, ergonomics, and real-world value.')}</p>
      </div>
    </div>
  `)

  const authorCardsHTML = [
    ...renderedAuthors,
    ...fallbackStandardsCards.slice(0, Math.max(0, 3 - renderedAuthors.length))
  ].join('')

  return `
    <!-- Editorial Lead + Latest Updates Stream -->
    <section class="py-8 px-4">
      <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-[2fr_1fr] gap-6 lg:gap-8">
        ${leadHTML}
        <aside class="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-6 flex flex-col justify-between">
          <div>
            <div class="flex items-center justify-between gap-2 pb-4 border-b border-gray-200 dark:border-gray-700">
              <h2 class="text-lg font-bold flex items-center gap-2"><span>⚡</span> Latest Updates &amp; Guides</h2>
              <a href="/${locale}/articles" class="text-xs font-semibold text-purple-600 dark:text-purple-400 hover:text-purple-300">More →</a>
            </div>
            <div class="divide-y">
              ${streamHTML || `<p class="py-4 text-sm text-gray-500 dark:text-gray-400">${t(locale, 'articles.notFound')}</p>`}
            </div>
          </div>
          <div class="pt-4 border-t border-gray-200 dark:border-gray-700 mt-2">
            <a href="/${locale}/articles?type=news" class="text-xs font-semibold text-purple-600 dark:text-purple-400 hover:text-purple-300">Browse hardware news &amp; trends →</a>
          </div>
        </aside>
      </div>
    </section>

    <!-- Categories -->
    <section class="py-8 px-4">
      <div class="max-w-7xl mx-auto">
        <div class="flex justify-between items-center mb-5">
          <h2 class="text-xl font-bold">${t(locale, 'home.browseCategory')}</h2>
          <a href="/${locale}/categories" class="text-sm text-purple-600 dark:text-purple-400 hover:text-purple-300">${t(locale, 'home.viewAll')} →</a>
        </div>
        <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">${categoriesHTML}</div>
      </div>
    </section>

    <!-- Interactive Gear Lab Tools -->
    <section class="py-8 px-4">
      <div class="max-w-7xl mx-auto">
        <div class="flex flex-wrap justify-between items-center gap-2 mb-5">
          <div>
            <h2 class="text-xl font-bold">Interactive Gear Lab Tools</h2>
            <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">Free browser-based configurators, sizing matchers, and checklists built from real reader questions.</p>
          </div>
          <a href="/${locale}/tools" class="text-sm font-semibold text-purple-600 dark:text-purple-400 hover:text-purple-300">Open all tools →</a>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          ${TOOLS_CATALOG.map(tool => `
            <a href="/${locale}/tools/${tool.slug}" class="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl p-5 hover:border-purple-500 transition flex flex-col justify-between gap-3">
              <div>
                <div class="flex items-center justify-between gap-2 mb-2">
                  <span class="text-2xl">${tool.icon}</span>
                  <span class="px-2 py-0.5 rounded-full text-xs font-semibold bg-purple-500/15 text-purple-600 dark:text-purple-300">${escapeHtml(tool.badge)}</span>
                </div>
                <h3 class="font-bold text-sm mb-1">${escapeHtml(tool.shortTitle)}</h3>
                <p class="text-xs text-gray-500 dark:text-gray-400 line-clamp-2">${escapeHtml(tool.summary)}</p>
              </div>
              <span class="text-xs font-bold text-purple-600 dark:text-purple-400">Launch →</span>
            </a>
          `).join('')}
        </div>
      </div>
    </section>

    <!-- Tabbed Rankings Module -->
    <section class="py-8 px-4">
      <div class="max-w-7xl mx-auto bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-6">
        <div class="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-gray-200 dark:border-gray-700 mb-4">
          <div class="flex items-center gap-2" role="tablist" aria-label="Featured rankings">
            <button type="button" role="tab" aria-selected="true" data-tab-group="home-rankings" data-tab-target="tab-guides" class="px-4 py-2 rounded-lg text-sm font-bold bg-purple-600 text-white transition">Top Buying Guides</button>
            <button type="button" role="tab" aria-selected="false" data-tab-group="home-rankings" data-tab-target="tab-gear" class="px-4 py-2 rounded-lg text-sm font-bold bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 transition">Top Rated Gear</button>
          </div>
          <a href="/${locale}/compare" class="text-xs font-semibold text-purple-600 dark:text-purple-400 hover:text-purple-300">Open side-by-side comparison tool →</a>
        </div>
        <div id="tab-guides" data-tab-panel="home-rankings" class="divide-y">${topGuidesListHTML}</div>
        <div id="tab-gear" data-tab-panel="home-rankings" class="divide-y hidden">${topRatedListHTML}</div>
      </div>
    </section>

    <!-- Featured Gear Assessments -->
    <section class="py-12 px-4 bg-gray-100 dark:bg-gray-800/30">
      <div class="max-w-7xl mx-auto">
        <div class="flex justify-between items-center mb-6">
          <h2 class="text-2xl font-bold">${t(locale, 'home.featured')}</h2>
          <a href="/${locale}/products" class="text-purple-600 dark:text-purple-400 hover:text-purple-300">${t(locale, 'home.viewAll')} →</a>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">${productsHTML}</div>
      </div>
    </section>

    <!-- Guides, Tutorials & Comparisons -->
    <section class="py-12 px-4">
      <div class="max-w-7xl mx-auto">
        <div class="flex justify-between items-center mb-6">
          <h2 class="text-2xl font-bold">Guides, Tutorials &amp; Showdowns</h2>
          <a href="/${locale}/guides" class="text-purple-600 dark:text-purple-400 hover:text-purple-300">Explore Guides Hub →</a>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-6">${guidesCards}</div>
      </div>
    </section>

    <!-- Editorial Method & Team Trust Strip -->
    <section class="py-10 px-4">
      <div class="max-w-7xl mx-auto bg-gray-100 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-2xl p-6 md:p-8">
        <div class="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div>
            <h2 class="text-xl font-bold">Curated by GearLabGaming</h2>
            <p class="text-sm text-gray-500 dark:text-gray-400 mt-1">Independent peripheral comparisons, clear spec breakdowns, and transparent affiliate policies.</p>
          </div>
          <a href="/${locale}/about" class="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-sm font-semibold transition">How we evaluate →</a>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          ${authorCardsHTML}
        </div>
      </div>
    </section>

    <script>
      document.querySelectorAll('[data-tab-group="home-rankings"]').forEach(function(btn) {
        btn.addEventListener('click', function() {
          var targetId = btn.getAttribute('data-tab-target');
          document.querySelectorAll('[data-tab-group="home-rankings"]').forEach(function(b) {
            var active = b === btn;
            b.setAttribute('aria-selected', active ? 'true' : 'false');
            b.className = active
              ? 'px-4 py-2 rounded-lg text-sm font-bold bg-purple-600 text-white transition'
              : 'px-4 py-2 rounded-lg text-sm font-bold bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300 transition';
          });
          document.querySelectorAll('[data-tab-panel="home-rankings"]').forEach(function(panel) {
            if (panel.id === targetId) panel.classList.remove('hidden');
            else panel.classList.add('hidden');
          });
        });
      });
    </script>
  `
}
