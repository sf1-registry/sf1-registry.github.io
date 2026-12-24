---

title: 注册表
description: 收集 SoundFont 音色的公共注册表 sf1，以及如何使用其中的文件和提交 SoundFont。
---

sf1 注册表把 SoundFont 按音色拆分成小文件，并发布到 npm。jsDelivr、unpkg 等 npm 镜像 CDN 负责分发这些文件。它是默认的注册表，但你也可以使用其他注册表。

## 在 JavaScript 中使用音色

```js
import { instruments } from "https://cdn.jsdelivr.net/npm/@sf1/soundfonts@1.12.0/index.js"

const { url, metadataUrl } = instruments["acoustic-piano"]
const metadata = await (await fetch(metadataUrl)).json()
const soundFont = await (await fetch(url)).arrayBuffer()
```

`@sf1/soundfonts` 的每个版本包含一个 SoundFont，因此版本号决定使用哪个 SoundFont。每个音色有两个文件：

- 只包含这个音色的完整 SoundFont（SF2 或 SF3），可用于任何合成器。
- 记录区域、包络和采样信息的 JSON 文件，这样 JavaScript 无需解析 SoundFont。

各字段的说明见 [format.md](https://github.com/sf1-registry/soundfonts/blob/main/docs/format.md)（英文）。

## 提交 SoundFont

如果许可证允许任何人再分发修改后的副本，你就可以提交这个 SoundFont。来自游戏、商业音源库或硬件的声音需要权利人的许可。

1. 获取[注册表仓库](https://github.com/sf1-registry/soundfonts)并安装其中的工具。
2. 指定 SoundFont、作者和许可证，运行 `pnpm sf1 submit`。它会在你的电脑上检查文件，并创建拉取请求。
3. 程序会检查拉取请求并发布 SoundFont。如果有问题，会在评论中说明原因。

完整的命令和条件见 [CONTRIBUTING.md](https://github.com/sf1-registry/soundfonts/blob/main/CONTRIBUTING.md)（英文）。

对于你无权发布的 SoundFont，请使用 `pnpm sf1 split`。它只在你的电脑上生成同样格式的文件，不会发送任何内容。

## 名称

每个 SoundFont 有一个简短的名称，例如 `a320u`，先提交的人先得到它。名称并不表示文件就是原版。维护者确认与名称相符的文件，会带有官方标记。

乐曲通过哈希值查找文件，所以名称换了主人，乐曲的声音也不会改变。规则见 [names.md](https://github.com/sf1-registry/soundfonts/blob/main/docs/names.md)（英文）。

## 其他注册表

注册表就是一组静态文件，任何人都可以发布。应用中有一份用户可以修改的注册表列表。应用会检查每个文件的哈希值，因此使用镜像并不需要额外的信任。

如果有一天 sf1 不再运营，其他人可以在别的地址发布同样的文件，旧的乐曲仍然能找到它们。运营方法见 [registries.md](https://github.com/sf1-registry/soundfonts/blob/main/docs/registries.md)（英文）。
