# baoyu-compress-image 使用指南

## 概述

图片压缩工具，自动选择最佳可用工具（sips → cwebp → ImageMagick → Sharp）。默认转换为 WebP 格式。

**分类**: 实用工具
**触发词**: "compress image", "optimize image", "convert to webp", 或需要减小图片文件大小

## 基本用法

```bash
# 单文件压缩为 WebP（替换原文件）
npx -y bun skills/baoyu-compress-image/scripts/main.ts image.png

# 保持 PNG 格式（保留原文件）
npx -y bun skills/baoyu-compress-image/scripts/main.ts image.png -f png --keep

# 递归处理目录
npx -y bun skills/baoyu-compress-image/scripts/main.ts ./images/ -r -q 75

# 指定输出路径
npx -y bun skills/baoyu-compress-image/scripts/main.ts image.png -o compressed.webp

# JSON 输出
npx -y bun skills/baoyu-compress-image/scripts/main.ts image.png --json
```

## 参数

| 参数 | 缩写 | 说明 | 默认值 |
|------|------|------|--------|
| `<input>` | | 文件或目录 | 必需 |
| `--output` | `-o` | 输出路径 | 同路径，新扩展名 |
| `--format` | `-f` | 输出格式：webp, png, jpeg | webp |
| `--quality` | `-q` | 质量 0-100 | 80 |
| `--keep` | `-k` | 保留原文件 | false |
| `--recursive` | `-r` | 处理子目录 | false |
| `--json` | | JSON 输出 | false |

## 工具选择顺序

自动检测并使用最佳可用工具：

1. **sips** — macOS 自带
2. **cwebp** — Google 的 WebP 编码器
3. **ImageMagick** — 通用图片处理工具
4. **Sharp** — Node.js 图片处理库（需要安装）

## 输出示例

```
image.png → image.webp (245KB → 89KB, 64% reduction)
```

## 常见使用场景

| 场景 | 命令 |
|------|------|
| 压缩单张图片 | `main.ts image.png` |
| 批量压缩目录 | `main.ts ./images/ -r` |
| 高质量压缩 | `main.ts image.png -q 95` |
| 转换为 JPEG | `main.ts image.png -f jpeg` |
| 保留原文件 | `main.ts image.png --keep` |

## 配置（EXTEND.md）

| 路径 | 位置 |
|------|------|
| `.baoyu-skills/baoyu-compress-image/EXTEND.md` | 项目级 |
| `$HOME/.baoyu-skills/baoyu-compress-image/EXTEND.md` | 用户级 |

支持配置：默认格式、默认质量、保留原文件偏好。
