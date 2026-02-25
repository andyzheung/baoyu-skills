# Article Illustrator Guide - 文章插图生成完整指南

## 技能概览

**技能名称**: `baoyu-article-illustrator`
**调用方式**: `/baoyu-article-illustrator`
**用途**: 分析文章结构，智能识别需要配图的位置，批量生成插图
**图片生成后端**: `baoyu-danger-gemini-web`（Gemini Web API）
**与封面图的区别**: 封面图是 1 张；插图是 N 张，自动分析文章结构并在关键位置插入

## 快速开始

```bash
# 最简单：自动分析文章并配图
/baoyu-article-illustrator path/to/article.md

# 指定类型和风格
/baoyu-article-illustrator article.md --type infographic --style blueprint

# 指定密度（图片数量）
/baoyu-article-illustrator article.md --density rich

# 直接粘贴内容
/baoyu-article-illustrator
[在这里粘贴文章内容]
```

## 核心概念：类型 x 风格 两维度体系

```
┌──────────────────────────────────────────────────────────┐
│              插图两维度体系                                │
├───────────────┬──────────────────────────────────────────┤
│ 类型 (Type)   │ 控制信息结构 —— 画什么                    │
│               │ infographic / scene / flowchart           │
│               │ comparison / framework / timeline         │
├───────────────┼──────────────────────────────────────────┤
│ 风格 (Style)  │ 控制视觉美学 —— 怎么画                    │
│               │ 20+ 种风格可选                            │
└───────────────┴──────────────────────────────────────────┘
```

两个维度可以自由组合：`--type flowchart --style watercolor`

---

## 6 种类型详解

### infographic - 信息图

```
┌──────────────────────────────────┐
│  标题                            │
│  ┌────┐ ┌────┐ ┌────┐          │
│  │ 85%│ │ 72%│ │ 45%│          │
│  │ ██ │ │ ██ │ │ ██ │          │
│  └────┘ └────┘ └────┘          │
│  指标A   指标B   指标C          │
└──────────────────────────────────┘
```

- **适用**: 数据展示、技术指标、统计结果
- **关键**: 必须包含文章中的真实数据（数字、百分比、术语）
- **布局**: 网格 / 径向 / 层级

**Prompt 模板**:
```
[标题] - Data Visualization

Layout: [grid/radial/hierarchical]

ZONES:
- Zone 1: [数据点 + 具体数值]
- Zone 2: [对比 + 指标]
- Zone 3: [总结/结论]

LABELS: [文章中的具体数字、百分比、术语]
COLORS: [语义化配色]
STYLE: [风格特征]
ASPECT: 16:9
```

### scene - 场景

```
┌──────────────────────────────────┐
│  ☁️                ☁️            │
│        🏔️                       │
│   🌲  👤   🌲                    │
│  ═══════════════                 │
│  氛围感场景，传达情感             │
└──────────────────────────────────┘
```

- **适用**: 叙事内容、情感表达、生活场景
- **关键**: 焦点人物/物体 + 环境氛围 + 情绪传达

**Prompt 模板**:
```
[标题] - Atmospheric Scene

FOCAL POINT: [主体]
ATMOSPHERE: [光线、氛围、环境]
MOOD: [要传达的情感]
COLOR TEMPERATURE: [warm/cool/neutral]
STYLE: [风格特征]
ASPECT: 16:9
```

### flowchart - 流程图

```
┌──────────────────────────────────┐
│  ┌─────┐    ┌─────┐    ┌─────┐ │
│  │ 步骤1│───→│ 步骤2│───→│ 步骤3│ │
│  └─────┘    └─────┘    └─────┘ │
│                │                 │
│            ┌───▼───┐            │
│            │ 判断点 │            │
│            └───────┘            │
└──────────────────────────────────┘
```

- **适用**: 工作流、决策过程、操作步骤
- **关键**: 步骤清晰、连接线明确、决策点标注

**Prompt 模板**:
```
[标题] - Process Flow

Layout: [left-right/top-down/circular]

STEPS:
1. [步骤名] - [简述]
2. [步骤名] - [简述]
3. [步骤名] - [简述]

CONNECTIONS: [箭头类型、决策点]
STYLE: [风格特征]
ASPECT: 16:9
```

### comparison - 对比图

```
┌──────────────────────────────────┐
│     方案 A      │     方案 B     │
│  ──────────     │  ──────────    │
│  ✓ 优势 1      │  ✓ 优势 1     │
│  ✓ 优势 2      │  ✓ 优势 2     │
│  ✗ 劣势 1      │  ✗ 劣势 1     │
└──────────────────────────────────┘
```

- **适用**: 方案对比、技术选型、Before/After
- **关键**: 左右分栏、视觉分隔、对比突出

**Prompt 模板**:
```
[标题] - Comparison View

LEFT SIDE - [选项 A]:
- [要点 1]
- [要点 2]

RIGHT SIDE - [选项 B]:
- [要点 1]
- [要点 2]

DIVIDER: [视觉分隔线]
STYLE: [风格特征]
ASPECT: 16:9
```

### framework - 框架图

```
┌──────────────────────────────────┐
│           ┌─────┐               │
│           │核心层│               │
│     ┌─────┼─────┼─────┐        │
│     │ 模块A│     │ 模块B│        │
│     └─────┘     └─────┘        │
│         │    关系    │           │
│     ┌───▼───────────▼───┐      │
│     │     基础设施层     │      │
│     └───────────────────┘      │
└──────────────────────────────────┘
```

- **适用**: 架构模型、概念框架、层级关系
- **关键**: 节点、关系线、层级

**Prompt 模板**:
```
[标题] - Conceptual Framework

STRUCTURE: [hierarchical/network/matrix]

NODES:
- [概念 1] - [角色]
- [概念 2] - [角色]

RELATIONSHIPS: [节点连接方式]
STYLE: [风格特征]
ASPECT: 16:9
```

### timeline - 时间线

```
┌──────────────────────────────────┐
│  2020        2022        2024   │
│    │           │           │     │
│    ●───────────●───────────●     │
│    │           │           │     │
│  里程碑1    里程碑2     里程碑3  │
└──────────────────────────────────┘
```

- **适用**: 历史演变、技术发展、项目进度
- **关键**: 时间标记、进展指示、里程碑

**Prompt 模板**:
```
[标题] - Chronological View

DIRECTION: [horizontal/vertical]

EVENTS:
- [时间 1]: [里程碑]
- [时间 2]: [里程碑]

MARKERS: [视觉指示器]
STYLE: [风格特征]
ASPECT: 16:9
```

---

## 风格（Style）速查

### 核心风格（简化入口）

| 简化名 | 对应全名 | 适用场景 |
|--------|----------|----------|
| `vector` | vector-illustration | 知识文章、教程、科技 |
| `minimal-flat` | notion | 通用、知识分享、SaaS |
| `sci-fi` | blueprint | AI、前沿科技、系统设计 |
| `hand-drawn` | sketch / warm | 轻松、反思、随笔 |
| `editorial` | editorial | 流程、数据、新闻 |
| `scene` | warm / watercolor | 叙事、情感、生活 |

### 全部风格（20+）

| 风格 | 视觉特征 | 最佳搭配 |
|------|----------|----------|
| `vector-illustration` | 扁平矢量、粗线条、玩具模型感 | 教育、创意、品牌 |
| `notion` | 极简线描、知性氛围、黑白为主 | 知识分享、SaaS、效率工具 |
| `warm` | 暖色调、友好亲切、手绘质感 | 个人成长、生活方式 |
| `blueprint` | 工程蓝图、精密线条、技术感 | 系统架构、工程设计 |
| `watercolor` | 水彩渐变、柔和边缘、艺术感 | 生活、旅行、创意 |
| `elegant` | 典雅精致、低调奢华 | 商业、专业内容 |
| `editorial` | 杂志排版、高品质图解 | 科普、新闻深度 |
| `minimal` | 超级干净、禅意、大量留白 | 哲学、极简主义 |
| `scientific` | 学术精确、论文风 | 学术、科研 |
| `chalkboard` | 黑板粉笔、教室感 | 教程、教学 |
| `fantasy-animation` | 吉卜力/迪士尼风、手绘动画 | 故事、幻想 |
| `flat` | 现代粗体几何 | 产品、营销 |
| `flat-doodle` | 可爱涂鸦、粗线条 | 轻松内容、儿童 |
| `intuition-machine` | 旧纸张、技术简报 | 深度分析 |
| `nature` | 有机大地色、自然元素 | 环保、户外 |
| `pixel-art` | 8-bit 像素风、复古游戏 | 游戏、怀旧 |
| `playful` | 粉彩涂鸦、活泼俏皮 | 创意、轻松 |
| `retro` | 80/90 年代、霓虹几何 | 复古、潮流 |
| `sketch` | 铅笔速写、笔记本风 | 个人笔记、草稿 |
| `sketch-notes` | 暖色速写笔记 | 读书笔记、思考 |
| `vintage` | 旧羊皮纸、历史感 | 历史、文化 |

---

## 类型 x 风格 兼容性矩阵

| | vector | notion | warm | blueprint | watercolor | elegant | editorial |
|---|:---:|:---:|:---:|:---:|:---:|:---:|:---:|
| **infographic** | ✓✓ | ✓✓ | ✓ | ✓✓ | ✓ | ✓✓ | ✓✓ |
| **scene** | ✓ | ✓ | ✓✓ | ✗ | ✓✓ | ✓ | ✓ |
| **flowchart** | ✓✓ | ✓✓ | ✓ | ✓✓ | ✗ | ✓ | ✓✓ |
| **comparison** | ✓✓ | ✓✓ | ✓ | ✓ | ✓ | ✓✓ | ✓✓ |
| **framework** | ✓✓ | ✓✓ | ✓ | ✓✓ | ✗ | ✓✓ | ✓ |
| **timeline** | ✓ | ✓✓ | ✓ | ✓ | ✓✓ | ✓✓ | ✓✓ |

✓✓ = 强烈推荐 | ✓ = 兼容 | ✗ = 不推荐

---

## 密度（Density）控制

密度决定文章中插入多少张图：

| 密度 | 图片数 | 适用场景 |
|------|--------|----------|
| `minimal` | 1-2 张 | 短文、要点明确 |
| `balanced` | 3-5 张 | 一般文章 |
| `per-section` | 每章节 1 张 | 长文、分章节文章（推荐） |
| `rich` | 6+ 张 | 教程、深度长文 |

```bash
# 只需核心配图
/baoyu-article-illustrator article.md --density minimal

# 每个章节都配图
/baoyu-article-illustrator article.md --density per-section

# 丰富配图
/baoyu-article-illustrator article.md --density rich
```

---

## Prompt 写法详解

插图的 prompt 比封面图更复杂，需要遵循类型特定模板。

### Prompt 文件格式

每张插图对应一个 prompt 文件，保存在 `prompts/` 目录：

```markdown
---
illustration_id: 01
type: infographic
style: blueprint
references:              # 仅当文件实际存在时添加
  - ref_id: 01
    filename: 01-ref-diagram.png
    usage: direct
---

[类型特定模板内容]
```

### Prompt 核心原则

1. **LABELS 必须使用文章中的真实数据**
   ```
   # 正确 ✓
   LABELS: 响应时间降低 73%, 吞吐量提升 2.5x, P99 延迟 < 50ms

   # 错误 ✗
   LABELS: 性能提升, 效率改善, 延迟降低
   ```

2. **隐喻要可视化底层概念，不是字面意思**
   ```
   # 文章说 "技术债务像滚雪球"
   # 正确 ✓: 画一个逐层堆积、越来越沉重的代码栈
   # 错误 ✗: 画一个雪球在雪地上滚
   ```

3. **每张图必须有明确的视觉布局描述**
   ```
   # 正确 ✓
   Layout: 3x2 grid, each cell contains an icon + label + value

   # 错误 ✗
   Layout: 展示一些数据
   ```

### 完整 Prompt 示例

#### 示例 1：infographic + blueprint 风格

```markdown
---
illustration_id: 01
type: infographic
style: blueprint
---

微服务性能优化效果 - Data Visualization

Layout: horizontal bar comparison (before/after)

ZONES:
- Zone 1 (左栏 "优化前"): 3 个横向条形图，标注原始指标
  - API 响应时间: 850ms (红色条)
  - 数据库查询: 420ms (红色条)
  - 缓存命中率: 45% (黄色条)
- Zone 2 (右栏 "优化后"): 3 个横向条形图，标注优化后指标
  - API 响应时间: 230ms (绿色条, ↓73%)
  - 数据库查询: 85ms (绿色条, ↓80%)
  - 缓存命中率: 92% (绿色条, ↑104%)
- Zone 3 (底部): 总结指标 "整体性能提升 3.7x"

LABELS: 850ms, 230ms, 420ms, 85ms, 45%, 92%, ↓73%, ↓80%, ↑104%, 3.7x
COLORS: 红色=#EF4444(优化前), 绿色=#22C55E(优化后), 蓝=#2563EB(边框)
STYLE: blueprint 风格 - 工程蓝图背景 #FAF8F5, 精密白色线条, 技术标注
ASPECT: 16:9
```

#### 示例 2：flowchart + notion 风格

```markdown
---
illustration_id: 02
type: flowchart
style: notion
---

CI/CD 部署流程 - Process Flow

Layout: left-to-right, 5 个主节点 + 2 个判断点

STEPS:
1. 代码提交 (Git Push) - 开发者推送代码到 main 分支
2. 自动化测试 - 运行单元测试 + 集成测试 (1247 个用例)
3. [判断] 测试通过? - Yes → 继续 / No → 通知开发者
4. 构建镜像 - Docker build + 推送到 Registry
5. 金丝雀部署 - 5% 流量切换到新版本
6. [判断] 错误率 < 0.1%? - Yes → 全量部署 / No → 自动回滚
7. 全量部署 - 100% 流量切换

CONNECTIONS: 实线箭头连接步骤, 虚线表示失败路径
STYLE: notion 极简风 - 黑色线描 #1A1A1A, 白色背景, 极简图标, 手绘质感
ASPECT: 16:9
```

#### 示例 3：comparison + elegant 风格

```markdown
---
illustration_id: 03
type: comparison
style: elegant
---

单体架构 vs 微服务架构 - Comparison View

LEFT SIDE - 单体架构 (Monolith):
- 部署: 整体部署, 30 分钟停机窗口
- 扩展: 垂直扩展, 成本 ↑ 指数级
- 开发: 单一代码库, 350K LOC
- 故障: 单点故障影响全系统

RIGHT SIDE - 微服务架构 (Microservices):
- 部署: 独立部署, 零停机
- 扩展: 水平扩展, 按需伸缩
- 开发: 12 个独立服务, 平均 15K LOC
- 故障: 故障隔离, 优雅降级

DIVIDER: 中间竖线, 顶部标注 "VS"
STYLE: elegant 风格 - 暖奶油底 #F5F0E6, 柔珊瑚 #E8A598 和灰蓝 #5B8A8A 双色对比
ASPECT: 16:9
```

#### 示例 4：scene + watercolor 风格

```markdown
---
illustration_id: 04
type: scene
style: watercolor
---

深夜编程的宁静时刻 - Atmospheric Scene

FOCAL POINT: 一个简化轮廓的开发者坐在书桌前, 面前是发光的屏幕
ATMOSPHERE: 深夜, 桌面台灯柔和光线, 窗外城市灯火朦胧
  - 左侧: 书架上堆着几本技术书, 一杯咖啡冒着热气
  - 右侧: 窗户外可以看到城市天际线的轮廓
  - 上方: 从屏幕发出的蓝色光晕映在墙壁上
MOOD: 专注、宁静、热爱
COLOR TEMPERATURE: warm 偏暖, 台灯暖黄 + 屏幕冷蓝的对比
STYLE: watercolor 水彩 - 柔和笔触, 颜色渗透, 纸张纹理
  - 暖白底 #FAF8F0, 柔珊瑚 #F4A261 (台灯光),
  - 鼠尾草绿 #87A96B (植物), 柔蓝 #6AACCE (屏幕光)
ASPECT: 16:9
```

---

## 完整工作流详解

```
Step 1: 预检查
  ├── 检测并保存参考图片
  ├── 确定输入类型（文件/粘贴）
  ├── 配置输出目录
  └── 加载 EXTEND.md 偏好设置 ⛔ 阻塞

Step 2: 分析内容
  ├── 分类内容类型（技术/教程/方法论/叙事）
  ├── 提取核心论点（2-5 个要点）
  ├── 识别需要配图的位置
  └── 分析参考图片风格（如有）

Step 3: 确认设置 ⚠️ 交互
  ├── Q1: 选择类型
  ├── Q2: 选择密度
  ├── Q3: 选择风格
  └── Q4: 确认语言（如需）

Step 4: 生成大纲 → outline.md
  └── 每张图的位置、目的、内容、文件名

Step 5: 生成图片 ⛔ 阻塞
  ├── 先创建所有 prompt 文件
  ├── 逐张调用图片生成
  └── 失败自动重试一次

Step 6: 完成
  └── 将图片以 Markdown 格式插入文章
```

---

## 实际使用示例

### 示例 1：技术文章配图

```bash
/baoyu-article-illustrator microservices-guide.md --type infographic --style blueprint --density per-section
```

结果：每个章节生成一张蓝图风信息图

### 示例 2：个人成长文章配图

```bash
/baoyu-article-illustrator growth-story.md --type scene --style watercolor --density balanced
```

结果：3-5 张水彩场景插图

### 示例 3：混合类型配图

```bash
/baoyu-article-illustrator tutorial.md --type mixed --style notion
```

使用 `mixed` 类型时，系统会根据每个章节内容自动选择最合适的类型

### 示例 4：使用参考图片

```bash
/baoyu-article-illustrator article.md --ref brand-style.png
```

系统会分析参考图片，提取风格元素应用到所有插图

---

## 输出文件结构

```
illustrations/{topic-slug}/
├── source-article.md              # 源文件副本
├── references/                    # 参考图片（如有）
│   ├── 01-ref-style.png
│   └── 01-ref-style.md
├── outline.md                     # 插图大纲
├── prompts/                       # 每张图的 prompt
│   ├── 01-infographic-perf-metrics.md
│   ├── 02-flowchart-deploy-flow.md
│   └── 03-comparison-arch-choice.md
├── 01-infographic-perf-metrics.png    # 生成的图片
├── 02-flowchart-deploy-flow.png
└── 03-comparison-arch-choice.png
```

---

## 常见场景速查

| 文章类型 | 推荐命令 |
|----------|----------|
| 技术架构 | `--type framework --style blueprint` |
| API 教程 | `--type flowchart --style notion` |
| 性能优化 | `--type infographic --style editorial` |
| 技术选型 | `--type comparison --style elegant` |
| 个人故事 | `--type scene --style watercolor` |
| 历史回顾 | `--type timeline --style vintage` |
| 学习笔记 | `--type infographic --style sketch-notes` |
| 产品分析 | `--type comparison --style notion` |
| 深度长文 | `--type mixed --density per-section` |

---

## 与封面图的配合使用

通常一篇文章需要 1 张封面图 + N 张插图。推荐工作流：

```bash
# 步骤 1：先生成插图
/baoyu-article-illustrator article.md --type infographic --style blueprint

# 步骤 2：再生成封面图（风格保持一致）
/baoyu-cover-image article.md --style blueprint
```

**风格一致性提示**: 封面图和插图使用相同或相近的风格预设，视觉效果更统一。

---

## 配置持久化（EXTEND.md）

```yaml
# EXTEND.md 示例
---
version: 1
watermark:
  enabled: true
  content: "@myhandle"
  position: bottom-right
preferred_style:
  name: notion
  description: "极简线描风格"
language: zh
default_output_dir: independent
---
```

支持配置：水印、首选风格、语言、输出目录、自定义风格。
