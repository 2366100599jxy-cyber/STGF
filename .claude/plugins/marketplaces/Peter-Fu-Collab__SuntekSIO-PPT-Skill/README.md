# SunTek SIO Claude Code Skills

SunTek SIO 团队共享的 Claude Code 自定义技能包。

## 安装方法

### 前置条件
- 已安装 [Claude Code](https://claude.ai/claude-code)
- 已安装 anthropics/skills 官方插件（pptx skill 作为底层依赖）

### 步骤 1：安装官方 pptx skill（如未安装）
```bash
claude plugin marketplace add anthropics/skills
claude plugin install document-skills@anthropic-agent-skills
```

### 步骤 2：安装本技能包

**方式A：从 GitHub 安装（推荐）**
```bash
# 替换为实际的 GitHub 用户名/仓库名
claude plugin marketplace add your-org/suntek-skills
claude plugin install sio-report@suntek-sio-skills
```

**方式B：本地安装**
```bash
# 把本目录放到 ~/.claude/plugins/marketplaces/ 下
cp -r suntek-skills ~/.claude/plugins/marketplaces/suntek-sio-skills
```

### 步骤 3：安装 Node 依赖
```bash
npm install pptxgenjs
```

## 包含的技能

### 1. sio-report — 月度行业市场洞察报告
**触发方式：** "帮我做本月的行业新技术slides" / "生成SIO月度报告"

- 深色科技风格（背景 `#0A1118`，正文 `#C8D6E5`）
- 五色accent系统：蓝/绿/橙/红/紫
- 自动搜索最近一个月的跨境电商行业动态
- 按5页结构生成，每条洞察关联三态业务线（WP/ERiC/StoryLab/SFC）
- 参考模板脚本：`skills/sio-report/scripts/template_v3.js`

### 2. ib-pptx — 投行/Pitchbook风格PPT
**触发方式：** "做投行风格PPT" / "pitchbook" / 提到M&A/IPO/DCF/估值等金融术语

- 基于中信证券152页真实Pitchbook模板逆向分析
- 白色背景，保守配色（黑/蓝/红/灰四色）
- Arial为主字体，12-14pt正文，8-10pt表格
- 完整的表格/图表/组织架构/Comps/Football Field代码模板
- 15种典型页面类型的精确布局参数

## 视觉规范对比

| | sio-report (月度报告) | ib-pptx (投行风格) |
|--|-----|-----|
| 背景 | 深色 `#0A1118` | 白色 `#FFFFFF` |
| 正文色 | 浅灰蓝 `#C8D6E5` | 深色 `#1C1C1B` |
| 字体 | Calibri | Arial |
| 正文字号 | 8-10pt | 10-14pt |
| 风格 | 科技/数据驱动 | 保守/信息密集 |
| 核心元素 | 数据卡片+彩色分区 | 密集表格+图表 |
