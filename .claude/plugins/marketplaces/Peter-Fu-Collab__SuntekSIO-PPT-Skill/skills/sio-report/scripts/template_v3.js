const pptxgen = require("pptxgenjs");

const pres = new pptxgen();
pres.layout = "LAYOUT_16x9";
pres.author = "SunTek SIO";
pres.title = "02 行业新技术 - 2026年4月";

// === Color System ===
const C = {
  BG: "0A1118",
  HEADER: "0F1923",
  TAG_BG: "2D7DD2",
  BLUE: "2D7DD2",
  GREEN: "00B388",
  ORANGE: "E87722",
  RED: "C0392B",
  PURPLE: "7C3AED",
  NAVY: "1A4A8A",
  TEXT: "C8D6E5",
  MUTED: "8898AA",
  WHITE: "FFFFFF",
  INSIGHT: "7EB8DA",
  CARD: "111D29",
  BORDER: "2A3A4D",
  DARK: "0D1820",
};

// Page dimensions
const PW = 10, PH = 5.625;

// === Header ===
function addHeader(slide, title, pageNum) {
  slide.background = { color: C.BG };
  slide.addShape(pres.shapes.RECTANGLE, { x: 0, y: 0, w: PW, h: 0.78, fill: { color: C.HEADER } });
  slide.addShape(pres.shapes.RECTANGLE, { x: 0.35, y: 0.23, w: 1.45, h: 0.32, fill: { color: C.TAG_BG } });
  slide.addText("02 行业新技术", { x: 0.35, y: 0.23, w: 1.45, h: 0.32, fontSize: 9, fontFace: "Calibri", bold: true, color: C.WHITE, align: "center", valign: "middle", margin: 0 });
  slide.addText(title, { x: 2.00, y: 0, w: 7.60, h: 0.78, fontSize: 18, fontFace: "Calibri", bold: true, color: C.WHITE, valign: "middle", margin: 0 });
  slide.addText(String(pageNum), { x: 9.30, y: 5.28, w: 0.50, h: 0.25, fontSize: 8, fontFace: "Calibri", color: C.MUTED, align: "center", margin: 0 });
}

// === Subtitle bar ===
function addSub(slide, text) {
  slide.addShape(pres.shapes.RECTANGLE, { x: 0.35, y: 0.88, w: 9.30, h: 0.42, fill: { color: C.CARD } });
  slide.addText(text, { x: 0.50, y: 0.88, w: 9.00, h: 0.42, fontSize: 10, fontFace: "Calibri", color: C.BLUE, valign: "middle", margin: 0 });
}

// === Stat box ===
function addStat(slide, x, y, w, h, val, label, color) {
  slide.addShape(pres.shapes.RECTANGLE, { x, y, w, h, fill: { color: C.CARD } });
  slide.addShape(pres.shapes.RECTANGLE, { x, y, w, h: 0.03, fill: { color } });
  slide.addText(val, { x, y: y + 0.04, w, h: h * 0.50, fontSize: 22, fontFace: "Calibri", bold: true, color, align: "center", valign: "middle", margin: 0 });
  slide.addText(label, { x, y: y + h * 0.52, w, h: h * 0.45, fontSize: 7, fontFace: "Calibri", color: C.MUTED, align: "center", valign: "middle", margin: 0 });
}

// === Section title (left accent) ===
function addSection(slide, x, y, w, h, title, color) {
  slide.addShape(pres.shapes.RECTANGLE, { x, y, w, h, fill: { color: C.CARD } });
  slide.addShape(pres.shapes.RECTANGLE, { x, y, w: 0.05, h, fill: { color } });
  slide.addText(title, { x: x + 0.15, y, w: w - 0.20, h: 0.28, fontSize: 10, fontFace: "Calibri", bold: true, color, valign: "middle", margin: 0 });
}

// === Bullet list inside section ===
function addBullets(slide, x, y, w, h, items) {
  const runs = items.map((item, i) => {
    if (typeof item === "string") {
      return { text: item, options: { fontSize: 8, fontFace: "Calibri", color: C.TEXT, breakLine: i < items.length - 1 } };
    }
    return { text: item.text, options: { fontSize: item.size || 8, fontFace: "Calibri", color: item.color || C.TEXT, bold: item.bold || false, breakLine: i < items.length - 1 } };
  });
  slide.addText(runs, { x, y, w, h, valign: "top", margin: 0, lineSpacingMultiple: 1.15 });
}

// === Insight bar ===
function addInsight(slide, x, y, w, text) {
  slide.addShape(pres.shapes.RECTANGLE, { x, y, w, h: 0.32, fill: { color: C.DARK } });
  slide.addText(text, { x: x + 0.08, y, w: w - 0.16, h: 0.32, fontSize: 8, fontFace: "Calibri", color: C.INSIGHT, valign: "middle", margin: 0 });
}

// ============================================================
// SLIDE 1: Agentic Commerce 全景
// ============================================================
const s1 = pres.addSlide();
addHeader(s1, "Agentic Commerce全景：三大阵营已成型，购物入口正在迁移", 10);
addSub(s1, "2026年Q1，AI购物从概念验证进入基础设施竞赛阶段 — 平台选择将决定未来3年的流量归属");

// Comparison table
const th = { fill: { color: "1A2B3C" }, color: C.WHITE, bold: true, fontSize: 8, fontFace: "Calibri", align: "center", valign: "middle" };
const td = (alt) => ({ fill: { color: alt ? C.DARK : C.CARD }, color: C.TEXT, fontSize: 7.5, fontFace: "Calibri", valign: "middle" });
const tdc = (alt) => ({ ...td(alt), align: "center" });

const t1rows = [
  [{ text: "", options: th }, { text: "Amazon 封闭阵营", options: { ...th, color: C.RED } }, { text: "Google+Shopify 开放阵营", options: { ...th, color: C.GREEN } }, { text: "OpenAI+Stripe 阵营", options: { ...th, color: C.ORANGE } }],
  [{ text: "核心产品", options: { ...td(false), bold: true } }, { text: "Rufus（3亿用户）\nBuy for Me / Alexa+\nShop Direct（3.11扩展）", options: tdc(false) }, { text: "UCP协议（1.11 NRF）\nAgentic Storefronts\nSimGym / Tinker", options: tdc(false) }, { text: "ACP协议 + ChatGPT购物\n新体验（3.25上线）\nStripe MPP支付层", options: tdc(false) }],
  [{ text: "合作伙伴", options: { ...td(true), bold: true } }, { text: "自建闭环\n起诉Perplexity获禁令", options: tdc(true) }, { text: "Shopify/Walmart/Target\nEtsy/Wayfair/20+零售商", options: tdc(true) }, { text: "Target/Sephora/Nordstrom\nBest Buy/Walmart App\nVisa/Mastercard/Anthropic", options: tdc(true) }],
  [{ text: "Agent策略", options: { ...td(false), bold: true } }, { text: "屏蔽外部Agent\nrobots.txt删6亿商品\n自建Agent购物层", options: tdc(false) }, { text: "开放协议\n所有Shopify店铺自动接入\nAI订单+11x / 流量+7x", options: tdc(false) }, { text: "放弃Instant Checkout\n零售商自建ChatGPT App\n保护卖家关系", options: tdc(false) }],
  [{ text: "数据模式", options: { ...td(true), bold: true } }, { text: "封闭：Rufus专用优化\nSponsored Prompts广告", options: tdc(true) }, { text: "开放：UCP统一Feed\nMerchant Center接入", options: tdc(true) }, { text: "混合：ACP标准化\n+各零售商自有数据", options: tdc(true) }],
];
s1.addTable(t1rows, { x: 0.35, y: 1.42, w: 9.30, colW: [0.95, 2.78, 2.78, 2.79], border: { pt: 0.5, color: C.BORDER }, rowH: [0.26, 0.55, 0.48, 0.55, 0.42] });

// Bottom 3 stat + insight
addStat(s1, 0.35, 4.82, 2.10, 0.72, "80%", "消费者接受AI代为结账\n(+136% YoY)", C.BLUE);
addStat(s1, 2.60, 4.82, 2.10, 0.72, "~1%", "实际使用Agent完成购买\n(Morgan Stanley)", C.ORANGE);
addStat(s1, 4.85, 4.82, 2.10, 0.72, "75%", "NRF零售商正在实施\nAgentic Commerce", C.GREEN);
addInsight(s1, 7.10, 4.82, 2.55, "WP定位：开放协议层的\n\"Agent-native全球购物API\"");

// ============================================================
// SLIDE 2: 支付基础设施
// ============================================================
const s2 = pres.addSlide();
addHeader(s2, "AI Agent支付基础设施：从\"替人选\"到\"替人付\"的最后一公里", 11);
addSub(s2, "Stripe MPP（3.18）让Agent拥有自己的钱包 — Visa/OpenAI/Anthropic/Mastercard/Shopify已接入，Forbes评\"M2M commerce era\"");

// Left: MPP details
addSection(s2, 0.35, 1.42, 4.55, 2.80, "Stripe MPP 机器支付协议（3.18发布）", C.BLUE);
addBullets(s2, 0.55, 1.72, 4.20, 2.45, [
  { text: "核心架构", bold: true, color: C.BLUE, size: 9 },
  "与Tempo区块链共建，Stripe+Paradigm联合开发的开放标准",
  "支持USDC稳定币 + 信用卡 + BNPL，500ms内结算",
  "Session机制：Agent预授权消费额度 → 流式微支付 → 批量结算",
  "无需每笔链上交易，千次API调用聚合为一笔结算",
  { text: "生态进展", bold: true, color: C.BLUE, size: 9 },
  "100+服务已接入MPP支付目录（模型/开发工具/计算/数据）",
  "Browserbase：Agent按次付费启动无头浏览器",
  "PostalForm：Agent付费打印和邮寄实体信件",
  "Stripe现有商户几行代码即可接入，零迁移成本",
  { text: "竞争格局", bold: true, color: C.BLUE, size: 9 },
  "x402：HTTP原生稳定币微支付（Stripe也支持）",
  "Google AP2：授权框架（验证Agent花钱的权限）",
  "Visa/Mastercard：自研Agent支付标准，计划强制要求",
]);

// Right: protocol comparison + WP implications
addSection(s2, 5.15, 1.42, 4.50, 1.55, "支付协议能力对比", C.GREEN);
const payTable = [
  [{ text: "", options: th }, { text: "MPP", options: { ...th, color: C.BLUE } }, { text: "x402", options: th }, { text: "AP2", options: th }],
  [{ text: "支付方式", options: { ...td(false), bold: true, fontSize: 7 } }, { text: "法币+稳定币+BNPL", options: { ...tdc(false), fontSize: 7 } }, { text: "仅稳定币", options: { ...tdc(false), fontSize: 7 } }, { text: "授权框架", options: { ...tdc(false), fontSize: 7 } }],
  [{ text: "微支付", options: { ...td(true), bold: true, fontSize: 7 } }, { text: "Session聚合", options: { ...tdc(true), fontSize: 7 } }, { text: "每笔链上", options: { ...tdc(true), fontSize: 7 } }, { text: "N/A", options: { ...tdc(true), fontSize: 7 } }],
  [{ text: "生态背书", options: { ...td(false), bold: true, fontSize: 7 } }, { text: "Stripe+Visa+OpenAI", options: { ...tdc(false), fontSize: 7 } }, { text: "开源社区", options: { ...tdc(false), fontSize: 7 } }, { text: "Google", options: { ...tdc(false), fontSize: 7 } }],
];
s2.addTable(payTable, { x: 5.25, y: 1.72, w: 4.30, colW: [0.90, 1.20, 0.95, 1.25], border: { pt: 0.5, color: C.BORDER }, rowH: [0.24, 0.26, 0.26, 0.26] });

// WP box
addSection(s2, 5.15, 3.10, 4.50, 1.12, "对WP的战略意义", C.ORANGE);
addBullets(s2, 5.35, 3.40, 4.20, 0.78, [
  { text: "Stripe MPP接入已在P0 TODO", bold: true, color: C.WHITE, size: 9 },
  "WP接入MPP → Agent可直接用钱包支付 → 购物闭环打通",
  { text: "Amazon封杀外部Agent的流量需要出口 = WP的机会", color: C.ORANGE, size: 8 },
  "WP成为开放协议层的Agent支付管道，对接MPP+UCP+ACP",
]);

// Bottom stats
addStat(s2, 0.35, 4.40, 2.30, 0.72, "$3-5T", "2035年美国Agent\n支付规模预估(Flagship)", C.BLUE);
addStat(s2, 2.80, 4.40, 2.30, 0.72, "100+", "已接入MPP的\n服务和平台", C.GREEN);
addStat(s2, 5.25, 4.40, 2.20, 0.72, "500ms", "MPP单笔\n结算速度", C.ORANGE);
addInsight(s2, 7.60, 4.40, 2.05, "Forrester: \"微支付领域\n的转折点\"");

// ============================================================
// SLIDE 3: 商品数据AI可读性 → StoryLab
// ============================================================
const s3 = pres.addSlide();
addHeader(s3, "商品数据「AI可读性」：从SEO到GEO，流量逻辑正在重写", 12);
addSub(s3, "AI Agent不看营销文案，它读结构化数据 — 数据填充率95%+的商家AI Agent可见度显著高于竞争对手");

// Stats row
addStat(s3, 0.35, 1.42, 1.75, 0.78, "302%", "AI引荐电商流量\n同比增长", C.BLUE);
addStat(s3, 2.20, 1.42, 1.75, 0.78, "58%", "消费者已用AI\n替代传统搜索", C.GREEN);
addStat(s3, 4.05, 1.42, 1.75, 0.78, "4,700%", "购物类AI搜索\n增长(Jul24→Jul25)", C.ORANGE);
addStat(s3, 5.90, 1.42, 1.75, 0.78, "$5,950亿", "AI影响零售额\n(Euromonitor)", C.RED);
addStat(s3, 7.75, 1.42, 1.90, 0.78, "11x", "Shopify AI订单\n增长(Jan25→Jan26)", C.PURPLE);

// Left column: industry dynamics
addSection(s3, 0.35, 2.35, 4.55, 2.55, "行业动态", C.BLUE);
addBullets(s3, 0.55, 2.65, 4.20, 2.15, [
  { text: "PayPal收购Cymbio — AI商品数据中间件", bold: true, color: C.BLUE, size: 9 },
  "商品→自动格式化→分发到ChatGPT/Perplexity/Gemini/Copilot",
  "实时同步库存/价格，订单回传原厂系统。A&F/Newegg/Fabletics已上线",
  { text: "Shopify Agentic Storefronts 默认开启", bold: true, color: C.GREEN, size: 9 },
  "所有店铺自动接入ChatGPT/Gemini/Copilot，无需手动开启",
  "AI流量+7x，AI订单+15x。UCP协议自动同步商品目录",
  { text: "GEO评估六维度（Mirakl）", bold: true, color: C.ORANGE, size: 9 },
  "结构化数据(权重最高) > 属性丰富度 > 定价 > 评价 > 可用性 > 品牌权威",
  { text: "Schema.org收紧", bold: true, color: C.RED, size: 9 },
  "Google废弃FAQ/HowTo schema，仅Product/Offer/Rating/Review有效",
  { text: "AI产品图片爆发", bold: true, color: C.PURPLE, size: 9 },
  "2026年底预计40%电商服饰listing将使用AI生成图片（$8-30/月 vs $500-2000/次）",
]);

// Right: SunTek implications
addSection(s3, 5.15, 2.35, 4.50, 2.55, "对三态的启示", C.ORANGE);
addBullets(s3, 5.35, 2.65, 4.20, 1.85, [
  { text: "StoryLab 升级方向", bold: true, color: C.WHITE, size: 9 },
  "从Listing文案生成 → AI-ready结构化商品数据生成",
  "输出JSON-LD schema，确保GTIN/品牌/可用性/价格等核心字段95%+填充率",
  "对标Cymbio：自动格式化+多AI平台分发能力",
  "AI产品图片/视频生成能力（对标Shopify Tinker）",
  { text: "MCP Server = 三态版Cymbio", bold: true, color: C.WHITE, size: 9 },
  "让AI Agent直接查询WP商品目录，100万+SKU的结构化程度=核心竞争力",
  { text: "新指标体系", bold: true, color: C.WHITE, size: 9 },
  "建立AI Citations Rate追踪，评估商品在ChatGPT/Perplexity的引用率",
  "从CTR/CVR → GEO Score，监控AI Agent可见度",
]);
addInsight(s3, 5.15, 4.58, 4.50, "关键问题：三态100万+SKU的\"AI可读\"程度是否达到95%+数据填充率标准？");

// ============================================================
// SLIDE 4: 跨境合规+关税风暴 → ERiC
// ============================================================
const s4 = pres.addSlide();
addHeader(s4, "跨境合规+关税风暴：De Minimis已死，AI合规从可选到必须", 13);
addSub(s4, "美国$800免税额全球暂停+EU取消€150免征 — 所有跨境包裹都需要精准HS编码，AI合规成基础设施");

// Top: De minimis timeline
addSection(s4, 0.35, 1.42, 5.85, 1.50, "De Minimis死亡时间线 — 跨境电商成本结构剧变", C.RED);
addBullets(s4, 0.55, 1.72, 5.55, 1.10, [
  { text: "2025.5 美国暂停对中国/香港的$800免税额", bold: true, color: C.RED, size: 8 },
  { text: "2025.8 扩展至全球所有国家 — 13.6亿个包裹/年失去免税资格", color: C.TEXT, size: 8 },
  { text: "2026.2 行政令锁定永久化，无过渡期，无替代方案", bold: true, color: C.RED, size: 8 },
  { text: "影响：中国→美国电商出口量暴跌52%(YoY)，UPS中美航线日均量-34.8%", color: C.TEXT, size: 8 },
  { text: "每单成本翻倍：关税10-54% + MPF + 经纪费（原免税→现全额征收）", color: C.ORANGE, size: 8 },
  { text: "2026.7.1 EU取消€150关税免征，IOSS每行项€3，HS编码错误关税差5.5%", bold: true, color: C.ORANGE, size: 8 },
]);

// Right top: Zonos
addSection(s4, 6.35, 1.42, 3.30, 1.50, "Zonos AI 六件套（3.18）", C.BLUE);
addBullets(s4, 6.55, 1.72, 3.00, 1.10, [
  { text: "Classify", bold: true, color: C.BLUE, size: 8 }, "HS编码分类与验证",
  { text: "Country of Origin", bold: true, color: C.BLUE, size: 8 }, "产地推断与验证",
  { text: "Customs Value", bold: true, color: C.BLUE, size: 8 }, "市场价值估算与验证",
  { text: "Customs Description", bold: true, color: C.BLUE, size: 8 }, "ICS2合规海关描述",
  { text: "Vision", bold: true, color: C.BLUE, size: 8 }, "拍照即出完整合规数据",
  { text: "Greenlight", bold: true, color: C.BLUE, size: 8 }, "出口准备度五项检查",
]);

// Bottom left: industry trends
addSection(s4, 0.35, 3.08, 4.55, 1.60, "行业合规趋势", C.GREEN);
addBullets(s4, 0.55, 3.38, 4.20, 1.20, [
  { text: "Zonos数据：5万商品/小时，90%+准确率，被美国CBP选中CSOP试点", color: C.TEXT, size: 8 },
  { text: "35万次Prepay App安装，50,000+商户覆盖200+国家", color: C.TEXT, size: 8 },
  { text: "Shopify Managed Markets内置HS编码自动分配 — 平台级合规成标配", color: C.TEXT, size: 8 },
  { text: "World Customs Journal发表AI海关风险评估论文：可解释AI+实时价值链验证", color: C.TEXT, size: 8 },
  { text: "CBP已征收超$10亿关税（自de minimis暂停以来，截至2025.12）", color: C.ORANGE, size: 8 },
]);

// Bottom right: ERiC implications
addSection(s4, 5.15, 3.08, 4.50, 1.60, "对ERiC的战略机会", C.ORANGE);
addBullets(s4, 5.35, 3.38, 4.20, 0.95, [
  { text: "ERiC + Zonos = 互补关系（非竞争）", bold: true, color: C.WHITE, size: 9 },
  "Zonos管\"能不能过关\"（海关合规），ERiC管\"能不能上架\"（商品合规）",
  "可考虑集成Zonos API作为ERiC的HS编码+海关数据源",
  { text: "De minimis死亡 = ERiC的市场机会", bold: true, color: C.WHITE, size: 9 },
  "所有跨境包裹都需精准HS编码 → ERiC+AI归类能力=差异化卖点",
  "帮卖家减少EU/US新规下的隐性成本（HS编码错误代价极高）",
]);
addInsight(s4, 5.15, 4.38, 4.50, "平台合规内置化趋势下，ERiC作为独立合规层的差异化在于深度+跨平台覆盖");

// Bottom stats
addStat(s4, 0.35, 4.82, 2.30, 0.72, "52%", "中国→美国电商\n出口量暴跌(YoY)", C.RED);
addStat(s4, 2.80, 4.82, 2.20, 0.72, "$10亿+", "CBP已征收关税\n(de minimis暂停后)", C.ORANGE);

// ============================================================
// SLIDE 5: 跨境AI工具生态 + MCP
// ============================================================
const s5 = pres.addSlide();
addHeader(s5, "跨境AI工具生态速览 + MCP Server动态", 14);
addSub(s5, "平台原生AI工具大爆发 + 独立工具百花齐放 + MCP正在成为电商AI基础设施标准");

// Column 1: Platform AI
addSection(s5, 0.35, 1.42, 3.00, 2.60, "平台原生AI工具", C.BLUE);
addBullets(s5, 0.55, 1.72, 2.70, 2.25, [
  { text: "Shopify（150+更新）", bold: true, color: C.BLUE, size: 8 },
  "Sidekick: 主动建议不等提问",
  "Tinker: 100个AI创作工具合一",
  "SimGym: 虚拟AI购物者AB测试",
  "Knowledge Base: 控制AI如何回答品牌问题",
  "Agentic Storefronts: 默认接入全平台",
  { text: "TikTok Shop", bold: true, color: C.ORANGE, size: 8 },
  "GMV Max: AI广告(7.5万关键词调整/campaign)",
  "Logistics AI Assistant: 物流智能助手",
  "3.31强制FBT物流，向墨西哥扩展跨境",
  "Bazaarvoice集成：评论同步到TikTok Shop",
  { text: "Amazon", bold: true, color: C.RED, size: 8 },
  "Rufus(底层Claude): 3亿用户, 转化+60%",
  "Shop Direct: 第三方商品Feed接入(3.11)",
  "Sponsored Prompts: Agent广告位",
]);

// Column 2: Independent tools
addSection(s5, 3.50, 1.42, 3.15, 2.60, "独立AI工具", C.GREEN);
addBullets(s5, 3.70, 1.72, 2.85, 2.25, [
  { text: "AI产品图片/视频", bold: true, color: C.GREEN, size: 8 },
  "Photoroom/WearView/iCreat AI/Pebblely",
  "$8-30/月替代$500-2000/次传统拍摄",
  "40%服饰listing将用AI图片(2026年底)",
  "Higgsfield AI: 产品视频广告自动生成",
  { text: "AI Listing/内容", bold: true, color: C.GREEN, size: 8 },
  "Helium 10 AI Listing Builder:",
  "  关键词智能+Rufus语义理解联合优化",
  "Jasper: 品牌一致性AI文案($49/月)",
  "跨境Listing AI Chrome插件: 20+供应商平台",
  { text: "AI分析/运营", bold: true, color: C.GREEN, size: 8 },
  "Revuze(3.4): TikTok Shop销售+创作者+反馈AI分析",
  "CommerceIQ: 4个零售AI Agent(内容/销售/货架/广告)",
  "Jliveo(4.1): B2B跨境AI平台(采购+代发+履约)",
]);

// Column 3: MCP ecosystem
addSection(s5, 6.80, 1.42, 2.85, 2.60, "MCP Server生态", C.PURPLE);
addBullets(s5, 7.00, 1.72, 2.55, 2.25, [
  { text: "电商MCP Server", bold: true, color: C.PURPLE, size: 8 },
  "WooCommerce MCP（官方）",
  "  WordPress/WC商品/订单管理",
  "Magento MCP（Magenable开源）",
  "  Adobe Commerce全API封装",
  "Stripe MCP Server",
  "  支付基础设施Agent交互",
  "Apify MCP Server",
  "  爬虫自动化，竞品监控",
  { text: "CMS/平台MCP", bold: true, color: C.PURPLE, size: 8 },
  "Strapi原生MCP（插件可注册AI工具）",
  "GitHub Repo MCP（代码库分析）",
  { text: "趋势", bold: true, color: C.PURPLE, size: 8 },
  "MCP成为AI↔电商系统的标准接口",
  "150个工具定义消耗2-3K token/轮",
]);

// Bottom insight bar
addInsight(s5, 0.35, 4.15, 9.30, "对三态：MCP Server布局时机正确 / StoryLab可对标Tinker内容生成 / TikTok强制物流对SFC的启示 / Helium 10的Listing优化思路值得ERiC+StoryLab参考");

// Bottom: key numbers
addStat(s5, 0.35, 4.60, 1.85, 0.68, "150+", "Shopify Winter'26\n更新数量", C.BLUE);
addStat(s5, 2.30, 4.60, 1.85, 0.68, "$66B", "TikTok Shop\n2026全球GMV预估", C.ORANGE);
addStat(s5, 4.25, 4.60, 1.85, 0.68, "3亿", "Amazon Rufus\n月活用户", C.RED);
addStat(s5, 6.20, 4.60, 1.85, 0.68, "$11.2B", "电商AI工具\n2026市场规模", C.GREEN);
addStat(s5, 8.15, 4.60, 1.50, 0.68, "40%", "服饰listing\n将用AI图片", C.PURPLE);

// === Generate ===
pres.writeFile({ fileName: "C:/Users/STGF/02_行业新技术_2026年4月_v3.pptx" })
  .then(() => console.log("Done: C:/Users/STGF/02_行业新技术_2026年4月_v3.pptx"))
  .catch(err => console.error("Error:", err));
