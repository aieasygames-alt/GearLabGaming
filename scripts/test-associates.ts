import assert from 'node:assert/strict'
import { amazonTag, contactEmail, finalizeAffiliateHTML, normalizePurchaseLinks, safeBestBuyUrl, safePurchaseUrl } from '../src/affiliate'
import { correctPublicContent } from '../src/content-corrections'
import { generateSchemaOrg } from '../src/seo'
import { REVIEWED_AMAZON_PRODUCTS } from '../src/amazon-products'
import { PRODUCT_IDENTITY_CORRECTIONS, PRODUCT_IDENTITY_REDIRECTS } from '../src/product-identity-corrections'
import { preparePublicContent } from '../src/utils/content'
import { COLLECTIONS } from '../src/constants'

assert.equal(safePurchaseUrl('https://amazon.com/dp/B0EXAMPLE'), undefined)
assert.equal(safePurchaseUrl('https://amazon.com/s?k=keyboard'), undefined)
assert.equal(safePurchaseUrl('javascript:alert(1)'), undefined)
assert.equal(safePurchaseUrl('https://user:pass@amazon.com/dp/B093MTSTKD'), undefined)
assert.equal(safePurchaseUrl('https://amazon.com/dp/B07NY35VSC'), undefined)
assert.deepEqual(normalizePurchaseLinks({ amazon: 'https://wooting.io/zh-CN/wooting-60he-v2' }), {
  official: 'https://wooting.io/zh-CN/wooting-60he-v2'
})
assert.deepEqual(normalizePurchaseLinks({ amazon: 'https://unverified.example.org/item' }), {})
assert.equal(safeBestBuyUrl('https://www.bestbuy.com/site/logitech-g502-x/6512134.p'), 'https://www.bestbuy.com/site/logitech-g502-x/6512134.p')
assert.equal(safeBestBuyUrl('https://attacker.com/fake-bestbuy'), undefined)
assert.equal(safeBestBuyUrl('http://www.bestbuy.com/insecure'), undefined)
assert.deepEqual(normalizePurchaseLinks({ bestBuy: 'https://www.bestbuy.com/site/item/123.p' }), {
  bestBuy: 'https://www.bestbuy.com/site/item/123.p'
})
for (const [oldSlug, product] of Object.entries(PRODUCT_IDENTITY_CORRECTIONS)) {
  const input = { id: 'retained-id', collectionId: COLLECTIONS.products, slug: oldSlug, title: 'Old model', data: {
    category: 'cat-mice', price: 99, rating: { overall: 9.9 }, images: ['/wrong-model.jpg'],
    translations: { zh: { title: 'Old translation' } }, specs: { sensor: 'wrong' },
    affiliateLinks: { amazon: 'https://www.amazon.com/dp/B0EXAMPLE' }
  } }
  const corrected = preparePublicContent(input)
  assert.equal(corrected.id, input.id)
  assert.equal(corrected.slug, PRODUCT_IDENTITY_REDIRECTS[oldSlug])
  assert.equal(corrected.title, product.name)
  assert.equal(corrected.data.affiliateLinks.amazon, `https://www.amazon.com/dp/${product.asin}`)
  assert.equal(safePurchaseUrl(`https://www.amazon.com/dp/${product.asin}`), `https://www.amazon.com/dp/${product.asin}`)
  assert.equal(corrected.data.rating.overall, undefined)
  assert.equal(corrected.data.price, undefined)
  assert.equal(corrected.data.translations, undefined)
  assert.deepEqual(corrected.data.images, [])
  assert.ok(corrected.data.reviewContent.length > 1000)
  assert.deepEqual(preparePublicContent(corrected), corrected)
  assert.equal(input.title, 'Old model')
  assert.equal(input.data.rating.overall, 9.9)
  assert.equal(JSON.parse(generateSchemaOrg('Product', corrected, 'en')).review, undefined)
}
assert.equal(safePurchaseUrl('https://www.amazon.com/dp/B0GX1QKC33'), undefined, 'Superseded wireless selection is no longer enabled')
assert.equal(safePurchaseUrl('https://www.amazon.com/dp/B07PBC15N8'), undefined, 'Superseded wireless RK61 selection is no longer enabled')
const wireless = correctPublicContent({ slug: 'best-wireless-gaming-headsets-2026', data: { content: 'Old wireless recommendation', featuredProducts: ['prod-arctis-nova-pro', 'prod-hyperx-cloud-iii-wireless'] } })
assert.deepEqual(wireless.data.featuredProducts, ['prod-hyperx-cloud-iii-wireless'])
assert.ok(wireless.data.content.includes('outside the wireless shortlist'))
assert.deepEqual(correctPublicContent(wireless), wireless)
const clawGuide = correctPublicContent({ slug: 'best-fps-mouse-small-hands-2026', data: { content: 'Compare its hump position with the Atlantis Mini before committing.', productIdentityReferencesUpdated: 1 } })
assert.ok(clawGuide.data.content.includes('LAMZU Atlantis Mini Champion Edition (listed 51 g, PAW3950)'))
assert.deepEqual(correctPublicContent(clawGuide), clawGuide)
assert.equal(safePurchaseUrl('https://www.amazon.com/dp/B093MTSTKD/ref=sr_1_1?tag=other-20&th=1'), 'https://www.amazon.com/dp/B093MTSTKD')
assert.deepEqual(normalizePurchaseLinks({ amazon: 'https://www.amazon.com/dp/B093MTSTKD' }, 'pulsar-x2v2-mini-review'), {}, 'Even a verified ASIN must not be assigned to the wrong model')
for (const [slug, reviewed] of Object.entries(REVIEWED_AMAZON_PRODUCTS)) {
  const normalized = normalizePurchaseLinks({ amazon: 'https://www.amazon.com/dp/B0EXAMPLE' }, slug)
  assert.equal(normalized.amazon, `https://www.amazon.com/dp/${reviewed.asin}`)
  assert.deepEqual(normalizePurchaseLinks(normalized, slug), normalized)
}
assert.equal(amazonTag({ AMAZON_ASSOCIATES_TAG: 'test-only-20' }), undefined)
assert.equal(amazonTag({ AMAZON_ASSOCIATES_ENABLED: 'true', AMAZON_ASSOCIATES_TAG: 'invalid' }), undefined)
assert.equal(contactEmail({ CONTACT_EMAIL: 'unsafe\nBcc:other@example.org' }), undefined)

const html = '<html><body><a href="https://www.amazon.com/dp/B093MTSTKD?tag=old-20&amp;th=1">View price on Amazon</a><a href="https://amazon.com/dp/B0EXAMPLE">Invalid</a></body></html>'
const inactive = finalizeAffiliateHTML(html, {})
assert.ok(!inactive.includes('tag='))
assert.ok(!inactive.includes('B0EXAMPLE'))
assert.ok(!inactive.includes('As an Amazon Associate'))
const active = finalizeAffiliateHTML(html, { AMAZON_ASSOCIATES_ENABLED: 'true', AMAZON_ASSOCIATES_TAG: 'test-only-20' })
assert.ok(active.includes('tag=test-only-20'))
assert.ok(active.includes('As an Amazon Associate I earn from qualifying purchases.'))
assert.ok(active.indexOf('Retail links may earn') < active.indexOf('View price on Amazon'))
assert.ok(!active.includes('tag=old-20'))
const privacy = finalizeAffiliateHTML('<html><body><a href="https://www.amazon.com/gp/help/customer/display.html?nodeId=468496">Amazon Privacy</a></body></html>', {})
assert.ok(privacy.includes('href="https://www.amazon.com/gp/help/customer/display.html?nodeId=468496"'))

const original = {
  slug: 'generic-rapid-trigger-guide', title: 'Rapid Trigger Tested',
  data: { content: 'Feature references, not evidence of a hands-on test.', seo: { title: 'Rapid Trigger Tested' } }
}
const corrected = correctPublicContent(original)
assert.equal(corrected.title, 'Rapid Trigger Compared')
assert.equal(corrected.data.seo.title, 'Rapid Trigger Compared')
assert.equal(original.title, 'Rapid Trigger Tested', 'Read corrections must not mutate the input')

const wootingOriginal = {
  slug: 'wooting-60he-vs-razer-huntsman-v3-pro', title: 'Wooting vs Razer',
  data: { content: 'Feature references.', seo: { title: 'Wooting vs Razer' } }
}
const wootingCorrected = correctPublicContent(wootingOriginal)
assert.equal(wootingCorrected.title, 'Wooting 60HE vs Razer Huntsman V3 Pro: Which to Buy? (2026)')
for (const slug of ['best-black-friday-oled-gaming-monitor-deals-2026', 'black-friday-rapid-trigger-keyboard-deals-2026']) {
  const item = correctPublicContent({ slug, data: { content: 'Expected BF Deal', faq: [{ answer: 'verified discount' }] } })
  assert.ok(item.data.content.length > 800)
  assert.ok(!item.data.content.includes('Expected BF Deal'))
  assert.deepEqual(item.data.faq, [])
  assert.deepEqual(correctPublicContent(item), item, 'Corrections must be idempotent')
}
const updatedArticle = { slug: 'best-black-friday-oled-gaming-monitor-deals-2026', data: { content: 'New editor-approved body' } }
assert.deepEqual(correctPublicContent(updatedArticle), updatedArticle, 'Later clean CMS edits must not be replaced')
const schema = JSON.parse(generateSchemaOrg('Product', {
  slug: 'monitor', title: 'Monitor', data: { price: 299, affiliateLinks: { amazon: 'https://amazon.com/dp/B093MTSTKD' } }
}, 'en'))
assert.equal(schema.offers, undefined)
console.log('Amazon Associates safety tests passed.')
