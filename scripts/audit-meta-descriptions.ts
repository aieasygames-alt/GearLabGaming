const siteUrl = new URL(process.env.SITE_URL || 'https://gearlabgaming.com')
const sitemapResponse = await fetch(new URL('/sitemap.xml', siteUrl))

if (!sitemapResponse.ok) {
  throw new Error(`Unable to read sitemap: ${sitemapResponse.status} ${sitemapResponse.statusText}`)
}

const sitemap = await sitemapResponse.text()
const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((match) => match[1].trim())
const descriptions = new Map<string, string[]>()
const shortDescriptions: Array<{ url: string; length: number }> = []
const longDescriptions: Array<{ url: string; length: number }> = []
const missingDescriptions: string[] = []

for (const url of urls) {
  const response = await fetch(url)
  if (!response.ok) throw new Error(`Unable to fetch ${url}: ${response.status}`)

  const html = await response.text()
  const match = html.match(/<meta name="description" content="([^"]*)"\s*\/>/i)
  const description = match?.[1]?.trim() || ''

  if (!description) {
    missingDescriptions.push(url)
    continue
  }

  const isZh = new URL(url).pathname.startsWith('/zh/')
  const minLength = isZh ? 40 : 110
  if (description.length < minLength) shortDescriptions.push({ url, length: description.length })
  if (!isZh && description.length > 165) longDescriptions.push({ url, length: description.length })
  const matchingUrls = descriptions.get(description) || []
  matchingUrls.push(url)
  descriptions.set(description, matchingUrls)
}

const duplicates = [...descriptions.entries()].filter(([, matchingUrls]) => matchingUrls.length > 1)

console.log(`Audited ${urls.length} sitemap URLs.`)
console.log(`Missing descriptions: ${missingDescriptions.length}`)
console.log(`Short descriptions: ${shortDescriptions.length}`)
console.log(`Long English descriptions (>165): ${longDescriptions.length}`)
console.log(`Duplicate descriptions: ${duplicates.length}`)

if (missingDescriptions.length || shortDescriptions.length || longDescriptions.length || duplicates.length) {
  console.error(JSON.stringify({ missingDescriptions, shortDescriptions, longDescriptions, duplicates }, null, 2))
  process.exitCode = 1
}
