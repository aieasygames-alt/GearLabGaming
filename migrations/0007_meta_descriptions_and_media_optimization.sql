-- Migration 0007: Optimize 4 oversized PNG product images to WebP, clear unuploaded product media refs, and trim long meta descriptions

-- 1. Point the 4 PNG-backed products to the compressed WebP files uploaded to R2
UPDATE content
SET data = json_set(data, '$.images', json('["/media/products/lg-27gp850-b.webp"]'))
WHERE collection_id = 'col-products-ce613aa5'
  AND slug IN ('lg-27gp850-b-review', 'lg-27gp850-b-ultragear-review')
  AND json_valid(data) = 1;

UPDATE content
SET data = json_set(data, '$.images', json('["/media/products/asus-rog-swift-oled-pg27aqdm.webp"]'))
WHERE collection_id = 'col-products-ce613aa5'
  AND slug = 'asus-rog-swift-oled-pg27aqdm-review'
  AND json_valid(data) = 1;

UPDATE content
SET data = json_set(data, '$.images', json('["/media/products/logitech-g305-lightspeed.webp"]'))
WHERE collection_id = 'col-products-ce613aa5'
  AND slug = 'logitech-g305-lightspeed-review'
  AND json_valid(data) = 1;

UPDATE content
SET data = json_set(data, '$.images', json('["/media/products/wooting-60he.webp"]'))
WHERE collection_id = 'col-products-ce613aa5'
  AND slug = 'wooting-60he-review'
  AND json_valid(data) = 1;

-- 2. Clear non-existent /media/products/*.webp references on the 12 Black Friday products and map the 2 article covers
UPDATE content
SET data = json_set(data, '$.images', json('[]'))
WHERE collection_id = 'col-products-ce613aa5'
  AND slug IN (
    'alienware-aw3423dwf-review',
    'logitech-g502-x-lightspeed-review',
    'razer-deathadder-v3-pro-review',
    'razer-viper-v3-pro-review',
    'steelseries-apex-pro-tkl-gen-3-review',
    'drunkdeer-a75-review',
    'steelseries-arctis-nova-7-wireless-review',
    'corsair-k70-max-rgb-review',
    'razer-blackshark-v2-pro-2023-review',
    'hyperx-cloud-alpha-wireless-review',
    'samsung-odyssey-oled-g6-g60sd-review',
    'gigabyte-m27q-x-review'
  )
  AND json_valid(data) = 1;

UPDATE content
SET data = json_set(data, '$.featuredImage', '/media/articles/best-wireless-gaming-headsets-2026.webp')
WHERE collection_id = 'col-articles-f7a0326f'
  AND slug = 'best-black-friday-gaming-headset-deals-2026'
  AND json_valid(data) = 1;

UPDATE content
SET data = json_set(data, '$.featuredImage', '/media/articles/logitech-g-pro-x-superlight-2-vs-pulsar-x2v2-mini.webp')
WHERE collection_id = 'col-articles-f7a0326f'
  AND slug = 'best-black-friday-gaming-mice-deals-2026'
  AND json_valid(data) = 1;

-- 3. Trim the 3 >160-character English meta descriptions to crisp 135-155 character descriptions
UPDATE content
SET data = json_set(
  data,
  '$.seo.description',
  'SteelSeries Arctis Nova Pro (Wired) with GameDAC Gen 2 for PC and PlayStation desk setups. Note: wired model without Bluetooth or wireless battery.'
)
WHERE collection_id = 'col-products-ce613aa5'
  AND slug IN ('steelseries-arctis-nova-pro-wired-review', 'steelseries-arctis-nova-pro-wireless-review')
  AND json_valid(data) = 1;

UPDATE content
SET data = json_set(
  data,
  '$.seo.description',
  'Compare LG and ASUS 1440p OLED monitors against the Alienware AW2723DF IPS alternative. Check model revisions, total cost, and warranty terms.'
)
WHERE collection_id = 'col-articles-f7a0326f'
  AND slug = 'best-black-friday-oled-gaming-monitor-deals-2026'
  AND json_valid(data) = 1;

UPDATE content
SET data = json_set(
  data,
  '$.seo.description',
  'ASUS ROG Swift PG27AQDM vs LG UltraGear 27GS95QE-B compared by coating, HDMI 2.1 bandwidth, brightness, and text clarity for 1440p 240Hz OLED.'
)
WHERE collection_id = 'col-articles-f7a0326f'
  AND slug = 'asus-pg27aqdm-vs-lg-27gs95qe-b'
  AND json_valid(data) = 1;
