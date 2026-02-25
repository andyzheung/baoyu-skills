# Gemini Image Generation Backend - 图片生成后端参考

## 概览

**技能名称**: `baoyu-danger-gemini-web`
**用途**: 封面图和插图的底层图片生成引擎
**原理**: 通过逆向工程的 Gemini Web API 生成图片和文本
**认证**: 基于浏览器 Cookie 的 Google 账号认证

> 通常你不需要直接调用此技能。封面图 (`baoyu-cover-image`) 和插图 (`baoyu-article-illustrator`) 会自动调用它。
> 此文档供需要直接使用或调试时参考。

## 直接调用方式

```bash
# 纯文本生成
npx -y bun skills/baoyu-danger-gemini-web/scripts/main.ts "你的提示词"

# 图片生成（指定输出路径）
npx -y bun skills/baoyu-danger-gemini-web/scripts/main.ts --prompt "A cute cat" --image cat.png

# 从 prompt 文件生成图片
npx -y bun skills/baoyu-danger-gemini-web/scripts/main.ts \
  --promptfiles system.md content.md --image output.png

# 使用参考图片（视觉输入）
npx -y bun skills/baoyu-danger-gemini-web/scripts/main.ts \
  --prompt "Create a variation" --reference source.png --image variation.png

# 多张参考图片
npx -y bun skills/baoyu-danger-gemini-web/scripts/main.ts \
  --prompt "Combine styles" --reference a.png --reference b.png --image combined.png
```

## CLI 参数

| 参数 | 说明 |
|------|------|
| `--prompt`, `-p` | 提示词文本 |
| `--promptfiles` | 从文件读取提示词（多个文件用 `\n\n` 拼接） |
| `--model`, `-m` | 模型选择（见下表） |
| `--image [path]` | 生成图片（默认 `generated.png`） |
| `--reference`, `--ref` | 参考图片（支持多个） |
| `--sessionId` | 多轮对话 session ID |
| `--json` | JSON 格式输出 |
| `--login` | 强制刷新 Cookie |
| `--cookie-path` | 自定义 Cookie 路径 |

## 可用模型

| 模型 | 说明 |
|------|------|
| `gemini-3-pro` | 最新默认模型 |
| `gemini-2.5-pro` | 上一代专业模型 |
| `gemini-2.5-flash` | 轻量快速模型 |

## Prompt 文件拼接规则

当使用 `--promptfiles` 时，多个文件按顺序读取，用空行 (`\n\n`) 拼接：

```bash
npx -y bun scripts/main.ts --promptfiles system.md content.md --image out.png
```

等效于将两个文件内容合并为：

```
[system.md 的内容]

[content.md 的内容]
```

这也是封面图和插图技能创建 prompt 文件后调用生成的方式。

## 认证流程

1. **首次使用**: 自动打开 Chrome 浏览器进行 Google 登录
2. **Cookie 缓存**: 保存在 `~/Library/Application Support/baoyu-skills/gemini-web/cookies.json`
3. **自动刷新**: 每 540 秒自动刷新 Cookie
4. **手动刷新**: `--login` 标志

## 环境变量

| 变量 | 说明 |
|------|------|
| `GEMINI_WEB_DATA_DIR` | 数据目录 |
| `GEMINI_WEB_COOKIE_PATH` | Cookie 路径 |
| `GEMINI_WEB_CHROME_PATH` | Chrome 可执行文件路径 |
| `HTTP_PROXY` / `HTTPS_PROXY` | 代理设置 |

## 写好图片生成 Prompt 的技巧

### 基本原则

1. **具体描述** > 抽象描述
   ```
   # 好 ✓
   A flat-vector illustration showing 3 interconnected nodes labeled "API", "DB", "Cache"
   on a cream background #F5F0E6 with coral red #E07A5F connection lines

   # 差 ✗
   A technical diagram
   ```

2. **指定色值**而非色名
   ```
   # 好 ✓
   Background: cream #FFFAF0, primary: warm orange #ED8936

   # 差 ✗
   Use warm colors
   ```

3. **描述布局结构**
   ```
   # 好 ✓
   Layout: 3-column grid, each column contains an icon (top), label (middle), value (bottom)

   # 差 ✗
   Show some metrics
   ```

4. **指定宽高比和风格**
   ```
   # 好 ✓
   16:9 landscape, flat-vector style with clean outlines and uniform fills

   # 差 ✗
   Make it look nice
   ```

### Prompt 结构模板

用于直接调用图片生成时的推荐结构：

```
[场景/主题描述]

LAYOUT: [布局方式]
ELEMENTS: [主要视觉元素]
COLORS: [具体色值]
STYLE: [渲染风格描述]
TEXT: [图中文字内容（如有）]
ASPECT: [宽高比]
```

### 示例 Prompt

```
Create a hand-drawn style cover image for an article about "Building AI Agents".

LAYOUT: Conceptual composition with central node and radiating connections.
Center: A stylized brain/gear hybrid icon representing the AI Agent core.
Surrounding: 4 smaller icons connected by hand-drawn wavy lines:
  - Top-left: Code window icon (tools)
  - Top-right: Chat bubble icon (reasoning)
  - Bottom-left: Database icon (memory)
  - Bottom-right: Globe icon (actions)

COLORS:
- Background: Warm cream #FFFAF0
- Primary: Warm orange #ED8936 (central node)
- Secondary: Golden yellow #F6AD55 (connections)
- Accents: Terracotta #C05621 (small icons)

STYLE: Hand-drawn with sketchy strokes, variable line weight,
paper grain texture, organic shapes, rounded line endings.

TEXT: Title "Building AI Agents" in handwritten font,
positioned at top center, warm orange color.

ASPECT: 16:9
```

## 常见问题排查

| 问题 | 解决方案 |
|------|----------|
| Cookie 过期 | 运行 `--login` 重新登录 |
| 图片生成失败 | 检查 prompt 是否过长，尝试简化 |
| 无法打开浏览器 | 设置 `GEMINI_WEB_CHROME_PATH` |
| 网络问题 | 设置 `HTTP_PROXY` / `HTTPS_PROXY` |
| 首次使用提示同意 | 运行一次脚本，按提示同意使用条款 |
