---

title: 协议
description: 如何在 MIDI 文件中记录 SoundFont 乐器，以及应用如何查找文件。
---

sf1 引用是一行文本，说明乐曲使用了哪件乐器。本页只介绍要点，完整规范见 [reference.md](https://github.com/sf1-registry/soundfonts/blob/main/docs/reference.md)（英文）。

## 引用的写法

```
sf1:fluidr3/harp@sha256:e2f6e243…0f3d
sf1:@sha256:e2f6e243…0f3d?title=Harp&font=FluidR3_GM
```

两行都表示 Fluid R3 的竖琴。第一行用于注册表中的乐器，第二行用于你在自己电脑上拆分的 SoundFont。这里省略了部分哈希值，实际使用时要写出全部 64 位。

| 部分     | 是否必需           | 内容                                            |
| -------- | ------------------ | ----------------------------------------------- |
| `sha256` | 必需               | 乐器文件的哈希值，使用小写十六进制              |
| 路径     | 可选               | 在注册表中的名称，写成 `SoundFont/乐器` 的形式  |
| `title`  | 没有路径时必需     | 乐器的名称，可以使用任何语言                    |
| `font`   | 没有路径时建议填写 | SoundFont 的名称，写成别人也认得的名字          |
| `from`   | 可选               | 路径来自 sf1 以外的注册表时，填写该注册表的名称 |

应用用哈希值检查文件是否相同。如果这个文件已经找不到了，用户还可以按名称寻找。

不符合语法的引用应当报错，不要尝试修正。遇到不认识的参数时忽略即可。

## 保存在 MIDI 文件中

把引用写成文本事件（`FF 01`），后面加一个空格和 1 到 16 的 MIDI 通道：

```
sf1:fluidr3/harp@sha256:e2f6e243…0f3d channel=1
```

- 把事件放在音轨的开头。
- 和 Program Change 一样，从事件所在的位置开始，该通道换成这件乐器。
- 同时必须写入 Bank Change 和 Program Change，供不支持 sf1 的应用使用。请选择相近的 General MIDI 音色。

## 查找文件

1. 在用户电脑上的文件中按哈希值查找。
2. 如果没有，就从上到下依次查找用户添加的注册表。
3. 如果仍然没有，就用 General MIDI 音色播放，并让用户选择替代的乐器。

找到文件后，计算它的 SHA-256 并与引用比较。如果不同，不要使用这个文件。

## 找不到乐器时

打开旧乐曲或别人的乐曲时，有时会找不到文件。即使声音稍有不同，也请照常播放乐曲。

- 在提示中显示名称，例如“找不到 FluidR3_GM 的 Harp”。
- 推荐相似的乐器，让用户试听后选择。
- 按哈希值记住用户的选择，在其他乐曲中也使用它。
- 保留乐曲中原来的引用。下一个打开乐曲的人可能有这个文件。

## 安全

用户可能会打开陌生人制作的 MIDI 文件，因此请遵守以下规则。

- 引用中不能包含 URL。只有用户可以添加注册表。
- 使用替代的乐器播放时，要告诉用户。
- 把引用中的名称作为纯文本显示。任何人都可以随意填写名称，所以它不能证明文件的来源。
- 哈希值一致的文件也可能有害。读取时请限制文件大小和内存用量。

## 开发资料

- [reference.ts](https://github.com/sf1-registry/soundfonts/blob/main/src/reference.ts)：读写引用的 TypeScript 代码，没有依赖。
- [reference-vectors.json](https://github.com/sf1-registry/soundfonts/blob/main/test/reference-vectors.json)：有效和无效的引用示例，可用于任何语言的测试。
- [registries.md](https://github.com/sf1-registry/soundfonts/blob/main/docs/registries.md)：如何查找文件，以及如何建立注册表（英文）。

应用支持 sf1 之后，请[把它添加到列表](/zh/apps/)。
