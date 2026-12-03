export const PRODUCT_IDENTITY_REDIRECTS: Record<string, string> = {
  'endgame-gear-xm2we-review': 'endgame-gear-xm2w-4k-v2-review',
  'lamzu-atlantis-mini-review': 'lamzu-atlantis-mini-champion-edition-review',
  'steelseries-arctis-nova-pro-wireless-review': 'steelseries-arctis-nova-pro-wired-review',
  'royal-kludge-rk61-review': 'royal-kludge-rk61-wired-review',
  'keychron-q1-pro-review': 'keychron-q1-ultra-8k-review'
}

interface ProductCorrection {
  name: string
  brand: string
  asin: string
  variant: string
  specs: Record<string, string | number>
  summary: string
  sections: [string, string][]
  pros: string[]
  cons: string[]
  bestFor: string[]
}

// Identity and specifications checked on the exact Amazon listings on 2026-11-03.
// These are source-based assessments, not new hands-on reviews or inherited scores.
export const PRODUCT_IDENTITY_CORRECTIONS: Record<string, ProductCorrection> = {
  'endgame-gear-xm2we-review': {
    name: 'ENDGAME GEAR XM2w 4K v2', brand: 'ENDGAME GEAR', asin: 'B0FL75DGSF',
    variant: 'XM2w 4K v2, white',
    specs: { weight: '61.5g (listed)', connectivity: 'wireless', sensor: 'PixArt PAW3950', dpi: 30000, pollingRate: 'Up to 4000Hz wireless / 1000Hz wired (listed)' },
    summary: 'A wireless claw-grip option aimed at medium-to-large hands. This is the white XM2w 4K v2, not the XM2we or a small-hand ultralight recommendation.',
    sections: [
      ['Shape before polling rate', 'The linked XM2w 4K v2 is positioned for claw grip and medium-to-large hands. Do not choose it merely because a previous version of this page appeared in a small-hand mouse comparison. Compare the shell with a mouse you already use and check the return policy if you cannot try the shape first. A supportive claw shape can be useful, but this site has not measured comfort across hand sizes.'],
      ['What the listed specifications mean', 'The white listing specifies 61.5 g, a PAW3950 sensor, a maximum 30,000 CPI and up to 4,000 Hz wireless polling. Wired polling is listed as 1,000 Hz, not 4,000 Hz. These are listing specifications, not measurements made by GearLab Gaming. Polling rate is not end-to-end input latency, and a larger sensitivity ceiling does not establish better aim. Use a repeatable sensitivity and assess receiver placement and game support before prioritizing the headline rate.'],
      ['XM2w 4K v2 is not XM2we', 'The previous page paired XM2we copy with this different product. We have removed the old sensor, dimensions, weight, photos and review score rather than transfer them to the v2. Check the full model suffix, color and receiver package in the merchant selection before paying. Do not assume accessories or specifications from another ENDGAME GEAR model apply.'],
      ['Who should consider it', 'Shortlist this model if you want a wireless claw mouse and its medium-to-large-hand positioning matches your grip. Small-hand fingertip users should compare genuinely compact shells instead. Check current seller, delivered price, return terms and warranty territory; we do not claim a live discount, stock guarantee or measured performance advantage.']
    ],
    pros: ['Claw-focused shape positioning', 'Listed 4000Hz wireless polling support', 'Exact white v2 variant identified'],
    cons: ['Medium-to-large-hand positioning may not suit small hands', '61.5g is not the old page\'s 48g claim', 'No original latency or durability measurements'],
    bestFor: ['claw-grip', 'medium-to-large-hands', 'wireless']
  },
  'lamzu-atlantis-mini-review': {
    name: 'LAMZU Atlantis Mini Champion Edition', brand: 'LAMZU', asin: 'B0D9BKWP3G',
    variant: 'Atlantis Mini Champion Edition, light pink',
    specs: { weight: '51g (listed)', connectivity: 'wireless', sensor: 'PAW3950', dpi: 30000, switches: 'Optical', pollingRate: '8K compatible; check receiver bundle' },
    summary: 'The light-pink Atlantis Mini Champion Edition pairs a listed 51 g shell with a PAW3950 sensor and optical switches. It is not the older 55 g PAW3395 Mini.',
    sections: [
      ['Identify the Champion Edition', 'Atlantis Mini is a family name, not a complete specification. The linked light-pink Champion Edition lists a PAW3950 sensor, optical main switches, a Nordic 52840 controller and a 30,000 DPI ceiling. Specifications and accessories from an earlier Mini or another color bundle should not be carried over without checking the selected merchant option.'],
      ['Fit and weight trade-offs', 'The compact Mini format is worth comparing for claw or claw/fingertip use, but a low weight does not make a shape universal. The linked edition lists 51 g rather than the older page\'s 55 g. Compare hump placement and waist support with your current mouse, especially if you tend to squeeze a narrow shell. This is a fit-based suggestion, not a hands-on comfort result.'],
      ['Understand the 8K claim', 'The listing describes 8K compatibility. Compatibility does not establish that every package includes the receiver needed to use its highest polling mode. Check the selected bundle and firmware requirements before ordering. A polling headline is not a measured latency result, and higher polling can change system load and battery demands.'],
      ['Buying decision', 'Choose this edition only if you specifically want the Champion hardware and light-pink variant. If a cheaper Mini appears elsewhere, compare its full revision name and included accessories rather than assume equivalence. We have removed the older product\'s image and score; this page reports published specifications and editorial trade-offs, not newly performed sensor or battery tests.']
    ],
    pros: ['Listed 51g compact format', 'PAW3950 sensor and optical switches', 'Revision and color explicitly identified'],
    cons: ['Check the receiver package for high-polling use', 'Compact shape is not a universal fit', 'No original battery or latency measurements'],
    bestFor: ['compact-claw', 'claw-fingertip', 'wireless']
  },
  'steelseries-arctis-nova-pro-wireless-review': {
    name: 'SteelSeries Arctis Nova Pro (Wired)', brand: 'SteelSeries', asin: 'B09ZWF9BCJ',
    variant: 'Nova Pro, wired, black, PC / PlayStation',
    specs: { connectivity: 'wired', audio: 'GameDAC Gen 2, up to 96kHz / 24-bit (listed)', microphone: 'Retractable ClearCast Gen 2', compatibility: 'PC / PlayStation; check exact platform support' },
    summary: 'A wired headset with GameDAC Gen 2 for a desk-based PC / PlayStation setup. This is not Nova Pro Wireless: no wireless radio, swappable battery system or wireless-model ANC is implied.',
    sections: [
      ['A wired desk setup, not a wireless upgrade', 'The linked black Arctis Nova Pro is the wired version. Its role is a headset and GameDAC-based desk audio setup, not freedom from a cable. If you need to move around the room or game without a headset cable, this listing does not meet that requirement. We have removed it from the wireless shortlist rather than silently recommend a wired product in that category.'],
      ['GameDAC and platform selection', 'The listing includes GameDAC Gen 2 and advertises up to 96 kHz / 24-bit audio. A supported format is not proof of audibly better game sound or a measured competitive advantage. Confirm the actual connections and operating-system features for your PC or PlayStation, and do not assume that this non-Xbox selection offers Xbox USB compatibility.'],
      ['Microphone and software distinctions', 'The retractable ClearCast Gen 2 microphone and software features should be assessed separately. Software-based noise processing is not the same as active noise cancellation in the earcups. Spatial audio and mixing features depend on the platform and applicable software. This site has not published microphone recordings, isolation measurements or a controlled listening test for this model.'],
      ['Purchase trade-offs', 'Consider the wired Nova Pro if cable routing and a desk DAC suit your routine, and compare cup comfort, glasses fit and returns before making a premium purchase. Do not pay for it expecting the wireless model\'s hot-swappable batteries, Bluetooth or battery life. Check the selected wired size, seller, included GameDAC and current delivered cost.']
    ],
    pros: ['GameDAC Gen 2 desk controls', 'No headset charging routine required', 'Retractable microphone'],
    cons: ['Wired headset cable required', 'Not the Bluetooth or swappable-battery wireless model', 'Platform-dependent software features'],
    bestFor: ['wired-audio', 'desk-setup', 'PC-PlayStation']
  },
  'royal-kludge-rk61-review': {
    name: 'RK ROYAL KLUDGE RK61 (Wired)', brand: 'RK ROYAL KLUDGE', asin: 'B0832LSV8N',
    variant: 'RK61, wired, black, red switches, QMK/VIA listing',
    specs: { connectivity: 'wired', layout: '60%, 61 keys', switches: 'Red mechanical switches, hot-swappable (listed)', software: 'QMK/VIA (linked revision)', backlight: 'RGB' },
    summary: 'A wired 61-key compact mechanical keyboard in black with red switches. The selected listing advertises hot-swap and QMK/VIA; it is not a Bluetooth or 2.4 GHz RK61.',
    sections: [
      ['Which RK61 is linked?', 'RK61 listings span multiple revisions and connection types. Our purchase link now explicitly represents the black wired model with red switches, RGB, and advertised QMK/VIA programming. A wireless RK61 with a similar name is a different purchase. Check the selected option and seller description before paying, especially when a marketplace page offers multiple configurations.'],
      ['The benefit and cost of 60 percent', 'A 61-key layout leaves more desk space for a mouse by removing dedicated function and navigation sections. The trade-off is reliance on function layers for shortcuts and arrows. That can work for a compact FPS setup but may be inconvenient for spreadsheets, editing or games with many bindings. Sketch your essential shortcuts before choosing layout solely on price.'],
      ['Wired connection and customization', 'This recommendation requires a USB connection; it does not promise Bluetooth, a wireless dongle or a rechargeable battery. The linked revision advertises hot-swappable switches and QMK/VIA. Confirm firmware and software instructions for the exact board received rather than flash firmware for an older RK61. Switch-socket and replacement-switch compatibility also deserve a check before buying spare parts.'],
      ['Budget without invented prices', 'Treat the RK61 as an option to price against your keyboard allocation, not a guaranteed sub-$50 deal or a fixed-price component in a $200 build. Include tax, delivery and any adapters. Reuse an existing keyboard if the delivered total exceeds your cap. This assessment does not inherit the previous wireless model\'s score, product photograph or hands-on performance claims.']
    ],
    pros: ['Compact 61-key layout', 'Listed hot-swap and QMK/VIA support', 'Wired use avoids charging'],
    cons: ['No wireless connection in this selection', 'Navigation and function keys require layers', 'Revision-specific firmware must be checked'],
    bestFor: ['wired-keyboard', 'compact-desks', '60-percent-layout']
  },
  'keychron-q1-pro-review': {
    name: 'Keychron Q1 Ultra 8K', brand: 'Keychron', asin: 'B0G4M9R64S',
    variant: 'Q1 Ultra 8K, fully assembled, white, Silk POM Banana switches',
    specs: { connectivity: '2.4GHz / Bluetooth 5.3 / USB-C wired', layout: '75%, knob', pollingRate: 'Up to 8000Hz in 2.4GHz and wired modes (listed)', firmware: 'ZMK / Keychron Launcher', switches: 'Silk POM Banana, MX 3/5-pin hot-swap', battery: '4000mAh (listed)', construction: '6063 aluminum, PC plate, double-gasket', keycaps: 'KSA double-shot PBT' },
    summary: 'A 75% aluminum tri-mode keyboard with ZMK and Keychron Launcher. This is the white fully assembled Q1 Ultra 8K with Banana switches, not a Q1 Pro or a QMK/VIA recommendation.',
    sections: [
      ['Identify the Q1 Ultra 8K', 'The linked selection is a fully assembled white Q1 Ultra 8K with Silk POM Banana switches and a knob. It uses a 75% layout, a CNC-machined 6063 aluminum case, a PC plate and double-gasket construction according to the listing. These construction details describe the product; they do not establish a measured typing sound or a universal comfort advantage.'],
      ['Three connection modes, different limits', 'The listing advertises 2.4 GHz wireless, Bluetooth 5.3 and USB-C wired operation. Its up-to-8,000 Hz claim applies to 2.4 GHz and wired modes, not Bluetooth. Bluetooth can pair with three devices according to the listing. Polling frequency should not be confused with tested end-to-end latency, and battery use depends on connection, lighting and settings.'],
      ['ZMK is not QMK/VIA', 'This board uses ZMK firmware and Keychron Launcher customization. Do not follow Q1 Pro firmware instructions or buy it on the assumption that the old QMK/VIA workflow carries over. The listing describes MX 3/5-pin hot-swap sockets and KSA double-shot PBT keycaps. Check layout, operating-system support and your intended replacement switches before ordering.'],
      ['Battery claims and purchase scope', 'A listed 4,000 mAh battery and advertised runtime are manufacturer or merchant claims, not our battery test. We do not promise a particular charging interval. Confirm the fully assembled package, white color, Banana switches and receiver contents at checkout. This is a conventional mechanical keyboard, not a Hall Effect rapid-trigger board; an 8K headline does not change its switch technology.']
    ],
    pros: ['75% layout with knob', 'Tri-mode connection options', 'Listed aluminum case and hot-swap sockets'],
    cons: ['ZMK workflow differs from Q1 Pro QMK/VIA', '8000Hz claim does not apply to Bluetooth', 'No original latency, sound or battery testing'],
    bestFor: ['75-percent-layout', 'customization', 'tri-mode']
  }
}

const replacements: [RegExp, string][] = [
  [/Lamzu Atlantis Mini(?! Champion Edition)/gi, 'LAMZU Atlantis Mini Champion Edition'],
  [/Keychron Q1 Pro/gi, 'Keychron Q1 Ultra 8K'],
  [/SteelSeries Arctis Nova Pro Wireless/gi, 'SteelSeries Arctis Nova Pro (Wired)'],
  [/Royal Kludge RK61(?! \(Wired\))/gi, 'Royal Kludge RK61 (Wired)']
]

const referencePages = new Set([
  'best-gaming-mouse-for-small-hands-2026', 'best-fps-mouse-small-hands-2026',
  'razer-viper-mini-signature-edition-review', 'best-gaming-accessories-for-pc-2026',
  'best-gaming-setup-under-200', 'budget-gaming-setup-under-200',
  'best-gaming-peripherals-pc-under-200-2026', 'gaming-peripherals-for-pc-buying-guide-2026'
])

const wirelessGuide = `<h2>Choose fit and connection before features</h2>
<p>A wireless gaming headset needs to match your platform, fit and charging routine. Check cup depth, clamp, glasses comfort and return terms before prioritizing battery claims. A large driver or a spatial-audio logo does not establish sound quality, microphone clarity or low latency. This is an editorial buying guide, not an original audio test.</p>
<h2>A straightforward wireless option: HyperX Cloud III Wireless</h2>
<p>The Cloud III Wireless is worth comparing for a 2.4 GHz setup and long-session use. Check the exact platform compatibility and included dongle. It does not offer Bluetooth, so it is not a replacement for a headset that must pair directly with your phone. Published battery figures depend on conditions; we have not measured runtime or microphone quality here.</p>
<h2>Separate wired alternative: Arctis Nova Pro with GameDAC</h2>
<p>Our <a href="/en/product/steelseries-arctis-nova-pro-wired-review">SteelSeries Arctis Nova Pro (Wired) assessment</a> covers a wired PC / PlayStation selection. It is outside the wireless shortlist. The previous recommendation incorrectly paired wireless copy with a wired purchase link. The linked wired model does not provide Bluetooth, wireless movement or the Wireless version's swappable-battery system. Consider it only if a desk cable and GameDAC suit you.</p>
<h2>Buying checklist</h2><ul><li>Verify support for your exact PC or console, not just the brand family.</li><li>Distinguish 2.4 GHz dongle operation from Bluetooth; they are not interchangeable.</li><li>Check charging method, replacement parts and software requirements.</li><li>Compare current delivered cost, seller and written return terms.</li></ul>
<h2>Verdict</h2><p>Start with a wireless model whose connection and fit meet your actual needs. Compare the Cloud III Wireless for a straightforward dongle-based setup. Do not upgrade to a wired Nova Pro expecting wireless features. Keep comfortable working audio if a replacement does not solve a real problem.</p>`

export function correctProductIdentities(item: any): any {
  const definition = PRODUCT_IDENTITY_CORRECTIONS[item.slug]
  if (definition) {
    const slug = PRODUCT_IDENTITY_REDIRECTS[item.slug]
    const source = `https://www.amazon.com/dp/${definition.asin}`
    const reviewContent = `<h2>Product identity correction - November 3, 2026</h2><p>This page previously described a different model or revision from its purchase link. At the publisher's direction it now covers ${definition.name}. Old scores, photos and incompatible specifications have been removed. This is a source-based editorial assessment, not an original hands-on test.</p>` +
      definition.sections.map(([heading, paragraph]) => `<h2>${heading}</h2><p>${paragraph}</p>`).join('') +
      `<h2>Source and purchase checks</h2><p><a href="${source}">Exact Amazon listing: ${definition.variant}</a>, checked November 3, 2026. Listing details can change. Confirm the selected variant, seller, included accessories, price and return policy before ordering.</p>`
    return { ...item, slug, title: definition.name, data: {
      name: definition.name, slug, brand: definition.brand, category: item.data?.category,
      featured: item.data?.featured || false, status: item.data?.status,
      publishedAt: item.data?.publishedAt, updatedAt: 1793712000,
      specs: definition.specs, rating: {}, images: [],
      pros: definition.pros, cons: definition.cons, bestFor: definition.bestFor,
      verdict: definition.summary, reviewContent,
      buyingNotes: ['Check the exact variant, seller and included accessories.', 'Check current delivered price and return terms on Amazon. No live price or stock guarantee.'],
      faq: [], affiliateLinks: { amazon: source },
      identityCorrection: { version: 1, previousSlug: item.slug, asin: definition.asin, checkedAt: '2026-11-03' },
      seo: { title: `${definition.name}: Specs & Buying Assessment`, description: definition.summary.slice(0, 155) }
    } }
  }

  // Rewrite internal identifiers everywhere, but change product wording only on audited pages.
  const rewrite = (value: any): any => {
    if (typeof value === 'string') {
      for (const [oldSlug, newSlug] of Object.entries(PRODUCT_IDENTITY_REDIRECTS)) value = value.replaceAll(oldSlug, newSlug)
      if (referencePages.has(item.slug) && !item.data?.productIdentityReferencesUpdated) for (const [pattern, replacement] of replacements) value = value.replace(pattern, replacement)
      return value
    }
    if (Array.isArray(value)) return value.map(rewrite)
    if (value && typeof value === 'object') return Object.fromEntries(Object.entries(value).map(([key, field]) => [key, key === 'identityCorrection' ? field : rewrite(field)]))
    return value
  }
  const result = { ...item, data: rewrite(item.data) }
  if (item.slug === 'best-fps-mouse-small-hands-2026' && typeof result.data?.content === 'string') {
    result.data.content = result.data.content.replace('with the Atlantis Mini before committing.', 'with the LAMZU Atlantis Mini Champion Edition (listed 51 g, PAW3950) before committing. Check the exact receiver bundle.')
  }
  if (referencePages.has(item.slug) && !result.data?.productIdentityReferencesUpdated) {
    const notes: Record<string, string> = {
      'best-gaming-mouse-for-small-hands-2026': 'The linked LAMZU option is the light-pink Atlantis Mini Champion Edition: listed 51 g, PAW3950 and optical switches, not the older 55 g PAW3395 Mini. Check the high-polling receiver bundle.',
      'razer-viper-mini-signature-edition-review': 'The LAMZU alternative now refers specifically to the Atlantis Mini Champion Edition (listed 51 g, PAW3950). Compare actual delivered prices rather than assume it is always cheaper.',
      'best-gaming-accessories-for-pc-2026': 'The linked RK61 is wired, black, red-switch and advertised QMK/VIA. The Q1 Ultra 8K is tri-mode with ZMK / Keychron Launcher, not Q1 Pro firmware. The Nova Pro recommendation is wired with GameDAC, not Nova Pro Wireless.',
      'best-gaming-setup-under-200': 'The linked RK61 selection is wired only, black with red switches, and advertised hot-swap / QMK/VIA. Do not buy it expecting Bluetooth or a 2.4 GHz receiver. Check delivered cost against your budget.',
      'budget-gaming-setup-under-200': 'The linked RK61 is wired only; the previous wireless recommendation was incorrect. Prices in this older guide are not live offers. Use the current budget guide for spending caps.',
      'best-gaming-peripherals-pc-under-200-2026': 'The RK61 recommendation refers to a wired-only black/red-switch model with advertised hot-swap and QMK/VIA, not a wireless variant.',
      'gaming-peripherals-for-pc-buying-guide-2026': 'Featured selections now include a wired-only RK61 and a wired Nova Pro with GameDAC. Neither is a wireless recommendation.'
    }
    if (notes[item.slug]) result.data.content = `${result.data.content || ''}<h2>Product selection update - November 3, 2026</h2><p>${notes[item.slug]}</p>`
    if (item.slug === 'razer-viper-mini-signature-edition-review') {
      result.data.reviewContent = result.data.reviewContent.replace('They give up some premium materials, but they may be better value', 'Compare materials and current delivered cost; they may be better value')
      result.data.reviewContent += `<h2>Alternative revision update</h2><p>${notes[item.slug]}</p>`
      delete result.data.content
    }
    if (item.slug === 'budget-gaming-setup-under-200') {
      result.data.content = result.data.content
        .replace('wireless connectivity, and decent build quality', 'a wired USB connection, and a compact layout')
        .replace('<strong>Wireless + wired</strong> - Bluetooth and USB-C options', '<strong>Wired only</strong> - USB connection; no Bluetooth in this selection')
    }
    if (item.slug === 'best-gaming-setup-under-200') result.data.content = result.data.content.replace('not a promise that either premium model fits a $50 cap', 'not a promise that the wireless option fits a $50 cap')
    result.data.productIdentityReferencesUpdated = 1
    result.data.updatedAt = 1793712000
  }
  if (item.slug === 'best-wireless-gaming-headsets-2026' && !result.data?.productIdentityReferencesUpdated) {
    result.data = { ...result.data, content: wirelessGuide,
      featuredProducts: (result.data.featuredProducts || []).filter((id: string) => id !== 'prod-arctis-nova-pro' && id !== 'steelseries-arctis-nova-pro-wired-review'),
      quickVerdict: { summary: 'Compare the HyperX Cloud III Wireless for dongle-based use. The wired Nova Pro with GameDAC is a separate desk-audio alternative, not a wireless recommendation.', topPick: 'prod-hyperx-cloud-iii-wireless' },
      seo: { ...result.data.seo, description: 'Choose wireless gaming audio by fit, platform, dongle support and charging routine. HyperX Cloud III Wireless compared; wired Nova Pro clearly separated.' },
      productIdentityReferencesUpdated: 1, updatedAt: 1793712000 }
  }
  return result
}
