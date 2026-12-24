---

title: 协议
description: 乐曲如何用名称指定 SoundFont 音色，以及软件如何读写这些名称并查找文件。
---

引用是一行文本，用来告诉软件乐曲是用哪个音色制作的。本页是概要，正式规范为英文：[reference.md](https://github.com/sf1-registry/soundfonts/blob/main/docs/reference.md)。

## 引用的写法

```
sf1:a320u/acoustic-piano@sha256:3d1418e4…0b93
sf1:@sha256:3d1418e4…0b93?title=Harp&font=Minecraft%20Pack
```

第一种写法指向注册表中的音色，第二种用于你自己收藏的文件。示例中省略了部分哈希值，实际的引用必须写出全部 64 位。

| 部分     | 是否必需           | 含义                                                        |
| -------- | ------------------ | ----------------------------------------------------------- |
| `sha256` | 必需               | 只包含这一个音色的 SoundFont 文件的哈希值，使用小写十六进制 |
| 路径     | 可选               | 注册表中的名称：SoundFont、斜杠、音色                       |
| `title`  | 没有路径时必需     | 音色的名称，可以使用任何语言                                |
| `font`   | 没有路径时建议填写 | SoundFont 或音色包的名称，写成人们平时询问时的叫法          |
| `from`   | 可选               | 如果路径不属于 sf1，则填写所属注册表的名称                  |

哈希值和名称的作用不同。哈希值让软件确认手里的文件是否相同，名称则让人们在文件消失之后仍能找到这个声音。

读取引用时必须严格：拒绝不符合语法的内容，不做任何修正，并忽略不认识的参数。

## 保存在 MIDI 文件中

把引用写成文本事件（`FF 01`），后面加一个空格，再写上 1 到 16 的 MIDI 通道：

```
sf1:a320u/acoustic-piano@sha256:3d1418e4…0b93 channel=1
```

- 它的作用类似音色变更（Program Change）：从这个位置开始，该通道使用这个音色。
- 把它放在音轨的开头。
- 同时必须写入普通的 Bank Change 和 Program Change，选择相近的 General MIDI 音色，供不认识 sf1 的软件使用。

## 查找文件

1. 在本地收藏中按哈希值查找。
2. 按顺序在用户选择的注册表中查找。
3. 如果都没有，就用 General MIDI 音色播放，并帮助用户寻找替代音色。

对找到的每个文件都要计算 SHA-256。如果不一致，它就不是乐曲所指的文件。

## 找不到音色时

这是正常情况。声音稍有不同，也比没有声音好得多。

- 说明名称，而不仅仅是哈希值，例如：“找不到 Minecraft Pack 中的 Harp”。
- 列出相似的音色，让用户试听并选择。
- 按哈希值记住用户的选择，让它在每首乐曲中都有效。
- 保留乐曲中的引用。下一个打开它的人可能有原来的文件。

## 安全

乐曲可能来自陌生人，因此不能让乐曲自行选择服务器，也不能让它用别的声音冒充原来的声音。

- 引用中不包含地址，只有用户才能添加注册表。
- 始终标明替代音色是替代品。
- 把乐曲中的名称作为纯文本显示。它们只是作者的说法，不能证明来源。
- 哈希值一致并不代表文件无害。读取 SoundFont 时要限制大小和内存。

## 实现协议

- [reference.ts](https://github.com/sf1-registry/soundfonts/blob/main/src/reference.ts) 是没有任何依赖的 TypeScript 实现。
- [reference-vectors.json](https://github.com/sf1-registry/soundfonts/blob/main/test/reference-vectors.json) 包含有效和无效的示例，可用于任何语言的测试。
- [registries.md](https://github.com/sf1-registry/soundfonts/blob/main/docs/registries.md) 说明如何查找文件以及如何运营注册表（英文）。

你的应用支持 sf1 之后，欢迎[把它加入列表](/zh/apps/)。
