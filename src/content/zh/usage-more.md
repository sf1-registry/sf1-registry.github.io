---

title: 其他语言
description: 其他语言的库，以及它们能读取的格式。
---

对于这里没有列出的语言，FluidSynth 是稳妥的选择：它能读取两种格式，而且大多数语言都能调用 C 语言的库。

| 语言          | 库                                                       | 注意事项                                                                                                |
| ------------- | -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------- |
| Dart、Flutter | [soundfont_kit](https://pub.dev/packages/soundfont_kit)  | 根据其文档，可以读取 SF2 和 SF3。我们没有试过。                                                         |
| C#            | [MeltySynth](https://github.com/sinshu/meltysynth)       | 仅支持 SF2，读取 SF3 会报错。                                                                           |
| Rust          | [RustySynth](https://github.com/sinshu/rustysynth)       | 仅支持 SF2，读取 SF3 会报错。                                                                           |
| Go            | [go-meltysynth](https://github.com/sinshu/go-meltysynth) | 仅支持 SF2。打开 SF3 时不会报错，但无法解码其中的采样。                                                 |
| Swift         | AVAudioUnitSampler                                       | 适用于 SF2。Apple 把 SF3 支持视为[对未来版本的建议](https://developer.apple.com/forums/thread/829733)。 |

如果你知道更好的库，欢迎[在 GitHub 上推荐](https://github.com/sf1-registry/sf1-registry.github.io/issues)。
