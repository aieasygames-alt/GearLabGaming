# Amazon Associates 整改实施记录

日期：2026-11-03。对应审计：`docs/amazon-associates-audit-2026-11-03.md`。

## 当前状态

本地代码与回归验证已完成。首次整改发布已部署生产 Worker，并将 14 条内容修正写入远程 D1、逐条读回验证。此后站长已完成 Amazon 注册，提供 `gearlabgaming-20` 并授权启用。最新按站长“以原链接商品为准”的要求，修正 5 个产品主体及其关联内容，再更新 14 条记录；目前为 9 个核实产品提供 Amazon 推广链接。有线 Nova Pro / RK61 已取代此前无线版的选择。最新记录见 `docs/amazon-product-identity-corrections-2026-11-03.md`；此前启用记录保留于 `docs/amazon-links-activation-2026-11-03.md`。获得 ID 不等于最终审核通过。现有工作区改动和图片保留，未提交 Git commit。

站长已指定使用 gachiawiki@gmail.com，已在 wrangler.toml 的开发和生产环境中配置 CONTACT_EMAIL，用于公开编辑纠错和隐私请求。配置检查通过，线上联系与隐私页面均已显示邮箱；邮箱实际收发能力仍需站长验证。

## 五项实施结果

### 1. 内容可信度与链接

- 黑五中心改为购买指南：取消硬编码促销价、折扣、低价认证、实测徽章和库存提醒承诺。普通产品不再自动称为优惠。
- 过滤 B0EXAMPLE 占位商品、搜索结果页和审计中未核实的三个硬编码 ASIN。不猜测替代 ASIN。
- 修复 Wooting 官方网址被存入 amazon 字段的展示：归入 official，按钮不再标 Amazon。其他陌生主机不自动认作官方。
- 统一标题、摘要、正文和结构化内容中的审计相关实测表述。两篇黑五文章改为选型与购买条件清单，不承诺促销、配送、退款期限；OLED 对比去掉无出处的温降百分比和泛化烧屏保修结论。
- `src/content-corrections.ts` 在公共内容读取时统一应用修正，保护尚未清理的 CMS 存量数据。黑五正文替换只匹配已审计旧稿的特征，后续干净的 CMS 正文不会被无条件覆盖。
- 这些链接过滤属于已知坏链处理和 URL 校验，不是对剩余商品真实型号、库存或商家资质的认证；素材授权仍需站长核实。

### 2. Amazon 报价和追踪

- 产品详情、列表、首页、分类、文章关联商品和对比表不再展示通用产品价格为商家现价。
- 移除基于旧参考价的产品价格筛选、排序和 Under $100 入口，避免与报价停用状态冲突。
- 公开价格历史接口返回 410，移除前端历史组件和请求。后台历史记录保留，不删除数据。
- 产品 JSON-LD 不再把通用 price 与购买链接拼成 Offer。
- 不增加抓价器、实时库存或价格提醒；未来接入 API 不自动等于取得追踪许可。

### 3. 隐私与联系

- 新增英文 `/en/privacy-policy`、`/en/contact`，无语言前缀与其他语言路径跳转至英文版本；页脚与评论提交处可发现。
- 隐私说明涵盖评论姓名、可选邮箱、内容、评分、数据库、IP 限流、Cloudflare、localStorage、外部字体/图片、商家和联盟技术、保存与删除选择。
- 修复额外发现的问题：公开评论响应此前直接返回完整 author 对象，其中可能含邮箱；现在仅返回显示名。
- 联系邮箱由 CONTACT_EMAIL 配置并校验语法，避免臆造。没有邮箱时提供真实可用的产品评论纠错路径，但隐私页明确标识私密联系渠道尚未配置，不伪装为可申请就绪。
- 未擅自编造经营主体、保留期限、作者履历或素材授权。

### 4. 入项开关、归因和披露

- 新增 AMAZON_ASSOCIATES_ENABLED、AMAZON_ASSOCIATES_TAG 配置，默认关闭。不使用环境中的旧 tag 或示例 tag 冒充归因。
- 开关开启且有格式正确的美国站 tag 后，统一替换公共 HTML 中合格 Amazon 商品链接的 tag，并显著加入指定身份声明。
- 未启用时不显示 `As an Amazon Associate`，已有链接中旧的 tag 会被移除。
- 公共 HTML 首个购买链接之前有显著利益披露。Amazon 隐私政策链接不被当作购买链接过滤或加 tag。
- `npm run check:associates` 检查邮箱、开关开启时的 tag，并拒绝明显的示例邮箱/test tag。它只能检查配置，不能证明账号归属、许可、身份、税务或收款资格。
- Worker 本地开发配置应放 `.dev.vars`；生产使用 Wrangler secrets/vars。`.env.example` 只是说明，Wrangler 不会自动把它当运行时配置。

### 5. 复核与申请准备

- 新增纯函数安全测试与路由断言：坏链、错字段、tag 开关、显著披露、隐私页面、邮箱不泄露、价格历史停用、无 Offer、无虚假标签。
- 增加基于生产只读快照的本地页面验证脚本；本次 45 个渲染页面通过。
- GitHub 部署工作流新增类型、联盟安全、SEO 与 UI 审计步骤。
- 准备 guarded D1 修复脚本，默认预览，备份原始记录和计划。应用前检查原始 data、title、updated_at，应用后读回验证；并发冲突立即停止，已验证的前序修改不会自动回滚，备份用于人工恢复。
- 修复后的旧内容发布脚本复用同一修正逻辑，防止重新写入被审计的问题文案。旧 update:affiliate 命令现在走预览式修复，而非直接写死商品链接。
- 实际提交申请、税务/收款、Tracking ID、图片授权和 180 天内合格销售仍是站长/账户侧事项，不在本次代码测试中假装通过。

## 验证记录

以下通过：

```sh
npm run build
npm run test:associates
npm run test:seo
npm run audit:ui
git diff --check
npx tsx scripts/verify-associates-snapshot.ts .wrangler/seo-backups/associates-1793699521358/before.json
```

UI 工具类审计：348 个类。路由测试沿用最小 D1 fixture，CMS 初始化有预期的迁移写入能力日志与 CORS 未设置警告，测试最终通过；不据此声明生产迁移或跨域配置已验证。

浏览器本地快照检查：黑五页桌面宽度 1280px，无横向溢出；390px 窄屏实际宽度检查通过，无横向溢出。部分商品图仅存在生产 R2，本地预览未完整加载它们；没有将本地图片检查视为线上图片验收。浏览器尺寸覆盖已恢复。没有新的线上性能/完整站点验收结论。

远程只读预览：读取生产文章和产品记录，未执行更新。随后用同一快照复算，最终 14 条内容/链接修改计划保存于：

`.wrangler/seo-backups/associates-1793699861504/planned.json`

它不是价格历史删除计划，也不代表已应用。正式写入应先重新预览当前数据库，不直接重放旧快照。

## 发布执行记录

- 已获站长明确授权，执行 `npx wrangler deploy --env production`，发布到 gearlabgaming.com 与 www.gearlabgaming.com。
- 生产 Worker：`gearlabgaming-production`；Version ID：`f1cd3ac2-381e-4dd6-ba44-b02715b41f47`。
- 发布配置显式设置 `AMAZON_ASSOCIATES_ENABLED = "false"`；未配置 Tracking ID。
- 发布前预览 14 条修正：`.wrangler/seo-backups/associates-1793704018879/`。
- 发布后执行 `npm run repair:associates -- --apply`，14 条均读回验证成功，备份：`.wrangler/seo-backups/associates-1793704074508/`。未删除价格历史或其他记录。
- 再次执行只读预览，剩余 0 条修正：`.wrangler/seo-backups/associates-1793704209998/`。
- 发布前类型、联盟安全、SEO 路由、348 个 UI 工具类及 45 页面生产快照回归全部通过。

## 发布后线上验收

验收时间：2026-11-03 11:11 UTC（北京时间 19:11）。记录：`.wrangler/production-verification-2026-11-03/results.json`。

- sitemap 包含 58 个页面；从 sitemap 页面发现并检查共 216 个站内 URL（含查询参数），最终响应全部为 200。
- 38 个站内图片 URL 均返回 200 与 image 类型；黑五中心浏览器检查未发现损坏图片。
- 联系和隐私页面均返回 200，并包含正确的 `mailto:gachiawiki@gmail.com`。4 个无前缀/中文法律页路径跳转到正确英文页面。
- 58 个 sitemap 页面未发现审计列出的占位 ASIN、虚假低价/实测标签、价格历史前端请求、Offer 结构化报价或 Amazon Associate 身份声明。
- 检查到 9 个不同 Amazon URL（含隐私通知），无 tag；购买 URL 满足 HTTPS、ASIN 路径及已知坏链过滤规则。此次没有向商家下单，也未将 URL 语法检查冒充对应商品型号、库存、价格或外部可达性认证。
- 43 个内容评论读取接口返回 200；读取到 3 条公开评论，响应未包含作者邮箱或其他私密作者字段。未提交测试评论或创建线上测试数据。
- 价格历史根路径、单层和多层路径均返回 410。
- 搜索 `wooting` 返回 8 条结果，标题使用修正后的 Compared / Buying Checklist，无旧 Tested 标题。
- www 首页正确跳转到主域名并返回 200；robots.txt 返回 200。
- 浏览器实际检查黑五中心：1280px 桌面及 390px 移动端无横向溢出。临时视口已重置；联系、隐私页面可见正确内容，检查到的浏览器 error 日志为空。
- 自动验收结果 errors 为空。邮箱实际收发、图片授权和 Amazon 账户资格不在此次自动验收的证明范围内。

## 原定发布顺序（已执行发布与数据修正）

1. 已完成：按站长指定配置公开编辑与隐私联系邮箱 gachiawiki@gmail.com；上线后仍需验证邮件收发。
2. 维持 AMAZON_ASSOCIATES_ENABLED=false，直到真实参加项目并拿到自己的 Tracking ID。用实际配置运行 check:associates。
3. 确认允许发布 Worker 和应用数据库修正；重新预览 `npm run repair:associates`，检查新的备份与 planned.json。
4. 部署经过测试的 Worker，再执行 `npm run repair:associates -- --apply`。运行时修正可先保护旧数据，但不能代替存储修复和读回验证。
5. 对线上隐私/联系、重点产品、两篇黑五文、价格历史 410、公开评论邮箱、所有购买按钮进行验收，再决定提交 Amazon 申请。

生产部署命令是 `npx wrangler deploy --env production`。不要误用默认 development 环境。本次已获确认并执行生产部署与 --apply；Amazon 申请仍由站长在账户侧完成。
