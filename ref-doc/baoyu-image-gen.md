# baoyu-image-gen 使用指南

## 概述

基于官方 API 的图片生成工具，支持 OpenAI、Google 和 DashScope（阿里通义万象）三家供应商。

**分类**: AI 生成后端
**触发词**: "generate image", "create image", "draw", 或需要生成图片时

## 前置要求

至少配置一个 API Key：

| 供应商 | 环境变量 |
|--------|----------|
| Google | `GOOGLE_API_KEY` |
| OpenAI | `OPENAI_API_KEY` |
| DashScope | `DASHSCOPE_API_KEY` |

API Key 加载优先级：CLI 参数 > EXTEND.md > 环境变量 > `.baoyu-skills/.env` > `~/.baoyu-skills/.env`

## 基本用法

### 简单图片生成

```bash
# 基本生成
npx -y bun skills/baoyu-image-gen/scripts/main.ts --prompt "A cat" --image cat.png

# 指定宽高比
npx -y bun skills/baoyu-image-gen/scripts/main.ts --prompt "风景" --image out.png --ar 16:9

# 高质量模式
npx -y bun skills/baoyu-image-gen/scripts/main.ts --prompt "猫" --image out.png --quality 2k
```

### 从文件读取 Prompt

```bash
npx -y bun skills/baoyu-image-gen/scripts/main.ts --promptfiles system.md content.md --image out.png
```

### 使用参考图片

```bash
# Google 多模态（默认）
npx -y bun skills/baoyu-image-gen/scripts/main.ts --prompt "变成蓝色" --image out.png --ref source.png

# 指定 OpenAI
npx -y bun skills/baoyu-image-gen/scripts/main.ts --prompt "变成蓝色" --image out.png --provider openai --model gpt-image-1.5 --ref source.png
```

### 指定供应商

```bash
# 使用 OpenAI
npx -y bun skills/baoyu-image-gen/scripts/main.ts --prompt "猫" --image out.png --provider openai

# 使用 DashScope
npx -y bun skills/baoyu-image-gen/scripts/main.ts --prompt "一只可爱的猫" --image out.png --provider dashscope
```

## 完整参数列表

| 参数 | 说明 |
|------|------|
| `--prompt <text>`, `-p` | Prompt 文本 |
| `--promptfiles <files...>` | 从文件读取 prompt |
| `--image <path>` | 输出图片路径（必需） |
| `--provider google\|openai\|dashscope` | 指定供应商（默认: google） |
| `--model <id>`, `-m` | 模型 ID |
| `--ar <ratio>` | 宽高比（如 `16:9`, `1:1`, `4:3`） |
| `--size <WxH>` | 尺寸（如 `1024x1024`） |
| `--quality normal\|2k` | 质量预设（默认: 2k） |
| `--imageSize 1K\|2K\|4K` | Google 图片尺寸 |
| `--ref <files...>` | 参考图片 |
| `--n <count>` | 生成图片数量 |
| `--json` | JSON 输出 |

## 供应商选择逻辑

1. 提供了 `--ref` 且未指定 `--provider` → 先尝试 Google，再尝试 OpenAI
2. 指定了 `--provider` → 使用指定供应商
3. 只有一个 API Key → 使用该供应商
4. 多个可用 → 默认 Google

## 质量预设

| 预设 | Google imageSize | OpenAI Size | 适用场景 |
|------|------------------|-------------|----------|
| `normal` | 1K | 1024px | 快速预览 |
| `2k`（默认） | 2K | 2048px | 封面、插图、信息图 |

## 支持的宽高比

`1:1`, `16:9`, `9:16`, `4:3`, `3:4`, `2.35:1`

## 生成模式

| 模式 | 何时使用 |
|------|----------|
| 顺序生成（默认） | 正常使用、单张图片、小批量 |
| 并行生成 | 用户明确请求并行时、大批量（10+） |

并行生成时建议并发数 4，最大 8。

## 环境变量

| 变量 | 说明 |
|------|------|
| `OPENAI_API_KEY` | OpenAI API Key |
| `GOOGLE_API_KEY` | Google API Key |
| `DASHSCOPE_API_KEY` | DashScope API Key |
| `OPENAI_IMAGE_MODEL` | OpenAI 模型覆盖 |
| `GOOGLE_IMAGE_MODEL` | Google 模型覆盖 |
| `DASHSCOPE_IMAGE_MODEL` | DashScope 模型覆盖 |
| `OPENAI_BASE_URL` | 自定义 OpenAI 端点 |
| `GOOGLE_BASE_URL` | 自定义 Google 端点 |
| `DASHSCOPE_BASE_URL` | 自定义 DashScope 端点 |

## 错误处理

- 缺少 API Key → 显示配置说明
- 生成失败 → 自动重试一次
- 无效宽高比 → 警告并使用默认值
- 参考图片不支持的供应商 → 提示切换

## 配置（EXTEND.md）

| 路径 | 位置 |
|------|------|
| `.baoyu-skills/baoyu-image-gen/EXTEND.md` | 项目级 |
| `$HOME/.baoyu-skills/baoyu-image-gen/EXTEND.md` | 用户级 |

支持配置：默认供应商、默认质量、默认宽高比、默认图片尺寸、默认模型。
