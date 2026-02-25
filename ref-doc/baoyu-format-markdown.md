# baoyu-format-markdown 使用指南

## 概述

将纯文本或 Markdown 文件转化为结构良好的 Markdown，添加 frontmatter、标题、加粗、列表和代码块。特别优化中日韩文字排版。

**分类**: 实用工具
**触发词**: "format markdown", "beautify article", "add formatting", 或需要改善文章排版

## 基本用法

通过 Claude 调用，先由 Claude 进行内容分析和格式化（Step 1-6），再运行脚本修复排版（Step 7）：

```bash
# 默认：启用间距和强调修复，禁用引号替换
npx -y bun skills/baoyu-format-markdown/scripts/main.ts article.md

# 启用所有功能（包括引号替换）
npx -y bun skills/baoyu-format-markdown/scripts/main.ts article.md --quotes

# 仅修复强调问题，跳过间距
npx -y bun skills/baoyu-format-markdown/scripts/main.ts article.md --no-spacing

# 禁用所有处理（仅格式化 frontmatter）
npx -y bun skills/baoyu-format-markdown/scripts/main.ts article.md --no-spacing --no-emphasis
```

## 脚本列表

| 脚本 | 用途 |
|------|------|
| `scripts/main.ts` | 主入口，排版修复（CJK 强调） |
| `scripts/quotes.ts` | ASCII 引号替换为全角引号 |
| `scripts/autocorrect.ts` | CJK/英文间距修复 |

## 脚本参数

| 参数 | 缩写 | 说明 | 默认 |
|------|------|------|------|
| `--quotes` | `-q` | 替换 ASCII 引号为全角引号 `"..."` | false |
| `--no-quotes` | | 不替换引号 | |
| `--spacing` | `-s` | 添加 CJK/英文间距 | true |
| `--no-spacing` | | 不添加间距 | |
| `--emphasis` | `-e` | 修复 CJK 强调标点问题 | true |
| `--no-emphasis` | | 不修复强调问题 | |

## 完整工作流

### Step 1: 读取源文件

### Step 1.5: 检测内容类型并确认

自动检测是纯文本还是 Markdown，然后提供三个选择：

| 选项 | 说明 |
|------|------|
| 优化格式（推荐） | 添加/改进 frontmatter、标题、加粗、列表 + 排版修复 |
| 保留原格式 | 保持现有 Markdown 结构 + 排版修复 |
| 仅排版修复 | 直接在原文件上运行脚本 |

### Step 2: 分析内容结构

识别标题、段落分隔、适合加粗的关键词、可转列表的内容、代码片段、引用。

### Step 3: 检查/创建 Frontmatter

| 字段 | 处理方式 |
|------|----------|
| `title` | 见 Step 4 |
| `slug` | 从文件路径推断或从标题生成 |
| `summary` | 生成 100-150 字符摘要 |
| `coverImage` | 检查同目录下 `imgs/cover.png` |

### Step 4: 标题处理

1. Frontmatter 已有 `title` → 使用它
2. 首行为 H1 → 提取到 frontmatter
3. 都没有 → 生成 3 个候选标题让用户选择

标题原则：简洁（最多 20 字符）、抓住核心、引发阅读兴趣、准确不标题党。

### Step 5: 格式化处理

| 元素 | 格式 |
|------|------|
| 标题 | `#`, `##`, `###` 层级 |
| 关键点 | `**加粗**` |
| 并列内容 | `-` 无序列表或 `1.` 有序列表 |
| 代码/命令 | `` `内联` `` 或 ``` 代码块 ``` |
| 引语 | `>` 引用块 |
| 分隔 | `---` |

### Step 6: 保存格式化文件

输出为 `{原文件名}-formatted.md`。已存在则先备份。

### Step 7: 运行排版脚本

```bash
npx -y bun skills/baoyu-format-markdown/scripts/main.ts {output-file-path}
```

脚本处理内容：
1. 修复 CJK 强调/加粗标点问题（默认启用）
2. 添加 CJK/英文混排间距（默认启用）
3. 替换 ASCII 引号为全角引号（默认禁用）
4. 格式化 frontmatter YAML（始终启用）

### Step 8: 显示结果

```
格式化完成

文件: posts/example/final-formatted.md

更改:
- 添加标题: [标题内容]
- 添加 X 个加粗标记
- 添加 X 个列表
- 添加 X 个代码块
```

## 格式化示例

**之前**：
```
这是纯文本。第一点是效率提升。第二点是成本降低。第三点是体验优化。使用 npm install 安装依赖。
```

**之后**：
```markdown
---
title: 三大核心优势
slug: three-core-advantages
summary: 了解推动现代项目成功的三大关键优势。
---

**主要优势**：
- 效率提升
- 成本降低
- 体验优化

使用 `npm install` 安装依赖。
```

## 注意事项

- 保留原文写作风格和语气
- 为代码块指定正确的语言
- 维护 CJK/英文间距标准
- 不添加原文中没有的内容

## 配置（EXTEND.md）

支持配置：默认格式化选项、摘要长度偏好。
