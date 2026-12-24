---

title: Other languages
description: Libraries for other languages, and what they can read.
---

FluidSynth is the safe choice for a language that is not listed: it reads both formats, and most languages can call a C library.

| Language      | Library                                                  | What to know                                                                                                     |
| ------------- | -------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------- |
| Dart, Flutter | [soundfont_kit](https://pub.dev/packages/soundfont_kit)  | Reads SF2 and SF3 according to its documentation. We have not tried it.                                          |
| C#            | [MeltySynth](https://github.com/sinshu/meltysynth)       | Only SF2. It refuses SF3 files.                                                                                  |
| Rust          | [RustySynth](https://github.com/sinshu/rustysynth)       | Only SF2. It refuses SF3 files.                                                                                  |
| Go            | [go-meltysynth](https://github.com/sinshu/go-meltysynth) | Only SF2. It opens SF3 files without an error, but cannot decode their samples.                                  |
| Swift         | AVAudioUnitSampler                                       | For SF2. Apple treats SF3 as a [request for a future release](https://developer.apple.com/forums/thread/829733). |

Do you know a better library? [Suggest it on GitHub](https://github.com/sf1-registry/sf1-registry.github.io/issues).
