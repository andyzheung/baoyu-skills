# baoyu-post-to-wechat 使用指南

## 概述

发布内容到微信公众号，支持两种发布类型：图文贴（图文消息）和文章（草稿箱）。提供 API 和浏览器两种发布方式。

**分类**: 内容生成/发布
**触发词**: "发布公众号", "post to wechat", "微信公众号", "贴图/图文/文章"

## 前置要求

**API 方式**：
- 微信公众号 API 凭证（AppID + AppSecret）

**浏览器方式**：
- Google Chrome
- 首次使用需扫码登录微信公众号后台

**Markdown 转换**：
- 需要 `baoyu-markdown-to-html` 技能

## 图文贴发布（图文消息）

短文本 + 多图（最多 9 张）：

```bash
# 从 Markdown 文件
npx -y bun skills/baoyu-post-to-wechat/scripts/wechat-browser.ts --markdown article.md --images ./images/

# 直接指定内容
npx -y bun skills/baoyu-post-to-wechat/scripts/wechat-browser.ts --title "标题" --content "内容" --image img.png --submit
```

## 文章发布工作流

### 完整流程

```
Step 0: 加载偏好设置（EXTEND.md）
Step 1: 确定输入类型（HTML/Markdown/纯文本）
Step 2: 检查 markdown-to-html 技能
Step 3: 转换为 HTML
Step 4: 验证元数据（标题、摘要、封面）
Step 5: 选择发布方式并配置凭证
Step 6: 发布到微信
Step 7: 完成报告
```

### Step 1: 输入类型检测

| 输入类型 | 检测方式 | 操作 |
|----------|----------|------|
| HTML 文件 | 以 `.html` 结尾 | 跳至 Step 4 |
| Markdown 文件 | 以 `.md` 结尾 | 继续 Step 2 |
| 纯文本 | 非文件路径 | 保存为 Markdown，继续 Step 2 |

### Step 3: 主题选择

| 主题 | 说明 |
|------|------|
| `default` | 经典主题 - 传统排版，标题居中带底边，二级标题白字彩底 |
| `grace` | 优雅主题 - 文字阴影，圆角卡片，精致引用块 |
| `simple` | 简洁主题 - 现代极简风，不对称圆角，清爽留白 |

### Step 4: 元数据验证

| 字段 | 缺失时处理 |
|------|------------|
| 标题 | 提示输入或从内容自动生成 |
| 摘要 | 提示输入或自动生成（推荐用于 SEO） |
| 作者 | 回退链：CLI → frontmatter → EXTEND.md `default_author` |

封面图查找顺序：
1. CLI `--cover`
2. Frontmatter（coverImage, featureImage, cover, image）
3. 文章目录下 `imgs/cover.png`
4. 第一张内联图片
5. 仍缺失则停止，要求提供封面图

### Step 5: 发布方式

| 方式 | 速度 | 要求 |
|------|------|------|
| `api`（推荐） | 快 | API 凭证 |
| `browser` | 慢 | Chrome + 登录会话 |

### API 凭证配置

如果缺失 API 凭证，工作流会引导设置：

1. 访问 https://mp.weixin.qq.com
2. 进入：开发 → 基本配置
3. 复制 AppID 和 AppSecret
4. 保存到 `.baoyu-skills/.env`（项目级）或 `~/.baoyu-skills/.env`（用户级）

```
WECHAT_APP_ID=<your_app_id>
WECHAT_APP_SECRET=<your_app_secret>
```

### Step 6: 发布

**API 方式**：

```bash
npx -y bun skills/baoyu-post-to-wechat/scripts/wechat-api.ts <html_file> \
  [--title <title>] [--summary <summary>] [--author <author>] [--cover <cover_path>]
```

**浏览器方式**：

```bash
npx -y bun skills/baoyu-post-to-wechat/scripts/wechat-article.ts --html <html_file>
```

## 功能对比

| 功能 | 图文贴 | 文章 (API) | 文章 (浏览器) |
|------|--------|------------|--------------|
| 纯文本输入 | ✗ | ✓ | ✓ |
| HTML 输入 | ✗ | ✓ | ✓ |
| Markdown 输入 | 标题/内容 | ✓ | ✓ |
| 多图支持 | ✓（最多 9） | ✓（内联） | ✓（内联） |
| 主题 | ✗ | ✓ | ✓ |
| 评论控制 | ✗ | ✓ | ✗ |
| 需要 Chrome | ✓ | ✗ | ✓ |
| 需要 API 凭证 | ✗ | ✓ | ✗ |
| 速度 | 中 | 快 | 慢 |

## 脚本列表

| 脚本 | 用途 |
|------|------|
| `scripts/wechat-browser.ts` | 图文贴发布 |
| `scripts/wechat-article.ts` | 文章浏览器发布 |
| `scripts/wechat-api.ts` | 文章 API 发布 |
| `scripts/check-permissions.ts` | 环境检查 |

## 配置（EXTEND.md）

推荐配置示例：

```md
default_theme: default
default_publish_method: api
default_author: 宝玉
need_open_comment: 1
only_fans_can_comment: 0
chrome_profile_path: /path/to/chrome/profile
```

支持的配置项：

| 键 | 默认值 | 说明 |
|----|--------|------|
| `default_theme` | default | 默认主题 |
| `default_publish_method` | - | 默认发布方式 |
| `default_author` | 空 | 默认作者 |
| `need_open_comment` | 1 | 是否开放评论 |
| `only_fans_can_comment` | 0 | 是否仅粉丝可评论 |
| `chrome_profile_path` | - | Chrome 配置目录 |

## 故障排除

| 问题 | 解决方案 |
|------|----------|
| 无 markdown-to-html 技能 | 安装 `baoyu-markdown-to-html` |
| API 凭证缺失 | 按引导设置或手动配置 `.baoyu-skills/.env` |
| Access Token 错误 | 检查 API 凭证是否有效 |
| 未登录（浏览器） | 首次运行扫码登录 |
| 找不到 Chrome | 设置 `WECHAT_BROWSER_CHROME_PATH` 环境变量 |
| 缺少封面图 | 添加 frontmatter 或放置 `imgs/cover.png` |
| 粘贴失败 | 检查系统剪贴板权限 |
