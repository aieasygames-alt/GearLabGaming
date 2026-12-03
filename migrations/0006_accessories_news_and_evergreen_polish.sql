-- Migration 0006: Accessories Category Hub, Hardware News Briefings, Additional Chinese Guides & Year-End Checklist Updates
-- Timestamp: 2026-12-03T13:50:00Z (1796305800)

-- 1. Create indexable Accessories & Setups category (fixes 404 on cat-accessories article breadcrumbs)
DELETE FROM content WHERE collection_id = 'col-categories-d8563a2b' AND slug = 'accessories';
INSERT INTO content (id, collection_id, slug, title, data, status, author_id, created_at, updated_at)
VALUES (
  'cat-accessories',
  'col-categories-d8563a2b',
  'accessories',
  'Accessories & Setups',
  '{"name":"Accessories & Setups","slug":"accessories","description":"Complete PC peripheral setups, mousepads, controllers, desk microphones, and software driver guides.","isActive":true,"order":6,"seo":{"title":"PC Gaming Accessories & Setup Guides | GearLabGaming","description":"Browse buying checklists, setup guides, mousepads, controllers, desk microphones, and peripheral software guides for PC gaming."}}',
  'published',
  'usr-admin-001',
  1796305800,
  1796305800
);

-- 2. Guide: PC Gaming Controller & Desk Mic Buying Guide (2026)
DELETE FROM content WHERE collection_id = 'col-articles-f7a0326f' AND slug = 'pc-gaming-controller-and-desk-mic-buying-guide-2026';
INSERT INTO content (id, collection_id, slug, title, data, status, author_id, created_at, updated_at)
VALUES (
  'art-pc-gaming-controller-and-desk-mic-buying-guide-2026',
  'col-articles-f7a0326f',
  'pc-gaming-controller-and-desk-mic-buying-guide-2026',
  'PC Gaming Controller & Desk Mic Buying Guide (2026): Hall Effect Sticks & USB Audio',
  '{"title":"PC Gaming Controller & Desk Mic Buying Guide (2026): Hall Effect Sticks & USB Audio","slug":"pc-gaming-controller-and-desk-mic-buying-guide-2026","type":"guide","category":"cat-accessories","readingTime":7,"featuredImage":"/media/articles/best-gaming-accessories-pc-2026.webp","featuredProducts":["prod-hyperx-cloud-iii-wireless","prod-razer-blackshark-v2-pro-2023"],"relatedArticles":["gaming-headset-eq-and-mic-setup-guide-2026","best-gaming-setup-under-200","best-gaming-accessories-for-pc-2026"],"quickVerdict":{"summary":"For PC gamepads, prioritize Hall Effect or TMR magnetic thumbsticks to avoid potentiometer stick drift, native XInput over 2.4GHz or wired USB-C, and remappable rear paddles. For voice comms in typical bedroom/office acoustics, choose a dynamic USB microphone positioned close to your mouth rather than a sensitive condenser capsule that picks up mechanical keyboard clicks and room echo.","topPick":"prod-razer-blackshark-v2-pro-2023","valuePick":"prod-hyperx-cloud-iii-wireless"},"recentUpdates":[{"date":"2026-12-03","note":"Published 2026 PC controller stick-tech guide and untreated-room USB microphone buying checklist."}],"faq":[{"question":"Why are Hall Effect or TMR thumbsticks recommended for PC controllers?","answer":"Traditional potentiometer sticks rely on physical wiper contact that wears down and develops stick drift over time. Hall Effect and TMR magnetic sensors track stick position without physical contact, reducing wear-related drift."},{"question":"Should I buy a dynamic or condenser USB microphone for gaming on Discord?","answer":"In an untreated room next to a noisy PC fan or mechanical keyboard, a dynamic microphone held 10–15 cm from your mouth rejects background room echo far better than a sensitive condenser mic."}],"seo":{"title":"PC Gaming Controller & Desk Mic Guide (2026)","description":"How to choose a drift-resistant Hall Effect PC controller and a background-rejecting USB desk microphone for gaming and Discord.","keywords":"pc gaming controller buying guide 2026, hall effect controller stick drift, dynamic vs condenser usb mic gaming","focusKeyword":"pc gaming controller and desk mic guide"},"excerpt":"Avoid stick drift and noisy keyboard bleed on Discord. Practical criteria for choosing Hall Effect PC controllers and USB desk microphones.","content":"<h2>1. Choosing a PC Controller: Stick Technology &amp; Connection</h2><p>Even mouse-and-keyboard players keep a controller handy for racing, Soulslikes, platformers, and action RPGs. Focus on three core hardware checks:</p><ul><li><strong>Hall Effect or TMR Thumbsticks:</strong> Non-contact magnetic sensing eliminates the physical potentiometer wear responsible for traditional stick drift.</li><li><strong>Native PC XInput Support:</strong> Confirm 2.4GHz dongle or USB-C wired XInput works cleanly in Windows without relying on flaky third-party Bluetooth wrappers.</li><li><strong>Trigger Stops &amp; Rear Paddles:</strong> Short digital hair-trigger locks help in shooters, while analog travel remains essential for throttle control in racing games.</li></ul><h2>2. Desk Microphones vs Headset Boom Mics</h2><p>Before buying a standalone desk mic, compare your setup against a quality wireless headset boom like the <a href=\"/en/product/razer-blackshark-v2-pro-2023-review\">Razer BlackShark V2 Pro (2023)</a> or <a href=\"/en/product/hyperx-cloud-iii-wireless-review\">HyperX Cloud III Wireless</a>. A desk mic makes sense if you prefer audiophile headphones or stream regularly.</p><table><thead><tr><th>Mic Capsule Type</th><th>Room Noise Rejection</th><th>Best Placement</th><th>Ideal Gaming Setup</th></tr></thead><tbody><tr><td><strong>Dynamic USB / XLR</strong></td><td>High (rejects keyboard clicks &amp; echo)</td><td>Close (10–15 cm) on a boom arm</td><td>Untreated bedrooms, mechanical keyboards, noisy PCs</td></tr><tr><td><strong>Condenser USB</strong></td><td>Low–Moderate (captures wide detail)</td><td>Controlled desk distance + shock mount</td><td>Quiet rooms, treated acoustics, podcast/voiceover</td></tr></tbody></table><h2>3. Desk Mounting &amp; Cable Checklist</h2><p>If you buy a desk microphone, budget for a low-profile boom arm rather than a rigid desk stand. Keeping the mic off the desk surface prevents desk-thump vibrations and puts the capsule closer to your voice and farther from your keyboard switches.</p>","author":"author-editor","status":"published","publishedAt":1796305800,"updatedAt":1796305800,"featured":false}',
  'published',
  'usr-admin-001',
  1796305800,
  1796305800
);

-- 3. News / Briefing: Peripheral Software & Firmware Checklist (2026)
DELETE FROM content WHERE collection_id = 'col-articles-f7a0326f' AND slug = 'peripheral-software-and-firmware-checklist-2026';
INSERT INTO content (id, collection_id, slug, title, data, status, author_id, created_at, updated_at)
VALUES (
  'art-peripheral-software-and-firmware-checklist-2026',
  'col-articles-f7a0326f',
  'peripheral-software-and-firmware-checklist-2026',
  'Peripheral Software & Firmware Checklist (2026): Web Drivers vs Desktop Suites',
  '{"title":"Peripheral Software & Firmware Checklist (2026): Web Drivers vs Desktop Suites","slug":"peripheral-software-and-firmware-checklist-2026","type":"news","category":"cat-accessories","readingTime":6,"featuredImage":"/media/articles/gaming-peripherals-for-pc-buying-guide-2026.webp","featuredProducts":["prod-wooting-80he","prod-keychron-q1-pro","prod-logitech-g-pro-x-superlight-2","prod-razer-viper-v3-pro"],"relatedArticles":["rapid-trigger-settings-and-actuation-guide-2026","pc-gaming-peripherals-trends-late-2026","rapid-trigger-keyboard-specs-matrix-2026"],"quickVerdict":{"summary":"Browser-based configurators (Wootility, Keychron Launcher, DrunkDeer Web) let you tune DPI, actuation, and keymaps from Chrome or Edge without leaving background services running. When using traditional suites like Logitech G HUB, Razer Synapse, or SteelSeries GG, save static profiles to onboard device memory whenever possible.","topPick":"prod-wooting-80he","valuePick":"prod-logitech-g-pro-x-superlight-2"},"recentUpdates":[{"date":"2026-12-03","note":"Published late-2026 comparison of browser-based WebHID configurators vs traditional desktop peripheral suites."}],"faq":[{"question":"Do I need to keep Wootility or Keychron Launcher running in the background?","answer":"No. Both Wootility (for Wooting 60HE/80HE) and Keychron Launcher (for ZMK/QMK revisions) write settings directly to the keyboard''s onboard memory via WebHID in Chromium-based browsers."},{"question":"Can I close Logitech G HUB after setting my mouse DPI?","answer":"On mice with onboard memory like the Logitech G Pro X Superlight 2 and G305, you can switch the mouse to Onboard Memory Mode inside G HUB (or use Logitech Onboard Memory Manager) so your DPI and button binds persist without keeping the full suite running."}],"seo":{"title":"Peripheral Software & Firmware Checklist (2026)","description":"Compare WebHID browser configurators (Wootility, Keychron Launcher) against Logitech G HUB, Razer Synapse, and SteelSeries GG for onboard memory and system overhead.","keywords":"peripheral software comparison 2026, wootility vs synapse vs g hub, webhid keyboard configurator, onboard memory mouse","focusKeyword":"peripheral software checklist 2026"},"excerpt":"Which brands let you configure gear in a browser and close the app, and which features require background suites? A practical late-2026 software guide.","content":"<h2>Why WebHID Configurators Became a Major Buying Factor</h2><p>Through 2026, more gamers began treating software bloat as a dealbreaker. Traditional background suites frequently bundle account logins, telemetry, overlay services, or heavy auto-updaters. In contrast, browser-based WebHID tools run inside Chromium browsers only when you open the configuration tab.</p><h2>Software Ecosystem Breakdown</h2><table><thead><tr><th>Brand / Ecosystem</th><th>Driver Model</th><th>Onboard Profile Storage</th><th>Best Practice</th></tr></thead><tbody><tr><td><strong>Wooting (Wootility)</strong></td><td>WebHID Browser (or optional offline app)</td><td>Yes (full analog &amp; keymap)</td><td>Save profiles directly to board and close tab</td></tr><tr><td><strong>Keychron Q1 Ultra 8K</strong></td><td>Keychron Launcher (Web) + ZMK</td><td>Yes</td><td>Do not mix Q1 Pro QMK files with Q1 Ultra 8K ZMK firmware</td></tr><tr><td><strong>Logitech G</strong></td><td>G HUB / Onboard Memory Manager</td><td>Yes (via Onboard Mode)</td><td>Write DPI stages to onboard memory if you dislike background apps</td></tr><tr><td><strong>Razer</strong></td><td>Synapse + Onboard quick-adjust (Huntsman V3 Pro)</td><td>Partial–Full depending on feature</td><td>Save static binds onboard; keep Synapse for per-app lighting/macros</td></tr><tr><td><strong>SteelSeries</strong></td><td>SteelSeries GG / Engine + Sonar</td><td>Core binds onboard; Sonar needs PC app</td><td>Use Engine for hardware binds; run Sonar only if using virtual audio mixer</td></tr></tbody></table><h2>Firmware Update Safety Tips</h2><ul><li><strong>Plug Wired Before Flashing:</strong> Always connect wireless mice and receivers directly to rear motherboard USB ports during firmware updates rather than unpowered front-panel hubs.</li><li><strong>Verify Exact Model Revision:</strong> Double-check revision names—for example, distinguishing the <a href=\"/en/product/royal-kludge-rk61-wired-review\">RK61 (Wired)</a> or <a href=\"/en/product/keychron-q1-ultra-8k-review\">Keychron Q1 Ultra 8K</a> from older variants—before running any firmware utility.</li></ul>","author":"author-editor","status":"published","publishedAt":1796305800,"updatedAt":1796305800,"featured":false}',
  'published',
  'usr-admin-001',
  1796305800,
  1796305800
);

-- 4. News / Briefing: What to Watch Going Into 2027
DELETE FROM content WHERE collection_id = 'col-articles-f7a0326f' AND slug = 'what-to-watch-pc-gaming-gear-2027';
INSERT INTO content (id, collection_id, slug, title, data, status, author_id, created_at, updated_at)
VALUES (
  'art-what-to-watch-pc-gaming-gear-2027',
  'col-articles-f7a0326f',
  'what-to-watch-pc-gaming-gear-2027',
  'What to Watch Going Into 2027: TMR Controllers, 480Hz OLEDs & Browser Drivers',
  '{"title":"What to Watch Going Into 2027: TMR Controllers, 480Hz OLEDs & Browser Drivers","slug":"what-to-watch-pc-gaming-gear-2027","type":"news","category":"cat-accessories","readingTime":5,"featuredImage":"/media/articles/best-gaming-monitors-2026.webp","featuredProducts":["prod-samsung-odyssey-oled-g6-g60sd","prod-wooting-80he","prod-razer-viper-v3-pro"],"relatedArticles":["pc-gaming-peripherals-trends-late-2026","gaming-monitor-specs-comparison-matrix-2026","pc-gaming-controller-and-desk-mic-buying-guide-2026"],"quickVerdict":{"summary":"Heading into 2027, the most meaningful peripheral shifts are better text clarity on newer OLED subpixel generations, wider adoption of lower-power TMR magnetic thumbsticks in PC gamepads, and browser-based WebHID configuration replacing bloated installers. Unless you run a 360Hz+ esports rig, current late-2026 flagship mice and 240Hz–360Hz monitors remain smart buys.","topPick":"prod-samsung-odyssey-oled-g6-g60sd","valuePick":"prod-wooting-80he"},"recentUpdates":[{"date":"2026-12-03","note":"Published 2027 PC gaming gear outlook distinguishing practical upgrades from spec-race noise."}],"faq":[{"question":"Should I wait until 2027 to buy a 240Hz OLED monitor or rapid-trigger keyboard?","answer":"Only if you specifically want a newer panel size/coating combination or higher refresh ceiling above 360Hz. Existing 240Hz–360Hz OLEDs and 75%/80% magnetic keyboards already solve the main ergonomic and motion-clarity bottlenecks."}],"seo":{"title":"PC Gaming Gear Outlook 2027: OLEDs, TMR & Web Drivers","description":"What actually matters for PC gamers going into 2027: TMR magnetic controller sticks, 360Hz–480Hz OLED trade-offs, and driverless browser tools.","keywords":"pc gaming gear 2027 outlook, tmr thumbsticks controller, 480hz oled gaming monitor, webhid gaming drivers","focusKeyword":"pc gaming gear 2027"},"excerpt":"Separating genuine ergonomic and display improvements from spec-sheet hype as PC peripherals transition from late 2026 into 2027.","content":"<h2>1. TMR &amp; Hall Effect Become Baseline on PC Gamepads</h2><p>Just as rapid-trigger magnetic switches reshaped competitive keyboards, Tunnel Magnetoresistance (TMR) and Hall Effect sensors are pushing traditional potentiometer sticks out of mid-range PC controllers. TMR sensors draw less power than early Hall Effect designs, improving wireless battery life while preserving drift resistance.</p><h2>2. High-Refresh OLEDs Focus on Text Clarity &amp; Glare Control</h2><p>With 240Hz and 360Hz 1440p OLEDs like the <a href=\"/en/product/lg-ultragear-27gs95qe-b-review\">LG 27GS95QE-B</a> and <a href=\"/en/product/samsung-odyssey-oled-g6-g60sd-review\">Samsung Odyssey OLED G6</a> already delivering near-instant pixel transitions, future panel revisions prioritize sharper desktop text rendering, brighter sustained SDR windows, and better ambient light handling.</p><h2>3. Web-First Configuration Spreads Beyond Enthusiast Keyboards</h2><p>Players increasingly expect mice and keyboards to store DPI stages, keymaps, and lighting cleanly onboard after a quick browser session. Check our <a href=\"/en/article/peripheral-software-and-firmware-checklist-2026\">Peripheral Software &amp; Firmware Checklist</a> before locking into any brand ecosystem.</p>","author":"author-editor","status":"published","publishedAt":1796305800,"updatedAt":1796305800,"featured":false}',
  'published',
  'usr-admin-001',
  1796305800,
  1796305800
);

-- 5. Add Chinese (zh) translations for 4 additional high-demand guides & matrices
UPDATE content
SET data = json_set(
  data,
  '$.translations.zh',
  json('{"title":"2026 预算 $200（约 ¥1400）PC 游戏外设搭配指南：买什么与避坑建议","excerpt":"不买廉价四合一薄膜套装，把有限预算拆成高精度无线鼠标、热插拔机械键盘、清晰立体声耳机与锁边布垫的务实方案。","content":"<h2>为什么不要买廉价四合一游戏套装</h2><p>入门预算最常见的坑，就是把钱花在带 RGB 灯效的“键鼠耳机垫四合一礼包”上。这类套装通常采用手感发闷的薄膜键盘、高速甩枪容易丢帧的传感器以及底噪严重的耳机麦克风。按单个配件的实用标准拆开配置，耐用度和竞技体验会高出几个档次。</p><h2>核心预算分配思路（以 $200 为上限基准）</h2><ul><li><strong>无线游戏鼠标（主力预算优先）：</strong>例如 <a href=\"/en/product/logitech-g305-lightspeed-review\">Logitech G305 Lightspeed</a> —— HERO 12K 传感器搭配稳妥的无线响应与超长 AA 电池续航，最直接提升瞄准稳定性。</li><li><strong>紧凑有线机械键盘：</strong>例如 <a href=\"/en/product/royal-kludge-rk61-wired-review\">RK ROYAL KLUDGE RK61（有线版）</a> —— 61 键节省桌面空间且支持热插拔，注意所选链接版本为纯有线 USB 连接，不附带蓝牙/2.4GHz。</li><li><strong>清晰立体声耳机或入门耳塞：</strong>优先保证长时间佩戴不压头和队友语音清晰，不必追求廉价虚拟 7.1 音效。</li><li><strong>标准锁边布面鼠标垫：</strong>选择尺寸足够（至少 450×400mm）、无易磨损涂层的纯布垫，可参考 <a href=\"/en/article/gaming-mousepad-surface-and-control-guide-2026\">2026 鼠标垫材质指南</a>。</li></ul><h2>升级优先级建议</h2><p>如果手中已有能正常工作的耳机或键盘，先集中预算升级<strong>鼠标与鼠标垫</strong>，不要为了凑齐“全套同品牌”而压缩核心控制外设的品质。最终下单时请以商家实际含税与运费后的到手总价为准。</p>"}')
)
WHERE collection_id = 'col-articles-f7a0326f'
  AND slug = 'best-gaming-setup-under-200'
  AND json_valid(data) = 1;

UPDATE content
SET data = json_set(
  data,
  '$.translations.zh',
  json('{"title":"游戏鼠标握姿、手长测量与 4K/8K 回报率指南（2026）","excerpt":"30 秒量准手长与手宽，匹配趴握、抓握与指握模具背高，并合理设置 DPI 与 1KHz–8KHz 回报率。","content":"<h2>第一步：先量手长与手宽再看参数</h2><p>鼠标模具贴合度比传感器峰值 DPI 更影响手腕疲劳与微调上限。选型前用直尺量两个数字：</p><ul><li><strong>手长：</strong>从手腕第一道横纹量到中指指尖（小于 17cm 为小手，17–19.5cm 为中手，大于 19.5cm 为大手）。</li><li><strong>手宽：</strong>手指自然并拢，从拇指关节外侧量到小指外缘。</li></ul><h2>第二步：按握姿匹配模具隆起位置</h2><table><thead><tr><th>握姿类型</th><th>手掌接触部位</th><th>适配模具特征</th><th>代表型号</th></tr></thead><tbody><tr><td><strong>趴握（Palm）</strong></td><td>整个手掌贴合鼠标背部</td><td>饱满中后背或右手人体工学</td><td><a href=\"/en/product/razer-deathadder-v3-pro-review\">DeathAdder V3 Pro</a>、<a href=\"/en/product/logitech-g502-x-lightspeed-review\">G502 X LIGHTSPEED</a></td></tr><tr><td><strong>抓握（Claw）</strong></td><td>掌根顶住后背、手指拱起</td><td>明显后背支撑、内收侧腰</td><td><a href=\"/en/product/lamzu-atlantis-mini-champion-edition-review\">LAMZU Atlantis Mini 冠军版</a>、<a href=\"/en/product/endgame-gear-xm2w-4k-v2-review\">XM2w 4K v2</a></td></tr><tr><td><strong>指握 / 宽松抓握</strong></td><td>仅指尖接触或极少掌心接触</td><td>低中背、平直侧裙、轻量化</td><td><a href=\"/zh/product/pulsar-x2v2-mini-review\">Pulsar X2V2 Mini</a>、<a href=\"/zh/product/logitech-g-pro-x-superlight-2-review\">Superlight 2</a></td></tr></tbody></table><h2>第三步：DPI 与回报率怎么设最稳</h2><ol><li><strong>关闭 Windows 指针加速：</strong>在鼠标属性中取消勾选“提高指针精确度”。</li><li><strong>日常使用 800 或 1600 DPI：</strong>通过游戏内灵敏度调节手感，而不是盲目拉高 DPI。</li><li><strong>首选 1000Hz–2000Hz：</strong>4KHz/8KHz 会显著加快无线掉电并增加老旧 CPU 中断负载，仅建议搭配 240Hz–360Hz 显示器按需开启。</li></ol>"}')
)
WHERE collection_id = 'col-articles-f7a0326f'
  AND slug = 'mouse-grip-dpi-and-polling-rate-guide-2026'
  AND json_valid(data) = 1;

UPDATE content
SET data = json_set(
  data,
  '$.translations.zh',
  json('{"title":"2026 游戏显示器规格天梯矩阵：WOLED、QD-OLED 与 Fast IPS 横向对比","excerpt":"按面板类型、分辨率、刷新率、子像素排列（文字清晰度）与 KVM 接口，对比 2026 主流 1440p 与带鱼屏电竞显示器。","content":"<h2>先看使用比例：纯游戏还是白天办公兼顾游戏</h2><p>选购电竞显示器不能只看刷新率数字。面板发色原理、子像素排列、防眩光涂层与内置接口，会直接决定你每天看网页和写代码时的观感。下表整理自各厂商公开规格：</p><h2>2026 游戏显示器核心规格对比表</h2><table><thead><tr><th>型号</th><th>面板类型</th><th>分辨率与尺寸</th><th>标称刷新率</th><th>子像素与涂层</th><th>核心亮点</th></tr></thead><tbody><tr><td><a href=\"/zh/product/lg-ultragear-27gs95qe-b-review\">LG UltraGear 27GS95QE-B</a></td><td>WOLED</td><td>2560×1440（27英寸）</td><td>240Hz</td><td>RWBG / 雾面防眩光</td><td>HDMI 2.1 + 高对比暗场</td></tr><tr><td><a href=\"/en/product/samsung-odyssey-oled-g6-g60sd-review\">Samsung Odyssey OLED G6</a></td><td>QD-OLED</td><td>2560×1440（27英寸）</td><td>360Hz</td><td>三角 RGB / 雾面抗反射</td><td>360Hz 竞技高刷平屏</td></tr><tr><td><a href=\"/en/product/asus-rog-swift-oled-pg27aqdm-review\">ASUS ROG Swift PG27AQDM</a></td><td>WOLED</td><td>2560×1440（27英寸）</td><td>240Hz</td><td>RWBG / 雾面</td><td>定制散热与均匀亮度模式</td></tr><tr><td><a href=\"/en/product/alienware-aw3423dwf-review\">Alienware AW3423DWF</a></td><td>QD-OLED</td><td>3440×1440（34英寸）</td><td>165Hz</td><td>三角 RGB / 半镜面</td><td>21:9 沉浸带鱼屏</td></tr><tr><td><a href=\"/zh/product/alienware-aw2723df-review\">Alienware AW2723DF</a></td><td>Fast IPS</td><td>2560×1440（27英寸）</td><td>280Hz (OC)</td><td>标准 RGB / 雾面</td><td>零烧屏焦虑 + 高亮桌面</td></tr><tr><td><a href=\"/en/product/gigabyte-m27q-x-review\">Gigabyte M27Q X</a></td><td>SS IPS</td><td>2560×1440（27英寸）</td><td>240Hz</td><td>标准 RGB / 雾面</td><td>内置 KVM 切换 + 锐利文字</td></tr></tbody></table><h2>选型建议</h2><p>以暗室游戏为主，优先考虑 LG 27GS95QE-B 或 Samsung OLED G6，并配合阅读 <a href=\"/zh/article/oled-gaming-monitor-setup-burn-in-prevention-guide-2026\">OLED 防烧屏与 HDR 设置指南</a>；白天大量看文档和写代码，建议选择标准 RGB 排列的 Fast IPS。</p>"}')
)
WHERE collection_id = 'col-articles-f7a0326f'
  AND slug = 'gaming-monitor-specs-comparison-matrix-2026'
  AND json_valid(data) = 1;

UPDATE content
SET data = json_set(
  data,
  '$.translations.zh',
  json('{"title":"2026 磁轴与机械游戏键盘规格矩阵：Hall Effect、模拟光轴与传统机械对比","excerpt":"横向对比 Wooting 80HE、Razer Huntsman V3 Pro、Apex Pro Gen 3、DrunkDeer A75 与 Keychron Q1 Ultra 8K 的配列、轴体与驱动生态。","content":"<h2>先分清三种轴体路线，再对比配列与软件</h2><p>2026 年的游戏键盘主要分为 <strong>Hall Effect 磁轴</strong>、<strong>模拟光轴</strong> 与 <strong>传统机械轴</strong>。不要把所有“8K 回报率”产品都当成支持 Rapid Trigger 的磁轴键盘。</p><h2>2026 主流游戏键盘规格对比表</h2><table><thead><tr><th>型号</th><th>配列</th><th>轴体技术</th><th>Rapid Trigger</th><th>连接方式与驱动</th></tr></thead><tbody><tr><td><a href=\"/zh/product/wooting-80he-review\">Wooting 80HE</a></td><td>80% 紧凑 TKL</td><td>Hall Effect（Lekker V2）</td><td>支持（0.1–4.0mm）</td><td>USB-C 有线 · 网页 Wootility</td></tr><tr><td><a href=\"/en/product/wooting-60he-review\">Wooting 60HE</a></td><td>60%（61 键）</td><td>Hall Effect（Lekker）</td><td>支持</td><td>USB-C 有线 · 网页 Wootility</td></tr><tr><td><a href=\"/en/product/razer-huntsman-v3-pro-review\">Razer Huntsman V3 Pro</a></td><td>60% / TKL / 全尺寸</td><td>第二代模拟光轴</td><td>支持（0.1–4.0mm）</td><td>USB-C 有线 · Synapse + 板载快调</td></tr><tr><td><a href=\"/en/product/steelseries-apex-pro-tkl-gen-3-review\">SteelSeries Apex Pro TKL Gen 3</a></td><td>TKL（80%）</td><td>Hall Effect（OmniPoint 3.0）</td><td>支持</td><td>USB-C 有线 · SteelSeries GG</td></tr><tr><td><a href=\"/en/product/drunkdeer-a75-review\">DrunkDeer A75</a></td><td>75%</td><td>Hall Effect 磁轴</td><td>支持</td><td>USB-C 有线 · 网页端驱动</td></tr><tr><td><a href=\"/en/product/keychron-q1-ultra-8k-review\">Keychron Q1 Ultra 8K</a></td><td>75% + 旋钮</td><td>传统机械轴（Banana）</td><td>不支持</td><td>三模 2.4GHz/蓝牙/有线 · ZMK Launcher</td></tr><tr><td><a href=\"/en/product/royal-kludge-rk61-wired-review\">RK61（有线版）</a></td><td>60%（61 键）</td><td>红轴热插拔机械轴</td><td>不支持</td><td>纯有线 USB · QMK/VIA（以所选批次为准）</td></tr></tbody></table><h2>延伸设置</h2><p>买好磁轴或模拟光轴后，可按 <a href=\"/zh/article/rapid-trigger-settings-and-actuation-guide-2026\">Rapid Trigger 触发行程设置指南</a> 区分游戏配置与日常打字配置。</p>"}')
)
WHERE collection_id = 'col-articles-f7a0326f'
  AND slug = 'rapid-trigger-keyboard-specs-matrix-2026'
  AND json_valid(data) = 1;

-- 6. Enrich historical Black Friday checklists with Quick Picks & Year-End Recent Updates (preserving canonical URLs & compliance)
UPDATE content
SET data = json_set(
  data,
  '$.comparisonTable',
  json('[{"product":"prod-logitech-g-pro-x-superlight-2","rank":1,"badge":"best-overall"},{"product":"prod-razer-viper-v3-pro","rank":2,"badge":"best-premium"},{"product":"prod-pulsar-x2v2-mini","rank":3,"badge":"best-value"},{"product":"prod-logitech-g305","rank":4,"badge":"best-budget"}]'),
  '$.recentUpdates',
  json('[{"date":"2026-12-03","note":"Year-end evergreen update: check exact model variants and consult the 2026 Gaming Mouse Spec Matrix before ordering."}]')
)
WHERE collection_id = 'col-articles-f7a0326f'
  AND slug = 'best-black-friday-gaming-mice-deals-2026'
  AND json_valid(data) = 1;

UPDATE content
SET data = json_set(
  data,
  '$.comparisonTable',
  json('[{"product":"prod-hyperx-cloud-iii-wireless","rank":1,"badge":"best-overall"},{"product":"prod-steelseries-arctis-nova-7-wireless","rank":2,"badge":"best-value"},{"product":"prod-razer-blackshark-v2-pro-2023","rank":3,"badge":"best-premium"}]'),
  '$.recentUpdates',
  json('[{"date":"2026-12-03","note":"Year-end evergreen update: verify 2023 USB-C revisions and compare options in the 2026 Headset Spec Matrix."}]')
)
WHERE collection_id = 'col-articles-f7a0326f'
  AND slug = 'best-black-friday-gaming-headset-deals-2026'
  AND json_valid(data) = 1;

UPDATE content
SET data = json_set(
  data,
  '$.comparisonTable',
  json('[{"product":"prod-lg-27gs95qe-b","rank":1,"badge":"best-overall"},{"product":"prod-asus-pg27aqdm","rank":2,"badge":"runner-up"},{"product":"prod-dell-alienware-aw2723df","rank":3,"badge":"best-value"}]'),
  '$.recentUpdates',
  json('[{"date":"2026-12-03","note":"Year-end evergreen update: check current merchant warranty terms and see our 2026 OLED Setup & Burn-In Guide."}]')
)
WHERE collection_id = 'col-articles-f7a0326f'
  AND slug = 'best-black-friday-oled-gaming-monitor-deals-2026'
  AND json_valid(data) = 1;

UPDATE content
SET data = json_set(
  data,
  '$.comparisonTable',
  json('[{"product":"prod-wooting-80he","rank":1,"badge":"best-overall"},{"product":"prod-razer-huntsman-v3-pro","rank":2,"badge":"best-premium"},{"product":"prod-drunkdeer-a75","rank":3,"badge":"best-value"}]'),
  '$.recentUpdates',
  json('[{"date":"2026-12-03","note":"Year-end evergreen update: distinguish Hall Effect vs analog optical switches and verify assembled vs barebones SKUs."}]')
)
WHERE collection_id = 'col-articles-f7a0326f'
  AND slug = 'black-friday-rapid-trigger-keyboard-deals-2026'
  AND json_valid(data) = 1;

UPDATE content
SET data = json_set(
  data,
  '$.comparisonTable',
  json('[{"product":"prod-secretlab-titan-evo","rank":1,"badge":"best-overall"},{"product":"prod-secretlab-magnus-pro-xl","rank":2,"badge":"best-premium"}]'),
  '$.recentUpdates',
  json('[{"date":"2026-12-03","note":"Year-end evergreen update: linked our 2026 Ergonomic Chair & Desk Setup Guide for posture and cable-slack checks."}]')
)
WHERE collection_id = 'col-articles-f7a0326f'
  AND slug = 'secretlab-black-friday-buying-guide-2026'
  AND json_valid(data) = 1;

UPDATE content
SET data = json_set(
  data,
  '$.recentUpdates',
  json('[{"date":"2026-12-03","note":"Year-end reminder: verify exact revision suffixes, seller identity, and return windows across any seasonal promotion."}]')
)
WHERE collection_id = 'col-articles-f7a0326f'
  AND slug IN ('7-black-friday-gaming-gear-traps-2026', 'black-friday-vs-cyber-monday-gaming-gear-2026')
  AND json_valid(data) = 1;
