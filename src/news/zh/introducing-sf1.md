---

title: "sf1 发布：让 MIDI 文件记录所用的 SoundFont"
description: 我为什么要做 sf1：分享 MIDI 文件时，让对方也能用同样的乐器听到这首乐曲。
date: 2026-12-26
author: ryohey
---

今天我发布了 sf1。它让 MIDI 文件能够记录乐曲使用了哪些 SoundFont 乐器，打开文件的人可以取得同样的乐器，听到同样的乐曲。

## 从一个 MIDI 编辑器开始

2016 年，我开始编写在浏览器中运行的 MIDI 编辑器 [signal](https://signalmidi.app/)。我想要一个在 Windows 和 Mac 上都能用、轻巧易用的钢琴卷帘，但没有找到。

播放也是个问题。Windows 和 macOS 自带的合成器不同，同一个 MIDI 文件听起来也不同。后来 Windows 8 又[去掉了 MIDI 映射器](https://coolsoft.altervista.org/en/blog/2013/03/what-happened-midi-mapper-windows-8)，它原本负责把 MIDI 发送到你选择的合成器。想要比自带合成器更好的声音，就得安装 VirtualMIDISynth 或 BASSMIDI Driver 之类的软件，再去找一个 SoundFont（收录乐器采样的文件）来加载。

signal 内置了 SoundFont 合成器，所以乐曲在各个操作系统上听起来都一样，你也可以加载自己的 SoundFont。十年过去，大家可以在任何电脑上用自己喜欢的声音作曲。我当初遇到的问题大多已经解决。

## 分享乐曲时，声音还是会变

不过，只有播放自己的乐曲时才算解决。在 signal 的 Discord 服务器上，大家不仅分享乐曲，也分享 SoundFont。我注意到，这两者是分开传递的。MIDI 文件可以写“音色 46”，通常是竖琴，却没法写明是哪个 SoundFont 的竖琴。如果你没有作者用的 SoundFont，听到的就是别的声音。

我在意这件事，是因为它关系到我喜欢 MIDI 的原因。打开 MIDI 文件，就能看到其中的每一个音符，不懂乐理也没关系。你可以弄清楚一段喜欢的贝斯是怎么写的，照着写，再改一改，最后做出自己的东西。艺术从模仿开始，而 MIDI 非常适合模仿。但如果播放时用错了乐器，你研究的就不是作者写的那首乐曲了。

SoundFont 本身也增加了难度。常见的 SoundFont 把一整套乐器装进一个巨大的文件。即使乐曲只用到竖琴，Fluid R3 也有 148 MB。另外，也没有通用的方法来说明一首乐曲的钢琴来自一个 SoundFont，鼓来自另一个。

## sf1 做什么

sf1 把 SoundFont 拆分成每件乐器一个文件，并把对这些文件的引用写进 MIDI 文件。它由三部分组成。

**引用的格式。** 每个乐器文件用不会改变的 SHA-256 哈希值来识别。MIDI 文件中，每件乐器对应一行文本。下面是 Fluid R3 的竖琴，哈希值有省略：

```
sf1:fluidr3/harp@sha256:e2f6e24… channel=1
```

**查找文件的方法。** 应用在注册表中查找哈希值，从 CDN 下载文件，并检查文件是否正确。这两部分在[协议页面](/zh/protocol/)中有说明。

**社区注册表。** 目前已有 [60 多个 SoundFont](/zh/soundfonts/)，拆分成约 1,500 件乐器。只要许可证允许，任何人都可以[投稿](/zh/registry/)。这个想法来自 [MIDI.js](https://github.com/mudcube/MIDI.js)，它按每件乐器一个文件来加载。注册表发布在 npm 上，因此 jsDelivr 和 unpkg 等提供 npm 文件的 CDN 都能提供所有乐器，浏览器中的 JavaScript 也可以直接加载。[开发者页面](/zh/developers/)有 JavaScript、Python、Rust 和 C 的代码。

## 现有的软件就能用

注册表中的每个文件都是完整的 SoundFont。你可以只下载一件乐器，在能加载 SoundFont 的 MIDI 播放器或 VST 插件中使用。其中大部分文件是压缩格式 SF3，请确认你的软件能够读取。

引用是普通的 MIDI 文本事件，所以写入之后仍然是普通的 MIDI 文件。不认识 sf1 的软件会跳过这段文本，照常按音色编号播放。引用是带有名称的纯文本，许多年以后的人或播放器也能读出这首乐曲原本应该是什么声音。

## 不依赖这个网站

引用中没有网址，开头的 `sf1:` 也不代表这个注册表。[任何人都可以建立注册表](https://github.com/sf1-registry/soundfonts/blob/main/docs/registries.md)，应用也可以让用户选择使用哪些注册表。即使这个网站关闭，别人也可以在其他地方发布同样的文件，旧乐曲仍然能按哈希值找到它们。

## 试一试

打开 [signal](https://signalmidi.app/edit)，按下音轨上的乐器按钮，听听各种声音。里面有很多乐器。保存乐曲时，引用也会一起保存，所以你只需要把 MIDI 文件发给对方。

如果你在开发音乐软件，希望你也能支持 sf1。[规范](https://github.com/sf1-registry/soundfonts/blob/main/docs/reference.md)和全部代码都在 GitHub 上。你也可以在 [signal 的 Discord 服务器](https://discord.gg/XQxzNdDJse)找到我。
