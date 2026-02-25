# baoyu-article-illustrator 使用指南

## 概述

分析文章结构，识别需要视觉辅助的位置，使用「类型 × 风格」两个维度生成配图。

**分类**: 内容生成
**触发词**: "illustrate article", "add images", "generate images for article", "为文章配图"

## 基本用法

```bash
# 自动配图
/baoyu-article-illustrator path/to/article.md

# 指定类型和风格
/baoyu-article-illustrator article.md --type infographic --style blueprint
```

## 两大维度

| 维度 | 控制方面 | 可选值 |
|------|----------|--------|
| **类型** (Type) | 信息结构 | infographic, scene, flowchart, comparison, framework, timeline |
| **风格** (Style) | 视觉美学 | notion, warm, minimal, blueprint, watercolor, elegant 等 |

可自由组合，如 `--type infographic --style blueprint`。

### 6 种类型

| 类型 | 最佳场景 |
|------|----------|
| `infographic` | 数据、指标、技术内容 |
| `scene` | 叙事、情感场景 |
| `flowchart` | 流程、工作流 |
| `comparison` | 对比、选项 |
| `framework` | 模型、架构 |
| `timeline` | 历史、演变 |

### 风格

核心风格包括：minimal-flat, sci-fi, hand-drawn, editorial, scene 等。详细风格列表见技能的 `references/styles.md`。

## 完整工作流

```
Step 1: 预检查
  1.5 加载偏好设置（EXTEND.md）⛔ 阻塞
Step 2: 分析内容
  - 分类内容类型（技术/教程/方法论/叙事）
  - 识别核心论点（2-5 个要点）
  - 确定配图位置
Step 3: 确认设置 ⚠️ 必需
  - Q1: 类型选择
  - Q2: 密度（minimal 1-2 / balanced 3-5 / per-section / rich 6+）
  - Q3: 风格选择
  - Q4: 语言（当文章语言 ≠ EXTEND.md 设置时）
Step 4: 生成大纲 → outline.md
Step 5: 生成图片
  ⛔ 先保存 prompt 文件，再生成图片
Step 6: 完成 → 将图片链接插入文章
```

**重要提示**：
- 隐喻需可视化底层概念，而非字面意义
- Prompt 必须使用类型特定模板（ZONES / LABELS / COLORS / STYLE / ASPECT）
- LABELS 必须包含文章中的具体数据：实际数字、术语、指标、引用

## 输出文件结构

```
illustrations/{topic-slug}/
├── source-{slug}.{ext}
├── references/           # 参考图片（如有）
├── outline.md
├── prompts/
│   └── NN-{type}-{slug}.md
└── NN-{type}-{slug}.png
```

## 图片修改

| 操作 | 步骤 |
|------|------|
| 编辑 | 更新 prompt → 重新生成 → 更新引用 |
| 添加 | 定位 → 创建 prompt → 生成 → 更新大纲 → 插入 |
| 删除 | 删除文件 → 删除引用 → 更新大纲 |

## 完成后效果

配图以 Markdown 图片语法插入文章对应位置：

```markdown
![description](path/NN-{type}-{slug}.png)
```

## 配置（EXTEND.md）

| 路径 | 位置 |
|------|------|
| `.baoyu-skills/baoyu-article-illustrator/EXTEND.md` | 项目级 |
| `$HOME/.baoyu-skills/baoyu-article-illustrator/EXTEND.md` | 用户级 |
