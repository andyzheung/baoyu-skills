# baoyu-infographic 使用指南

## 概述

生成专业信息图，支持 20 种布局 × 17 种视觉风格自由组合。分析内容后推荐最佳组合方案。

**分类**: 内容生成
**触发词**: "infographic", "信息图", "visual summary", "可视化"

## 基本用法

```bash
# 自动推荐
/baoyu-infographic path/to/content.md

# 指定布局和风格
/baoyu-infographic path/to/content.md --layout hierarchical-layers --style technical-schematic

# 指定比例和语言
/baoyu-infographic path/to/content.md --aspect portrait --lang zh

# 直接粘贴内容
/baoyu-infographic  # 然后粘贴内容
```

## 参数

| 参数 | 说明 |
|------|------|
| `--layout` | 20 种布局（见布局表），默认: bento-grid |
| `--style` | 17 种风格（见风格表），默认: craft-handmade |
| `--aspect` | landscape (16:9), portrait (9:16), square (1:1) |
| `--lang` | 输出语言 |

## 20 种布局

| 布局 | 适用场景 |
|------|----------|
| `linear-progression` | 时间线、流程、教程 |
| `binary-comparison` | A vs B、前后对比 |
| `comparison-matrix` | 多因素对比 |
| `hierarchical-layers` | 金字塔、优先级 |
| `tree-branching` | 分类、分级 |
| `hub-spoke` | 中心概念+相关项 |
| `structural-breakdown` | 爆炸图、剖面图 |
| `bento-grid`（默认） | 多主题、概览 |
| `iceberg` | 表面 vs 隐藏内容 |
| `bridge` | 问题-解决方案 |
| `funnel` | 转化漏斗、筛选 |
| `isometric-map` | 空间关系 |
| `dashboard` | 指标、KPI |
| `periodic-table` | 分类集合 |
| `comic-strip` | 叙事、序列 |
| `story-mountain` | 情节结构、张力弧 |
| `jigsaw` | 相互关联的部分 |
| `venn-diagram` | 重叠概念 |
| `winding-roadmap` | 旅程、里程碑 |
| `circular-flow` | 循环、周期性流程 |

## 17 种风格

| 风格 | 说明 |
|------|------|
| `craft-handmade`（默认） | 手绘、纸工艺 |
| `claymation` | 3D 黏土、定格动画 |
| `kawaii` | 日式可爱、粉彩 |
| `storybook-watercolor` | 水彩绘本风 |
| `chalkboard` | 粉笔黑板风 |
| `cyberpunk-neon` | 霓虹科幻风 |
| `bold-graphic` | 漫画风格、半色调 |
| `aged-academia` | 复古科学、棕褐色调 |
| `corporate-memphis` | 扁平矢量、鲜艳色 |
| `technical-schematic` | 蓝图、工程图 |
| `origami` | 折纸、几何 |
| `pixel-art` | 复古 8-bit |
| `ui-wireframe` | 灰度界面原型 |
| `subway-map` | 地铁线路图 |
| `ikea-manual` | 极简线条画 |
| `knolling` | 整齐排列俯视 |
| `lego-brick` | 积木搭建 |

## 推荐组合

| 内容类型 | 推荐布局 + 风格 |
|----------|-----------------|
| 时间线/历史 | `linear-progression` + `craft-handmade` |
| 步骤教程 | `linear-progression` + `ikea-manual` |
| A vs B 对比 | `binary-comparison` + `corporate-memphis` |
| 层级关系 | `hierarchical-layers` + `craft-handmade` |
| 重叠概念 | `venn-diagram` + `craft-handmade` |
| 转化漏斗 | `funnel` + `corporate-memphis` |
| 循环流程 | `circular-flow` + `craft-handmade` |
| 技术分解 | `structural-breakdown` + `technical-schematic` |
| 数据指标 | `dashboard` + `corporate-memphis` |
| 教育内容 | `bento-grid` + `chalkboard` |
| 旅程地图 | `winding-roadmap` + `storybook-watercolor` |
| 分类收集 | `periodic-table` + `bold-graphic` |

## 完整工作流

```
Step 1: 设置和分析
  1.1 加载偏好设置（EXTEND.md）
  1.2 分析内容 → analysis.md
Step 2: 生成结构化内容 → structured-content.md
Step 3: 推荐 3-5 种布局×风格组合
Step 4: 确认选项（一次 AskUserQuestion，多个问题）
Step 5: 生成 prompt → prompts/infographic.md
Step 6: 生成图片 → infographic.png
Step 7: 输出摘要
```

## 核心原则

- 保留所有源数据**原文**——不做摘要或改写
- 先定义学习目标，再结构化内容
- 为视觉传达而结构化（标题、标签、视觉元素）

## 输出文件结构

```
infographic/{topic-slug}/
├── source-{slug}.{ext}
├── analysis.md
├── structured-content.md
├── prompts/infographic.md
└── infographic.png
```

## 配置（EXTEND.md）

支持配置：首选布局/风格、默认宽高比、自定义风格定义、语言偏好。
