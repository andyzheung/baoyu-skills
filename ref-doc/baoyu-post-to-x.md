# baoyu-post-to-x 使用指南

## 概述

通过真实 Chrome 浏览器发布内容到 X（Twitter），绕过反自动化检测。支持普通推文、视频、引用推文和长文章。

**分类**: 内容生成/发布
**触发词**: "post to X", "tweet", "publish to Twitter", "share on X"

## 前置要求

- Google Chrome 或 Chromium
- Bun 运行时
- 首次使用需手动登录 X 账号（会话自动保存）

## 重要提示

所有脚本只将内容填入浏览器，用户需自行审阅并手动发布。

## 环境检查（可选）

首次使用前建议运行环境检查：

```bash
npx -y bun skills/baoyu-post-to-x/scripts/check-paste-permissions.ts
```

检查项包括：Chrome、配置隔离、Bun、辅助功能权限、剪贴板、粘贴按键、Chrome 冲突。

### 常见问题修复

| 问题 | 解决方案 |
|------|----------|
| 找不到 Chrome | 安装 Chrome 或设置 `X_BROWSER_CHROME_PATH` 环境变量 |
| 配置目录 | 确保 `~/.local/share/x-browser-profile` 可写 |
| Bun 运行时 | `curl -fsSL https://bun.sh/install \| bash` |
| 辅助功能 (macOS) | 系统设置 → 隐私与安全 → 辅助功能 → 启用终端应用 |
| 剪贴板/粘贴 (macOS) | 安装 Xcode CLI 工具：`xcode-select --install` |
| 粘贴按键 (Linux) | 安装 `xdotool` (X11) 或 `ydotool` (Wayland) |

## 普通推文

文本 + 最多 4 张图片：

```bash
npx -y bun skills/baoyu-post-to-x/scripts/x-browser.ts "Hello!" --image ./photo.png
```

| 参数 | 说明 |
|------|------|
| `<text>` | 推文内容（位置参数） |
| `--image <path>` | 图片文件（可重复，最多 4 张） |
| `--profile <dir>` | 自定义 Chrome 配置 |

## 视频推文

文本 + 视频文件：

```bash
npx -y bun skills/baoyu-post-to-x/scripts/x-video.ts "Check this out!" --video ./clip.mp4
```

| 参数 | 说明 |
|------|------|
| `<text>` | 推文内容 |
| `--video <path>` | 视频文件（MP4, MOV, WebM） |
| `--profile <dir>` | 自定义 Chrome 配置 |

限制：普通用户 140 秒，Premium 60 分钟。处理时间：30-60 秒。

## 引用推文

引用已有推文并添加评论：

```bash
npx -y bun skills/baoyu-post-to-x/scripts/x-quote.ts https://x.com/user/status/123 "Great insight!"
```

| 参数 | 说明 |
|------|------|
| `<tweet-url>` | 要引用的推文 URL |
| `<comment>` | 评论文本（可选） |
| `--profile <dir>` | 自定义 Chrome 配置 |

## X 长文章

长篇 Markdown 文章（需要 X Premium）：

```bash
# 基本发布
npx -y bun skills/baoyu-post-to-x/scripts/x-article.ts article.md

# 带封面图
npx -y bun skills/baoyu-post-to-x/scripts/x-article.ts article.md --cover ./cover.jpg
```

| 参数 | 说明 |
|------|------|
| `<markdown>` | Markdown 文件 |
| `--cover <path>` | 封面图片 |
| `--title <text>` | 覆盖标题 |

支持 YAML frontmatter 中的 `title` 和 `cover_image` 字段。

## 脚本列表

| 脚本 | 用途 |
|------|------|
| `scripts/x-browser.ts` | 普通推文（文本+图片） |
| `scripts/x-video.ts` | 视频推文 |
| `scripts/x-quote.ts` | 引用推文 |
| `scripts/x-article.ts` | 长文章发布 |
| `scripts/md-to-html.ts` | Markdown 转 HTML |
| `scripts/check-paste-permissions.ts` | 环境检查 |

## 故障排除

### Chrome 调试端口未就绪

如果脚本报错 `Chrome debug port not ready`，先终止已有的 Chrome CDP 实例：

```bash
pkill -f "Chrome.*remote-debugging-port" 2>/dev/null; pkill -f "Chromium.*remote-debugging-port" 2>/dev/null; sleep 2
```

然后重试命令。

## 配置（EXTEND.md）

| 路径 | 位置 |
|------|------|
| `.baoyu-skills/baoyu-post-to-x/EXTEND.md` | 项目级 |
| `$HOME/.baoyu-skills/baoyu-post-to-x/EXTEND.md` | 用户级 |

支持配置：默认 Chrome 配置目录。
