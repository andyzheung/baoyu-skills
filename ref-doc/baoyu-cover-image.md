# baoyu-cover-image 使用指南

## 概述

为文章生成优雅的封面图片，支持 5 维度定制（类型、色板、渲染、文字、氛围），9 种色板与 6 种渲染风格自由组合。

**分类**: 内容生成
**触发词**: "generate cover image", "create article cover", "make cover", "封面图"

## 基本用法

```bash
# 自动选择维度
/baoyu-cover-image path/to/article.md

# 快速模式（跳过确认）
/baoyu-cover-image article.md --quick

# 指定维度
/baoyu-cover-image article.md --type conceptual --palette warm --rendering flat-vector

# 风格预设（色板+渲染的快捷方式）
/baoyu-cover-image article.md --style blueprint

# 使用参考图片
/baoyu-cover-image article.md --ref style-ref.png

# 直接粘贴内容
/baoyu-cover-image --palette mono --aspect 1:1 --quick
[粘贴内容]
```

## 参数

| 参数 | 说明 |
|------|------|
| `--type <name>` | hero, conceptual, typography, metaphor, scene, minimal |
| `--palette <name>` | warm, elegant, cool, dark, earth, vivid, pastel, mono, retro |
| `--rendering <name>` | flat-vector, hand-drawn, painterly, digital, pixel, chalk |
| `--style <name>` | 预设快捷方式 |
| `--text <level>` | none, title-only, title-subtitle, text-rich |
| `--mood <level>` | subtle, balanced, bold |
| `--font <name>` | clean, handwritten, serif, display |
| `--aspect <ratio>` | 16:9（默认）, 2.35:1, 4:3, 3:2, 1:1, 3:4 |
| `--lang <code>` | 标题语言 |
| `--no-title` | 不添加标题文字 |
| `--quick` | 跳过确认，使用自动选择 |
| `--ref <files...>` | 参考图片 |

## 五大维度

| 维度 | 可选值 | 默认 |
|------|--------|------|
| **类型** (Type) | hero, conceptual, typography, metaphor, scene, minimal | 自动 |
| **色板** (Palette) | warm, elegant, cool, dark, earth, vivid, pastel, mono, retro | 自动 |
| **渲染** (Rendering) | flat-vector, hand-drawn, painterly, digital, pixel, chalk | 自动 |
| **文字** (Text) | none, title-only, title-subtitle, text-rich | title-only |
| **氛围** (Mood) | subtle, balanced, bold | balanced |
| **字体** (Font) | clean, handwritten, serif, display | clean |

### 类型说明

| 类型 | 适用场景 |
|------|----------|
| `hero` | 主视觉突出，产品/人物为主 |
| `conceptual` | 抽象概念可视化 |
| `typography` | 文字排版为主导 |
| `metaphor` | 隐喻视觉化 |
| `scene` | 场景插画 |
| `minimal` | 极简设计 |

### 色板说明

| 色板 | 色调 |
|------|------|
| `warm` | 暖色调，温暖亲切 |
| `elegant` | 典雅色调 |
| `cool` | 冷色调，蓝灰为主 |
| `dark` | 深色背景 |
| `earth` | 大地色系 |
| `vivid` | 鲜艳高饱和 |
| `pastel` | 柔和粉彩 |
| `mono` | 单色/黑白 |
| `retro` | 复古怀旧色 |

## 完整工作流

```
Step 0: 加载偏好设置（EXTEND.md）⛔ 阻塞
Step 1: 分析内容 + 保存参考图 + 确定输出目录
Step 2: 确认选项（6 维度）⚠️ 必需（除非 --quick）
Step 3: 创建 prompt
Step 4: 生成图片
Step 5: 完成报告
```

## 输出文件结构

输出目录取决于 `default_output_dir` 偏好设置：
- `same-dir`: 文章同目录
- `imgs-subdir`: 文章目录下 `imgs/`
- `independent`（默认）: `cover-image/{topic-slug}/`

```
<output-dir>/
├── source-{slug}.{ext}    # 源文件
├── refs/                  # 参考图片
├── prompts/cover.md       # 生成 prompt
└── cover.png              # 输出图片
```

## 图片修改

| 操作 | 步骤 |
|------|------|
| 重新生成 | 备份 → **先更新 prompt 文件** → 重新生成 |
| 更改维度 | 备份 → 确认新值 → 更新 prompt → 重新生成 |

## 构图原则

- **留白**: 40-60% 呼吸空间
- **视觉锚点**: 主元素居中或偏左
- **人物**: 简化轮廓，不使用写实人物
- **标题**: 使用用户/源文章的原始标题，不自行创造

## 配置（EXTEND.md）

支持配置：水印、首选维度、默认宽高比/输出路径、快速模式、自定义色板、语言。
