import { escapeHtml } from './utils/html'
import { isReviewedAmazonAsin, reviewedAmazonProduct } from './amazon-products'

export interface AffiliateSettings {
  AMAZON_ASSOCIATES_ENABLED?: string
  AMAZON_ASSOCIATES_TAG?: string
  CONTACT_EMAIL?: string
}

export function amazonTag(settings: AffiliateSettings): string | undefined {
  const tag = settings.AMAZON_ASSOCIATES_TAG?.trim()
  return settings.AMAZON_ASSOCIATES_ENABLED === 'true' && tag && /^[a-zA-Z0-9-]+-20$/.test(tag)
    ? tag : undefined
}

export function contactEmail(settings: AffiliateSettings): string | undefined {
  const email = settings.CONTACT_EMAIL?.trim()
  return email && /^[^\s<>"@]+@[^\s<>"@]+\.[^\s<>"@]+$/.test(email) ? email : undefined
}

export function isAmazonHost(hostname: string): boolean {
  return hostname === 'amazon.com' || hostname === 'www.amazon.com'
}

export function isBestBuyHost(hostname: string): boolean {
  return hostname === 'bestbuy.com' || hostname === 'www.bestbuy.com'
}

export function safeBestBuyUrl(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined
  try {
    const url = new URL(value)
    if (url.protocol !== 'https:' || url.username || url.password || url.port) return undefined
    if (/example|placeholder/i.test(url.href)) return undefined
    if (!isBestBuyHost(url.hostname)) return undefined
    return url.toString()
  } catch {
    return undefined
  }
}

export function safePurchaseUrl(value: unknown): string | undefined {
  if (typeof value !== 'string') return undefined
  try {
    const url = new URL(value)
    if (url.protocol !== 'https:' || url.username || url.password || url.port) return undefined
    if (/example|placeholder/i.test(url.href)) return undefined
    if (isAmazonHost(url.hostname)) {
      const asin = url.pathname.match(/\/(?:dp|gp\/product)\/([A-Z0-9]{10})(?:\/|$)/)?.[1]
      if (!asin || !isReviewedAmazonAsin(asin)) return undefined
      return `https://www.amazon.com/dp/${asin}`
    }
    return url.toString()
  } catch {
    return undefined
  }
}

export function normalizePurchaseLinks(links: any, productSlug?: string): Record<string, string> {
  const result: Record<string, string> = {}
  const official = safePurchaseUrl(links?.official)
  if (official && !isAmazonHost(new URL(official).hostname) && !isBestBuyHost(new URL(official).hostname)) {
    result.official = official
  }
  const reviewed = reviewedAmazonProduct(productSlug)
  const amazon = safePurchaseUrl(links?.amazon)
  if (reviewed) result.amazon = `https://www.amazon.com/dp/${reviewed.asin}`
  else if (!productSlug && amazon && isAmazonHost(new URL(amazon).hostname)) result.amazon = amazon
  // Repair the audited CMS field error, without accepting arbitrary off-site URLs as official.
  if (amazon && new URL(amazon).hostname === 'wooting.io' && !result.official) result.official = amazon
  const bestBuy = safeBestBuyUrl(links?.bestBuy)
  if (bestBuy) result.bestBuy = bestBuy
  return result
}

export function finalizeAffiliateHTML(html: string, settings: AffiliateSettings): string {
  const tag = amazonTag(settings)
  const withLinks = html.replace(/<a\b([^>]*?)>([\s\S]*?)<\/a>/gi, (anchor, attributes, body) => {
    const match = attributes.match(/\bhref=(['"])(.*?)\1/i)
    if (!match) return anchor
    const href = match[2].replace(/&amp;/g, '&')
    let url: URL
    try { url = new URL(href) } catch { return anchor }
    if (!isAmazonHost(url.hostname)) return anchor
    // Legal notices are not purchase links and must remain accessible without attribution.
    if (url.pathname === '/gp/help/customer/display.html') {
      url.searchParams.delete('tag')
      return `<a${attributes.replace(match[0], `href="${escapeHtml(url.toString())}"`)}>${body}</a>`
    }
    const safe = safePurchaseUrl(href)
    if (!safe) return `<span>${body}</span>`
    url = new URL(safe)
    url.searchParams.delete('tag')
    if (tag) url.searchParams.set('tag', tag)
    const cleanAttributes = attributes.replace(match[0], `href="${escapeHtml(url.toString())}"`)
    return `<a${cleanAttributes}>${body}</a>`
  })
  const disclosure = `<aside class="max-w-7xl mx-auto p-4 text-sm" aria-label="Affiliate disclosure"><p>Retail links may earn a commission at no additional cost to you. Recommendations are editorial assessments, not claims of hands-on testing. <a href="/en/affiliate-disclosure">Affiliate disclosure</a>.</p>${tag ? '<p>As an Amazon Associate I earn from qualifying purchases.</p>' : ''}</aside>`
  return withLinks.replace(/(<body\b[^>]*>)/i, `$1${disclosure}`)
}
