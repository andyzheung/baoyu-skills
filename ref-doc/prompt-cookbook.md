# Prompt Cookbook - 封面图 & 插图提示词速查手册

## 说明

本文档收录你在 Claude Code 中下达指令的写法，用于触发封面图和插图技能。

---

## 一、封面图提示词

### 1.1 最简写法

```
帮我的文章生成一张封面图：path/to/article.md
```

```
给这篇文章做个封面 article.md
```

系统会自动分析内容并选择风格，中间会弹出确认问你类型、色板等选项。

### 1.2 指定风格

```
给 article.md 生成封面图，用 blueprint 风格
```

```
帮这篇文章做封面，风格用暖色手绘（warm），宽高比 1:1
```

```
生成封面图 article.md --style elegant --aspect 2.35:1
```

### 1.3 跳过确认，直接生成

```
给 article.md 快速生成封面图，blueprint 风格，不用确认
```

等同于 `--quick` 标志，跳过维度确认步骤。

### 1.4 指定多个维度

```
给 article.md 生成封面图：
- 类型：conceptual
- 色板：cool
- 渲染：digital
- 文字：只要标题
- 氛围：balanced
- 宽高比：16:9
```

### 1.5 不要标题文字

```
给 article.md 生成封面图，不要文字，纯视觉，极简风
```

### 1.6 参考别人的风格

```
给 article.md 生成封面图，参考这张图的风格：reference.png
```

### 1.7 直接粘贴内容

```
帮我生成一张封面图，风格用 watercolor，内容如下：

[粘贴你的文章内容]
```

---

## 二、文章插图提示词

### 2.1 最简写法

```
给这篇文章配图：path/to/article.md
```

```
为文章配图 article.md
```

系统会分析文章结构，自动决定在哪些位置插入什么类型的图。

### 2.2 指定类型和风格

```
给 article.md 配图，用信息图（infographic）类型，blueprint 风格
```

```
为文章配图 article.md --type flowchart --style notion
```

### 2.3 控制图片数量

```
给 article.md 配图，每个章节一张
```

```
给 article.md 配图，只要 2 张核心配图就行
```

```
给 article.md 丰富配图，尽量多一些
```

对应密度：`per-section` / `minimal` / `rich`

### 2.4 混合类型（每章节自动选择最合适的类型）

```
给 article.md 配图，不同章节自动选择合适的图表类型，风格统一用 notion
```

### 2.5 直接粘贴内容

```
帮我给下面这篇文章配图，风格用 warm，每个章节一张：

[粘贴你的文章内容]
```

---

## 三、封面图 + 插图 一起做

### 3.1 先插图后封面（推荐）

```
帮我完成这篇文章的全部配图工作：

1. 先给 article.md 生成文章插图，每个章节一张，风格用 blueprint
2. 再生成一张封面图，风格和插图保持一致

文章路径：path/to/article.md
```

### 3.2 一句话搞定

```
给 article.md 做全套配图（封面 + 文章插图），统一用 notion 风格
```

### 3.3 带具体要求

```
帮我给 article.md 做配图：

封面图要求：
- 风格：elegant
- 宽高比：2.35:1
- 不要标题文字

文章插图要求：
- 类型：按内容自动选择
- 风格：elegant（和封面一致）
- 密度：每个章节一张
- 插图完成后自动插入文章对应位置
```

---

## 四、按文章类型的推荐写法

### 4.1 技术架构文章

```
给这篇微服务架构文章做全套配图：

1. 封面图：blueprint 风格，conceptual 类型，16:9
2. 文章插图：
   - 架构总览用 framework 类型
   - 部署流程用 flowchart 类型
   - 性能对比用 infographic 类型
   - 风格统一 blueprint

文章：microservices.md
```

### 4.2 个人成长/随笔

```
帮我给这篇成长随笔配图，要温暖亲切的感觉：

- 封面图：warm 风格，metaphor 类型（用一个成长隐喻）
- 文章插图：warm 风格，scene 类型，3-4 张就好

文章：growth-story.md
```

### 4.3 教程文章

```
给这篇 Python 教程配图：

- 封面图：chalkboard 风格（黑板教学感）
- 文章插图：
  - 流程步骤用 flowchart
  - 代码概念用 infographic
  - 风格用 notion（极简干净）
  - 每个主要章节一张

文章：python-tutorial.md
```

### 4.4 产品发布/营销

```
给这篇产品发布文章做视觉包装：

- 封面图：vivid 色板 + digital 渲染 + hero 类型 + bold 氛围，要有冲击力
- 文章插图：
  - 功能对比用 comparison
  - 数据指标用 infographic
  - 风格用 editorial
  - 丰富配图

文章：product-launch.md
```

### 4.5 历史/文化类

```
给这篇计算机发展史配图：

- 封面图：vintage 风格，scene 类型
- 文章插图：timeline 类型，vintage 风格，按年代配图

文章：computing-history.md
```

---

## 五、微调和迭代

### 5.1 重新生成某张插图

```
第 3 张插图不太好，帮我重新生成，保持风格不变但换成 comparison 类型
```

### 5.2 修改封面图

```
封面图重新做一张，保持其他不变，把色板换成 dark
```

### 5.3 调整整体风格

```
所有插图风格从 blueprint 换成 notion，重新生成
```

### 5.4 只改某张图的内容

```
第 2 张流程图缺了"代码审查"这个步骤，帮我在 prompt 里加上然后重新生成
```

---

## 六、风格速查表

按使用场景推荐风格，写提示词时直接说风格名即可：

| 想要的效果 | 提示词中说 |
|-----------|-----------|
| 技术/蓝图感 | "blueprint 风格" 或 "技术蓝图风格" |
| 极简/干净 | "notion 风格" 或 "minimal 风格" |
| 温暖/手绘 | "warm 风格" 或 "暖色手绘" |
| 水彩/艺术 | "watercolor 风格" 或 "水彩画风" |
| 典雅/商务 | "elegant 风格" 或 "典雅风格" |
| 黑板/教学 | "chalkboard 风格" 或 "黑板粉笔风" |
| 暗黑/电影感 | "dark-atmospheric 风格" |
| 复古/怀旧 | "vintage 风格" 或 "retro 风格" |
| 像素/游戏 | "pixel-art 风格" |
| 活泼/可爱 | "playful 风格" 或 "flat-doodle 风格" |
| 杂志/编辑 | "editorial 风格" |
| 速写笔记 | "sketch-notes 风格" |

---

## 七、提示词写作技巧

### 7.1 越具体越好

```
# 好 ✓
给 article.md 做封面，blueprint 风格，conceptual 类型，
展示 3 个模块之间的连接关系，宽高比 16:9

# 一般
给 article.md 做封面
```

### 7.2 描述你想要的「感觉」

```
# 好 ✓
封面要有科技感和未来感，蓝色调为主，
像技术白皮书的封面那种感觉

# 系统会推荐：blueprint 或 dark-atmospheric 风格
```

### 7.3 说明文章的核心内容

```
# 好 ✓
这是一篇关于 AI Agent 架构设计的技术文章，
核心讲了 ReAct 模式和工具调用链。
帮我做封面和插图，突出架构层次感。
```

### 7.4 可以中英文混用

```
给 article.md 做封面，style 用 blueprint，type 用 conceptual
```

```
封面图用 warm 风格，插图用 notion 风格
```

### 7.5 不确定时让系统推荐

```
给 article.md 配图，我不确定用什么风格，
你分析一下内容帮我推荐
```

系统会分析文章内容后推荐最合适的类型和风格组合。
