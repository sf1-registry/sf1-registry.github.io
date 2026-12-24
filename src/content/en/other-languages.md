---

title: Other languages
description: SoundFont libraries for Dart, C#, Go and Swift, and the formats they read.
---

If your language is not in the table, try FluidSynth. It is a C library that reads both SF2 and SF3, and you can call it from many languages.

| Language      | Library                                                  | Formats                                                                                                                 |
| ------------- | -------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Dart, Flutter | [soundfont_kit](https://pub.dev/packages/soundfont_kit)  | SF2 and SF3, according to its documentation. We have not tested it.                                                     |
| C#            | [MeltySynth](https://github.com/sinshu/meltysynth)       | SF2 only. SF3 files give an error.                                                                                      |
| Go            | [go-meltysynth](https://github.com/sinshu/go-meltysynth) | SF2 only. SF3 files open without an error, but it cannot decode their samples.                                          |
| Swift         | AVAudioUnitSampler                                       | SF2. On Apple's forum, SF3 support is treated as a [feature request](https://developer.apple.com/forums/thread/829733). |

If you know a better library, tell us in a [GitHub issue](https://github.com/sf1-registry/sf1-registry.github.io/issues).
