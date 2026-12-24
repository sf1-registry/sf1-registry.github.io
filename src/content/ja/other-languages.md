---

title: そのほかの言語
description: Dart、C#、Go、SwiftのSoundFontライブラリと、読める形式です。
---

表にない言語では、FluidSynthを試してください。SF2とSF3の両方を読めるCのライブラリで、多くの言語から呼び出せます。

| 言語          | ライブラリ                                               | 読める形式                                                                                                            |
| ------------- | -------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------- |
| Dart、Flutter | [soundfont_kit](https://pub.dev/packages/soundfont_kit)  | 説明書によるとSF2とSF3。動作は確認していません。                                                                      |
| C#            | [MeltySynth](https://github.com/sinshu/meltysynth)       | SF2のみ。SF3はエラーになります。                                                                                      |
| Go            | [go-meltysynth](https://github.com/sinshu/go-meltysynth) | SF2のみ。SF3はエラーなしで開けますが、サンプルを復号できません。                                                      |
| Swift         | AVAudioUnitSampler                                       | SF2。SF3への対応は、Appleのフォーラムで[要望として扱われています](https://developer.apple.com/forums/thread/829733)。 |

ほかによいライブラリがあれば、[GitHubのIssue](https://github.com/sf1-registry/sf1-registry.github.io/issues)で教えてください。
