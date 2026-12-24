---

title: そのほかの言語
description: そのほかの言語のライブラリと、読める形式です。
---

ここにない言語では、FluidSynthが無難です。両方の形式を読めて、Cのライブラリを呼び出せる言語ならたいてい使えます。

| 言語          | ライブラリ                                               | 注意点                                                                                                        |
| ------------- | -------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------- |
| Dart、Flutter | [soundfont_kit](https://pub.dev/packages/soundfont_kit)  | 説明書によるとSF2とSF3を読めます。こちらでは試していません。                                                  |
| C#            | [MeltySynth](https://github.com/sinshu/meltysynth)       | SF2のみ。SF3はエラーになります。                                                                              |
| Rust          | [RustySynth](https://github.com/sinshu/rustysynth)       | SF2のみ。SF3はエラーになります。                                                                              |
| Go            | [go-meltysynth](https://github.com/sinshu/go-meltysynth) | SF2のみ。SF3はエラーなしで開けますが、サンプルを復号できません。                                              |
| Swift         | AVAudioUnitSampler                                       | SF2向け。AppleはSF3対応を[将来への要望](https://developer.apple.com/forums/thread/829733)として扱っています。 |

もっとよいライブラリがあれば、[GitHubで教えてください](https://github.com/sf1-registry/sf1-registry.github.io/issues)。
