# baoyu-url-to-markdown 使用指南

## 概述

通过 Chrome CDP 抓取任意 URL 并转换为干净的 Markdown 格式。支持两种模式：自动捕获和等待用户信号（适用于需要登录的页面）。

**分类**: 实用工具
**触发词**: "save webpage as markdown", "URL to markdown", "网页转 Markdown"

## 前置要求

- Google Chrome 或 Chromium

## 基本用法

```bash
# 自动模式（默认）- 页面加载完成后自动捕获
npx -y bun skills/baoyu-url-to-markdown/scripts/main.ts <url>

# 等待模式 - 等待用户信号再捕获
npx -y bun skills/baoyu-url-to-markdown/scripts/main.ts <url> --wait

# 指定输出文件
npx -y bun skills/baoyu-url-to-markdown/scripts/main.ts <url> -o output.md
```

## 参数

| 参数 | 说明 |
|------|------|
| `<url>` | 要抓取的 URL |
| `-o <path>` | 输出文件路径（默认自动生成） |
| `--wait` | 等待模式 |
| `--timeout <ms>` | 页面加载超时（默认: 30000 毫秒） |

## 两种捕获模式

| 模式 | 行为 | 适用场景 |
|------|------|----------|
| 自动（默认） | 网络空闲时捕获 | 公开页面、静态内容 |
| 等待 (`--wait`) | 用户发信号后捕获 | 需登录页面、懒加载、付费墙 |

### 等待模式工作流

1. 带 `--wait` 运行 → 脚本输出 "Press Enter when ready"
2. 用户在浏览器中完成操作（如登录、滚动加载等）
3. 确认页面就绪后发送信号触发捕获

## 输出格式

带 YAML front matter 的 Markdown：

```yaml
---
url: "https://example.com/article"
title: "文章标题"
description: "页面描述"
author: "作者"
published: "2026-01-01"
captured_at: "2026-02-25T10:30:00Z"
---

转换后的 Markdown 内容...
```

## 输出目录

```
url-to-markdown/<domain>/<slug>.md
```

- `<slug>`: 从页面标题或 URL 路径生成（kebab-case，2-6 词）
- 冲突时追加时间戳: `<slug>-YYYYMMDD-HHMMSS.md`

## 环境变量

| 变量 | 说明 |
|------|------|
| `URL_CHROME_PATH` | 自定义 Chrome 路径 |
| `URL_DATA_DIR` | 自定义数据目录 |
| `URL_CHROME_PROFILE_DIR` | 自定义 Chrome 配置目录 |

## 故障排除

| 问题 | 解决方案 |
|------|----------|
| 找不到 Chrome | 设置 `URL_CHROME_PATH` |
| 页面加载超时 | 增加 `--timeout` 值 |
| 复杂页面内容不完整 | 使用 `--wait` 模式 |

## 配置（EXTEND.md）

| 路径 | 位置 |
|------|------|
| `.baoyu-skills/baoyu-url-to-markdown/EXTEND.md` | 项目级 |
| `$HOME/.baoyu-skills/baoyu-url-to-markdown/EXTEND.md` | 用户级 |

支持配置：默认输出目录、默认捕获模式、超时设置。
