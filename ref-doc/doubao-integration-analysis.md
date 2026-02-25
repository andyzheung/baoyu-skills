# Doubao Seedream 集成可行性分析

## 概述

分析在 `baoyu-image-gen` 技能中添加豆包 Seedream（火山引擎 Ark API）作为新的图片生成 provider 的可行性。

## 结论：完全可行

Doubao Ark API 与现有架构高度兼容，实现成本低，预计新增约 120 行代码。

## API 规格

| 项目 | 详情 |
|------|------|
| 基础 URL | `https://ark.cn-beijing.volces.com/api/v3` |
| 端点 | `POST /images/generations` |
| 认证 | `Authorization: Bearer {ARK_API_KEY}` |
| 默认模型 | `doubao-seedream-4-5-251128` |
| 响应格式 | OpenAI 兼容: `{ data: [{ url?, b64_json? }] }` |

## 可用模型

| 模型 | 说明 |
|------|------|
| `doubao-seedream-5-0-260128` | 最新版本 |
| `doubao-seedream-4-5-251128` | 推荐默认 |
| `doubao-seedream-4-0-250828` | 支持参考图 |
| `doubao-seedream-3-0-t2i-250415` | 旧版本 |

## 尺寸支持

支持 `1K`、`2K`、`4K` 字符串或像素尺寸 `WxH`。

### 2K 尺寸预设

| 宽高比 | 尺寸 |
|--------|------|
| 1:1 | 2048x2048 |
| 4:3 | 2304x1728 |
| 3:4 | 1728x2304 |
| 16:9 | 2560x1440 |
| 9:16 | 1440x2560 |
| 3:2 | 2496x1664 |
| 2:3 | 1664x2496 |
| 21:9 | 3024x1296 |

### 1K 尺寸预设

| 宽高比 | 尺寸 |
|--------|------|
| 1:1 | 1024x1024 |
| 16:9 | 1280x720 |
| 9:16 | 720x1280 |

## 参考图支持

Seedream 4.5/4.0 支持最多 14 张参考图，通过 `image` 数组传递（URL 或 Base64）。

## 需要修改的文件

| 文件 | 操作 | 说明 |
|------|------|------|
| `scripts/types.ts` | 修改 | Provider 联合类型添加 "doubao" |
| `scripts/providers/doubao.ts` | 新建 | 新 provider 实现 (~120行) |
| `scripts/main.ts` | 修改 | 5 处接入点 |
| `SKILL.md` | 修改 | 添加 doubao 文档 |
| `references/config/preferences-schema.md` | 修改 | 添加 doubao 配置 |

### main.ts 修改点

1. `parseArgs()` - provider 校验添加 "doubao"
2. `detectProvider()` - ARK_API_KEY 环境变量检测
3. `loadProviderModule()` - 动态导入 doubao 模块
4. 模型解析 - extendConfig.default_model.doubao
5. `parseSimpleYaml()` - default_model 解析支持 "doubao"

## 环境变量

| 变量 | 说明 |
|------|------|
| `ARK_API_KEY` | 火山引擎 Ark API Key |
| `ARK_IMAGE_MODEL` | 默认模型覆盖 |
| `ARK_BASE_URL` | 自定义端点 |

## 请求示例

```bash
curl -X POST https://ark.cn-beijing.volces.com/api/v3/images/generations \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer {ARK_API_KEY}" \
  -d '{
    "model": "doubao-seedream-4-5-251128",
    "prompt": "一只可爱的猫",
    "response_format": "url",
    "size": "2K",
    "sequential_image_generation": "disabled",
    "watermark": false,
    "stream": false
  }'
```

## 兼容性评估

| 维度 | 评分 | 说明 |
|------|------|------|
| API 兼容性 | 高 | OpenAI 兼容格式，响应结构一致 |
| 架构适配 | 高 | 符合 ProviderModule 接口 |
| 代码量 | 低 | ~120 行新代码 + ~20 行修改 |
| 风险 | 低 | 不影响现有 provider |
