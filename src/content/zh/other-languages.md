---

title: 其他语言
description: 适用于 Dart、C#、Go 和 Swift 的 SoundFont 库，以及它们能读取的格式。
---

如果表中没有你使用的语言，可以试试 FluidSynth。它是能读取 SF2 和 SF3 的 C 语言库，许多语言都可以调用。

| 语言          | 库                                                       | 能读取的格式                                                                                                  |
| ------------- | -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Dart、Flutter | [soundfont_kit](https://pub.dev/packages/soundfont_kit)  | 根据其文档，可以读取 SF2 和 SF3。我们没有测试过。                                                             |
| C#            | [MeltySynth](https://github.com/sinshu/meltysynth)       | 仅 SF2。读取 SF3 会报错。                                                                                     |
| Go            | [go-meltysynth](https://github.com/sinshu/go-meltysynth) | 仅 SF2。打开 SF3 时不报错，但无法解码采样。                                                                   |
| Swift         | AVAudioUnitSampler                                       | SF2。在 Apple 的论坛上，对 SF3 的支持被当作[功能建议](https://developer.apple.com/forums/thread/829733)处理。 |

如果你知道更好的库，请在 [GitHub Issue](https://github.com/sf1-registry/sf1-registry.github.io/issues) 中告诉我们。
