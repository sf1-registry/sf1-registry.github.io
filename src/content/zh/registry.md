---

title: 注册表
description: 如何使用 sf1 注册表中的文件，以及如何提交 SoundFont。
---

sf1 注册表把 SoundFont 拆分成每件乐器一个文件，并发布到 npm。jsDelivr 和 unpkg 提供 npm 包中的文件，无需登录即可从那里下载。

## 查找乐器

可以在 [SoundFont 列表](/zh/soundfonts/)中搜索。加载乐器的代码见[开发者页面](/zh/developers/)。

每件乐器有两个文件：

- 只包含这件乐器的 SoundFont（SF2 或 SF3）。
- 记录区域、包络和采样信息的 JSON 文件。JavaScript 可以直接使用，不必解析 SoundFont。

JSON 的字段说明见 [format.md](https://github.com/sf1-registry/soundfonts/blob/main/docs/format.md)（英文）。

SoundFont 列表和乐器列表也可以用 JSON 获取。地址和字段见 [Registry API](/zh/developers/registry-api/)。

## 提交 SoundFont

只要许可证允许任何人再分发修改后的版本，就可以提交，即使 SoundFont 是别人制作的。如果其中有录自游戏、商业音源或硬件的声音，则需要权利人的许可。

1. 克隆[注册表仓库](https://github.com/sf1-registry/soundfonts)并安装工具。
2. 指定 SoundFont、作者和许可证，运行 `pnpm sf1 submit`。如果是自定义许可证，请提供包含全文的文本文件。它检查文件后会创建拉取请求。
3. 拉取请求会自动接受检查。通过后，SoundFont 就会发布。如果有问题，评论中会写明原因。

完整的命令和提交条件见 [CONTRIBUTING.md](https://github.com/sf1-registry/soundfonts/blob/main/CONTRIBUTING.md)（英文）。

不能再分发的 SoundFont，可以用 `pnpm sf1 split` 拆分后自己使用。文件只保存在你的电脑上。

## 名称

每个 SoundFont 有一个简短的名称，例如 `fluidr3`。名称归最先提交的人所有，这个人不一定是 SoundFont 的作者。作者和许可证请查看各个 SoundFont 的页面。

名称换了主人，乐曲的声音也不会变，因为应用按哈希值查找文件。名称的规则见 [names.md](https://github.com/sf1-registry/soundfonts/blob/main/docs/names.md)（英文）。

## 其他注册表

注册表是按固定结构存放文件的网络服务器。任何人都可以建立注册表。如果应用允许选择注册表，用户就可以添加它。

如果 sf1 注册表关闭了，别人可以在其他地址发布同样的文件，应用仍然可以按哈希值找到它们。建立注册表的方法见 [registries.md](https://github.com/sf1-registry/soundfonts/blob/main/docs/registries.md)（英文）。
