# baoyu-danger-gemini-web 使用指南

## 概述

通过逆向工程的 Gemini Web API 进行文本和图片生成。支持参考图片、多轮对话。

**分类**: AI 生成后端
**触发词**: "generate image with Gemini", "Gemini text generation", 或其他技能需要图片生成后端时

## 前置要求

- Google Chrome 浏览器
- Bun 运行时
- 首次使用需通过浏览器登录 Google 账号

## 使用前必读：用户同意

由于使用逆向工程 API，首次使用时必须获得用户明确同意。同意信息保存在：

| 系统 | 路径 |
|------|------|
| macOS | `~/Library/Application Support/baoyu-skills/gemini-web/consent.json` |
| Linux | `~/.local/share/baoyu-skills/gemini-web/consent.json` |
| Windows | `%APPDATA%\baoyu-skills\gemini-web\consent.json` |

## 基本用法

### 文本生成

```bash
# 简单文本生成
npx -y bun skills/baoyu-danger-gemini-web/scripts/main.ts "你好，请介绍一下自己"

# 指定模型
npx -y bun skills/baoyu-danger-gemini-web/scripts/main.ts --prompt "你好" --model gemini-2.5-pro
```

### 图片生成

```bash
# 从文本 prompt 生成图片
npx -y bun skills/baoyu-danger-gemini-web/scripts/main.ts --prompt "一只可爱的猫" --image cat.png

# 从 prompt 文件生成图片
npx -y bun skills/baoyu-danger-gemini-web/scripts/main.ts --promptfiles system.md content.md --image out.png
```

### 参考图片（视觉输入）

```bash
# 描述参考图片
npx -y bun skills/baoyu-danger-gemini-web/scripts/main.ts --prompt "描述这张图" --reference image.png

# 基于参考图片生成新图片
npx -y bun skills/baoyu-danger-gemini-web/scripts/main.ts --prompt "创建变体" --reference a.png --image out.png
```

### 多轮对话

```bash
# 第一轮对话
npx -y bun skills/baoyu-danger-gemini-web/scripts/main.ts "记住数字: 42" --sessionId session-abc

# 第二轮对话（同一会话）
npx -y bun skills/baoyu-danger-gemini-web/scripts/main.ts "刚才的数字是多少?" --sessionId session-abc
```

### JSON 输出

```bash
npx -y bun skills/baoyu-danger-gemini-web/scripts/main.ts "Hello" --json
```

## 完整参数列表

| 参数 | 说明 |
|------|------|
| `--prompt`, `-p` | Prompt 文本 |
| `--promptfiles` | 从文件读取 prompt（多个文件拼接） |
| `--model`, `-m` | 模型选择（见下表） |
| `--image [path]` | 生成图片（默认: generated.png） |
| `--reference`, `--ref` | 参考图片（视觉输入） |
| `--sessionId` | 多轮对话的会话 ID |
| `--list-sessions` | 列出已保存的会话 |
| `--json` | JSON 格式输出 |
| `--login` | 刷新 Cookie 后退出 |
| `--cookie-path` | 自定义 Cookie 文件路径 |
| `--profile-dir` | Chrome 配置目录 |

## 可用模型

| 模型 | 说明 |
|------|------|
| `gemini-3-pro` | 默认，最新版本 |
| `gemini-2.5-pro` | 上一代 Pro |
| `gemini-2.5-flash` | 快速轻量版 |

## 认证方式

首次运行会自动打开浏览器进行 Google 认证，Cookie 自动缓存。

支持的浏览器（自动检测）：Chrome, Chrome Canary/Beta, Chromium, Edge。

强制刷新认证：`--login` 参数。

## 环境变量

| 变量 | 说明 |
|------|------|
| `GEMINI_WEB_DATA_DIR` | 数据目录 |
| `GEMINI_WEB_COOKIE_PATH` | Cookie 文件路径 |
| `GEMINI_WEB_CHROME_PROFILE_DIR` | Chrome 配置目录 |
| `GEMINI_WEB_CHROME_PATH` | Chrome 可执行文件路径 |
| `HTTP_PROXY`, `HTTPS_PROXY` | 代理设置 |

## 会话管理

会话文件存储在数据目录下 `sessions/<id>.json`，包含 ID、元数据、消息数组和时间戳。

## 配置（EXTEND.md）

| 路径 | 位置 |
|------|------|
| `.baoyu-skills/baoyu-danger-gemini-web/EXTEND.md` | 项目级 |
| `$HOME/.baoyu-skills/baoyu-danger-gemini-web/EXTEND.md` | 用户级 |

支持配置：默认模型、代理设置、自定义数据目录。
