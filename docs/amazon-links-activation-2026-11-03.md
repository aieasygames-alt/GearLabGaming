# Amazon 归因启用与商品链接核对

> Subsequent publisher decision: five original Amazon destinations now determine the covered products. The wired Nova Pro and wired RK61 supersede this report's wireless selections. See `docs/amazon-product-identity-corrections-2026-11-03.md` for the correction and release record. This report preserves the earlier activation history.

日期：2026-11-03。站长确认注册后提供真实 ID `gearlabgaming-20`，并明确授权启用；同时说明旧 Amazon 链接有随意填写的情况。本次不将旧 URL 的语法有效性当成商品型号正确性的证明。

## 核对方式与链接格式

通过浏览器实际打开 Amazon.com 商品详情，核对型号、连接方式与可见的版本信息。新增商品先通过 Amazon 搜索定位，再打开详情核对；不是凭记忆生成 ASIN。没有购买、登录账户、读取后台敏感信息或调用抓价 API。

存储链接为 `https://www.amazon.com/dp/ASIN`；公共 HTML 输出时统一加真实 `?tag=gearlabgaming-20`。去除搜索来源、qid、dib、ref、旧 tag 和变体噪声参数。隐私通知链接不加归因。

官方依据：https://affiliate-program.amazon.com/help/operating/policies 。Participation Requirements 的 General Requirements Applicable to All Special Links 允许自行创建 Special Links，并要求在链接参数中包含 Amazon 分配的 Associates ID / tag；本次未伪造后台生成记录或声称已通过最终销售审核。

此处核对的是商品身份，不是授权或保证卖家、实时价格、库存、配送及保修。搜索结果受地区与时间影响；“未核实”不等于 Amazon 没有销售。页面仍提醒读者检查最终变体、卖家及条款。

## 已核实并启用的 6 个产品

| 站点型号 | ASIN | 核对版本 | 上线链接 |
| --- | --- | --- | --- |
| Logitech G305 LIGHTSPEED | B07CMS5Q6P | 黑色；从旧紫色版本页面选择黑色并核对跳转后的型号 | https://www.amazon.com/dp/B07CMS5Q6P?tag=gearlabgaming-20 |
| LG 27GP850-B | B093MTSTKD | 27 英寸 QHD Nano IPS 165Hz；覆盖旧重定向 slug 对应存量记录 | https://www.amazon.com/dp/B093MTSTKD?tag=gearlabgaming-20 |
| Royal Kludge RK61 | B07PBC15N8 | 无线、白色、线性红轴；2.4GHz / Bluetooth / USB-C | https://www.amazon.com/dp/B07PBC15N8?tag=gearlabgaming-20 |
| SteelSeries Arctis Nova Pro Wireless | B0GX1QKC33 | 黑色 PC / PlayStation 版，ANC 与双热插拔电池；不是 Xbox 版 | https://www.amazon.com/dp/B0GX1QKC33?tag=gearlabgaming-20 |
| Logitech G PRO X SUPERLIGHT 2 | B09NBWL8J5 | 黑色标准 Superlight 2，不是 SE、DEX 或 Superstrike | https://www.amazon.com/dp/B09NBWL8J5?tag=gearlabgaming-20 |
| Alienware AW2723DF | B0BCXJ7XXM | 27 英寸 QHD 240Hz，Lunar Light | https://www.amazon.com/dp/B0BCXJ7XXM?tag=gearlabgaming-20 |

页面显示对应 Amazon 版本提示，尤其不把 RK61 白色无线红轴当成所有 RK61 版本的统一购买入口。

## 旧链接处理

| 站点型号 | 旧 ASIN | 实际页面发现 | 处理 |
| --- | --- | --- | --- |
| Endgame Gear XM2we | B0FL75DGSF | XM2w 4k v2，不是 XM2we | 撤下；搜索未核实对应 XM2we 详情，不用不同型号替代 |
| Lamzu Atlantis Mini | B0D9BKWP3G | Champion Edition、PAW3950、51g，与站点 PAW3395 / 55g 版本不一致 | 撤下，不通过改写评测来迁就链接 |
| Arctis Nova Pro Wireless | B09ZWF9BCJ | Nova Pro 有线版（页面明确 Size: Wired），不是 Wireless | 先撤下；后从商品页相关型号链接定位并核实无线详情 B0GX1QKC33，补回准确链接，未用 Nova 5 等搜索结果代替 |
| Royal Kludge RK61 | B0832LSV8N | 有线 RK61，与无线购买建议不一致 | 替换为已核实的无线版本 B07PBC15N8 |
| Keychron Q1 Pro | B0G4M9R64S | Q1 Ultra 8K，不是 Q1 Pro | 撤下，未用 Ultra / HE / V1 替代 |
| ASUS PG27AQDM | B0D7NZHH2K | PG27AQDM-R、附显示器臂的版本，不是已明确核实的评测标准配置 | 暂撤下；不将后缀 -R 擅自解释为翻新版 |
| Logitech G305 | B086PJKVVT | 型号正确，但链接选择了 Lilac 紫色 | 改为已核实黑色版，并显示版本提示 |

其他没有核实到准确 Amazon 详情页的型号不添加 Amazon 按钮；现有厂家链接保留。Razer / HyperX / Pulsar 等不会套用相近的新代际产品链接。

## 防止问题回流

- `src/amazon-products.ts` 按产品 slug 保存人工核实的 ASIN、版本与检查日期。
- 商品读取与数据库修复均按 slug 绑定，防止把合法的显示器 ASIN 填到鼠标字段仍被接受。
- 公共 HTML 最后一道处理只接受清单中的 ASIN；未知、占位或未核实旧 Amazon 链接不输出为购买链接。
- 声明 `As an Amazon Associate I earn from qualifying purchases.` 随启用状态公开，显著利益披露保留。
- 保持报价、Offer 和价格历史接口停用，不因为开通归因而恢复抓价或历史追踪。
- 回归覆盖串型、未知 ASIN、清除旧 tag 与搜索参数、型号绑定、真实链接输出和开关行为。

## 发布与验收

发布前预览：`.wrangler/seo-backups/associates-1793705895253/`，11 条记录仅修改 affiliateLinks，不改文章、标题、价格或历史数据。

- 首轮启用发布，Worker `gearlabgaming-production`，Version ID：`70d5baaf-921b-42a7-81cf-d19dc12c406f`。
- 补核无线耳机后再次发布，最终 Version ID：`2f319ecf-ad22-47b8-bd27-fd212c4e3bef`。
- 生产配置已启用 `AMAZON_ASSOCIATES_ENABLED=true`、`AMAZON_ASSOCIATES_TAG=gearlabgaming-20`。
- 已应用 11 条修正并逐条读回验证，备份：`.wrangler/seo-backups/associates-1793706022136/`。
- 再次只读预览剩余 0 条：`.wrangler/seo-backups/associates-1793706228392/`。
- 无线耳机追加 1 次链接写入并读回验证，备份：`.wrangler/seo-backups/associates-1793706561863/`；最终只读预览 0 条待修正：`.wrangler/seo-backups/associates-1793706575952/`。总计修正 11 条不同内容记录，其中耳机记录先撤错链、后补准确链接。
- 类型检查、联盟安全、SEO 路由、348 个 UI 工具类及 45 页生产快照回归全部通过。
- 浏览器验证 RK61 页为正确无线 ASIN，实际显示白色红轴版本说明、tag 和指定身份声明。首轮黑五中心包含 5 个核实商品入口；后续补核无线耳机后共 6 个。
- 1280px 桌面与 390px 手机宽度的黑五页、RK61 产品页无横向溢出。临时视口已恢复。
- 全站自动验收首轮：58 个 sitemap 页面、216 个站内 URL、43 个评论接口通过，5 个产品的 ASIN / tag / 披露绑定检查通过。价格历史接口保持 410。
- 首轮 38 张图片中有 1 张首次返回 500（旧键盘对比文章封面），单独复测已恢复 200 image/webp；保留首轮结果 `results.first-pass.json`，未隐去首次失败。随后全量复测 38 张图片均正常，errors 为空。补核无线耳机后的最终验收另记。
- 无线耳机线上详情已确认只指向 `B0GX1QKC33?tag=gearlabgaming-20`，明确提示黑色 PC / PlayStation 版（非 Xbox），并包含指定身份声明。
- 最终全量验收（2026-11-03 11:52 UTC / 北京时间 19:52）：58 个 sitemap 页面、216 个站内 URL、38 个站内图片、43 个评论接口及 4 个法律页跳转通过；6 个产品的 ASIN 与 tag 绑定正确，全部 sitemap 页面包含指定身份声明，价格历史 3 个测试路径均保持 410，errors 为空。
- 最终结果：`.wrangler/amazon-activation-verification-2026-11-03/results.json`。共 7 个不同 Amazon URL，其中 6 个为正确带 tag 的商品页，另 1 个为不带 tag 的 Amazon 隐私通知。
- 没有点击已上线的带 tag 链接来制造联盟点击，也没有测试下单；Amazon 后台点击归因、合格销售及最终审核仍以账户报告为准。
