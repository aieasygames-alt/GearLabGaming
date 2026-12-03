import { PRODUCT_IDENTITY_CORRECTIONS, PRODUCT_IDENTITY_REDIRECTS } from './product-identity-corrections'

interface ReviewedAmazonProduct {
  asin: string
  variant: string
  checkedAt: string
}

// Add entries only after checking the Amazon product page against the reviewed model.
// This is an editorial identity check, not a live price, stock, or seller guarantee.
export const REVIEWED_AMAZON_PRODUCTS: Readonly<Record<string, ReviewedAmazonProduct>> = {
  'logitech-g305-lightspeed-review': { asin: 'B07CMS5Q6P', variant: 'Black', checkedAt: '2026-11-03' },
  'lg-27gp850-b-review': { asin: 'B093MTSTKD', variant: '27GP850-B, 27-inch', checkedAt: '2026-11-03' },
  'lg-27gp850-b-ultragear-review': { asin: 'B093MTSTKD', variant: '27GP850-B, 27-inch', checkedAt: '2026-11-03' },
  ...Object.fromEntries(Object.entries(PRODUCT_IDENTITY_CORRECTIONS).map(([oldSlug, product]) => [
    PRODUCT_IDENTITY_REDIRECTS[oldSlug], { asin: product.asin, variant: product.variant, checkedAt: '2026-11-03' }
  ])),
  'logitech-g-pro-x-superlight-2-review': { asin: 'B09NBWL8J5', variant: 'Superlight 2, black (not SE or DEX)', checkedAt: '2026-11-03' },
  'alienware-aw2723df-review': { asin: 'B0BCXJ7XXM', variant: 'AW2723DF, Lunar Light', checkedAt: '2026-11-03' },
  // Existing models verified on 2026-11-06
  'asus-rog-swift-oled-pg27aqdm-review': { asin: 'B0BZRBYLP1', variant: 'PG27AQDM, 27-inch 1440p 240Hz OLED', checkedAt: '2026-11-06' },
  'lg-ultragear-27gs95qe-b-review': { asin: 'B0CSGWXVBN', variant: '27GS95QE-B, 27-inch 240Hz OLED', checkedAt: '2026-11-06' },
  'razer-huntsman-v3-pro-review': { asin: 'B0CG7FQML2', variant: 'Huntsman V3 Pro, full-size, black', checkedAt: '2026-11-06' },
  'hyperx-cloud-iii-wireless-review': { asin: 'B0CBQXGZ85', variant: 'Cloud III Wireless, black/red', checkedAt: '2026-11-06' },
  // Black Friday trending products verified on 2026-11-06
  'logitech-g502-x-lightspeed-review': { asin: 'B0BCQ83WL9', variant: 'G502 X LIGHTSPEED, black', checkedAt: '2026-11-06' },
  'razer-deathadder-v3-pro-review': { asin: 'B0B6Y52YXB', variant: 'DeathAdder V3 Pro, black', checkedAt: '2026-11-06' },
  'razer-viper-v3-pro-review': { asin: 'B0CZWSSZ87', variant: 'Viper V3 Pro, black', checkedAt: '2026-11-06' },
  'steelseries-arctis-nova-7-wireless-review': { asin: 'B0B15QM5LL', variant: 'Arctis Nova 7 Wireless, black', checkedAt: '2026-11-06' },
  'razer-blackshark-v2-pro-2023-review': { asin: 'B0C8VL3P5Y', variant: 'BlackShark V2 Pro (2023), black', checkedAt: '2026-11-06' },
  'hyperx-cloud-alpha-wireless-review': { asin: 'B09TRW57WB', variant: 'Cloud Alpha Wireless, 300-hour, black/red', checkedAt: '2026-11-06' },
  'steelseries-apex-pro-tkl-gen-3-review': { asin: 'B0BF64DN6H', variant: 'Apex Pro TKL (2023), wired, US layout', checkedAt: '2026-11-06' },
  'corsair-k70-max-rgb-review': { asin: 'B0CBHP4SWC', variant: 'K70 MAX RGB, MGX magnetic switches, black', checkedAt: '2026-11-06' },
  'drunkdeer-a75-review': { asin: 'B0CKW198RV', variant: 'A75, magnetic switches, 75% wired, black', checkedAt: '2026-11-06' },
  'alienware-aw3423dwf-review': { asin: 'B0BHTDDMDN', variant: 'AW3423DWF, 34-inch curved QD-OLED', checkedAt: '2026-11-06' },
  'samsung-odyssey-oled-g6-g60sd-review': { asin: 'B0D1DPFZLZ', variant: 'Odyssey OLED G6 (G60SD), 27-inch 360Hz QD-OLED', checkedAt: '2026-11-06' },
  'gigabyte-m27q-x-review': { asin: 'B09VH8B1XW', variant: 'M27Q X, 27-inch 1440p 240Hz, black', checkedAt: '2026-11-06' },
  'xbox-wireless-controller-review': { asin: 'B08DF248LD', variant: 'Carbon Black', checkedAt: '2026-11-06' }
}

const reviewedAsins = new Set(Object.values(REVIEWED_AMAZON_PRODUCTS).map(product => product.asin))

export function isReviewedAmazonAsin(asin: string): boolean {
  return reviewedAsins.has(asin)
}

export function reviewedAmazonProduct(slug: string | undefined): ReviewedAmazonProduct | undefined {
  return slug && Object.hasOwn(REVIEWED_AMAZON_PRODUCTS, slug) ? REVIEWED_AMAZON_PRODUCTS[slug] : undefined
}
