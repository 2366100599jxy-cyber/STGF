---
name: ib-pptx
description: "投行/Pitchbook风格PPT生成技能。当用户提到投行、pitchbook、M&A、IPO、DCF、估值、comps、fairness opinion、交易、募集说明书等金融术语时触发。基于中信证券152页模板的精确参数分析，生成专业投行风格的PPT。依赖 pptx skill 作为底层引擎。"
---

# 投行 / Pitchbook 风格 PPT 生成技能

## 概述

本技能用于生成投行/Pitchbook风格的PPT。所有视觉参数基于对中信证券（CITICS）152页真实Pitchbook模板的逆向分析（82个表格、52个图表、789个形状、2732个字体实例）。

**触发条件：** 当用户提到 pitchbook、投行、M&A、IPO、DCF、估值、交易、comps、fairness opinion、募集说明书、招股书等金融术语时，自动切换到本设计体系。

## 幻灯片尺寸

投行Deck常用 **10.83" x 7.50"**（约4:3宽比例）：

```javascript
pres.layout = { name: 'IB_LAYOUT', width: 10.83, height: 7.50 };
```

或使用 `LAYOUT_4x3`（10" x 7.5"）作为最接近的标准选项。

## 配色系统

投行Deck极度保守。选择一套配色后全程贯彻：

| 主题 | 主色/表头 | 背景 | 强调红 | 正文 | 蓝色强调 | 灰色 |
|------|----------|------|--------|------|---------|------|
| **CITICS 中信** | `000000` | `FFFFFF` | `D20A10` | `1C1C1B` | `005CA5` | `4C5663` |
| **Classic Navy** | `1B2A4A` | `FFFFFF` | `C00000` | `333333` | `002060` | `898989` |
| **Morgan Style** | `003366` | `FFFFFF` | `D20A10` | `2D2D2D` | `005CA5` | `999999` |
| **Goldman Black** | `000000` | `FFFFFF` | `B8860B`(金) | `333333` | `1A1A1A` | `C9CACA` |

### 颜色使用规则（来自CITICS模板分析）

- 背景**白色**（`FFFFFF`）— 内容页绝不用深色背景
- 主色（黑/藏蓝）用于：章节标题栏、表头、关键文字
- **红色强调**（`D20A10`）**极少使用**：仅用于重点数字、关键callout、图表高亮 — 绝不用于装饰
- **蓝色强调**（`005CA5`）用于：二级标题、表格副标题、图表第二系列
- **灰色**（`4C5663`/`898989`/`C9CACA`）用于：边框、交替行、弱化文字、坐标轴标签
- 页面顶部标题栏：深色填充矩形 + 白色文字
- 页面底部装饰带：通常包含公司品牌元素（logo + 色条）

## 排版规范

基于CITICS模板分析（152页，2732个字体实例）：

| 元素 | 字号 | 字重 | 颜色 | 字体 |
|------|------|------|------|------|
| 封面标题 | 36pt | Bold | scheme/preset | 宋体_GB2312 or Arial |
| 章节标题栏 | 20pt | Bold | 白字深色底 | Arial |
| 副标题/节标签 | 14pt | Bold | `000000` or scheme | Arial |
| 正文/描述 | 12pt | Regular | `000000` or `1C1C1B` | Arial |
| 二级正文 | 11pt | Regular | `1C1C1B` | Arial |
| 表头 | 14pt or 10pt | Bold | 白字深色底 | Arial |
| 表格数据 | 10-12pt | Regular | `000000` | Arial |
| 小标签/标注 | 10pt | Regular | varies | Arial |
| 图表坐标轴 | 8-9pt | Regular | `000000` | Arial |
| 脚注/来源 | 8pt | Regular | `000000` | +mn-ea |
| 封面日期 | 18pt | Bold | scheme color | Arial |

**字号分布：** 12pt（1377次）> 14pt（1301次）> 11pt（543次）> 20pt（519次）> 10pt（361次）> 9pt（283次）> 8pt（218次）。12pt和14pt是投行正文的最佳字号。8-10pt仅用于脚注、图表标签和密集表格。

**字体：** Arial占97%+。宋体_GB2312用于封面中文标题。Impact用于大数字callout（48pt+）。

## 页面类型与布局

### 封面页
- 全出血背景图或渐变形状
- 标题：36pt bold居中，中文用宋体_GB2312，英文用Arial
- 日期：18pt bold，右侧，"2021年3月"格式
- 底部带：公司logo区域（左右），装饰性自由形状
- "CONFIDENTIAL"标注（如需要）
- 日期附近的细线分隔符

### 目录页
- **表格布局**：3列（章节号、章节标题、页码）
- 表头行：深色填充，白字，18pt bold
- 子行：蓝色填充（`005CA5`）用于章标题，白色用于子项
- 顶部/底部装饰图片带（公司品牌）

### 数据概览页
- 标题栏：矩形(0.45, 0.45)，8.24"x0.42"，20pt bold白字
- 正文区：12pt Arial多行bullet
- **关键数字callout**：大数字（48pt bold Impact）+ 小标签（12pt）
- 水平分隔线分隔数字区和正文
- 分组视觉元素（组织架构图、关系图）

### 多图表页
- 同上标题栏
- 副标题：14pt bold
- **2x2图表网格**或**3列图表布局**：每个图表约4.7"x2.3"
- 图表单位标签（8pt bold）：如"亿元（万元）"
- 子节标题带下划线分隔

### 密集表格页
- 顶部标题栏
- 多个子节标题（14pt bold，scheme颜色）
- 表格：从2x4到21x5不等
- 表头：深色填充，白字，14pt bold
- 数据行：10-12pt，scheme颜色边框
- 表格下方：叙述文字块（12-16pt）

### 可比公司分析（Comps Table）
- 表头：深色填充，白字，10-14pt bold
- 数据行：白底，细边框
- 均值/中位数行：加粗，上边框
- 数字右对齐，文字左对齐
- 负数用括号：`(123.4)` 而非 `-123.4`
- 货币单位标注一次：在表头或脚注中

### Football Field（估值范围图）
- 水平堆叠条形图显示估值范围
- 每行=一种方法论（DCF/Comps/先例交易/52周区间等）
- 蓝色系列+红色强调的微妙色彩区分
- 当前股价用垂直虚线标注

### DCF Bridge / 瀑布图
- 正向步骤用蓝色（`005CA5`），负向用红色（`D20A10`）
- 每个步骤上标注数值

### Sources & Uses
- 并排双列表格
- 左列：资金来源，右列：资金用途
- 两列合计必须相等（加粗合计行）

## 设计规则

1. **信息密度高** — 模板平均每页5+形状。不留大片空白。
2. **表格是核心** — 152页中82个表格（54%）。表格尺寸从2x3到21x5。
3. **图表是辅助** — 52个图表，常用2x2网格。图表颜色：`["005CA5", "D20A10", "4C5663", "C9CACA"]`
4. **数字右对齐，文字左对齐**，永远如此。
5. **负数用括号**：`(123.4)` 不是 `-123.4`
6. **货币单位标注一次**：在表头或脚注中，不在每个单元格重复。
7. **每个内容页有标题栏**：矩形(0.45", 0.45")，宽约8.24"-9.27"，高0.42"，20pt bold白字。
8. **每页有脚注区**：来源引用（8pt）。
9. **不用渐变、圆角卡片、阴影、彩色圆圈图标** — 这些是科技/营销风格。
10. **线条细而精准**：连接线、分隔线。
11. **大数字callout**用Impact字体48pt+ bold + 12pt小标签。
12. **统一边距**：约0.5" 四周。标题栏从(0.45, 0.45)开始。
13. **小数对齐**：倍数1位小数（如2.8x），大金额0位小数。

## PptxGenJS 代码模板

```javascript
// === IB 配色系统（基于CITICS模板）===
const IB = {
  BLACK: "000000",
  WHITE: "FFFFFF",
  RED: "D20A10",
  BLUE: "005CA5",
  GRAY_DARK: "4C5663",
  GRAY_MID: "898989",
  GRAY_LIGHT: "C9CACA",
  GRAY_ALT: "F5F5F5",
  TEXT: "1C1C1B",
  DARK_RED: "7E060A",
};

// === 标题栏（每个内容页）===
function addIBTitleBar(slide, pres, sectionNum, title) {
  slide.addShape(pres.shapes.RECTANGLE, {
    x: 0.45, y: 0.45, w: 8.24, h: 0.42,
    fill: { color: IB.BLACK }
  });
  slide.addText(`${sectionNum} ${title}`, {
    x: 0.45, y: 0.45, w: 8.24, h: 0.42,
    color: IB.WHITE, fontSize: 20, fontFace: "Arial", bold: true,
    valign: "middle", margin: [0, 0, 0, 8]
  });
}

// === 副标题 ===
function addIBSubtitle(slide, text, y) {
  slide.addText(text, {
    x: 0.53, y: y, w: 9.77, h: 0.35,
    color: IB.BLACK, fontSize: 14, fontFace: "Arial", bold: true, margin: 0
  });
}

// === 大数字Callout（Impact字体）===
function addIBStatCallout(slide, value, label, x, y) {
  slide.addText(String(value), {
    x, y, w: 1.2, h: 0.66,
    color: IB.TEXT, fontSize: 48, fontFace: "Impact", bold: true, margin: 0
  });
  slide.addText(label, {
    x, y: y + 0.77, w: 1.5, h: 0.20,
    color: IB.TEXT, fontSize: 12, fontFace: "Arial", margin: 0
  });
}

// === 表格Helper ===
function ibHeaderCell(text, { align = "center", fontSize = 14 } = {}) {
  return { text, options: { fill: { color: IB.BLACK }, color: IB.WHITE, bold: true, fontSize, fontFace: "Arial", align, valign: "middle" } };
}

function ibBlueHeaderCell(text, { align = "center", fontSize = 12 } = {}) {
  return { text, options: { fill: { color: IB.BLUE }, color: IB.WHITE, bold: true, fontSize, fontFace: "Arial", align, valign: "middle" } };
}

function ibDataCell(text, { align = "right", bold = false, isAlt = false, fontSize = 10, color = IB.TEXT } = {}) {
  return { text, options: { fill: { color: isAlt ? IB.GRAY_ALT : IB.WHITE }, color, fontSize, fontFace: "Arial", align, valign: "middle", bold } };
}

function ibTotalCell(text, { align = "right", fontSize = 10 } = {}) {
  return { text, options: { fill: { color: IB.WHITE }, color: IB.TEXT, fontSize, fontFace: "Arial", align, bold: true, valign: "middle", border: [{ pt: 1.5, color: IB.BLACK }, null, { pt: 0.5, color: IB.BLACK }, null] } };
}

function ibRedCell(text, { align = "right", fontSize = 10 } = {}) {
  return { text, options: { fill: { color: IB.WHITE }, color: IB.RED, fontSize, fontFace: "Arial", align, bold: true, valign: "middle" } };
}

// === 脚注 ===
function addIBFooter(slide, sourceText) {
  slide.addText(sourceText, {
    x: 0.53, y: 6.65, w: 9.0, h: 0.21,
    fontSize: 8, fontFace: "Arial", color: IB.TEXT, margin: 0
  });
}

// === 图表默认样式 ===
const IB_CHART_COLORS = [IB.BLUE, IB.RED, IB.GRAY_DARK, IB.GRAY_LIGHT];
const IB_CHART_OPTS = {
  chartColors: IB_CHART_COLORS,
  chartArea: { fill: { color: IB.WHITE } },
  catAxisLabelColor: IB.TEXT,
  valAxisLabelColor: IB.TEXT,
  catAxisLabelFontSize: 8,
  valAxisLabelFontSize: 8,
  catAxisLabelFontFace: "Arial",
  valAxisLabelFontFace: "Arial",
  valGridLine: { color: IB.GRAY_LIGHT, size: 0.5 },
  catGridLine: { style: "none" },
  showLegend: false,
};
```

## Pitchbook 典型结构

1. **封面** — 项目标题、保密标注、日期、银行logo
2. **目录** — 表格布局，章节号+页码
3. **摘要** — 3-5个关键要点
4. **公司概况** — 数字callout + 组织架构 + 业务描述
5. **行业概况** — 多图表网格、趋势数据
6. **财务分析** — 收入/利润表格 + 图表
7. **可比公司分析** — 密集comps表格
8. **先例交易** — 类似交易表格
9. **DCF分析** — 假设+估值结果
10. **估值汇总** — football field/范围对比
11. **交易结构** — sources & uses、条款、结构图
12. **风险因素** — 分类风险清单
13. **时间安排** — 水平时间线
14. **附录** — 详细备份表格
15. **免责声明** — 法律文字，小字体

## 技术依赖

```bash
npm install pptxgenjs
```

参考 pptx skill 的 `pptxgenjs.md` 获取完整 API 文档。
参考 pptx skill 的 `editing.md` 获取模板编辑工作流。
