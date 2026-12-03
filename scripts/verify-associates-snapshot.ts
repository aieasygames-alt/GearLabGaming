import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import worker from '../src/index'
import { COLLECTIONS, PRODUCT_SLUG_REDIRECTS } from '../src/constants'
import { PRODUCT_IDENTITY_CORRECTIONS, PRODUCT_IDENTITY_REDIRECTS } from '../src/product-identity-corrections'

const path = process.argv[2]
if (!path) throw new Error('Pass a before.json file from repair:associates preview. This test never contacts D1.')
const rows = JSON.parse(readFileSync(path, 'utf8')) as any[]
const env: any = {
  ENVIRONMENT: 'production', MEDIA_BUCKET: {},
  DB: { prepare(sql: string) {
    let args: any[] = []
    const statement: any = {
      bind(...values: any[]) { args = values; return statement },
      async all() {
        let result = rows.filter(row => row.collection_id === args[0])
        if (sql.includes('AND slug = ?')) result = result.filter(row => row.slug === args[1])
        return { results: result }
      },
      async first() { return null }
    }
    return statement
  } }
}
const ctx: any = { waitUntil() {}, passThroughOnException() {} }
const paths = ['/en', '/en/products', '/en/articles', '/en/black-friday-gaming-deals', '/en/privacy-policy', '/en/contact', '/en/affiliate-disclosure',
  ...rows.map(row => `/en/${row.collection_id === COLLECTIONS.products ? 'product' : 'article'}/${row.slug}`),
  ...Object.values(PRODUCT_SLUG_REDIRECTS).map(slug => `/en/product/${slug}`)]
let checked = 0
for (const path of paths) {
  const response = await worker.fetch(new Request(`https://gearlabgaming.com${path}`), env, ctx)
  if (response.status === 301 || response.status === 404) continue // Existing retired/unpublished content policies.
  assert.equal(response.status, 200, path)
  const html = await response.text()
  for (const forbidden of ['B0EXAMPLE', '90-Day Low Verified', 'Verified Low', 'Black Friday Drop', 'Tested for', 'Tested LG', 'Tested Pulsar', 'Testing context', 'We test brightness', 'Rapid Trigger Tested', 'detailed lab comparisons', 'reducing operating temperatures by up to 5%']) {
    assert.ok(!html.includes(forbidden), `${path}: ${forbidden}`)
  }
  assert.ok(!html.includes("fetch('/api/price-history/"), path)
  assert.ok(!html.includes('"offers"'), path)
  assert.ok(!html.includes('undefined/10'), path)
  assert.ok(!/(?:^|\D)0\/10\b/.test(html), path)
  assert.ok(!html.includes('As an Amazon Associate'), 'Unconfigured snapshots must not claim participation')
  checked++
}
console.log(`Associates snapshot regression passed: ${checked} rendered pages, no live D1 requests or writes.`)
for (const [oldSlug, product] of Object.entries(PRODUCT_IDENTITY_CORRECTIONS)) {
  const slug = PRODUCT_IDENTITY_REDIRECTS[oldSlug]
  for (const locale of ['en', 'zh']) {
    const previous = await worker.fetch(new Request(`https://gearlabgaming.com/${locale}/product/${oldSlug}`), env, ctx)
    assert.equal(previous.status, 301)
    assert.equal(previous.headers.get('Location'), locale === 'en' ? `/en/product/${slug}` : `/en/product/${oldSlug}`)
    let response = await worker.fetch(new Request(`https://gearlabgaming.com/${locale}/product/${slug}`), {
      ...env, AMAZON_ASSOCIATES_ENABLED: 'true', AMAZON_ASSOCIATES_TAG: 'gearlabgaming-20'
    }, ctx)
    if (locale === 'zh') {
      assert.equal(response.status, 301, 'Untranslated corrections must use the English canonical')
      assert.equal(response.headers.get('Location'), `/en/product/${slug}`)
      response = await worker.fetch(new Request(`https://gearlabgaming.com/en/product/${slug}`), {
        ...env, AMAZON_ASSOCIATES_ENABLED: 'true', AMAZON_ASSOCIATES_TAG: 'gearlabgaming-20'
      }, ctx)
    }
    assert.equal(response.status, 200, slug)
    const html = await response.text()
    assert.ok(html.includes(product.name), slug)
    assert.ok(html.includes(`https://www.amazon.com/dp/${product.asin}?tag=gearlabgaming-20`), slug)
    assert.ok(html.includes('Not scored'), slug)
    assert.ok(!html.includes('undefined/10'), slug)
    const schemas = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap(match => JSON.parse(match[1]))
    const schema = schemas.find(value => value['@type'] === 'Product')
    assert.ok(schema, slug)
    assert.equal(schema.review, undefined, slug)
    assert.equal(schema.offers, undefined, slug)
  }
}
console.log('Five corrected identities: canonical routes, legacy redirects, affiliate links, unscored schema and Chinese fallback passed.')
