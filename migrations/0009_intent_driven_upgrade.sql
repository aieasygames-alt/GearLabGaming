-- Migration 0009: Intent-Driven Content & Localization Upgrades (GSC + Bing Webmaster Dec 2026)
-- Timestamp: 2026-12-31T13:20:00Z (1798723200)

-- 1. Upgrade rapid-trigger-settings-and-actuation-guide-2026 (EN metadata + ZH driver terminology, GD, CS2 SOCD & tool link)
UPDATE content
SET
  updated_at = 1798723200,
  data = json_set(
    data,
    '$.relatedArticles',
    json('["wooting-80he-vs-razer-huntsman-v3-pro","wooting-60he-v2-vs-razer-huntsman-v3-pro-mini","rapid-trigger-keyboard-specs-matrix-2026"]'),
    '$.recentUpdates',
    json('[{"date":"2026-12-31","note":"Added interactive Rapid Trigger Configurator embed, Geometry Dash / rhythm baselines, CS2 SOCD warning, and ATK RS6 / AULA / DrunkDeer Chinese driver terminology mapping."},{"date":"2026-12-03","note":"Published 2026 actuation profiles and SOCD / counter-strafing compatibility guidance for Wooting, Razer, SteelSeries, and DrunkDeer."}]'),
    '$.translations.zh',
    json('{"title":"2026 Rapid Trigger 快速触发设置指南：Valorant、CS2、音游与中文驱动术语对照","excerpt":"避开全键 0.1mm 误触陷阱！涵盖 Valorant、CS2（含 Valve SOCD/Snap Tap 防踢警告）、Geometry Dash 音游起点参数，以及 ATK RS6、狼蛛 AULA、DrunkDeer 中文驱动选项对照。","content":"<h2>为什么全键 0.1mm 快速触发（Rapid Trigger）反而容易失误？</h2><p>Rapid Trigger 会取消机械轴固定的重置点，手指开始抬起的瞬间即重置按键。虽然参数表常宣传 0.1mm 极限行程，但在真实对局中把所有按键都调到 0.1mm，手指搭键重量、按键晃动和紧张时的微抖动很容易造成误触移动或打字连击。</p><h2>中文驱动术语与英文菜单一一对照</h2><p>许多国产磁轴（如 <strong>ATK RS6</strong>、<strong>狼蛛 AULA</strong>、<strong>DrunkDeer</strong>）与国际品牌驱动叫法略有不同，设置前可先对照下表：</p><table><thead><tr><th>常见中文驱动词</th><th>英文驱动常见名称</th><th>实用调试建议</th></tr></thead><tbody><tr><td><strong>触发行程 / 触发点</strong></td><td>Actuation Point</td><td>FPS 移动键建议 0.4–0.6mm 起步；日常打字配置保持 1.6–2.0mm</td></tr><tr><td><strong>快速触发 (RT)</strong></td><td>Rapid Trigger (Press / Release)</td><td>按下/抬起灵敏度先设 0.2–0.3mm，稳定后再逐步下探</td></tr><tr><td><strong>连续快速触发</strong></td><td>Continuous Rapid Trigger</td><td>Valorant/CS2 可开启；音游（Geometry Dash）建议关闭防双击误触</td></tr><tr><td><strong>全区群组设置</strong></td><td>Global / Per-Zone Group Settings</td><td>建议仅对 WASD 与技能键分组开启 RT，避免整把键盘受误触影响</td></tr><tr><td><strong>死区 (Deadzone)</strong></td><td>Top / Bottom Deadzone</td><td>若国产磁轴偶发断触或抖动，适当留 0.1–0.2mm 上下死区更稳</td></tr></tbody></table><h2>不同游戏的实用起点参数</h2><ul><li><strong>《无畏契约》（Valorant）：</strong>WASD 触发 0.5mm，RT 按下/抬起 0.2mm，开启连续快速触发。</li><li><strong>《CS2》重要防踢警告：</strong>Valve 禁止在官方服务器使用 <strong>Snap Tap / SOCD / Rappy Snappy</strong> 等反向移动辅助功能，开玩前请务必关闭。普通单键 Rapid Trigger 与 SOCD 不同，建议从 0.5mm 触发 + 0.25mm RT 起步。</li><li><strong>《几何冲刺》（Geometry Dash）/ 音游节奏：</strong>建议只对主跳跃键设置 0.6–1.0mm 触发 + 0.15–0.25mm 抬起重置，并<strong>关闭连续快速触发</strong>。</li><li><strong>日常聊天与办公：</strong>另存一个关闭 RT、触发点 1.8mm 的配置，避免打字连击。</li></ul><p>你可以直接使用上方内嵌的 <a href=\"/en/tools/rapid-trigger-calculator\">交互式 Rapid Trigger 配置器</a> 一键生成起点参数（注：均为实用调试建议，非实验室测速数据或官方职业选手认证设置）。</p>"}')
  )
WHERE collection_id = 'col-articles-f7a0326f'
  AND slug = 'rapid-trigger-settings-and-actuation-guide-2026'
  AND json_valid(data) = 1;

-- 2. Upgrade oled-gaming-monitor-setup-burn-in-prevention-guide-2026 (checklist link + HDMI 2.1 4K console note)
UPDATE content
SET
  updated_at = 1798723200,
  data = json_set(
    data,
    '$.relatedArticles',
    json('["asus-pg27aqdm-vs-lg-27gs95qe-b","gaming-monitor-specs-comparison-matrix-2026","peripheral-software-and-firmware-checklist-2026"]'),
    '$.recentUpdates',
    json('[{"date":"2026-12-31","note":"Embedded persistent OLED Day-1 Setup Checklist and clarified HDMI 2.1 4K console downsampling behavior on 1440p OLED panels like the LG 27GS95QE-B."},{"date":"2026-12-03","note":"Published Windows HDR, ClearType subpixel, and standby pixel-refresh checklist for WOLED and QD-OLED gaming monitors."}]')
  )
WHERE collection_id = 'col-articles-f7a0326f'
  AND slug = 'oled-gaming-monitor-setup-burn-in-prevention-guide-2026'
  AND json_valid(data) = 1;

-- 3. Upgrade wooting-60he-v2-vs-razer-huntsman-v3-pro-mini (Minecraft PvP / Rhythm note + configurator link)
UPDATE content
SET
  updated_at = 1798723200,
  data = json_set(
    data,
    '$.recentUpdates',
    json('[{"date":"2026-12-31","note":"Added 60% rhythm/Minecraft PvP tap-key guidance and linked the interactive Rapid Trigger Configurator."},{"date":"2026-12-10","note":"Published 60%-specific comparison covering Wooting 60HE / 60HE V2 revision verification against Razer Huntsman V3 Pro Mini."}]'),
    '$.content',
    json_extract(data, '$.content') || '<h2>Minecraft PvP, Rhythm &amp; Quick Double-Tap Games</h2><p>Both 60% boards shine in games that rely on rapid movement taps or W-tapping (such as Minecraft PvP or rhythm tracks). The Wooting 60HE family gives you browser-based per-key customization and easy profile backups via Wootility, while the Razer Huntsman V3 Pro Mini lets you nudge actuation right from the board with Fn shortcuts. Tune your starting values in our <a href="/en/tools/rapid-trigger-calculator">Rapid Trigger Settings Configurator</a>.</p>'
  )
WHERE collection_id = 'col-articles-f7a0326f'
  AND slug = 'wooting-60he-v2-vs-razer-huntsman-v3-pro-mini'
  AND json_valid(data) = 1
  AND instr(coalesce(json_extract(data, '$.content'), ''), 'Minecraft PvP') = 0;

-- 4. Update recentUpdates & relatedArticles on best-wireless-gaming-headsets-2026
UPDATE content
SET
  updated_at = 1798723200,
  data = json_set(
    data,
    '$.recentUpdates',
    json('[{"date":"2026-12-31","note":"Added practical feature filter table covering rechargeable battery, lightweight breathability, 2.4GHz dongle vs BT latency, passive isolation, and portability."},{"date":"2026-12-10","note":"Expanded guide to compare 4 true wireless gaming headsets (120h-300h battery, simultaneous PC+phone Bluetooth, FPS wideband mic) and wireless headset vs wireless headphones trade-offs."}]')
  )
WHERE collection_id = 'col-articles-f7a0326f'
  AND slug = 'best-wireless-gaming-headsets-2026'
  AND json_valid(data) = 1;

-- 5. Update recentUpdates on best-gaming-mouse-for-small-hands-2026
UPDATE content
SET
  updated_at = 1798723200,
  data = json_set(
    data,
    '$.relatedArticles',
    json('["best-compact-and-kid-friendly-gaming-mouse-2026","gaming-mouse-specs-comparison-matrix-2026","mouse-grip-dpi-and-polling-rate-guide-2026"]'),
    '$.recentUpdates',
    json('[{"date":"2026-12-31","note":"Embedded interactive Mouse Hand-Size & Grip Fit Finder and added answers covering compact FPS alternatives, Atlantis Mini fingertip fit, and small MMO trade-offs."},{"date":"2026-12-10","note":"Cross-linked the new Compact & Kid-Friendly Gaming Mouse Guide for sub-16.5cm hands, women, and younger players."}]')
  )
WHERE collection_id = 'col-articles-f7a0326f'
  AND slug = 'best-gaming-mouse-for-small-hands-2026'
  AND json_valid(data) = 1;

-- 6. Update recentUpdates on best-gaming-setup-under-200
UPDATE content
SET
  updated_at = 1798723200,
  data = json_set(
    data,
    '$.relatedArticles',
    json('["best-gaming-mouse-under-200-2026","gaming-mouse-specs-comparison-matrix-2026","best-wireless-gaming-headsets-2026"]'),
    '$.recentUpdates',
    json('[{"date":"2026-12-31","note":"Embedded interactive $150/$200/$300 PC Peripheral Budget Allocator with owned-gear reallocation and explicit planning-cap notices."},{"date":"2026-12-10","note":"Added direct link to Best Gaming Mouse Under $200 for shoppers allocating the $200 cap to a standalone flagship mouse."}]')
  )
WHERE collection_id = 'col-articles-f7a0326f'
  AND slug = 'best-gaming-setup-under-200'
  AND json_valid(data) = 1;
