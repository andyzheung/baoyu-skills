# Baoyu Skills 使用指南

本目录包含所有 Baoyu Skills 的详细使用指南。

## 项目概述

Baoyu Skills 是一个 Claude Code marketplace 插件，提供 AI 驱动的内容生成能力。技能使用 Gemini Web API（逆向工程）进行文本/图片生成，使用 Chrome CDP 进行浏览器自动化。

**运行方式**: 所有脚本通过 Bun 运行（无需构建）：

```bash
npx -y bun skills/<skill>/scripts/main.ts [options]
```

## 技能分类总览

### AI 生成后端（2 个技能）

| 技能 | 说明 | 指南链接 |
|------|------|----------|
| [baoyu-danger-gemini-web](baoyu-danger-gemini-web.md) | Gemini Web API 封装，文本+图片生成 | [查看](baoyu-danger-gemini-web.md) |
| [baoyu-image-gen](baoyu-image-gen.md) | 官方 API 图片生成（OpenAI/Google/DashScope） | [查看](baoyu-image-gen.md) |

### 内容生成与发布（8 个技能）

| 技能 | 说明 | 指南链接 |
|------|------|----------|
| [baoyu-xhs-images](baoyu-xhs-images.md) | 小红书信息图系列（10 风格 × 8 布局） | [查看](baoyu-xhs-images.md) |
| [baoyu-cover-image](baoyu-cover-image.md) | 文章封面图（5 维度定制） | [查看](baoyu-cover-image.md) |
| [baoyu-slide-deck](baoyu-slide-deck.md) | 演示文稿幻灯片（16 预设风格） | [查看](baoyu-slide-deck.md) |
| [baoyu-comic](baoyu-comic.md) | 知识漫画（5 画风 × 7 基调） | [查看](baoyu-comic.md) |
| [baoyu-article-illustrator](baoyu-article-illustrator.md) | 文章智能配图（类型 × 风格） | [查看](baoyu-article-illustrator.md) |
| [baoyu-infographic](baoyu-infographic.md) | 专业信息图（20 布局 × 17 风格） | [查看](baoyu-infographic.md) |
| [baoyu-post-to-x](baoyu-post-to-x.md) | 发布到 X/Twitter | [查看](baoyu-post-to-x.md) |
| [baoyu-post-to-wechat](baoyu-post-to-wechat.md) | 发布到微信公众号 | [查看](baoyu-post-to-wechat.md) |

### 实用工具（5 个技能）

| 技能 | 说明 | 指南链接 |
|------|------|----------|
| [baoyu-danger-x-to-markdown](baoyu-danger-x-to-markdown.md) | X/Twitter 内容转 Markdown | [查看](baoyu-danger-x-to-markdown.md) |
| [baoyu-compress-image](baoyu-compress-image.md) | 图片压缩（WebP/PNG/JPEG） | [查看](baoyu-compress-image.md) |
| [baoyu-url-to-markdown](baoyu-url-to-markdown.md) | 网页转 Markdown | [查看](baoyu-url-to-markdown.md) |
| [baoyu-format-markdown](baoyu-format-markdown.md) | Markdown 格式优化 | [查看](baoyu-format-markdown.md) |
| [baoyu-markdown-to-html](baoyu-markdown-to-html.md) | Markdown 转 HTML（微信兼容） | [查看](baoyu-markdown-to-html.md) |

## 通用概念

### EXTEND.md 配置系统

所有技能支持通过 `EXTEND.md` 进行个性化配置：

- **项目级**: `.baoyu-skills/<skill-name>/EXTEND.md`（仅当前项目生效）
- **用户级**: `$HOME/.baoyu-skills/<skill-name>/EXTEND.md`（所有项目生效）
- **优先级**: 项目级 > 用户级

### 图片生成流程

需要图片生成的技能会委托给可用的图片生成技能：
- **默认**: `baoyu-image-gen`（官方 API）
- **备选**: `baoyu-danger-gemini-web`（逆向 API，需用户授权同意）

### 输出目录约定

```
<skill-suffix>/<topic-slug>/
```
- `<skill-suffix>`: 技能名称后缀（如 `xhs-images`, `cover-image`）
- `<topic-slug>`: 从内容主题生成（2-4 词，kebab-case）
- 冲突时追加时间戳: `<topic-slug>-YYYYMMDD-HHMMSS`

### 依赖要求

| 依赖 | 用途 |
|------|------|
| Bun | TypeScript 运行时 |
| Chrome | CDP 浏览器自动化（部分技能需要） |
| API Keys | 官方 API 图片生成（OpenAI/Google/DashScope） |
