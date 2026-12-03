# Amazon Associates 美国站申请就绪审计

审计日期：2026-11-03（Asia/Shanghai）。对象：https://gearlabgaming.com 。

## 结论

站点具备内容站申请的基本形态：公开访问、足够数量的内容、近期更新、相关商品导购。但当前不能判断为已经全面符合 Amazon Associates 要求，建议先修复下述高风险问题，再提交并进入销售考核。

本报告不是 Amazon 的审批决定、法律意见或通过率预测。不采用一般 SEO 分数代表申请资格。尚未申请时缺少 Associate 身份声明和 tag，不单独构成违规；正式参与后必须正确配置。不能在尚未参加项目时谎称已是 Amazon Associate。

## 范围与方法

- 官方英文 Application Review Process、Operating Agreement、Program Policies；英文政策页显示更新于 2026-04-14，运营协议显示更新于 2025-10-15。中文政策存在旧译和地区信息混杂，判断以美国站英文版本为依据。
- 两个独立抓取检查覆盖当前 Sitemap 全部 56 个 URL：19 个英文文章、19 个英文产品、6 个中文产品、5 个分类和 7 个静态/列表页。
- 技术抓取扩展至站内链接，共检查 86 个站内 URL，包含重定向；另独立探测隐私、联系、条款路径。
- 检查的 38 张不同本地图片均为 200，未发现缺失 alt；其中两张 PNG 超过 1 MB，仅列性能改善项。38 个英文内容页的 JSON-LD 修改日期均在最近 60 天内；此为时间信号而非实质更新证明。补充汇总：`/tmp/gearlab-amazon-tech/SUMMARY.md`。
- 浏览器直接验证已上线的黑五聚合页；本地检查模板、购买链接、评论收集、价格与结构化数据实现。
- 不提交评论、不登录账户、不执行远程数据库脚本、不部署；未修改业务代码。新增本审计文档。
- 未验证税务、身份、收款、账户历史、真实销售、流量后台；未做全网抄袭查重或图片授权鉴定。未完成有效移动端尺寸验证或 Core Web Vitals 现场测量，不对这些项目宣称通过。
- 本地证据：`/tmp/glg-content-audit/summary.json`、`/tmp/glg-content-audit/`、`/tmp/gearlab-amazon-tech/results.json`、`/tmp/gearlab-amazon-tech/amazon-links.json`。临时目录不保证长期保留。

## 官方资格对照

| 项目 | 本次状态 | 说明 |
| --- | --- | --- |
| 网站公开可访问 | 基本满足 | Sitemap 全部页面获得 HTML；站内抓取最终均 200，不含额外法律页探测 |
| 内容数量 | 基本满足 | 38 个英文文章/产品页，明显超过官方至少 10 篇的经验参考；10 篇不是保证获批的硬阈值 |
| 最近更新 | 基本满足 | 多篇页面显示 10 月 31 日更新，仓库有相应内容更新；不等于核实全部页面日期真实性 |
| 原创增值 | 部分具备，需整改 | 有手型、握法、选型与取舍分析，但实测承诺矛盾且部分内容模板化；未查重，不能认证所有内容原创 |
| 内容准确、不误导 | 高风险 | 历史最低价、实时跟踪、实测及部分实验式结论缺少证据 |
| 数据/隐私披露 | 发现缺口 | 没发现公开的隐私说明，站点实际收集评论个人信息 |
| Amazon 身份披露 | 入项前需准备 | 当前只有泛联盟披露；参与项目后需按协议清晰显著标识身份 |
| 特殊跟踪链接 | 尚未就绪 | 14 个不同 Amazon URL 均未带 tag；申请前不据此判违规，参与后不能用普通链接代替 |
| 图片/素材授权 | 无法确认 | 存在本地商品图，未见授权台账；不能仅凭本地存储判侵权 |
| 主体/税务/收款/网站所有权 | 无法确认 | 需要申请人真实信息与可核实证明，仓库访问不等同法律所有权 |
| 180 天内 3 笔合格销售 | 尚无法确认 | 注册后考核，不是注册前必须已有销售；个人订单不合格，不得请求亲友刷单 |

## 高风险发现与整改

### A1. 已上线黑五页的优惠承诺缺少支撑

页面：https://gearlabgaming.com/en/black-friday-gaming-deals

可见声明包括 `90-Day Low Verified`、`Direct Stock Alerts`、`Tested Gear Only`、`19 deals verified`。普通产品全部无条件显示 `Black Friday Drop`，重点报价为代码常量。当前 19 个英文产品页的初始 HTML 均显示 `No price history available`；黑五渲染未读取历史核验记录。历史为空不是证明不存在任何离线记录，但本次未得到支持这些承诺的证据。

同一页面同一型号分别显示：LG 649.99 / 899.99 美元，HyperX 99.99 / 149.99 美元，Logitech 119.99 / 159.99 美元，没有清晰区分普通参考价和有效商家现价。Wooting 的重点卡原价与现价相同仍挂 `Verified Low`。

本地定位：`src/index.ts:246`（优惠页）、`src/index.ts:256`（静态报价）、`src/index.ts:304`（标签）、`src/index.ts:338`（普通产品优惠标记）、`src/i18n.ts:27`（承诺文案）。

对应政策：Participation Requirements 1（虚假、欺骗性内容不适合）、2(b)（不得误导价格、商品和促销）。

整改：撤下没有证据的承诺，不把产品目录当优惠目录。无获准数据源时将 Amazon 按钮改为查看商家当前价格，不声称是已生效的具体报价。参考 MSRP/预算分析须注明性质，不冒充当前 Amazon 售价。

### A2. Amazon 当前价格展示与价格追踪有专门限制

英文政策 Participation Requirements 2(b)：价格及库存展示需由 Amazon 提供相应链接，或经 Creators API / PA API 获取并遵守许可。单纯人工访问商品页、写入数据库、加时间戳和免责声明，不能替代该条件。

6(y) 明文：`Unless otherwise agreed by Amazon, your Site must not have price tracking and/or price alerting functionality.`

当前站点已有历史价格 API/前端功能和 Live Deals Tracker / Stock Alerts 宣传，但未发现 Amazon API 接入或价格追踪授权证据。已存在的模型或空历史模块不证明已运行违规追踪；申请前必须确认是否启用、数据源及是否获准。

整改：申请阶段优先禁用/移除追踪与提醒功能及相应承诺。Amazon 价格留在 Amazon 页面展示；以后获得 API 资格并满足当前许可要求后再展示获准数据。需要价格追踪时先取得明确许可，不假设有 API 就自动允许追踪。其他商家数据另按各自规则处理，但不能简单假定站内非 Amazon 追踪不受本条影响。

这也纠正前次方案：人工核价适合作为编辑选品核验，不自动构成 Amazon 当前报价展示或历史追踪的许可。

### A3. 购买链接包含占位商品及商家标签错误

- https://gearlabgaming.com/en/product/razer-viper-mini-signature-edition-review 的 `Buy on Amazon` 指向 `https://amazon.com/dp/B0EXAMPLE`；黑五页也展示该占位链接。
- 黑五页 Wooting 60HE 的 `Check Amazon Deal` 实际指向 `https://wooting.io/zh-CN/wooting-60he-v2`。
- `scripts/update-affiliate-links.ts:7` 把 Wooting 官网写入 `affiliateLinks.amazon`，`src/index.ts:1473` 按字段生成 Amazon 按钮。

这不是“缺 tag”问题，而是明确的链接质量/商家标识问题。需核对全部商品型号、版本、商家与 URL，无法确认的购买入口先隐藏。SUPERLIGHT 2 等几个硬编码 ASIN 尚未取得可靠商品标题，不能报告为已确认型号错配。

### A4. 实测承诺与正文、About 相冲突

https://gearlabgaming.com/en/article/wooting-60he-vs-razer-huntsman-v3-pro 标题为 `Rapid Trigger Tested (2026)`，正文却写 `These are feature references, not evidence of a hands-on test by this site.`，并声明不提供端到端延迟实测结果。

19 个英文产品页面均包含通用 `Tested for Gaming performance, comfort, build, and value`。About 又明确，没有样品、设置、方法和测量数据时不能解释为标准实验测试。部分新文章用 `detailed lab comparisons` 引导读者，但未提供对应实验材料。

整改：统一标题、摘要、正文、模板、JSON-LD 中的证据类型。规格对比写 specification-based comparison / editorial assessment；仅对确有证据的页面标 hands-on/tested。Amazon 不要求每个推荐都必须实测，但不能虚构实测。

### A5. 缺少可发现的数据与隐私说明

https://gearlabgaming.com/en/privacy-policy 返回 404，页脚没有隐私链接，仓库未找到隐私政策内容；并非仅以猜测路径不存在就下结论。评论接口实际收集姓名、可选邮箱并写入数据库（`src/index.ts:703`、`src/index.ts:732`），浏览器还使用 localStorage。

英文 Participation Requirements 3(e) 要求通过隐私政策或其他方式充分披露数据收集、cookies/pixels 等技术、第三方数据使用及依法适用的选择机制。独立 `/privacy-policy` 地址并非唯一允许方式，但当前未找到等效披露。

整改：发布准确反映实际处理的隐私说明，并在页脚和评论提交处可发现。涵盖评论、托管日志、本地存储、第三方商家/Amazon 技术及权利/联系途径。Cookie 弹窗不能代替隐私说明；是否需同意管理应按真实追踪技术与适用法律决定。

### A6. Amazon 身份披露和链接披露尚未就绪

https://gearlabgaming.com/en/affiliate-disclosure 仅有泛联盟说明。产品页利益披露位于购买模块之后，黑五页披露接近底部。

Operating Agreement 第 5 节要求清晰显著的 `As an Amazon Associate I earn from qualifying purchases.` 或协议认可的实质类似声明；同时遵守适用的广告利益披露要求。仅添加 `rel=sponsored` 不向普通读者说明利益关系。

整改：尚未入项时不谎称身份。开始参与、启用特殊链接时同步上线身份声明，并把清楚的佣金说明置于首次购买链接之前/附近，披露页保留详细解释。

## 其他需核查项目

### 素材、引用与事实来源

未发现可确认的 Amazon 用户评论复制实现；本站评分是编辑 10 分制，不应直接当作 Amazon 星级违规。也不能据此证明评分有实测依据。

本地商品图片没有可见来源/授权台账；去白底脚本提到下载的商品图，但不足以证明图源是 Amazon 或没有授权。需记录来源、授权、修改权利，不能把厂商素材称原创实拍。如属于 Amazon Program Content，应按 IP License 处理，不可假定下载到本地后可以永久缓存和加工。

OLED 对比文 https://gearlabgaming.com/en/article/asus-pg27aqdm-vs-lg-27gs95qe-b 含 `reducing operating temperatures by up to 5%` 等结论，却无外部来源或自测方法；黑五文假日退货承诺也未给适用商家条款。应补可追溯依据或移除。

纠正可能误判：OLED 黑五文章正文已把 AW2723DF 标明 Fast IPS alternative；Razer 表格已写 Analog Optical，因此不能说全文把它们误写成 OLED / Hall Effect。可改进的是专题分区、摘要和泛化用语。

### 编辑身份和联系渠道

文章多用团队署名，About 未展示可联系编辑或主体详情。`/en/contact`、`/en/terms` 均 404。独立 Contact/Terms 路径、实名作者、公司注册并不是本次官方材料证明的统一硬门槛，但真实可联系的编辑身份、纠错渠道可增强信任，不要伪造作者资历。

### 抓取与机器人

robots.txt 的 Cloudflare managed 部分对 Amazonbot 写 `Disallow: /`。Amazonbot 不能自动等同于 Associates 审核爬虫，也不能据此断言必拒。部分 Python 客户端获得 403，curl 与浏览器成功，说明可能存在客户端/防护差异，尚未定位原因。上线前检查 Cloudflare 安全事件及 Amazon 实际审核抓取需求，不盲目关闭安全防护，也不承诺改 robots 就可获批。

### 结构化报价与测试

`src/seo.ts:64` / `src/seo.ts:88` 将通用产品价格作为 Offer 价格，URL 优先品牌官网其次 Amazon、货币固定 USD，未绑定商家时效。无可信报价时宜撤掉 Offer，保留符合可见正文的产品/编辑评述数据。

现有路由测试只证明页面能渲染，不覆盖隐私、身份声明、商家/字段一致性、占位 ASIN、报价来源、过期优惠和无证据标签。需加入相应回归用例。上轮本地类型、SEO 策略、路由及 UI 类检查通过不等于 Amazon 合规。

## 申请前行动清单

### P0：先完成，不带着当前问题送审

1. 撤下占位链接，修复官网链接被标 Amazon；对全部购买 URL 做商家/型号人工核验。
2. 移除无证据的最低价、已实测、已核验库存等声明；不把普通参考价自动标降价。
3. 不展示未经获准来源支持的 Amazon 当前报价；禁用未获同意的价格追踪/提醒能力。
4. 上线与实际数据处理相符的隐私披露；提供真实的联系/纠错方式。
5. 修复实测标题与正文冲突，核对商品规格、保修和退货承诺。

### P1：注册并进入项目时完成

1. 提交真实申请主体、税务/收款和全部使用链接的网站地址；确认网站所有权及历史账户限制。
2. 取得项目分配的真实 Tracking ID，通过官方工具生成 Special Links；不使用示例 tag。
3. 同步启用清晰显著的 Amazon 身份声明和购买链接附近的佣金披露。
4. 在 180 天内通过自然用户获得至少 3 笔合格销售；禁止自购、请求亲友/业务关系购买或奖励购买。

### P2：加强审核材料和持续运营

1. 准备 3-5 篇最有原创价值的代表文章，补型号专属分析、引用与真实编辑身份。
2. 建立图片/素材授权台账；对于确认来自 Amazon 的内容按许可调整。
3. 复测公开访问、法律页、外链、披露、报价与机器人兼容性。
4. 后续如接 API，核实获准 API 的现行资格、缓存、时间戳、内容声明等要求；API 接入不自动取得追踪/提醒许可。

## 不应作为拒绝理由的推断

- 不把 500 个社交粉丝要求套到独立网站申请。
- 不编造独立网站必须达到的固定月访问量或必须满某个域龄。
- 不把全站实测、全部原创摄影、公司注册、独立 Contact/Terms 路径当作本次材料证明的统一硬门槛。
- 不把申请前没有 tag / Amazon 身份声明直接判为违规。
- 不把通用 10 分制编辑评分等同 Amazon 用户星级。
- 不把 Impact 申请未成功当作 Amazon 不合格证据。
- 不以本次抓取成功保证 Amazon 审核机器人一定能访问，不保证批准或收益。

## 官方依据

- Application Review Process：https://affiliate-program.amazon.com/help/node/topic/G8TW5AE9XL2VX9VM
- Operating Agreement（第 4、5、11、12 节）：https://affiliate-program.amazon.com/help/operating/agreement
- Program Policies（Participation Requirements 1、2(b)、3(e)、6(t)、6(y)；IP License）：https://affiliate-program.amazon.com/help/operating/policies

使用以上美国站页面时应选择 English / United States，并在实际申请时再次确认最新条款。
