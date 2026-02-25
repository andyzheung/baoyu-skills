# baoyu-comic 使用指南

## 概述

将知识内容创作为原创漫画，支持 5 种画风 × 7 种基调组合，带有详细的分镜布局和角色参考系统。

**分类**: 内容生成
**触发词**: "知识漫画", "教育漫画", "biography comic", "tutorial comic", "Logicomix-style comic"

## 基本用法

```bash
# 从文件生成
/baoyu-comic posts/turing-story/source.md

# 指定画风和基调
/baoyu-comic article.md --art manga --tone warm

# 直接粘贴内容
/baoyu-comic  # 然后粘贴内容
```

## 参数

### 视觉维度

| 参数 | 可选值 | 说明 |
|------|--------|------|
| `--art` | ligne-claire（默认）, manga, realistic, ink-brush, chalk | 画风 |
| `--tone` | neutral（默认）, warm, dramatic, romantic, energetic, vintage, action | 基调 |
| `--layout` | standard（默认）, cinematic, dense, splash, mixed, webtoon | 分格排列 |
| `--aspect` | 3:4（默认，竖版）, 4:3, 16:9 | 页面比例 |
| `--lang` | auto（默认）, zh, en, ja 等 | 输出语言 |

### 部分工作流

| 参数 | 说明 |
|------|------|
| `--storyboard-only` | 仅生成分镜脚本 |
| `--prompts-only` | 生成分镜 + prompt，跳过图片 |
| `--images-only` | 从现有 prompt 生成图片 |
| `--regenerate N` | 重新生成指定页（如 `3` 或 `2,5,8`） |

## 5 种画风

| 画风 | 中文 | 说明 |
|------|------|------|
| `ligne-claire` | 清线 | 均匀线条、平涂色彩，欧洲漫画传统（丁丁、Logicomix） |
| `manga` | 日漫 | 大眼睛、日式风格、表情丰富 |
| `realistic` | 写实 | 数字绘画、真实比例、精致 |
| `ink-brush` | 水墨 | 中国毛笔笔触、水墨效果 |
| `chalk` | 粉笔 | 黑板美学、手绘温暖感 |

## 7 种基调

| 基调 | 中文 | 说明 |
|------|------|------|
| `neutral` | 中性 | 均衡、理性、教育性 |
| `warm` | 温馨 | 怀旧、个人、温暖 |
| `dramatic` | 戏剧 | 高对比、紧张、震撼 |
| `romantic` | 浪漫 | 柔和、美丽、装饰性 |
| `energetic` | 活力 | 明亮、动感、兴奋 |
| `vintage` | 复古 | 历史感、年代感、时期真实性 |
| `action` | 动作 | 速度线、冲击效果、战斗感 |

## 3 个快捷预设

| 预设 | 等效参数 | 特殊规则 |
|------|----------|----------|
| `--style ohmsha` | `--art manga --tone neutral` | 视觉隐喻、禁止说话头、道具揭示 |
| `--style wuxia` | `--art ink-brush --tone action` | 气效果、战斗视觉、氛围元素 |
| `--style shoujo` | `--art manga --tone romantic` | 装饰元素、眼部细节、浪漫节拍 |

## 画风 × 基调兼容性

| 画风 | 最佳搭配 | 可用 | 避免 |
|------|----------|------|------|
| ligne-claire | neutral, warm | dramatic, vintage, energetic | romantic, action |
| manga | neutral, romantic, energetic, action | warm, dramatic | vintage |
| realistic | neutral, warm, dramatic, vintage | action | romantic, energetic |
| ink-brush | neutral, dramatic, action, vintage | warm | romantic, energetic |
| chalk | neutral, warm, energetic | vintage | dramatic, action, romantic |

## 内容自动选择

| 内容信号 | 推荐 |
|----------|------|
| 教程、编程、教育 | **ohmsha** 预设 |
| 1950 年前、古典 | realistic + vintage |
| 个人故事、导师 | ligne-claire + warm |
| 武侠 | **wuxia** 预设 |
| 恋爱、校园 | **shoujo** 预设 |
| 传记、均衡 | ligne-claire + neutral |

## 完整工作流

```
Step 1: 设置和分析
  1.1 加载偏好设置（EXTEND.md）⛔ 阻塞
  1.2 分析内容
  1.3 检查已有目录
Step 2: 确认风格和选项 ⚠️ 必需
Step 3: 生成分镜脚本 + 角色设定
Step 4: 审阅大纲（可选）
Step 5: 生成 prompt
Step 6: 审阅 prompt（可选）
Step 7: 生成图片 ⚠️ 关键
  7.1 先生成角色参考图 → characters/characters.png
  7.2 带角色参考生成每一页 --ref characters/characters.png
Step 8: 合并为 PDF
Step 9: 完成报告
```

**关键要点**：
- Step 7.1 必须在生成页面之前完成角色参考图
- Step 7.2 每一页都必须使用 `--ref characters/characters.png` 确保视觉一致性

## 输出文件结构

```
comic/{topic-slug}/
├── source-{slug}.{ext}          # 源文件
├── analysis.md                  # 内容分析
├── storyboard.md                # 分镜脚本
├── characters/characters.md     # 角色设定
├── characters/characters.png    # 角色参考图
├── prompts/NN-{cover|page}-[slug].md  # 生成 prompt
├── NN-{cover|page}-[slug].png  # 生成的图片
└── {topic-slug}.pdf            # 最终 PDF
```

## 页面修改

| 操作 | 步骤 |
|------|------|
| 编辑 | **先更新 prompt 文件** → `--regenerate N` → 重建 PDF |
| 添加 | 创建 prompt → 带角色参考生成 → 重编号 → 更新分镜 → 重建 PDF |
| 删除 | 删除文件 → 重编号 → 更新分镜 → 重建 PDF |

## 配置（EXTEND.md）

支持配置：水印、首选画风/基调/分格、自定义风格定义、角色预设、语言偏好。
