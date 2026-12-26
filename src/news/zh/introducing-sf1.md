---

title: "sf1：在 MIDI 中嵌入 SoundFont 引用的协议"
description: 开发 signal 的过程中，我发现 MIDI 无法以相同的音色分享。本文介绍为此而做的 sf1。
date: 2026-12-26
author: ryohey
---

今天我发布 sf1：一套将 SoundFont 按乐器拆分、并从 MIDI 中引用的协议，以及分发这些乐器的注册表。有了它，MIDI 文件可以连同作者选定的音色一起分享。

## 为什么开发 signal

2016 年我开始开发 [signal](https://signalmidi.app/)，因为当时找不到一款在 Windows 和 Mac 上都能使用、轻量易用的钢琴卷帘 MIDI 编辑器。Windows [取消了 MIDI 映射器](https://coolsoft.altervista.org/en/blog/2013/03/what-happened-midi-mapper-windows-8)，要用自选的音源播放，就得安装 VirtualMIDISynth 或 BASSMIDI Driver。各操作系统自带的音源也不相同，没有一个能让同一 MIDI 发出同样声音的环境。

signal 内置 SoundFont 合成器，在浏览器中运行。十年过去，用户已经可以跨平台地用自己想要的音色作曲，当初的问题大多得到了解决。

## 乐曲与 SoundFont 的分享

与此同时，在 signal 的 Discord 上，社区除了乐曲也开始分享 SoundFont，而两者是分开处理的。MIDI 记录的是音色库和音色编号，没有标准的方式说明它们属于哪个 SoundFont。分享一个在对方那里听起来相同的 MIDI，这个问题仍未解决。

MIDI 的可贵之处在于，任何人都能看到乐曲的内部，即使没有音乐知识，也可以改变音色和速度来玩。我的音乐生涯，就是从用 XG Player 把游戏音乐调成喜欢的速度、在 Cherry 里照着样子摆放音符开始的。后来我拿起电吉他，结识了朋友，发行了多张 CD，也为游戏提供过音乐。开源世界的大门，同样是从动手摆弄开始打开的。

刚开始玩 MIDI 的人，与使用 DAW 和真实乐器创作的制作人之间，有一道很大的鸿沟。第一道墙，是觉得 MIDI 听起来廉价、不是真正的声音。发现了 SoundFont 的人会学着使用高品质的钢琴音源等，从而越过这道墙。但这样的经验很少被分享。

我认为，更换 SoundFont 之所以往往止于玩一玩或创作途中的一步，是因为没有事实标准能把 SoundFont 与 MIDI 一起管理，并在一首乐曲中组合多个 SoundFont。典型的 SoundFont 又把多种乐器打包成一个巨大的二进制文件（Fluid R3 为 148 MB），也不适合与乐曲放在一起处理。因此，我把 SoundFont 按乐器拆分，使其可以从 MIDI 中引用。

## sf1 的组成

sf1 是针对这些问题提出的新生态，由三部分组成：

- 将 SoundFont 按乐器拆分、赋予稳定的标识符，并在 MIDI 中嵌入引用的格式
- 解析引用并从 CDN 获取文件的方式
- 由社区运营的 SoundFont 注册表

标识符是拆分后文件的 SHA-256。指向 Fluid R3 竖琴的引用如下（哈希值有省略）：

```
sf1:fluidr3/harp@sha256:e2f6e24… channel=1
```

格式和解析方式详见[协议](/zh/protocol/)。

注册表受 [MIDI.js](https://github.com/mudcube/MIDI.js) 启发，通过 npm 发布，目前收录了从 [60 多个 SoundFont](/zh/soundfonts/) 拆分出的约 1,500 件乐器。借助 jsDelivr、unpkg 等 npm CDN，浏览器中的 JavaScript 可以直接加载。各语言的用法见[开发者参考](/zh/developers/)。

## 与现有软件的兼容性

注册表中的每件乐器本身就是完全有效的 SoundFont（SF2 或 SF3），可用于支持相应格式的现有 MIDI 播放器和 VST 插件。

引用以 MIDI 文本事件的形式嵌入，并同时保留 Bank Select 和 Program Change，因此不影响在不支持 sf1 的软件中播放。由于是纯文本，未来的播放器也能读取其内容。

## 不依赖特定的分发方

协议不限定分发方。引用中不含 URL，任何人都可以[运营自己的注册表](https://github.com/sf1-registry/soundfonts/blob/main/docs/registries.md)。即使本站关闭，只要有注册表提供同样的文件，现有乐曲中的引用仍可解析。

## 试一试

打开 [signal](https://signalmidi.app/edit)，按下乐器按钮，探索庞大的音色收藏。

欢迎[投稿 SoundFont](/zh/registry/)，也欢迎在其他 MIDI 软件中[实现 sf1](https://github.com/sf1-registry/soundfonts/blob/main/docs/reference.md)。问题和反馈请到 [signal 的 Discord](https://discord.gg/XQxzNdDJse)。
