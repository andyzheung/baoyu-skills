# baoyu-markdown-to-html 使用指南

## 概述

将 Markdown 文件转换为带内联 CSS 的精美 HTML，针对微信公众号等平台优化。支持代码高亮、数学公式、PlantUML、脚注、警告提示等。

**分类**: 实用工具
**触发词**: "markdown to html", "convert md to html", "md转html", 或需要从 Markdown 生成带样式的 HTML

## 基本用法

```bash
# 基本转换（默认主题，移除首个标题）
npx -y bun skills/baoyu-markdown-to-html/scripts/main.ts article.md

# 指定主题
npx -y bun skills/baoyu-markdown-to-html/scripts/main.ts article.md --theme grace

# 保留首个标题
npx -y bun skills/baoyu-markdown-to-html/scripts/main.ts article.md --keep-title

# 覆盖标题
npx -y bun skills/baoyu-markdown-to-html/scripts/main.ts article.md --title "我的文章"
```

## 参数

| 参数 | 说明 | 默认 |
|------|------|------|
| `--theme <name>` | 主题名称 | default |
| `--title <title>` | 覆盖 frontmatter 中的标题 | |
| `--keep-title` | 保留内容中的首个标题 | false（移除） |

## 三种主题

| 主题 | 说明 |
|------|------|
| `default` | 经典主题 - 传统排版，标题居中带底边，二级标题白字彩底 |
| `grace` | 优雅主题 - 文字阴影，圆角卡片，精致引用块 |
| `simple` | 简洁主题 - 现代极简风，不对称圆角，清爽留白 |

## 工作流

### Step 0: 中文内容预处理（可选）

如果 Markdown 包含中文内容且 `baoyu-format-markdown` 技能可用，会询问是否先格式化：
- 可修复加粗标记内标点导致的 `**` 解析失败
- 可修复 CJK/英文间距问题

### Step 1: 确认主题

除非用户已指定，否则会询问主题选择。

### Step 2: 转换

```bash
npx -y bun skills/baoyu-markdown-to-html/scripts/main.ts <markdown_file> --theme <theme>
```

### Step 3: 报告结果

显示输出路径。如有备份文件也会提及。

## 输出

**文件位置**: 与输入 Markdown 文件同目录
- 输入: `/path/to/article.md`
- 输出: `/path/to/article.html`

**冲突处理**: 已存在 HTML 文件时先备份为 `article.html.bak-YYYYMMDDHHMMSS`

**标准输出为 JSON**：

```json
{
  "title": "文章标题",
  "author": "作者",
  "summary": "文章摘要...",
  "htmlPath": "/path/to/article.html",
  "backupPath": "/path/to/article.html.bak-20260128180000",
  "contentImages": [
    {
      "placeholder": "MDTOHTMLIMGPH_1",
      "localPath": "/path/to/img.png",
      "originalPath": "imgs/image.png"
    }
  ]
}
```

## 支持的 Markdown 特性

| 特性 | 语法 |
|------|------|
| 标题 | `# H1` 到 `###### H6` |
| 加粗/斜体 | `**bold**`, `*italic*` |
| 代码块 | ` ```lang ` 带语法高亮 |
| 内联代码 | `` `code` `` |
| 表格 | GitHub 风格 Markdown 表格 |
| 图片 | `![alt](src)` |
| 链接 | `[text](url)` 带脚注引用 |
| 引用 | `> quote` |
| 列表 | `-` 无序、`1.` 有序 |
| 警告提示 | `> [!NOTE]`, `> [!WARNING]` 等 |
| 脚注 | `[^1]` 引用 |
| Ruby 注音 | `{base\|annotation}` |
| Mermaid | ` ```mermaid ` 图表 |
| PlantUML | ` ```plantuml ` 图表 |

## Frontmatter

支持 YAML frontmatter 元数据：

```yaml
---
title: 文章标题
author: 作者名
description: 文章摘要
---
```

如果没有 title，会从首个 H1/H2 标题提取或使用文件名。

## 配置（EXTEND.md）

| 路径 | 位置 |
|------|------|
| `.baoyu-skills/baoyu-markdown-to-html/EXTEND.md` | 项目级 |
| `$HOME/.baoyu-skills/baoyu-markdown-to-html/EXTEND.md` | 用户级 |

支持配置：默认主题、自定义 CSS 变量、代码块样式。
