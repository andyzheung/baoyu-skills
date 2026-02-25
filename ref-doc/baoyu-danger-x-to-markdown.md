# baoyu-danger-x-to-markdown 使用指南

## 概述

将 X（Twitter）推文和长文章转换为 Markdown 格式，带 YAML front matter。使用逆向工程 API，需用户同意。

**分类**: 实用工具
**触发词**: "X to markdown", "tweet to markdown", "save tweet", 或提供 x.com/twitter.com URL

## 前置要求

**认证方式（二选一）**：
1. 环境变量（推荐）：`X_AUTH_TOKEN`, `X_CT0`
2. Chrome 浏览器登录（备用）：自动打开 Chrome，Cookie 本地缓存

## 使用前必读：用户同意

由于使用逆向工程 API，首次使用时必须获得用户明确同意。

同意文件位置：
- macOS: `~/Library/Application Support/baoyu-skills/x-to-markdown/consent.json`
- Linux: `~/.local/share/baoyu-skills/x-to-markdown/consent.json`

## 基本用法

```bash
# 转换推文
npx -y bun skills/baoyu-danger-x-to-markdown/scripts/main.ts <url>

# 指定输出路径
npx -y bun skills/baoyu-danger-x-to-markdown/scripts/main.ts <url> -o output.md

# 下载媒体文件到本地
npx -y bun skills/baoyu-danger-x-to-markdown/scripts/main.ts <url> --download-media

# JSON 输出
npx -y bun skills/baoyu-danger-x-to-markdown/scripts/main.ts <url> --json

# 刷新认证
npx -y bun skills/baoyu-danger-x-to-markdown/scripts/main.ts --login
```

## 参数

| 参数 | 说明 |
|------|------|
| `<url>` | 推文或文章 URL |
| `-o <path>` | 输出文件路径 |
| `--json` | JSON 输出 |
| `--download-media` | 下载图片/视频到本地，重写链接为本地路径 |
| `--login` | 仅刷新 Cookie |

## 支持的 URL 格式

- `https://x.com/<user>/status/<id>`
- `https://twitter.com/<user>/status/<id>`
- `https://x.com/i/article/<id>`

## 输出格式

```markdown
---
url: "https://x.com/user/status/123"
author: "Name (@user)"
tweetCount: 3
coverImage: "https://pbs.twimg.com/media/example.jpg"
---

内容...
```

## 输出目录

```
x-to-markdown/{username}/{tweet-id}.md
```

启用 `--download-media` 时：
- 图片保存到 `imgs/` 目录
- 视频保存到 `videos/` 目录
- Markdown 中的媒体链接重写为本地相对路径

## 媒体下载策略

根据 EXTEND.md 中的 `download_media` 设置：

| 设置 | 行为 |
|------|------|
| `1`（总是下载） | 自动带 `--download-media` 参数 |
| `0`（从不下载） | 不带 `--download-media` 参数 |
| `ask`（默认） | 先保存 Markdown → 检查是否有远程媒体 → 询问用户 → 如确认则重新运行并下载 |

## 首次设置

EXTEND.md 未找到时，会通过 AskUserQuestion 询问三个问题：

1. **媒体处理**：每次询问 / 总是下载 / 从不下载
2. **输出目录**：默认 `./x-to-markdown/` 或自定义路径
3. **保存位置**：用户级 `~/.baoyu-skills/` 或项目级 `.baoyu-skills/`

## 配置（EXTEND.md）

| 键 | 默认值 | 可选值 | 说明 |
|----|--------|--------|------|
| `download_media` | `ask` | `ask` / `1` / `0` | 媒体下载策略 |
| `default_output_dir` | 空 | 路径或空 | 默认输出目录 |

优先级：CLI 参数 > EXTEND.md > 技能默认值
