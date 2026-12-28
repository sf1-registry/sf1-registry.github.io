---

title: Registry API
description: 如何从 sf1 注册表获取 SoundFont 列表、乐器列表和乐器文件。
---

注册表的数据是 npm 包中的 JSON 和 SoundFont 文件，用 HTTPS GET 请求即可获取，不需要 API 密钥。浏览器中的 JavaScript 也可以直接加载。

## 地址

在路径前面加上以下任意一个地址。两边的文件相同，其中一个无法连接时，请使用另一个。

- `https://cdn.jsdelivr.net/npm/`
- `https://unpkg.com/`

| 获取的内容     | 路径                                      |
| -------------- | ----------------------------------------- |
| SoundFont 列表 | `@sf1/index/index.json`                   |
| 乐器列表       | `@sf1/soundfonts@<version>/manifest.json` |
| 乐器文件       | `@sf1/soundfonts@<version>/<file>`        |
| 按哈希值查找   | `@sf1/index/hashes/<哈希值的前两位>.json` |

例如，SoundFont 列表位于 [https://cdn.jsdelivr.net/npm/@sf1/index/index.json](https://cdn.jsdelivr.net/npm/@sf1/index/index.json)。

## SoundFont 列表

`index.json` 的 `fonts` 中，每个 SoundFont 占一项。主要字段如下：

```json
{
  "id": "fluidr3",
  "owner": "ryohey",
  "name": "Fluid R3",
  "description": "Fluid R3 GM",
  "author": "Frank Wen",
  "license": "MIT",
  "files": [
    {
      "sourceSha256": "74594e8f4250680adf590507a306655a299935343583256f3b722c48a1bc1cb0",
      "isRecommended": true,
      "owner": "ryohey",
      "acceptedAt": "2026-12-24T00:48:22.981Z",
      "packageVersion": "1.6.0"
    }
  ]
}
```

| 字段             | 内容                                                                     |
| ---------------- | ------------------------------------------------------------------------ |
| `id`             | 在 sf1 中的名称，即引用 `sf1:fluidr3/harp` 中的 `fluidr3`                |
| `owner`          | 拥有该名称的 GitHub 账号。在 `files` 中则是提交该文件的账号              |
| `license`        | SPDX 许可证标识符，自定义许可证则为 `custom`。全文见各个包中的 `LICENSE` |
| `files`          | 以这个名称提交的文件，从旧到新排列                                       |
| `sourceSha256`   | 拆分前的 SoundFont 的 SHA-256                                            |
| `isRecommended`  | 注册表维护者推荐该文件时为 `true`。这不是作者的推荐                      |
| `edition`        | 版本名称，可能没有                                                       |
| `acceptedAt`     | 发布时间                                                                 |
| `packageVersion` | 包含这些乐器的 `@sf1/soundfonts` 版本                                    |

`@sf1/soundfonts` 的每个版本只包含一个 SoundFont。最新版本里没有其他 SoundFont，所以请务必使用 `packageVersion` 的值。

## 乐器列表

把 `packageVersion` 放进路径，获取 `manifest.json`。Fluid R3 的路径是 `@sf1/soundfonts@1.6.0/manifest.json`。`instruments` 中每件乐器占一项：

```json
{
  "id": "harp",
  "name": "Harp",
  "format": "sf3",
  "file": "instruments/harp.sf3",
  "metadata": "instruments/harp.json",
  "size": 219248,
  "sha256": "e2f6e2438a0e28a265e8647e9633b6e80bf7c90e94f763d89d72603de54c0f3d",
  "isDrum": false,
  "bank": 0,
  "program": 46
}
```

| 字段                        | 内容                                                      |
| --------------------------- | --------------------------------------------------------- |
| `id`                        | 引用 `sf1:fluidr3/harp` 中的 `harp`                       |
| `format`                    | `sf2` 或 `sf3`                                            |
| `file`                      | SoundFont 的路径，接在 `@sf1/soundfonts@1.6.0/` 后面      |
| `metadata`                  | 记录区域和采样信息的 JSON 文件的路径                      |
| `size`                      | SoundFont 的字节数                                        |
| `sha256`                    | SoundFont 的哈希值，也就是写在引用中的值                  |
| `isDrum`, `bank`, `program` | 在原 SoundFont 中的位置。拆分后的文件中，乐器都位于音色 0 |

全部字段以及 `metadata` 的 JSON 内容见 [format.md](https://github.com/sf1-registry/soundfonts/blob/main/docs/format.md)（英文）。

## 按哈希值查找

根据 MIDI 文件中的引用查找文件时使用。先获取以哈希值前两位命名的文件，再用 64 位哈希值查找其中的条目。`e2f6e24…` 对应 `@sf1/index/hashes/e2.json`。

```json
{
  "e2f6e2438a0e28a265e8647e9633b6e80bf7c90e94f763d89d72603de54c0f3d": {
    "name": "Harp",
    "font": "fluidr3",
    "owner": "ryohey",
    "file": "@sf1/soundfonts@1.6.0/instruments/harp.sf3"
  }
}
```

在 `file` 前面加上前述地址即可下载。已从注册表删除的乐器没有 `file`，而是在 `substitutes` 中列出相似乐器的哈希值。

代码见[根据哈希值查找文件](/zh/developers/lookup/)。

## 更新与缓存

不带版本的路径指向最新版，但 CDN 可能在一段时间内返回旧内容。如果想立即显示新添加的 SoundFont，请先查询最新版本：

```
https://data.jsdelivr.com/v1/packages/npm/@sf1/index/resolved
```

然后使用返回的 `version`，例如 `@sf1/index@1.14.1/index.json`。

带版本的文件内容不会改变，可以一直缓存。

## 代码示例

从列表中找到 Fluid R3 的竖琴并下载。
