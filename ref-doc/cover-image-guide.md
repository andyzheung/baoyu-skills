# Cover Image Guide - 封面图生成完整指南

## 技能概览

**技能名称**: `baoyu-cover-image`
**调用方式**: `/baoyu-cover-image`
**用途**: 为文章生成封面图，支持 5 维度定制 + 20 种风格预设
**图片生成后端**: `baoyu-danger-gemini-web`（Gemini Web API）

## 快速开始

```bash
# 最简单的用法：自动分析内容并生成封面
/baoyu-cover-image path/to/article.md

# 快速模式：跳过确认直接生成
/baoyu-cover-image article.md --quick

# 直接输入内容（粘贴模式）
/baoyu-cover-image --quick
[在这里粘贴文章内容]
```

## 核心概念：5 维度 + 风格预设

封面图由 5 个维度控制，每个维度都可以单独指定或让系统自动选择：

```
┌─────────────────────────────────────────────────────────┐
│                    封面图 5 维度体系                       │
├──────────┬──────────────────────────────────────────────┤
│ 类型     │ hero / conceptual / typography / metaphor    │
│ (Type)   │ scene / minimal                              │
├──────────┼──────────────────────────────────────────────┤
│ 色板     │ warm / elegant / cool / dark / earth         │
│ (Palette)│ vivid / pastel / mono / retro                │
├──────────┼──────────────────────────────────────────────┤
│ 渲染     │ flat-vector / hand-drawn / painterly         │
│ (Render) │ digital / pixel / chalk                      │
├──────────┼──────────────────────────────────────────────┤
│ 文字     │ none / title-only / title-subtitle           │
│ (Text)   │ text-rich                                    │
├──────────┼──────────────────────────────────────────────┤
│ 氛围     │ subtle / balanced / bold                     │
│ (Mood)   │                                              │
└──────────┴──────────────────────────────────────────────┘
```

**风格预设 (`--style`)** 是色板 + 渲染的快捷组合：

| 预设名 | 色板 | 渲染 | 视觉效果 |
|--------|------|------|----------|
| `elegant` | elegant | hand-drawn | 典雅手绘 |
| `blueprint` | cool | digital | 蓝图技术风 |
| `chalkboard` | dark | chalk | 黑板粉笔风 |
| `sketch-notes` | warm | hand-drawn | 暖色速写笔记 |
| `watercolor` | earth | painterly | 水彩画风 |
| `minimal` | mono | flat-vector | 极简黑白 |
| `pixel-art` | vivid | pixel | 像素复古风 |
| `notion` | mono | digital | Notion 简约风 |
| `warm` | warm | hand-drawn | 暖色手绘 |
| `warm-flat` | warm | flat-vector | 暖色扁平 |
| `retro` | retro | digital | 复古数码 |
| `vintage` | retro | hand-drawn | 复古手绘 |
| `nature` | earth | hand-drawn | 自然有机 |
| `playful` | pastel | hand-drawn | 活泼粉彩 |
| `flat-doodle` | pastel | flat-vector | 可爱涂鸦 |
| `fantasy-animation` | pastel | painterly | 幻想动画 |
| `dark-atmospheric` | dark | digital | 暗黑氛围 |
| `editorial-infographic` | cool | digital | 编辑信息图 |
| `vector-illustration` | retro | flat-vector | 矢量插画 |
| `intuition-machine` | retro | digital | 技术简报 |

---

## 参数详解

### 全部参数

```bash
/baoyu-cover-image <input> [options]

# input 可以是：
#   - 文件路径：article.md
#   - 省略则进入粘贴模式
```

| 参数 | 值 | 说明 |
|------|----|------|
| `--type` | hero / conceptual / typography / metaphor / scene / minimal | 构图类型 |
| `--palette` | warm / elegant / cool / dark / earth / vivid / pastel / mono / retro | 色板 |
| `--rendering` | flat-vector / hand-drawn / painterly / digital / pixel / chalk | 渲染风格 |
| `--style` | 见上方预设表 | 色板+渲染快捷方式 |
| `--text` | none / title-only / title-subtitle / text-rich | 文字密度 |
| `--mood` | subtle / balanced / bold | 氛围强度 |
| `--font` | clean / handwritten / serif / display | 字体风格 |
| `--aspect` | 16:9 / 2.35:1 / 4:3 / 3:2 / 1:1 / 3:4 | 宽高比 |
| `--lang` | zh / en / ja / ko | 标题语言 |
| `--no-title` | - | 等同于 `--text none` |
| `--quick` | - | 跳过确认 |
| `--ref` | 图片路径 | 参考图片 |

### 参数组合示例

```bash
# 技术文章：蓝图风 + 概念图 + 宽屏
/baoyu-cover-image article.md --style blueprint --type conceptual --aspect 2.35:1

# 个人博客：暖色手绘 + 场景图
/baoyu-cover-image article.md --style warm --type scene

# 产品发布：鲜艳 + 主视觉 + 大标题
/baoyu-cover-image article.md --palette vivid --rendering digital --type hero --text text-rich --mood bold

# 极简风格：黑白 + 无标题
/baoyu-cover-image article.md --style minimal --no-title

# 参考别人的封面风格
/baoyu-cover-image article.md --ref reference-cover.png
```

---

## 类型（Type）选择指南

### hero - 主视觉

```
┌──────────────────────────────────┐
│  ┌─────────────────────────┐     │
│  │                         │     │
│  │    大面积主视觉图       │ 标题 │
│  │     (60-70% 面积)       │     │
│  │                         │     │
│  └─────────────────────────┘     │
└──────────────────────────────────┘
```

- **适用**: 产品发布、重大公告、人物专访
- **特点**: 有明确的视觉焦点，标题叠加在视觉上方

### conceptual - 概念图

```
┌──────────────────────────────────┐
│        标题                      │
│   ┌───┐  ┌───┐  ┌───┐          │
│   │ ○ │──│ △ │──│ □ │          │
│   └───┘  └───┘  └───┘          │
│      抽象图形 + 信息层级         │
└──────────────────────────────────┘
```

- **适用**: 技术架构、框架介绍、系统设计
- **特点**: 抽象形状、清晰的信息层级

### typography - 文字排版

```
┌──────────────────────────────────┐
│                                  │
│      大 标 题                    │
│      占 40%+ 面积               │
│                                  │
│      极少装饰元素                │
└──────────────────────────────────┘
```

- **适用**: 观点文章、名言引用、评论
- **特点**: 标题是主角，视觉元素极少

### metaphor - 隐喻

```
┌──────────────────────────────────┐
│                                  │
│     🌱 → 🌳                     │
│     具象物体表达抽象概念          │
│                                  │
│           标题                   │
└──────────────────────────────────┘
```

- **适用**: 哲学思考、成长主题、抽象概念
- **特点**: 用具体物体传达抽象含义

### scene - 场景

```
┌──────────────────────────────────┐
│  ☁️     ☁️                       │
│        🏔️                       │
│    🌲      🌲                    │
│  氛围感环境 + 叙事感             │
│           标题                   │
└──────────────────────────────────┘
```

- **适用**: 故事、旅行、生活方式
- **特点**: 有环境氛围、叙事感

### minimal - 极简

```
┌──────────────────────────────────┐
│                                  │
│                                  │
│           ●                      │
│        单一焦点                  │
│     60%+ 留白                    │
│                                  │
└──────────────────────────────────┘
```

- **适用**: 禅意、专注、核心概念
- **特点**: 大量留白，单一视觉元素

---

## 色板（Palette）详情

### warm - 暖色系
- **主色**: 暖橙 #ED8936、金黄 #F6AD55、赤陶 #C05621
- **背景**: 奶油 #FFFAF0、柔桃 #FED7AA
- **适用**: 个人成长、生活方式、教育、人文故事

### elegant - 典雅
- **主色**: 柔珊瑚 #E8A598、灰蓝 #5B8A8A、玫瑰灰 #D4A5A5
- **背景**: 暖奶油 #F5F0E6、柔米 #F0EBE0
- **适用**: 商业、专业、思想领导力、奢侈品

### cool - 冷色系
- **主色**: 工程蓝 #2563EB、海军蓝 #1E3A5F、青蓝 #06B6D4
- **背景**: 浅灰 #F8F9FA
- **适用**: 架构设计、API 文档、技术深度

### dark - 暗色系
- **主色**: 电光紫 #8B5CF6、青蓝 #06B6D4、品红 #EC4899
- **背景**: 深紫黑 #0A0A0A、深海军 #1A1A2E
- **适用**: 娱乐、高端品牌、电影感、游戏

### earth - 大地色
- **主色**: 森林绿 #276749、鼠尾草 #9AE6B4、大地棕 #744210
- **背景**: 沙米 #F5E6D3、天蓝 #E0F2FE
- **适用**: 自然、健康、生态、旅行

### vivid - 鲜艳
- **主色**: 亮红 #EF4444、霓虹绿 #22C55E、电蓝 #3B82F6
- **背景**: 浅蓝 #EFF6FF
- **适用**: 产品发布、游戏、促销活动

### pastel - 粉彩
- **主色**: 柔粉 #FFB6C1、薄荷 #98D8C8、薰衣草 #C8A2C8
- **背景**: 白 #FFFFFF、浅奶油 #FFF8E7
- **适用**: 幻想、儿童、温柔内容

### mono - 单色
- **主色**: 黑 #000000、近黑 #1F1F1F、深灰 #374151
- **背景**: 白 #FFFFFF
- **适用**: 禅意、专注、极简哲学

### retro - 复古
- **主色**: 珊瑚红 #E07A5F、薄荷绿 #81B29A、芥末黄 #F2CC8F
- **背景**: 奶油白 #F5F0E6
- **适用**: 历史、复古、经典、探索

---

## 渲染风格（Rendering）详情

| 风格 | 视觉特征 | 关键词 |
|------|----------|--------|
| `flat-vector` | 干净轮廓、均匀填色、几何图形、无纹理 | 现代、科技、图标 |
| `hand-drawn` | 手绘笔触、线条粗细变化、纸张纹理 | 个性、温暖、笔记 |
| `painterly` | 水彩/油画笔触、柔和渐变、自然元素 | 艺术、梦幻、文艺 |
| `digital` | 精确边缘、平滑渐变、抛光 UI 组件 | 专业、企业、SaaS |
| `pixel` | 像素网格、阶梯边缘、16-32 色 | 复古、8-bit、游戏 |
| `chalk` | 粉笔笔触、粉尘效果、黑板感 | 教育、教程、课堂 |

---

## 自动选择规则

当不指定维度时，系统会根据内容关键词自动选择：

### 类型自动匹配

| 内容信号 | 自动类型 |
|----------|----------|
| 产品、发布、公告 | `hero` |
| 架构、框架、API、技术 | `conceptual` |
| 观点、引用、洞察 | `typography` |
| 哲学、成长、意义 | `metaphor` |
| 故事、旅行、生活 | `scene` |
| 禅、专注、本质 | `minimal` |

### 色板自动匹配

| 内容信号 | 自动色板 |
|----------|----------|
| 个人故事、情感、人文 | `warm` |
| 商业、专业、领导力 | `elegant` |
| 架构、系统、技术 | `cool` |
| 娱乐、高端、电影 | `dark` |
| 自然、健康、生态 | `earth` |
| 发布、促销、游戏 | `vivid` |
| 幻想、儿童、柔和 | `pastel` |
| 禅、专注、纯粹 | `mono` |
| 历史、复古、经典 | `retro` |

---

## 兼容性矩阵（最佳组合）

色板 × 渲染推荐组合（✓✓ = 强烈推荐，✓ = 兼容，✗ = 不推荐）：

| | flat-vector | hand-drawn | painterly | digital | pixel | chalk |
|---|:---:|:---:|:---:|:---:|:---:|:---:|
| **warm** | ✓✓ | ✓✓ | ✓ | ✓ | ✓ | ✓ |
| **elegant** | ✓ | ✓✓ | ✓ | ✓✓ | ✗ | ✗ |
| **cool** | ✓✓ | ✓ | ✗ | ✓✓ | ✓ | ✓ |
| **dark** | ✓ | ✓ | ✓ | ✓✓ | ✓ | ✓✓ |
| **earth** | ✓ | ✓✓ | ✓✓ | ✓ | ✗ | ✗ |
| **vivid** | ✓✓ | ✓ | ✓ | ✓ | ✓✓ | ✓ |
| **pastel** | ✓✓ | ✓✓ | ✓✓ | ✓ | ✗ | ✗ |
| **mono** | ✓✓ | ✓ | ✗ | ✓✓ | ✓ | ✓ |
| **retro** | ✓✓ | ✓✓ | ✓ | ✓✓ | ✓ | ✗ |

---

## Prompt 写法指南

封面图的 prompt 由技能自动生成（保存在 `prompts/cover.md`），但理解 prompt 结构有助于你微调。

### Prompt 文件结构

```markdown
---
type: conceptual
palette: cool
rendering: digital
references:
  - ref_id: 01
    filename: ref-01-style.png
    usage: style
---

## Content Context
- **Title**: 构建可扩展的微服务架构
- **Summary**: 探讨微服务架构的核心设计原则
- **Keywords**: 微服务, API 网关, 服务发现, 负载均衡

## Visual Design
- **Theme**: 技术架构可视化
- **Type**: conceptual - 抽象图形，信息层级清晰
- **Palette**: cool - 工程蓝 #2563EB, 海军蓝 #1E3A5F, 青蓝 #06B6D4
- **Rendering**: digital - 精确边缘, 平滑渐变
- **Font**: clean - 几何无衬线
- **Text Level**: title-only
- **Mood**: balanced
- **Aspect Ratio**: 16:9
- **Language**: zh

## Text Elements
**Title**: 构建可扩展的微服务架构

## Composition
概念图构图：抽象几何图形表达微服务之间的连接关系。
中心是 API 网关节点，周围环绕服务节点，用线条连接。
背景使用渐变蓝色，给人技术感。
留白 40-60%，标题放在上方。

## Color Scheme
- 主色: #2563EB (工程蓝 - 核心服务节点)
- 辅色: #1E3A5F (海军蓝 - 背景层)
- 强调: #06B6D4 (青蓝 - 连接线和高亮)
- 背景: #F8F9FA (浅灰)

## Style Application
Digital 渲染：精确的边缘，平滑的表面渐变，
抛光的图标和 UI 组件风格，
卡片布局和结构化网格。
```

### Prompt 关键原则

1. **标题必须使用原文标题**，绝不自行创造
2. **颜色必须使用色板定义的具体色值**
3. **留白要求 40-60%**
4. **人物只用简化轮廓**，禁止写实人物
5. **元素用视觉词汇库中的图标**（灯泡、齿轮、火箭等）

### 根据内容类型调整 Prompt

#### 技术文章

```
关键词: 架构图, 节点连接, 数据流, 图标矩阵
推荐: --type conceptual --style blueprint
Prompt 重点: 抽象几何图形, 系统拓扑, 技术图标
```

#### 个人成长/生活

```
关键词: 成长曲线, 路径, 自然元素, 温暖光线
推荐: --type metaphor --style warm
Prompt 重点: 具象隐喻物体, 柔和氛围, 情感表达
```

#### 产品发布

```
关键词: 产品展示, 功能亮点, 行动号召
推荐: --type hero --palette vivid --mood bold
Prompt 重点: 大面积产品视觉, 鲜明对比, 强文字
```

#### 教程/教育

```
关键词: 步骤图示, 知识点, 学习路径
推荐: --type conceptual --style chalkboard 或 sketch-notes
Prompt 重点: 步骤编号, 箭头连接, 知识点标注
```

---

## 实际使用示例

### 示例 1：AI 技术文章封面

```bash
/baoyu-cover-image ai-agents-guide.md --style blueprint --type conceptual --aspect 16:9
```

生成效果：蓝色调技术图，展示 Agent 架构的抽象示意图

### 示例 2：个人博客文章封面

```bash
/baoyu-cover-image my-growth-journey.md --style warm --type metaphor
```

生成效果：暖色手绘风，种子到大树的成长隐喻

### 示例 3：微信公众号封面（正方形）

```bash
/baoyu-cover-image wechat-article.md --style elegant --aspect 1:1 --quick
```

生成效果：典雅风格正方形封面

### 示例 4：使用参考图片

```bash
/baoyu-cover-image article.md --ref competitor-cover.png --quick
```

系统会分析参考图片的风格、色彩、构图，并在生成时参考

### 示例 5：直接粘贴内容

```bash
/baoyu-cover-image --style minimal --no-title --aspect 2.35:1
```

然后粘贴文章内容，系统会分析并生成宽银幕极简封面

---

## 输出文件结构

```
cover-image/{topic-slug}/
├── source-article.md          # 源文件副本
├── refs/                      # 参考图片（如有）
│   ├── ref-01-style.png
│   └── ref-01-style.md        # 描述文件
├── prompts/
│   └── cover.md               # 生成 prompt
└── cover.png                  # 最终封面图
```

---

## 常见场景速查

| 场景 | 推荐命令 |
|------|----------|
| 技术博客 | `--style blueprint` 或 `--style notion` |
| 个人随笔 | `--style warm` 或 `--style sketch-notes` |
| 产品发布 | `--palette vivid --type hero --mood bold` |
| 教程文章 | `--style chalkboard` 或 `--style sketch-notes` |
| 设计/艺术 | `--style watercolor` 或 `--style elegant` |
| AI/科技前沿 | `--style blueprint` 或 `--style dark-atmospheric` |
| 历史/文化 | `--style vintage` 或 `--style retro` |
| 儿童/轻松 | `--style playful` 或 `--style flat-doodle` |
| 微信公众号 | 添加 `--aspect 1:1` 或 `--aspect 3:2` |
| 无文字纯视觉 | 添加 `--no-title` |

---

## 配置持久化（EXTEND.md）

首次使用时系统会引导创建 EXTEND.md，保存你的偏好。配置文件支持：

- **水印**: 启用/禁用，内容，位置
- **首选维度**: 默认类型/色板/渲染/文字/氛围
- **宽高比**: 默认宽高比
- **输出目录**: same-dir / imgs-subdir / independent
- **快速模式**: 是否默认跳过确认
- **自定义色板**: 定义你自己的配色方案

```yaml
# EXTEND.md 示例
---
version: 3
watermark:
  enabled: true
  content: "@myhandle"
  position: bottom-right
preferred_palette: warm
preferred_rendering: hand-drawn
default_aspect: "16:9"
quick_mode: true
language: zh
---
```
