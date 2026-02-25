# baoyu-slide-deck 使用指南

## 概述

将内容转化为专业的演示文稿幻灯片图片，支持 16 种预设风格和自定义维度。可输出 PPTX 和 PDF 格式。

**分类**: 内容生成
**触发词**: "create slides", "make a presentation", "generate deck", "slide deck", "PPT"

## 基本用法

```bash
# 基本生成
/baoyu-slide-deck path/to/content.md

# 指定风格
/baoyu-slide-deck path/to/content.md --style sketch-notes

# 指定受众
/baoyu-slide-deck path/to/content.md --audience executives

# 指定语言和页数
/baoyu-slide-deck path/to/content.md --lang zh --slides 10

# 仅生成大纲
/baoyu-slide-deck path/to/content.md --outline-only

# 直接粘贴内容
/baoyu-slide-deck  # 然后粘贴内容
```

## 参数

| 参数 | 说明 |
|------|------|
| `--style <name>` | 视觉风格：预设名称、`custom` 或自定义名称 |
| `--audience <type>` | 受众：beginners, intermediate, experts, executives, general |
| `--lang <code>` | 输出语言 |
| `--slides <number>` | 目标页数（推荐 8-25，最多 30） |
| `--outline-only` | 仅生成大纲 |
| `--prompts-only` | 生成大纲 + prompt，跳过图片 |
| `--images-only` | 从现有 prompt 生成图片 |
| `--regenerate <N>` | 重新生成指定幻灯片（如 `3` 或 `2,5,8`） |

## 16 种预设风格

| 预设 | 维度组合 | 最佳场景 |
|------|----------|----------|
| `blueprint`（默认） | 网格+冷色+技术+均衡 | 架构、系统设计 |
| `chalkboard` | 有机+暖色+手写+均衡 | 教育、教程 |
| `corporate` | 干净+专业+几何+均衡 | 投资者路演、提案 |
| `minimal` | 干净+中性+几何+极简 | 高管简报 |
| `sketch-notes` | 有机+暖色+手写+均衡 | 教学、指南 |
| `watercolor` | 有机+暖色+人文+极简 | 生活方式、健康 |
| `dark-atmospheric` | 干净+暗色+编辑+均衡 | 娱乐、游戏 |
| `notion` | 干净+中性+几何+密集 | 产品演示、SaaS |
| `bold-editorial` | 干净+鲜艳+编辑+均衡 | 产品发布、演讲 |
| `editorial-infographic` | 干净+冷色+编辑+密集 | 技术解读、研究 |
| `fantasy-animation` | 有机+鲜艳+手写+极简 | 教育故事 |
| `intuition-machine` | 干净+冷色+技术+密集 | 技术文档、学术 |
| `pixel-art` | 像素+鲜艳+技术+均衡 | 游戏、开发者演讲 |
| `scientific` | 干净+冷色+技术+密集 | 生物、化学、医学 |
| `vector-illustration` | 干净+鲜艳+人文+均衡 | 创意、儿童内容 |
| `vintage` | 纸质+暖色+编辑+均衡 | 历史、文化遗产 |

## 风格维度（自定义时使用）

| 维度 | 选项 |
|------|------|
| **材质** (Texture) | clean, grid, organic, pixel, paper |
| **色调** (Mood) | professional, warm, cool, vibrant, dark, neutral |
| **字体** (Typography) | geometric, humanist, handwritten, editorial, technical |
| **密度** (Density) | minimal, balanced, dense |

## 页数建议

| 内容长度 | 推荐页数 |
|----------|----------|
| < 1000 字 | 5-10 |
| 1000-3000 字 | 10-18 |
| 3000-5000 字 | 15-25 |
| > 5000 字 | 20-30（建议拆分） |

## 完整工作流

```
Step 1: 设置和分析
  1.1 加载偏好设置（EXTEND.md）
  1.2 分析内容
  1.3 检查已有内容 ⚠️ 必需
Step 2: 确认（2 轮）⚠️ 必需
  Round 1: 风格、受众、页数、是否审阅大纲、是否审阅 prompt
  Round 2: 自定义维度（仅在选择"自定义"时）
Step 3: 生成大纲
Step 4: 审阅大纲（可选）
Step 5: 生成 prompt
Step 6: 审阅 prompt（可选）
Step 7: 生成图片
Step 8: 合并为 PPTX/PDF
Step 9: 输出摘要
```

## 部分工作流

| 选项 | 执行范围 |
|------|----------|
| `--outline-only` | 仅 Step 1-3 |
| `--prompts-only` | Step 1-5 |
| `--images-only` | 跳至 Step 7（需已有 prompts/） |
| `--regenerate N` | 仅重新生成指定幻灯片 |

## 输出文件结构

```
slide-deck/{topic-slug}/
├── source-{slug}.{ext}
├── outline.md
├── prompts/
│   └── 01-slide-cover.md, 02-slide-{slug}.md, ...
├── 01-slide-cover.png, 02-slide-{slug}.png, ...
├── {topic-slug}.pptx
└── {topic-slug}.pdf
```

## 幻灯片修改

| 操作 | 方式 |
|------|------|
| 编辑 | `--regenerate N`（**先更新 prompt 文件**） |
| 添加 | 创建 prompt → 生成图片 → 重编号 → 更新大纲 → 重建 PDF |
| 删除 | 删除文件 → 重编号 → 更新大纲 → 重建 PDF |

## 设计理念

幻灯片为**阅读和分享**设计，而非现场演示：
- 每张幻灯片无需口头解说即可自解释
- 滚动浏览时具有逻辑流
- 针对社交媒体分享优化

## 配置（EXTEND.md）

支持配置：首选风格、自定义维度、默认受众、语言偏好、审阅偏好。
