import type { Locale } from '../i18n'
import { escapeHtml } from '../utils/html'

export interface ToolFaqItem {
  question: string
  answer: string
}

export interface ToolDefinition {
  slug: string
  icon: string
  badge: string
  name: string
  shortTitle: string
  seoTitle: string
  description: string
  keywords: string
  summary: string
  guideHref: string
  guideLabel: string
  relatedLinks: Array<{ href: string; label: string }>
  howToUse: string[]
  faq: ToolFaqItem[]
}

export const TOOLS_CATALOG: ToolDefinition[] = [
  {
    slug: 'rapid-trigger-calculator',
    icon: '⌨️',
    badge: 'Interactive Configurator',
    name: 'Rapid Trigger & Actuation Settings Configurator',
    shortTitle: 'Rapid Trigger Tool',
    seoTitle: 'Rapid Trigger & Actuation Settings Configurator (2026)',
    description: 'Generate practical starting actuation, rapid trigger press/release, and Continuous RT settings for Valorant, CS2, Geometry Dash, Apex, and everyday typing across Wooting, Razer, SteelSeries, and budget HE keyboards.',
    keywords: 'rapid trigger settings calculator, best rapid trigger settings valorant, cs2 rapid trigger settings, geometry dash rapid trigger, atk rs6 rapid trigger, aula rapid trigger',
    summary: 'Dial in practical WASD actuation and rapid trigger sensitivity baselines by game, keyboard driver family, and resting finger weight—with Chinese driver term mapping and CS2 SOCD warnings.',
    guideHref: '/en/article/rapid-trigger-settings-and-actuation-guide-2026',
    guideLabel: 'Read the full Rapid Trigger & Actuation Guide',
    relatedLinks: [
      { href: '/en/article/rapid-trigger-settings-and-actuation-guide-2026', label: 'Rapid Trigger Settings Guide (EN)' },
      { href: '/zh/article/rapid-trigger-settings-and-actuation-guide-2026', label: 'Rapid Trigger 快速触发指南 (中文)' },
      { href: '/en/article/wooting-80he-vs-razer-huntsman-v3-pro', label: 'Wooting 80HE vs Huntsman V3 Pro TKL' },
      { href: '/en/article/wooting-60he-v2-vs-razer-huntsman-v3-pro-mini', label: 'Wooting 60HE V2 vs Huntsman V3 Pro Mini' },
      { href: '/en/article/rapid-trigger-keyboard-specs-matrix-2026', label: '2026 Rapid Trigger Keyboard Matrix' }
    ],
    howToUse: [
      'Pick your primary game mode first, then match your keyboard driver family so the terminology lines up with the menu labels you actually see.',
      'Start with the suggested baseline on movement or primary rhythm keys only—keep everyday chat and typing keys on a deeper 1.6–2.0 mm profile.',
      'If you notice accidental movement while resting your fingers, raise actuation by +0.1 to +0.2 mm before changing Rapid Trigger release sensitivity.',
      'Remember these values are practical starting baselines, not lab latency measurements or verified official pro player configs.'
    ],
    faq: [
      {
        question: 'Should I set Rapid Trigger to 0.1 mm on every key?',
        answer: 'Usually no. Setting 0.1 mm actuation and reset across the entire keyboard often triggers unintended micro-strafes from resting finger weight and introduces typos while chatting. Use a dedicated gaming profile starting around 0.4–0.6 mm actuation with 0.2–0.3 mm rapid trigger on movement keys, and keep a separate typing profile around 1.6–2.0 mm.'
      },
      {
        question: 'What Rapid Trigger settings work best as a starting point for Geometry Dash or rhythm games?',
        answer: 'For rhythm and timing games like Geometry Dash, players usually prefer a slightly deeper initial actuation (0.6–1.0 mm) combined with a snappy release reset (0.15–0.25 mm) on the jump key only. Leaving Continuous Rapid Trigger enabled on a single tap key avoids accidental double inputs when lifting midway.'
      },
      {
        question: 'Why does CS2 warn against Snap Tap / SOCD features?',
        answer: 'Valve prohibits hardware- or firmware-assisted opposing-movement automation (such as Snap Tap, SOCD null binds, or Rappy Snappy) on official Counter-Strike 2 servers and may kick players from matches. Standard Rapid Trigger (dynamic actuation/reset per individual key) remains separate—disable SOCD/Snap Tap before queueing CS2.'
      },
      {
        question: 'How do Chinese driver terms map to Wootility or Razer Synapse?',
        answer: 'In budget Hall Effect web drivers (such as ATK, AULA, and DrunkDeer), "快速触发 (RT)" means Rapid Trigger, "连续快速触发" means Continuous Rapid Trigger, "触发行程 / 触发点" means Actuation Point, and "全区群组设置" means per-zone/global group settings.'
      }
    ]
  },
  {
    slug: 'mouse-fit-finder',
    icon: '🖱️',
    badge: 'Interactive Matcher',
    name: 'Mouse Hand-Size & Grip Fit Finder',
    shortTitle: 'Mouse Fit Finder',
    seoTitle: 'Gaming Mouse Hand-Size & Grip Fit Finder (2026)',
    description: 'Match your hand length, grip style (claw, fingertip, palm), and priority to real gaming mice with nominal published dimensions, weight trade-offs, and direct side-by-side comparison links.',
    keywords: 'gaming mouse hand size finder, small hand gaming mouse finder, claw grip mouse finder, fingertip mouse 2026, small mmo mouse',
    summary: 'Narrow down the right shell length, waist taper, and weight class from your hand measurement and grip style—then jump straight into a side-by-side comparison.',
    guideHref: '/en/article/best-gaming-mouse-for-small-hands-2026',
    guideLabel: 'Read the Small Hands Gaming Mouse Guide',
    relatedLinks: [
      { href: '/en/article/best-gaming-mouse-for-small-hands-2026', label: 'Best Gaming Mouse for Small Hands (2026)' },
      { href: '/en/article/best-compact-and-kid-friendly-gaming-mouse-2026', label: 'Compact & Kid-Friendly Mouse Guide' },
      { href: '/en/article/best-gaming-mouse-under-200-2026', label: 'Best Gaming Mouse Under $200 (2026)' },
      { href: '/en/article/mouse-grip-dpi-and-polling-rate-guide-2026', label: 'Mouse Grip, Hand Sizing & DPI Guide' },
      { href: '/en/article/gaming-mouse-specs-comparison-matrix-2026', label: '2026 Gaming Mouse Spec Matrix' }
    ],
    howToUse: [
      'Measure from the base crease of your wrist to the tip of your middle finger with your hand flat against a ruler.',
      'Select how you actually hold the mouse during intense play—many players curl their fingers into a relaxed claw even if they think they use palm grip.',
      'Use the generated Compare link to check specs side by side before choosing a shell; published dimensions and weights are nominal manufacturer specs, not guaranteed comfort.'
    ],
    faq: [
      {
        question: 'What hand length counts as small hands for gaming mice?',
        answer: 'In peripheral ergonomics, hands under 17 cm (6.7 inches) from wrist crease to middle fingertip generally benefit from compact shells around 115–119 mm long with a narrow waist under 58 mm. Hands under 16 cm often feel strained on full-sized 125 mm+ flagship shells.'
      },
      {
        question: 'Are there truly small lightweight MMO gaming mice?',
        answer: 'True ultralight small-hand MMO mice with 12-button side grids are rare. Most multi-button productivity/MMO shells like the Logitech G502 X LIGHTSPEED are longer and heavier (around 102 g nominal). If your priority is low weight and small-hand aim, pair a compact FPS mouse with keyboard modifier binds instead.'
      },
      {
        question: 'Is this tool using live measurements or hands-on fit scoring?',
        answer: 'No. This matcher uses nominal published manufacturer dimensions, listed weights, and shell shape geometry (low hump vs rear hump vs ergonomic right-hand). Individual finger ratio and palm width vary, so treat every match as a starting shortlist and verify seller return policies.'
      }
    ]
  },
  {
    slug: 'oled-setup-checklist',
    icon: '🖥️',
    badge: 'Persistent Checklist',
    name: 'OLED Monitor Day-1 Setup & Burn-In Checklist',
    shortTitle: 'OLED Checklist',
    seoTitle: 'OLED Gaming Monitor Day-1 Setup & Burn-In Checklist (2026)',
    description: 'Interactive Day-1 setup checklist for WOLED and QD-OLED gaming monitors: Windows HDR Calibration, ClearType text tuning, taskbar auto-hide, HDMI 2.1 console downsampling, and standby pixel refresh.',
    keywords: 'oled gaming monitor setup checklist, oled burn in prevention settings, lg 27gs95qe setup, qd oled windows hdr calibration',
    summary: 'Walk through essential Day-1 Windows, console, and OSD steps tailored to WOLED vs QD-OLED panels—your progress saves locally in your browser.',
    guideHref: '/en/article/oled-gaming-monitor-setup-burn-in-prevention-guide-2026',
    guideLabel: 'Read the full OLED Setup & Burn-In Guide',
    relatedLinks: [
      { href: '/en/article/oled-gaming-monitor-setup-burn-in-prevention-guide-2026', label: 'OLED Setup & Burn-In Prevention Guide' },
      { href: '/en/article/asus-pg27aqdm-vs-lg-27gs95qe-b', label: 'ASUS PG27AQDM vs LG 27GS95QE-B' },
      { href: '/en/article/gaming-monitor-specs-comparison-matrix-2026', label: '2026 Gaming Monitor Spec Matrix' },
      { href: '/en/product/lg-ultragear-27gs95qe-b-review', label: 'LG UltraGear 27GS95QE-B Assessment' },
      { href: '/en/product/alienware-aw3423dwf-review', label: 'Alienware AW3423DWF Assessment' }
    ],
    howToUse: [
      'Choose your panel technology (WOLED or QD-OLED) because subpixel layout and ambient room-light behavior differ between the two.',
      'Check off each step as you configure Windows, your console, and your monitor OSD. Progress is saved locally via localStorage and never leaves your browser.',
      'Verify exact warranty and burn-in terms in writing for your exact model revision and region.'
    ],
    faq: [
      {
        question: 'Can a 1440p OLED like the LG 27GS95QE-B handle 4K console signals?',
        answer: 'Yes, via HDMI 2.1 downsampling on supported console modes—it can accept a 4K signal and scale it to its native 2560×1440 panel. It is not a native 4K display, so for crisp text and native 4K resolution you need a 4K-native panel instead.'
      },
      {
        question: 'Should I run manual full pixel refresh every day?',
        answer: 'No. Let the monitor run its automatic short standby compensation cycles when turned off or sleeping. Running deep manual panel-refresh routines unnecessarily accelerates organic pixel wear; only use them if the OSD recommends it or you notice visible temporary retention.'
      },
      {
        question: 'Why does text look slightly fringed on OLED monitors?',
        answer: 'WOLED (RWBG subpixels) and QD-OLED (triangular RGB subpixels) differ from standard RGB LCD stripes expected by default Windows ClearType. Re-running ClearType or adjusting display scaling helps reduce visible color fringing on desktop text.'
      }
    ]
  },
  {
    slug: 'budget-setup-builder',
    icon: '💰',
    badge: 'Planning Allocator',
    name: '$200 PC Peripheral Budget Allocator',
    shortTitle: 'Under $200 Builder',
    seoTitle: 'PC Gaming Peripheral Budget Allocator: $150, $200 & $300 Plans',
    description: 'Plan how to split a $150, $200, or $300 PC gaming peripheral budget across mouse, keyboard, audio, and mousepad—or reallocate funds when you already own a headset or keyboard.',
    keywords: 'gaming peripherals under 200 calculator, 200 gaming setup budget planner, budget pc gaming peripherals 2026, best gaming mouse under 200',
    summary: 'Turn a hard spending cap into a balanced component allocation plan—strictly planning caps, never fake live prices—so you skip cheap 4-in-1 combos.',
    guideHref: '/en/article/best-gaming-setup-under-200',
    guideLabel: 'Read the Full Under-$200 Setup Blueprint',
    relatedLinks: [
      { href: '/en/article/best-gaming-setup-under-200', label: 'Best PC Gaming Peripherals Under $200' },
      { href: '/en/article/best-gaming-mouse-under-200-2026', label: 'Best Gaming Mouse Under $200 (Single Pick)' },
      { href: '/en/article/best-wireless-gaming-headsets-2026', label: 'Best Wireless Gaming Headsets (2026)' },
      { href: '/en/article/gaming-mousepad-surface-and-control-guide-2026', label: 'Mousepad Surface & Control Guide' },
      { href: '/en/product/logitech-g305-lightspeed-review', label: 'Logitech G305 Lightspeed Assessment' }
    ],
    howToUse: [
      'Select your total delivered spending cap ($150, $200, or $300) and check off any gear you already own so the allocator shifts budget toward your highest-impact upgrade.',
      'Remember every dollar figure shown is a planning cap—verify current seller prices, shipping, taxes, and return policies before ordering.',
      'Keep a small buffer for taxes, shipping, or replacement skates instead of maxing out every slot to the exact dollar.'
    ],
    faq: [
      {
        question: 'Are the dollar amounts in this tool live retail prices?',
        answer: 'No. Every figure is an editorial planning cap meant to help you divide a total budget across peripherals without overspending in one category. Merchant prices, promotions, taxes, and stock fluctuate constantly—check the retailer directly before ordering.'
      },
      {
        question: 'Should I spend $200 on one flagship mouse or four starter peripherals?',
        answer: 'If you already own a working keyboard, headset, and large cloth mousepad, investing up to $200 into a single fitted flagship wireless mouse delivers a noticeable aiming and comfort upgrade. If you are starting from scratch, split the $200 cap across separate entry-level components instead of buying a 4-in-1 membrane bundle.'
      },
      {
        question: 'Why should I avoid 4-in-1 budget gaming combo bundles?',
        answer: 'Bundled combos typically cut costs on the mouse sensor (causing spin-outs on fast swipes), use mushy non-repairable membrane switches, and include thin un-stitched pads and noisy headset microphones. Buying individual entry-level parts lets you upgrade one slot at a time.'
      }
    ]
  }
]

export function getToolBySlug(slug: string): ToolDefinition | undefined {
  return TOOLS_CATALOG.find(tool => tool.slug === slug)
}

export function renderRapidTriggerWidget(locale: Locale = 'en', mode: 'page' | 'embed' = 'page'): string {
  const isZh = locale === 'zh'
  const idPrefix = `rt-${mode}-${locale}`
  const heading = isZh
    ? '交互工具：Rapid Trigger 与触发行程配置器'
    : 'Rapid Trigger & Actuation Settings Configurator'
  const sub = isZh
    ? '选择游戏类型、键盘驱动体系与手指习惯，生成实用起点参数与中文驱动术语对照（非实验室测速数据）。'
    : 'Choose your game, keyboard driver ecosystem, and resting finger weight for a practical starting profile with driver term mapping.'
  const pageLink = mode === 'embed'
    ? `<a href="/en/tools/rapid-trigger-calculator" class="text-xs font-semibold text-purple-600 dark:text-purple-400 hover:text-purple-300 shrink-0">${isZh ? '打开独立工具页 →' : 'Open full tool →'}</a>`
    : ''

  return `
    <section id="interactive-tool" class="scroll-mt-24 bg-white dark:bg-gray-800 border border-purple-500/30 rounded-2xl p-6 mb-8" data-tool-widget="rapid-trigger">
      <div class="flex flex-wrap items-start justify-between gap-3 mb-5">
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full text-xs font-bold bg-purple-500/15 text-purple-600 dark:text-purple-300 mb-2">${isZh ? '⌨️ 交互配置工具' : '⌨️ Interactive Configurator'}</span>
          <h2 class="text-xl font-bold">${escapeHtml(heading)}</h2>
          <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">${escapeHtml(sub)}</p>
        </div>
        ${pageLink}
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
        <div>
          <label for="${idPrefix}-game" class="block text-xs font-bold uppercase text-gray-500 dark:text-gray-400 mb-2">${isZh ? '主要游戏 / 场景' : 'Primary Game / Mode'}</label>
          <select id="${idPrefix}-game" class="w-full px-3 py-2.5 rounded-lg bg-gray-100 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 text-sm text-gray-900 dark:text-white focus:outline-none focus:border-purple-500">
            <option value="valorant">Valorant (${isZh ? '无畏契约' : 'Tactical FPS'})</option>
            <option value="cs2">Counter-Strike 2 (CS2)</option>
            <option value="gd">Geometry Dash / ${isZh ? '音游节奏' : 'Rhythm'}</option>
            <option value="apex">Apex Legends / Fortnite</option>
            <option value="typing">${isZh ? '日常打字 / 办公' : 'Everyday Typing'}</option>
          </select>
        </div>
        <div>
          <label for="${idPrefix}-kb" class="block text-xs font-bold uppercase text-gray-500 dark:text-gray-400 mb-2">${isZh ? '键盘与驱动体系' : 'Keyboard Family'}</label>
          <select id="${idPrefix}-kb" class="w-full px-3 py-2.5 rounded-lg bg-gray-100 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 text-sm text-gray-900 dark:text-white focus:outline-none focus:border-purple-500">
            <option value="wooting">Wooting 60HE / 80HE (Wootility)</option>
            <option value="razer">Razer Huntsman V3 Pro (Synapse / Dial)</option>
            <option value="steelseries">SteelSeries Apex Pro Gen 3 (GG)</option>
            <option value="budget">${isZh ? '国产磁轴 (ATK RS6 / 狼蛛 AULA / DrunkDeer)' : 'Budget HE (ATK / AULA / DrunkDeer)'}</option>
          </select>
        </div>
        <div>
          <label for="${idPrefix}-weight" class="block text-xs font-bold uppercase text-gray-500 dark:text-gray-400 mb-2">${isZh ? '手指搭键习惯' : 'Finger Weight Habit'}</label>
          <select id="${idPrefix}-weight" class="w-full px-3 py-2.5 rounded-lg bg-gray-100 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 text-sm text-gray-900 dark:text-white focus:outline-none focus:border-purple-500">
            <option value="balanced" selected>${isZh ? '均衡（推荐起点）' : 'Balanced (Recommended)'}</option>
            <option value="light">${isZh ? '轻柔 / 激进低行程' : 'Light / Aggressive'}</option>
            <option value="heavy">${isZh ? '手指易压键 / 防误触' : 'Heavy Resting Fingers'}</option>
          </select>
        </div>
      </div>

      <div class="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
        <div class="bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl p-4">
          <div class="text-xs text-gray-500 dark:text-gray-400 mb-1">${isZh ? '触发行程 (Actuation)' : 'WASD Actuation'}</div>
          <div id="${idPrefix}-act" class="text-2xl font-extrabold text-purple-600 dark:text-purple-400">0.5 mm</div>
        </div>
        <div class="bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl p-4">
          <div class="text-xs text-gray-500 dark:text-gray-400 mb-1">${isZh ? '按下触发 (RT Press)' : 'RT Press'}</div>
          <div id="${idPrefix}-press" class="text-2xl font-extrabold text-purple-600 dark:text-purple-400">0.2 mm</div>
        </div>
        <div class="bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl p-4">
          <div class="text-xs text-gray-500 dark:text-gray-400 mb-1">${isZh ? '抬起重置 (RT Release)' : 'RT Release'}</div>
          <div id="${idPrefix}-rel" class="text-2xl font-extrabold text-purple-600 dark:text-purple-400">0.2 mm</div>
        </div>
        <div class="bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl p-4">
          <div class="text-xs text-gray-500 dark:text-gray-400 mb-1">${isZh ? '连续快速触发' : 'Continuous RT'}</div>
          <div id="${idPrefix}-cont" class="text-2xl font-extrabold text-green-600 dark:text-green-400">ON</div>
        </div>
      </div>

      <div id="${idPrefix}-warning" class="hidden mb-4 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-sm text-red-600 dark:text-red-400"></div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div class="bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl p-4">
          <div class="text-xs font-bold uppercase text-purple-600 dark:text-purple-400 mb-2">${isZh ? '驱动选项对照说明' : 'Driver Terminology Mapping'}</div>
          <p id="${idPrefix}-terms" class="text-sm text-gray-600 dark:text-gray-300 leading-relaxed"></p>
        </div>
        <div class="bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl p-4">
          <div class="text-xs font-bold uppercase text-purple-600 dark:text-purple-400 mb-2">${isZh ? '日常打字双配置建议' : 'Separate Typing Profile Advice'}</div>
          <p id="${idPrefix}-typing" class="text-sm text-gray-600 dark:text-gray-300 leading-relaxed"></p>
        </div>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
        <p class="text-xs text-gray-500 dark:text-gray-400">${isZh ? '声明：以上为实用调试起点建议，并非实验室延迟测速或职业选手官方认证参数。' : 'Note: Practical starting baselines only—not lab latency measurements or official pro configs.'}</p>
        <button type="button" id="${idPrefix}-copy" class="px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold cursor-pointer transition">${isZh ? '复制参数预设' : 'Copy Preset'}</button>
      </div>

      <script>
        (function() {
          var isZh = ${isZh ? 'true' : 'false'};
          var p = '${idPrefix}';
          var gameEl = document.getElementById(p + '-game');
          var kbEl = document.getElementById(p + '-kb');
          var weightEl = document.getElementById(p + '-weight');
          var actEl = document.getElementById(p + '-act');
          var pressEl = document.getElementById(p + '-press');
          var relEl = document.getElementById(p + '-rel');
          var contEl = document.getElementById(p + '-cont');
          var warnEl = document.getElementById(p + '-warning');
          var termsEl = document.getElementById(p + '-terms');
          var typingEl = document.getElementById(p + '-typing');
          var copyBtn = document.getElementById(p + '-copy');

          var bases = {
            valorant: { act: 0.5, press: 0.2, rel: 0.2, cont: true },
            cs2: { act: 0.5, press: 0.25, rel: 0.25, cont: true },
            gd: { act: 0.8, press: 0.3, rel: 0.15, cont: false },
            apex: { act: 0.6, press: 0.25, rel: 0.25, cont: true },
            typing: { act: 1.8, press: 0.0, rel: 0.0, cont: false }
          };
          var offsets = {
            light: { act: -0.2, rt: -0.05 },
            balanced: { act: 0, rt: 0 },
            heavy: { act: 0.3, rt: 0.1 }
          };
          var termMap = {
            wooting: isZh
              ? 'Wootility 网页端：Actuation Point = 触发行程；Rapid Trigger = 快速触发；Continuous Rapid Trigger = 连续快速触发。改完直接写入板载内存，无需常驻后台。'
              : 'Wootility (WebHID): Actuation Point, Rapid Trigger (Press/Release sensitivity), and Continuous Rapid Trigger. Chinese equivalents: 触发行程 / 快速触发 / 连续快速触发.',
            razer: isZh
              ? 'Razer Synapse / 机身旋钮：可在右上角旋钮免驱微调触发点；在软件中对应 Rapid Trigger (快速触发) 与 Sensitivity (灵敏度)。记得在 CS2 中关闭 Snap Tap。'
              : 'Razer Synapse / Onboard Dial: Adjust Actuation quickly with the hardware dial; map Press/Release sensitivity inside Synapse. Disable Snap Tap before playing CS2.',
            steelseries: isZh
              ? 'SteelSeries GG (OmniPoint 3.0)：Actuation = 触发行程；Rapid Trigger = 快速触发；Protection Mode 可降低误触邻键。'
              : 'SteelSeries GG (OmniPoint 3.0): Per-key Actuation Point + Rapid Trigger toggle + Protection Mode to cut accidental neighbor taps.',
            budget: isZh
              ? 'ATK / AULA / DrunkDeer 等驱动常见词：全区群组设置 = 全局分组触发；快速触发 (RT) = Rapid Trigger；连续快速触发 = Continuous RT；死区 (Deadzone) 建议留 0.1–0.2mm 防抖动。'
              : 'Budget HE drivers (ATK RS6 / AULA / DrunkDeer): "全区群组设置" = per-zone group settings; "快速触发" = Rapid Trigger; "连续快速触发" = Continuous RT. Keep a 0.1–0.2 mm bottom/top deadzone if jitter appears.'
          };

          function clamp(v, min, max) {
            return Math.round(Math.min(max, Math.max(min, v)) * 100) / 100;
          }

          var currentSummary = '';
          function update() {
            var g = gameEl.value;
            var kb = kbEl.value;
            var w = weightEl.value;
            var b = bases[g] || bases.valorant;
            var o = offsets[w] || offsets.balanced;
            var act = g === 'typing' ? clamp(b.act + (w === 'heavy' ? 0.2 : 0), 1.4, 2.4) : clamp(b.act + o.act, 0.2, 1.5);
            var press = b.press > 0 ? clamp(b.press + o.rt, 0.1, 0.6) : 0;
            var rel = b.rel > 0 ? clamp(b.rel + o.rt, 0.1, 0.6) : 0;
            var rtOn = g !== 'typing';
            var contOn = rtOn && b.cont;

            actEl.textContent = act.toFixed(2).replace(/\\.00$/, '.0') + ' mm';
            pressEl.textContent = rtOn ? (press.toFixed(2).replace(/\\.00$/, '.0') + ' mm') : (isZh ? '关闭' : 'OFF');
            relEl.textContent = rtOn ? (rel.toFixed(2).replace(/\\.00$/, '.0') + ' mm') : (isZh ? '关闭' : 'OFF');
            contEl.textContent = contOn ? (isZh ? '开启' : 'ON') : (isZh ? '关闭' : 'OFF');
            contEl.className = 'text-2xl font-extrabold ' + (contOn ? 'text-green-600 dark:text-green-400' : 'text-gray-500 dark:text-gray-400');

            if (g === 'cs2') {
              warnEl.classList.remove('hidden');
              warnEl.textContent = isZh
                ? '⚠️ CS2 官方防作弊警告：Valve 禁止在官方匹配中使用 Snap Tap / SOCD / Rappy Snappy 等反向移动辅助功能，可能导致被踢出对局。普通单键 Rapid Trigger 与 SOCD 不同，开玩前请务必关闭 Snap Tap。'
                : '⚠️ CS2 Valve SOCD Warning: Disable Snap Tap, SOCD null binds, and Rappy Snappy before joining official CS2 servers—Valve may kick players for opposing-movement automation. Standard per-key Rapid Trigger is separate.';
            } else {
              warnEl.classList.add('hidden');
            }

            termsEl.textContent = termMap[kb] || termMap.wooting;
            if (g === 'typing') {
              typingEl.textContent = isZh
                ? '当前已为日常打字配置：关闭 Rapid Trigger，保持 1.6–2.0 mm 触发行程，避免手指轻搭时连击或误触空格。'
                : 'You are viewing the everyday typing profile: keep Rapid Trigger OFF with 1.6–2.0 mm actuation to prevent accidental repeats and spacebar typos.';
            } else if (g === 'gd') {
              typingEl.textContent = isZh
                ? '音游/节奏建议仅对跳跃/主操作键单独启用快速触发，并关闭连续快速触发；其余聊天键保持 1.8 mm 普通触发。'
                : 'For Geometry Dash / rhythm play, apply RT only to your main jump/tap key with Continuous RT OFF, and keep all other keys at 1.8 mm.';
            } else {
              typingEl.textContent = isZh
                ? '仅对 WASD 及常用技能键启用快速触发；建议另外保存一个 1.8 mm（关闭 RT）的打字配置，聊完或写代码时一键切换。'
                : 'Apply Rapid Trigger only to WASD/movement & key abilities. Save a second 1.8 mm profile (RT OFF) for chat, coding, and everyday typing.';
            }

            currentSummary = 'GearLabGaming Rapid Trigger Baseline (' + g.toUpperCase() + ' / ' + kb + ' / ' + w + '): Actuation ' + actEl.textContent + ', RT Press ' + pressEl.textContent + ', RT Release ' + relEl.textContent + ', Continuous RT ' + contEl.textContent + (g === 'cs2' ? ' [Disable Snap Tap/SOCD in CS2]' : '');
          }

          gameEl.addEventListener('change', update);
          kbEl.addEventListener('change', update);
          weightEl.addEventListener('change', update);
          copyBtn.addEventListener('click', function() {
            if (navigator.clipboard && navigator.clipboard.writeText) {
              navigator.clipboard.writeText(currentSummary).then(function() {
                var old = copyBtn.textContent;
                copyBtn.textContent = isZh ? '已复制 ✓' : 'Copied ✓';
                setTimeout(function() { copyBtn.textContent = old; }, 1600);
              }).catch(function() {});
            }
          });
          update();
        })();
      </script>
    </section>
  `
}

export function renderMouseFitWidget(locale: Locale = 'en', mode: 'page' | 'embed' = 'page'): string {
  const idPrefix = `mf-${mode}-${locale}`
  const pageLink = mode === 'embed'
    ? `<a href="/en/tools/mouse-fit-finder" class="text-xs font-semibold text-purple-600 dark:text-purple-400 hover:text-purple-300 shrink-0">Open full tool →</a>`
    : ''

  return `
    <section id="interactive-tool" class="scroll-mt-24 bg-white dark:bg-gray-800 border border-purple-500/30 rounded-2xl p-6 mb-8" data-tool-widget="mouse-fit">
      <div class="flex flex-wrap items-start justify-between gap-3 mb-5">
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full text-xs font-bold bg-purple-500/15 text-purple-600 dark:text-purple-300 mb-2">🖱️ Interactive Matcher</span>
          <h2 class="text-xl font-bold">Mouse Hand-Size &amp; Grip Fit Finder</h2>
          <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">Match hand length, grip style, and priority to real gaming mice using nominal published dimensions and weights.</p>
        </div>
        ${pageLink}
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
        <div>
          <label for="${idPrefix}-hand" class="block text-xs font-bold uppercase text-gray-500 dark:text-gray-400 mb-2">Hand Length</label>
          <select id="${idPrefix}-hand" class="w-full px-3 py-2.5 rounded-lg bg-gray-100 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 text-sm text-gray-900 dark:text-white focus:outline-none focus:border-purple-500">
            <option value="xs">Under 16 cm (&lt; 6.3&quot;)</option>
            <option value="s" selected>16–17 cm (6.3–6.7&quot;)</option>
            <option value="m">17–19 cm (6.7–7.5&quot;)</option>
            <option value="l">Over 19 cm (&gt; 7.5&quot;)</option>
          </select>
        </div>
        <div>
          <label for="${idPrefix}-grip" class="block text-xs font-bold uppercase text-gray-500 dark:text-gray-400 mb-2">Primary Grip Style</label>
          <select id="${idPrefix}-grip" class="w-full px-3 py-2.5 rounded-lg bg-gray-100 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 text-sm text-gray-900 dark:text-white focus:outline-none focus:border-purple-500">
            <option value="claw-agg" selected>Aggressive Claw</option>
            <option value="claw-rel">Relaxed Claw</option>
            <option value="fingertip">Fingertip</option>
            <option value="palm">Palm</option>
          </select>
        </div>
        <div>
          <label for="${idPrefix}-prio" class="block text-xs font-bold uppercase text-gray-500 dark:text-gray-400 mb-2">Priority</label>
          <select id="${idPrefix}-prio" class="w-full px-3 py-2.5 rounded-lg bg-gray-100 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 text-sm text-gray-900 dark:text-white focus:outline-none focus:border-purple-500">
            <option value="small-fps" selected>Small-Hand / Compact FPS</option>
            <option value="flagship">Flagship Symmetrical</option>
            <option value="budget">Budget AA / Durable</option>
            <option value="mmo">Multi-Button / MMO Hybrid</option>
          </select>
        </div>
      </div>

      <div id="${idPrefix}-note" class="hidden mb-4 p-4 rounded-xl bg-yellow-500/20 border border-gray-300 dark:border-gray-600 text-sm text-gray-900 dark:text-gray-300"></div>

      <div id="${idPrefix}-results" class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4"></div>

      <div class="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-gray-200 dark:border-gray-700">
        <p class="text-xs text-gray-500 dark:text-gray-400">Disclaimer: Published manufacturer nominal dimensions and weights. Fit guidance is a starting point, not a comfort guarantee.</p>
        <a id="${idPrefix}-compare" href="/en/compare" class="px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold transition">Compare Top Matches →</a>
      </div>

      <script>
        (function() {
          var p = '${idPrefix}';
          var handEl = document.getElementById(p + '-hand');
          var gripEl = document.getElementById(p + '-grip');
          var prioEl = document.getElementById(p + '-prio');
          var noteEl = document.getElementById(p + '-note');
          var resEl = document.getElementById(p + '-results');
          var cmpEl = document.getElementById(p + '-compare');

          var catalog = [
            { slug: 'pulsar-x2v2-mini-review', name: 'Pulsar X2V2 Mini', len: '115.6 mm', weight: '52 g', note: 'Flat low-hump symmetrical shell · Optical main switches · USB-C', hands: ['xs', 's', 'm'], grips: ['claw-rel', 'fingertip', 'claw-agg'], tags: ['small-fps'] },
            { slug: 'lamzu-atlantis-mini-champion-edition-review', name: 'LAMZU Atlantis Mini Champion Edition', len: '117 mm', weight: '51 g (listed)', note: 'Inward waist taper & pronounced rear hump · PAW3950 · Optical switches', hands: ['xs', 's', 'm'], grips: ['claw-agg', 'claw-rel', 'fingertip'], tags: ['small-fps', 'flagship'] },
            { slug: 'logitech-g305-lightspeed-review', name: 'Logitech G305 Lightspeed', len: '116.6 mm', weight: '~99 g (AA)', note: 'Closed durable egg shape · 250h replaceable AA battery · Budget wireless', hands: ['xs', 's', 'm'], grips: ['claw-rel', 'fingertip', 'claw-agg'], tags: ['budget', 'small-fps'] },
            { slug: 'razer-viper-mini-signature-edition-review', name: 'Razer Viper Mini Signature Edition', len: '119 mm', weight: '49 g (listed)', note: 'Magnesium exoskeleton enthusiast shell · High-polling wireless · Narrow grip', hands: ['xs', 's', 'm'], grips: ['fingertip', 'claw-agg', 'claw-rel'], tags: ['small-fps', 'flagship'] },
            { slug: 'endgame-gear-xm2we-review', name: 'Endgame Gear XM2we', len: '122 mm', weight: '63 g', note: 'Wide flared rear claw hump · Kailh GO optical switches · Matte coating', hands: ['s', 'm', 'l'], grips: ['claw-agg', 'claw-rel'], tags: ['flagship', 'small-fps'] },
            { slug: 'logitech-g-pro-x-superlight-2-review', name: 'Logitech G Pro X Superlight 2', len: '125 mm', weight: '60 g', note: 'Safe rounded mid-hump · LIGHTFORCE hybrid switches · HERO 2 sensor', hands: ['m', 'l'], grips: ['claw-rel', 'palm', 'claw-agg'], tags: ['flagship'] },
            { slug: 'razer-viper-v3-pro-review', name: 'Razer Viper V3 Pro', len: '127 mm', weight: '54 g', note: 'Flatter modern symmetrical shell · Gen-3 Optical · Bundled 8K dongle', hands: ['m', 'l'], grips: ['claw-agg', 'claw-rel', 'fingertip'], tags: ['flagship'] },
            { slug: 'razer-deathadder-v3-pro-review', name: 'Razer DeathAdder V3 Pro', len: '128 mm', weight: '63 g', note: 'Sculpted right-hand ergonomic · High palm fill · Gen-3 Optical switches', hands: ['m', 'l'], grips: ['palm', 'claw-rel'], tags: ['flagship'] },
            { slug: 'logitech-g502-x-lightspeed-review', name: 'Logitech G502 X LIGHTSPEED', len: '131 mm', weight: '102 g', note: '13 programmable controls · Dual-mode scroll wheel · Right-hand ergonomic', hands: ['m', 'l'], grips: ['palm', 'claw-rel'], tags: ['mmo', 'budget'] }
          ];

          function scoreMouse(m, hand, grip, prio) {
            var s = 0;
            if (m.hands.indexOf(hand) !== -1) s += 4;
            if (m.hands[0] === hand) s += 1;
            if (m.grips.indexOf(grip) !== -1) s += 3;
            if (m.grips[0] === grip) s += 2;
            if (m.tags.indexOf(prio) !== -1) s += 4;
            if (m.tags[0] === prio) s += 1;
            if (hand === 'xs' && parseFloat(m.len) <= 118) s += 2;
            if (hand === 'l' && parseFloat(m.len) >= 124) s += 2;
            return s;
          }

          function update() {
            var hand = handEl.value;
            var grip = gripEl.value;
            var prio = prioEl.value;

            if ((hand === 'xs' || hand === 's') && prio === 'mmo') {
              noteEl.classList.remove('hidden');
              noteEl.textContent = 'Honest trade-off for small-hand MMO buyers: True ultralight small MMO mice with 12-button grids are rare. Most multi-button shells (like the 102 g G502 X) are noticeably longer and heavier than compact ~51 g FPS shells. Below we show the closest multi-button option alongside smaller claw/fingertip alternatives.';
            } else if (hand === 'xs' && grip === 'palm') {
              noteEl.classList.remove('hidden');
              noteEl.textContent = 'Small-hand palm note: Most flagship palm shells are 125–128 mm long. Compact symmetrical mice (~116 mm) keep your fingers aligned with the click triggers and wheel without forcing your knuckles back.';
            } else {
              noteEl.classList.add('hidden');
            }

            var ranked = catalog.map(function(m) {
              return { item: m, score: scoreMouse(m, hand, grip, prio) };
            }).sort(function(a, b) { return b.score - a.score; }).slice(0, 3);

            resEl.innerHTML = ranked.map(function(entry, idx) {
              var m = entry.item;
              var badgeEl = idx === 0
                ? '<span class="inline-block px-2 py-0.5 rounded-full text-xs font-bold mb-2 bg-green-500/20 text-green-600 dark:text-green-400">Strong Fit</span>'
                : (entry.score >= 9
                  ? '<span class="inline-block px-2 py-0.5 rounded-full text-xs font-bold mb-2 bg-purple-500/15 text-purple-600 dark:text-purple-300">Good Fit</span>'
                  : '<span class="inline-block px-2 py-0.5 rounded-full text-xs font-bold mb-2 bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300">Alternative</span>');
              return '<div class="bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl p-4 flex flex-col justify-between gap-3">'
                + '<div>'
                + badgeEl
                + '<h3 class="font-bold text-sm mb-1">' + m.name + '</h3>'
                + '<div class="flex flex-wrap gap-2 text-xs text-purple-600 dark:text-purple-400 font-semibold mb-2"><span>' + m.len + '</span><span>·</span><span>' + m.weight + '</span></div>'
                + '<p class="text-xs text-gray-500 dark:text-gray-400 leading-relaxed">' + m.note + '</p>'
                + '</div>'
                + '<a href="/en/product/' + m.slug + '" class="text-xs font-bold text-purple-600 dark:text-purple-400 hover:text-purple-300">Read assessment →</a>'
                + '</div>';
            }).join('');

            var compareSlugs = ranked.map(function(r) { return r.item.slug; }).join(',');
            cmpEl.setAttribute('href', '/en/compare?products=' + encodeURIComponent(compareSlugs));
          }

          handEl.addEventListener('change', update);
          gripEl.addEventListener('change', update);
          prioEl.addEventListener('change', update);
          update();
        })();
      </script>
    </section>
  `
}

export function renderOledChecklistWidget(locale: Locale = 'en', mode: 'page' | 'embed' = 'page'): string {
  const idPrefix = `oled-${mode}-${locale}`
  const pageLink = mode === 'embed'
    ? `<a href="/en/tools/oled-setup-checklist" class="text-xs font-semibold text-purple-600 dark:text-purple-400 hover:text-purple-300 shrink-0">Open full tool →</a>`
    : ''

  return `
    <section id="interactive-tool" class="scroll-mt-24 bg-white dark:bg-gray-800 border border-purple-500/30 rounded-2xl p-6 mb-8" data-tool-widget="oled-checklist">
      <div class="flex flex-wrap items-start justify-between gap-3 mb-5">
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full text-xs font-bold bg-purple-500/15 text-purple-600 dark:text-purple-300 mb-2">🖥️ Persistent Checklist</span>
          <h2 class="text-xl font-bold">OLED Monitor Day-1 Setup &amp; Burn-In Checklist</h2>
          <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">Tailor setup steps for WOLED or QD-OLED panels. Checkboxes save locally in your browser.</p>
        </div>
        ${pageLink}
      </div>

      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-5">
        <div>
          <label for="${idPrefix}-panel" class="block text-xs font-bold uppercase text-gray-500 dark:text-gray-400 mb-2">Panel Family</label>
          <select id="${idPrefix}-panel" class="w-full px-3 py-2.5 rounded-lg bg-gray-100 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 text-sm text-gray-900 dark:text-white focus:outline-none focus:border-purple-500">
            <option value="woled" selected>WOLED (LG 27GS95QE / ASUS PG27AQDM)</option>
            <option value="qdoled">QD-OLED (Alienware AW3423DWF / Samsung G6)</option>
          </select>
        </div>
        <div>
          <label for="${idPrefix}-usage" class="block text-xs font-bold uppercase text-gray-500 dark:text-gray-400 mb-2">Usage Mix</label>
          <select id="${idPrefix}-usage" class="w-full px-3 py-2.5 rounded-lg bg-gray-100 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 text-sm text-gray-900 dark:text-white focus:outline-none focus:border-purple-500">
            <option value="gaming">Pure Dark-Room Gaming</option>
            <option value="hybrid" selected>Hybrid Gaming + Office / Coding</option>
          </select>
        </div>
        <div>
          <label for="${idPrefix}-platform" class="block text-xs font-bold uppercase text-gray-500 dark:text-gray-400 mb-2">Platform</label>
          <select id="${idPrefix}-platform" class="w-full px-3 py-2.5 rounded-lg bg-gray-100 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 text-sm text-gray-900 dark:text-white focus:outline-none focus:border-purple-500">
            <option value="pc" selected>Windows 11 PC</option>
            <option value="console">PC + Console (PS5 / Xbox)</option>
          </select>
        </div>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-3 mb-3">
        <div id="${idPrefix}-progress" class="text-sm font-bold text-purple-600 dark:text-purple-400">0 / 0 completed</div>
        <button type="button" id="${idPrefix}-reset" class="px-3 py-1.5 rounded-lg bg-gray-200 dark:bg-gray-700 hover:bg-gray-300 dark:hover:bg-gray-600 text-xs font-semibold cursor-pointer transition">Reset Checklist</button>
      </div>

      <div id="${idPrefix}-list" class="space-y-3 mb-4"></div>

      <p class="text-xs text-gray-500 dark:text-gray-400 pt-4 border-t border-gray-200 dark:border-gray-700">Note: Exact OSD menu names and burn-in warranty terms vary by model revision and region. Always verify written warranty coverage from the manufacturer.</p>

      <script>
        (function() {
          var p = '${idPrefix}';
          var STORAGE_KEY = 'gearlab-oled-checklist-v1';
          var panelEl = document.getElementById(p + '-panel');
          var usageEl = document.getElementById(p + '-usage');
          var platformEl = document.getElementById(p + '-platform');
          var progEl = document.getElementById(p + '-progress');
          var listEl = document.getElementById(p + '-list');
          var resetBtn = document.getElementById(p + '-reset');

          function loadState() {
            try { return JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}') || {}; }
            catch (e) { return {}; }
          }
          function saveState(st) {
            try { localStorage.setItem(STORAGE_KEY, JSON.stringify(st)); } catch (e) {}
          }

          function buildSteps(panel, usage, platform) {
            var steps = [
              { id: 'win-hdr', title: 'Run the Windows HDR Calibration app', detail: 'Create a custom HDR color profile using your panel\\'s real peak brightness clipping point instead of default metadata.' },
              { id: 'sdr-slider', title: 'Lower SDR content brightness slider', detail: 'Set Windows HDR > SDR brightness comfortable for your room so static desktop white windows stay crisp without excessive luminance.' },
              { id: 'taskbar', title: 'Enable auto-hide taskbar & short screen-blank timer', detail: 'Set taskbar auto-hide ON, hide desktop icons you rarely click, and configure a 3–5 minute idle blank/sleep timer.' },
              { id: 'standby', title: 'Keep standby pixel refresh enabled', detail: 'Let the monitor run its automatic short compensation cycles when powered off or sleeping—avoid cutting wall power immediately after long sessions.' }
            ];
            if (panel === 'woled') {
              steps.push({ id: 'subpixel-woled', title: 'Tune text clarity for RWBG WOLED subpixels', detail: 'Re-run Windows ClearType (or use 125% scaling on 27\\" 1440p) if fine black-on-white code/document text shows slight edge softness.' });
              steps.push({ id: 'osd-woled', title: 'Check Uniform Brightness / ABL behavior in OSD', detail: 'On monitors like ASUS PG27AQDM or LG 27GS95QE-B, adjust Uniform Brightness (if available) and verify Gamer 1 / sRGB mode for desktop work.' });
            } else {
              steps.push({ id: 'subpixel-qd', title: 'Control room lighting & tune QD-OLED text', detail: 'QD-OLED panels use triangular RGB subpixels and raise black levels slightly under direct bright lamps—keep overhead glare behind the screen and re-run ClearType.' });
              steps.push({ id: 'osd-qd', title: 'Verify Console / Peak 1000 vs True Black 400 mode', detail: 'Pick True Black 400 for brighter full-screen averages in daylight, or Peak 1000 for high-contrast dark-room HDR highlights.' });
            }
            if (usage === 'hybrid') {
              steps.push({ id: 'hybrid-dark', title: 'Use dark mode & rotate static window positions', detail: 'Enable dark UI themes in your browser, IDE, and Discord, and avoid pinning bright toolbars in the exact same pixels all day.' });
            }
            if (platform === 'console') {
              steps.push({ id: 'console-4k', title: 'Check HDMI 2.1 console downsampling (1440p OLED note)', detail: '1440p OLEDs such as the LG 27GS95QE-B accept 4K console signals via HDMI 2.1 downsampling—not native 4K resolution. Enable 120Hz + VRR in PS5/Xbox settings and confirm your cable.' });
            }
            return steps;
          }

          function render() {
            var state = loadState();
            var steps = buildSteps(panelEl.value, usageEl.value, platformEl.value);
            var done = 0;
            listEl.innerHTML = steps.map(function(st) {
              var checked = Boolean(state[st.id]);
              if (checked) done++;
              return '<label class="flex items-start gap-3 p-3 rounded-xl bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 cursor-pointer hover:border-purple-500/50 transition">'
                + '<input type="checkbox" data-step-id="' + st.id + '" ' + (checked ? 'checked' : '') + ' class="mt-1 w-4 h-4 accent-purple-600 shrink-0">'
                + '<span><span class="block text-sm font-bold text-gray-900 dark:text-white">' + st.title + '</span>'
                + '<span class="block text-xs text-gray-500 dark:text-gray-400 mt-1 leading-relaxed">' + st.detail + '</span></span>'
                + '</label>';
            }).join('');
            progEl.textContent = done + ' / ' + steps.length + ' completed';
            listEl.querySelectorAll('input[type="checkbox"]').forEach(function(cb) {
              cb.addEventListener('change', function() {
                var st = loadState();
                st[cb.getAttribute('data-step-id')] = cb.checked;
                saveState(st);
                render();
              });
            });
          }

          panelEl.addEventListener('change', render);
          usageEl.addEventListener('change', render);
          platformEl.addEventListener('change', render);
          resetBtn.addEventListener('click', function() {
            saveState({});
            render();
          });
          render();
        })();
      </script>
    </section>
  `
}

export function renderBudgetBuilderWidget(locale: Locale = 'en', mode: 'page' | 'embed' = 'page'): string {
  const idPrefix = `bb-${mode}-${locale}`
  const pageLink = mode === 'embed'
    ? `<a href="/en/tools/budget-setup-builder" class="text-xs font-semibold text-purple-600 dark:text-purple-400 hover:text-purple-300 shrink-0">Open full tool →</a>`
    : ''

  return `
    <section id="interactive-tool" class="scroll-mt-24 bg-white dark:bg-gray-800 border border-purple-500/30 rounded-2xl p-6 mb-8" data-tool-widget="budget-builder">
      <div class="flex flex-wrap items-start justify-between gap-3 mb-5">
        <div>
          <span class="inline-block px-2.5 py-0.5 rounded-full text-xs font-bold bg-purple-500/15 text-purple-600 dark:text-purple-300 mb-2">💰 Planning Allocator</span>
          <h2 class="text-xl font-bold">PC Peripheral Budget Allocator</h2>
          <p class="text-xs text-gray-500 dark:text-gray-400 mt-1">Split a total spending cap across peripherals without wasting money on cheap 4-in-1 bundles. Planning caps only—not live retail prices.</p>
        </div>
        ${pageLink}
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
        <div>
          <label for="${idPrefix}-cap" class="block text-xs font-bold uppercase text-gray-500 dark:text-gray-400 mb-2">Total Planning Cap</label>
          <select id="${idPrefix}-cap" class="w-full px-3 py-2.5 rounded-lg bg-gray-100 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 text-sm text-gray-900 dark:text-white focus:outline-none focus:border-purple-500">
            <option value="150">$150 Tight Starter Cap</option>
            <option value="200" selected>$200 Balanced Cap</option>
            <option value="300">$300 Competitive Upgrade Cap</option>
          </select>
        </div>
        <div>
          <label for="${idPrefix}-prio" class="block text-xs font-bold uppercase text-gray-500 dark:text-gray-400 mb-2">Setup Priority</label>
          <select id="${idPrefix}-prio" class="w-full px-3 py-2.5 rounded-lg bg-gray-100 dark:bg-gray-900 border border-gray-300 dark:border-gray-600 text-sm text-gray-900 dark:text-white focus:outline-none focus:border-purple-500">
            <option value="full" selected>Full 4-Piece FPS Setup</option>
            <option value="gift">Beginner / Gift Setup</option>
            <option value="controls">Competitive Controls First</option>
            <option value="mouse">Single Flagship Mouse Focus</option>
          </select>
        </div>
      </div>

      <div class="flex flex-wrap gap-4 mb-5 text-sm">
        <label class="inline-flex items-center gap-2 cursor-pointer text-gray-600 dark:text-gray-300">
          <input type="checkbox" id="${idPrefix}-own-hs" class="w-4 h-4 accent-purple-600">
          <span>Already own a headset</span>
        </label>
        <label class="inline-flex items-center gap-2 cursor-pointer text-gray-600 dark:text-gray-300">
          <input type="checkbox" id="${idPrefix}-own-kb" class="w-4 h-4 accent-purple-600">
          <span>Already own a keyboard</span>
        </label>
      </div>

      <div id="${idPrefix}-slots" class="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-4"></div>

      <div class="p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-xs text-red-600 dark:text-red-400 mb-4">
        <strong>What to skip:</strong> Avoid 4-in-1 membrane combo bundles with unknown mouse sensors, flimsy un-stitched desk mats, and fake "7.1 surround" headsets. Reusing working gear beats downgrading your mouse sensor.
      </div>

      <p class="text-xs text-gray-500 dark:text-gray-400 pt-4 border-t border-gray-200 dark:border-gray-700">Disclaimer: All dollar allocations are planning caps—not live prices, discounts, or retailer quotes. Always check delivered cost including tax, shipping, and return terms.</p>

      <script>
        (function() {
          var p = '${idPrefix}';
          var capEl = document.getElementById(p + '-cap');
          var prioEl = document.getElementById(p + '-prio');
          var ownHsEl = document.getElementById(p + '-own-hs');
          var ownKbEl = document.getElementById(p + '-own-kb');
          var slotsEl = document.getElementById(p + '-slots');

          function render() {
            var total = parseInt(capEl.value, 10) || 200;
            var prio = prioEl.value;
            var buffer = total <= 150 ? 15 : (total <= 200 ? 25 : 30);
            var usable = Math.max(0, total - buffer);
            var slots = [];

            if (prio === 'mouse') {
              slots = [
                { role: 'Single Mouse Cap', pct: 0.90, target: 'Flagship Wireless or Compact Claw Pick', link: '/en/article/best-gaming-mouse-under-200-2026', label: 'Best Mouse Under $200 Guide →' },
                { role: 'Cloth Pad / Skates', pct: 0.10, target: 'Uncoated control cloth pad', link: '/en/article/gaming-mousepad-surface-and-control-guide-2026', label: 'Mousepad Surface Guide →' }
              ];
            } else {
              var weights = prio === 'controls'
                ? { mouse: 0.36, kb: 0.34, hs: 0.20, pad: 0.10 }
                : (prio === 'gift'
                  ? { mouse: 0.28, kb: 0.32, hs: 0.30, pad: 0.10 }
                  : { mouse: 0.30, kb: 0.33, hs: 0.27, pad: 0.10 });
              if (ownHsEl.checked) weights.hs = 0;
              if (ownKbEl.checked) weights.kb = 0;
              var sum = weights.mouse + weights.kb + weights.hs + weights.pad;
              if (weights.mouse > 0) slots.push({
                role: 'Mouse Cap', pct: weights.mouse / sum,
                target: (usable * weights.mouse / sum >= 80) ? 'Pulsar X2V2 Mini / Flagship tier' : 'Logitech G305 Lightspeed tier',
                link: (usable * weights.mouse / sum >= 80) ? '/en/product/pulsar-x2v2-mini-review' : '/en/product/logitech-g305-lightspeed-review',
                label: (usable * weights.mouse / sum >= 80) ? 'Pulsar X2V2 Mini Assessment →' : 'Logitech G305 Assessment →'
              });
              if (weights.kb > 0) slots.push({
                role: 'Keyboard Cap', pct: weights.kb / sum,
                target: (usable * weights.kb / sum >= 90) ? 'Entry Rapid Trigger (DrunkDeer A75 tier)' : 'Hot-Swap Wired Mechanical (RK61 tier)',
                link: (usable * weights.kb / sum >= 90) ? '/en/product/drunkdeer-a75-review' : '/en/product/royal-kludge-rk61-review',
                label: (usable * weights.kb / sum >= 90) ? 'DrunkDeer A75 Assessment →' : 'RK61 Assessment →'
              });
              if (weights.hs > 0) slots.push({
                role: 'Audio Cap', pct: weights.hs / sum,
                target: (usable * weights.hs / sum >= 85) ? '2.4GHz Wireless Headset tier' : 'Clear wired stereo headset or IEMs',
                link: '/en/article/best-wireless-gaming-headsets-2026',
                label: 'Wireless Headset Guide →'
              });
              slots.push({
                role: 'Mousepad Cap', pct: weights.pad / sum,
                target: 'Stitched micro-woven cloth control pad',
                link: '/en/article/gaming-mousepad-surface-and-control-guide-2026',
                label: 'Mousepad Surface Guide →'
              });
            }

            var html = slots.map(function(s) {
              var capDollars = Math.round(usable * s.pct);
              var widthPct = Math.max(8, Math.round(s.pct * 100));
              return '<div class="bg-gray-100 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-xl p-4 flex flex-col justify-between gap-2">'
                + '<div>'
                + '<div class="flex items-center justify-between gap-2 mb-1">'
                + '<span class="text-xs font-bold uppercase text-gray-500 dark:text-gray-400">' + s.role + '</span>'
                + '<span class="text-lg font-extrabold text-purple-600 dark:text-purple-400">≤ $' + capDollars + '</span>'
                + '</div>'
                + '<div class="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden mb-2">'
                + '<div class="h-full bg-purple-500" style="width:' + widthPct + '%"></div>'
                + '</div>'
                + '<p class="text-xs text-gray-600 dark:text-gray-300">' + s.target + '</p>'
                + '</div>'
                + '<a href="' + s.link + '" class="text-xs font-bold text-purple-600 dark:text-purple-400 hover:text-purple-300">' + s.label + '</a>'
                + '</div>';
            }).join('');

            html += '<div class="sm:col-span-2 p-3 rounded-xl bg-purple-500/10 border border-purple-500/30 text-xs text-gray-600 dark:text-gray-300 flex flex-wrap items-center justify-between gap-2">'
              + '<span><strong>Reserved Tax / Shipping Buffer:</strong> ~$' + buffer + ' (total planning cap: $' + total + ')</span>'
              + '<span class="font-semibold text-purple-600 dark:text-purple-400">Planning caps only — verify live prices</span>'
              + '</div>';

            slotsEl.innerHTML = html;
          }

          capEl.addEventListener('change', render);
          prioEl.addEventListener('change', render);
          ownHsEl.addEventListener('change', render);
          ownKbEl.addEventListener('change', render);
          render();
        })();
      </script>
    </section>
  `
}

export function renderContextualArticleTool(slug: string, locale: Locale): string {
  if (slug === 'rapid-trigger-settings-and-actuation-guide-2026') {
    return renderRapidTriggerWidget(locale, 'embed')
  }
  if (
    slug === 'best-gaming-mouse-for-small-hands-2026' ||
    slug === 'best-compact-and-kid-friendly-gaming-mouse-2026' ||
    slug === 'best-gaming-mouse-under-200-2026'
  ) {
    return renderMouseFitWidget('en', 'embed')
  }
  if (slug === 'oled-gaming-monitor-setup-burn-in-prevention-guide-2026') {
    return renderOledChecklistWidget('en', 'embed')
  }
  if (slug === 'best-gaming-setup-under-200') {
    return renderBudgetBuilderWidget('en', 'embed')
  }
  return ''
}

export function renderToolWidgetBySlug(slug: string, locale: Locale = 'en'): string {
  switch (slug) {
    case 'rapid-trigger-calculator':
      return renderRapidTriggerWidget(locale, 'page')
    case 'mouse-fit-finder':
      return renderMouseFitWidget(locale, 'page')
    case 'oled-setup-checklist':
      return renderOledChecklistWidget(locale, 'page')
    case 'budget-setup-builder':
      return renderBudgetBuilderWidget(locale, 'page')
    default:
      return ''
  }
}

export function renderToolsHubContent(locale: Locale = 'en'): string {
  const cards = TOOLS_CATALOG.map(tool => `
    <a href="/${locale}/tools/${tool.slug}" class="group bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-6 hover:border-purple-500 transition flex flex-col justify-between gap-4">
      <div>
        <div class="flex items-center justify-between gap-2 mb-3">
          <span class="text-3xl">${tool.icon}</span>
          <span class="px-2.5 py-1 rounded-full text-xs font-bold bg-purple-500/15 text-purple-600 dark:text-purple-300">${escapeHtml(tool.badge)}</span>
        </div>
        <h2 class="text-xl font-bold mb-2">${escapeHtml(tool.name)}</h2>
        <p class="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">${escapeHtml(tool.summary)}</p>
      </div>
      <div class="pt-4 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between text-sm font-bold text-purple-600 dark:text-purple-400">
        <span>Launch tool →</span>
        <span class="text-xs font-normal text-gray-500 dark:text-gray-400">Free · Browser-only</span>
      </div>
    </a>
  `).join('')

  return `
    <section class="py-12 px-4">
      <div class="max-w-7xl mx-auto">
        <nav class="mb-6 text-sm">
          <a href="/${locale}" class="text-gray-400 hover:text-purple-400">Home</a>
          <span class="mx-2 text-gray-600">/</span>
          <span class="text-gray-300">Tools</span>
        </nav>

        <header class="mb-10">
          <span class="inline-block px-3 py-1 bg-purple-500/20 text-purple-600 dark:text-purple-300 rounded-full text-xs font-bold uppercase mb-3">Gear Lab Toolkit</span>
          <h1 class="text-4xl font-extrabold mb-3">Interactive Gaming Gear Tools &amp; Checklists</h1>
          <p class="text-lg text-gray-500 dark:text-gray-400 max-w-3xl">Free, browser-based configurators built around real peripheral questions—no accounts, no external scripts, and clear evidence boundaries.</p>
        </header>

        <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          ${cards}
        </div>

        <section class="bg-gray-100 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-2xl p-6">
          <h2 class="text-lg font-bold mb-2">Editorial Transparency</h2>
          <p class="text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
            Every calculator uses practical starting baselines, manufacturer nominal specs, or editorial planning caps rather than fabricated lab benchmarks or live retailer price feeds. Pair tool outputs with our <a href="/${locale}/guides" class="text-purple-600 dark:text-purple-400 font-semibold hover:text-purple-300">full buying guides and spec matrices</a> before ordering.
          </p>
        </section>
      </div>
    </section>
  `
}

export function renderToolDetailContent(tool: ToolDefinition, locale: Locale = 'en'): string {
  const widget = renderToolWidgetBySlug(tool.slug, locale)
  return `
    <section class="py-12 px-4">
      <div class="max-w-4xl mx-auto">
        <nav class="mb-6 text-sm">
          <a href="/${locale}" class="text-gray-400 hover:text-purple-400">Home</a>
          <span class="mx-2 text-gray-600">/</span>
          <a href="/${locale}/tools" class="text-gray-400 hover:text-purple-400">Tools</a>
          <span class="mx-2 text-gray-600">/</span>
          <span class="text-gray-300">${escapeHtml(tool.shortTitle)}</span>
        </nav>

        <header class="mb-8">
          <span class="inline-block px-3 py-1 bg-purple-500/20 text-purple-600 dark:text-purple-300 rounded-full text-xs font-bold uppercase mb-3">${escapeHtml(tool.icon)} ${escapeHtml(tool.badge)}</span>
          <h1 class="text-3xl md:text-5xl font-extrabold mb-4 leading-tight">${escapeHtml(tool.name)}</h1>
          <p class="text-lg text-gray-500 dark:text-gray-400 leading-relaxed">${escapeHtml(tool.summary)}</p>
        </header>

        ${widget}

        <section class="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-2xl p-6 mb-8">
          <h2 class="text-xl font-bold mb-4">How to use these results</h2>
          <ul class="space-y-2 text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
            ${tool.howToUse.map(item => `<li class="flex items-start gap-2"><span class="text-purple-400 font-bold">•</span><span>${escapeHtml(item)}</span></li>`).join('')}
          </ul>
          <div class="mt-5 pt-4 border-t border-gray-200 dark:border-gray-700">
            <a href="${escapeHtml(tool.guideHref)}" class="inline-flex items-center gap-2 px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg text-sm font-semibold transition">${escapeHtml(tool.guideLabel)} →</a>
          </div>
        </section>

        ${tool.faq.length ? `
        <section id="faq" class="scroll-mt-24 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800/50 p-6 mb-8">
          <h2 class="text-2xl font-bold mb-5">Frequently asked questions</h2>
          <div class="space-y-5">
            ${tool.faq.map(item => `
              <div>
                <h3 class="font-semibold text-gray-900 dark:text-white">${escapeHtml(item.question)}</h3>
                <p class="mt-2 text-sm text-gray-600 dark:text-gray-300 leading-relaxed">${escapeHtml(item.answer)}</p>
              </div>
            `).join('')}
          </div>
        </section>
        ` : ''}

        <section class="bg-gray-100 dark:bg-gray-800/50 border border-gray-200 dark:border-gray-700 rounded-2xl p-6">
          <h2 class="text-lg font-bold mb-4">Related Guides &amp; Assessments</h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
            ${tool.relatedLinks.map(link => `
              <a href="${escapeHtml(link.href)}" class="p-3 rounded-xl bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-700 hover:border-purple-500 font-semibold text-purple-600 dark:text-purple-400 transition">${escapeHtml(link.label)} →</a>
            `).join('')}
          </div>
        </section>
      </div>
    </section>
  `
}
