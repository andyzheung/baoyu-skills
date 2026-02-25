# baoyu-xhs-images 使用指南

## 概述

将复杂内容拆解为适合小红书平台的系列信息图。支持 10 种视觉风格 × 8 种信息布局自由组合，生成 1-10 张卡通风格图片。

**分类**: 内容生成
**触发词**: "小红书图片", "XHS images", "RedNote infographics", "小红书种草"

## 基本用法

```bash
# 自动选择风格和布局
/baoyu-xhs-images posts/ai-future/article.md

# 指定风格
/baoyu-xhs-images posts/ai-future/article.md --style notion

# 指定布局
/baoyu-xhs-images posts/ai-future/article.md --layout dense

# 组合风格和布局
/baoyu-xhs-images posts/ai-future/article.md --style notion --layout list

# 直接粘贴内容
/baoyu-xhs-images
[粘贴内容]
```

## 参数

| 参数 | 说明 |
|------|------|
| `--style <name>` | 视觉风格（见风格表） |
| `--layout <name>` | 信息布局（见布局表） |

## 10 种视觉风格

| 风格 | 说明 |
|------|------|
| `cute`（默认） | 甜美可爱、少女风，经典小红书美学 |
| `fresh` | 清新、自然、干净 |
| `warm` | 温馨、友好、亲切 |
| `bold` | 高冲击力、吸引注意力 |
| `minimal` | 极简、高级感 |
| `retro` | 复古、怀旧、潮流 |
| `pop` | 活力四射、色彩鲜艳 |
| `notion` | 极简手绘线条画、知识感 |
| `chalkboard` | 彩色粉笔黑板风、教育感 |
| `study-notes` | 逼真手写笔记风、蓝笔+红批注+黄色高亮 |

## 8 种信息布局

| 布局 | 说明 |
|------|------|
| `sparse`（默认） | 最少信息、最大冲击力（1-2 个要点） |
| `balanced` | 标准内容布局（3-4 个要点） |
| `dense` | 高信息密度、知识卡片风（5-8 个要点） |
| `list` | 列举和排名格式（4-7 项） |
| `comparison` | 对比布局 |
| `flow` | 流程和时间线布局（3-6 步） |
| `mindmap` | 中心发散思维导图（4-8 分支） |
| `quadrant` | 四象限/环形分区布局 |

## 风格自动选择

| 内容信号 | 推荐风格 | 推荐布局 |
|----------|----------|----------|
| 美妆、时尚、可爱 | `cute` | sparse/balanced |
| 健康、自然、清新 | `fresh` | balanced/flow |
| 生活、故事、情感 | `warm` | balanced |
| 警告、重要、必须 | `bold` | list/comparison |
| 专业、商务、简约 | `minimal` | sparse/balanced |
| 经典、复古、传统 | `retro` | balanced |
| 有趣、惊人、好玩 | `pop` | sparse/list |
| 知识、概念、效率 | `notion` | dense/list |
| 教程、学习、教学 | `chalkboard` | balanced/dense |
| 笔记、手写、学习指南 | `study-notes` | dense/list/mindmap |

## 三种大纲策略

| 策略 | 名称 | 适合内容 | 结构 |
|------|------|----------|------|
| A | 故事驱动型 | 种草、个人分享、变身故事 | 痛点→发现→体验→总结 |
| B | 信息密集型 | 教程、对比、产品测评 | 核心结论→信息卡片→优缺点→推荐 |
| C | 视觉优先型 | 高颜值产品、生活方式 | 主图→细节→场景→CTA |

## 完整工作流

```
Step 0: 加载偏好设置（EXTEND.md）⛔ 阻塞
Step 1: 分析内容 → analysis.md
Step 2: 确认 1 - 内容理解 ⚠️ 必需
Step 3: 生成 3 种大纲+风格变体
Step 4: 确认 2 - 大纲/风格/元素选择 ⚠️ 必需
Step 5: 顺序生成图片
Step 6: 完成报告
```

**重要提示**：
- Step 2 和 Step 4 的确认步骤不可跳过
- 图片生成使用「参考图片链」确保视觉一致性：先生成第 1 张图，后续图片都以第 1 张为参考

## 输出文件结构

```
xhs-images/{topic-slug}/
├── source-{slug}.{ext}         # 源文件
├── analysis.md                 # 深度分析
├── outline-strategy-a.md       # 策略 A 大纲
├── outline-strategy-b.md       # 策略 B 大纲
├── outline-strategy-c.md       # 策略 C 大纲
├── outline.md                  # 最终选定的大纲
├── prompts/
│   ├── 01-cover-[slug].md
│   ├── 02-content-[slug].md
│   └── ...
├── 01-cover-[slug].png
├── 02-content-[slug].png
└── NN-ending-[slug].png
```

## 图片修改

| 操作 | 步骤 |
|------|------|
| 编辑 | **先更新 prompt 文件** → 用同一会话 ID 重新生成 |
| 添加 | 指定位置 → 创建 prompt → 生成 → 重编号后续文件 → 更新大纲 |
| 删除 | 删除文件 → 重编号后续文件 → 更新大纲 |

## 配置（EXTEND.md）

支持配置：水印、首选风格/布局、自定义风格定义、语言偏好。
