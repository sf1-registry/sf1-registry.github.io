---

title: "sf1: MIDIにSoundFontの参照を埋め込むプロトコル"
description: signalの開発から見えてきた、MIDIを同じ音で共有できないという問題と、それを解決するために作ったsf1について。
date: 2026-12-26
author: ryohey
---

本日、sf1を発表します。SoundFontを楽器ごとに分割してMIDIから参照するためのプロトコルと、分割した楽器を配布するレジストリです。作者が使った音源の情報を、MIDIと一緒に共有できるようになります。

## signalを作った理由

2016年に[signal](https://signalmidi.app/)の開発を始めたのは、WindowsとMacの両方で使える、軽くて使いやすいピアノロールのMIDIエディタがなかったからです。Windowsでは[MIDIマッパーが廃止され](https://coolsoft.altervista.org/en/blog/2013/03/what-happened-midi-mapper-windows-8)、好みの音源で鳴らすにはVirtualMIDISynthやBASSMIDI Driverを導入する必要がありました。標準の音源もOSごとに異なり、同じMIDIを同じ音で聴ける環境がありませんでした。

signalはSoundFontシンセサイザーを内蔵し、ブラウザ上で動作します。開発開始から10年がたち、ユーザーがそれぞれ使いたい音でクロスプラットフォームに作曲できるようになりました。当初の問題の多くは解決しています。

## 曲とSoundFontの共有

一方で、signalのDiscordでは、コミュニティが曲とSoundFontを別々に共有している状況が見えてきました。MIDIに記録されるのはバンクとプログラムの番号で、どのSoundFontの音色かを示す標準的な方法はありません。同じ音で鳴るMIDIを共有できないという問題が残っていました。

MIDIが素晴らしいのは、誰でも曲の中身を見ることができ、音楽の知識がなくても音色やスピードを変えて遊べることです。私の音楽のキャリアは、XG Playerでゲーム音楽を好きな速さに変え、Cherryで見様見真似で音符を置くことから始まりました。それからエレキギターを手にし、友人を作り、何枚ものCDをリリースし、ゲームへの音楽提供もしました。OSSの世界でも、入口はティンカリングから開かれています。MIDIを開いた人が、作者の選んだ音のまま曲をいじり始められるようにしたいと考えました。

SoundFontの側にも問題があります。典型的なSoundFontは複数の楽器を1つのバイナリにまとめた巨大なファイルで、Fluid R3の場合は148 MBあります。また、1つの曲で複数のSoundFontを組み合わせるためのデファクトスタンダードもありません。

## sf1の構成

sf1はこれらの問題を解決するための新しいエコシステムの提案で、次の3つから成り立ちます。

- SoundFontを楽器ごとに分割して安定した識別子を与え、MIDIに参照を埋め込むための形式
- 参照を解決し、CDNからファイルを取得する方式
- コミュニティが運営するSoundFontレジストリ

識別子には分割後のファイルのSHA-256を使います。Fluid R3のハープへの参照は次のようになります(ハッシュは省略)。

```
sf1:fluidr3/harp@sha256:e2f6e24… channel=1
```

形式と解決方法の詳細は[プロトコル](/ja/protocol/)にまとめています。

レジストリは[MIDI.js](https://github.com/mudcube/MIDI.js)にインスパイアされたもので、npm経由でパブリッシュされます。現在は[60以上のSoundFont](/ja/soundfonts/)から分割した約1,500の楽器を収録しています。jsDelivrやunpkgなどのCDNを使えば、ブラウザのJavaScriptから直接読み込めます。各言語での使い方は[開発者向けリファレンス](/ja/developers/)を参照してください。

## 既存のソフトウェアとの互換性

レジストリで配布するファイルは楽器単位でも完全にvalidなSoundFont(SF2またはSF3)です。各形式に対応した既存のMIDIプレイヤーやVSTプラグインで、そのまま利用できます。

参照はMIDIのテキストイベントとして埋め込みます。バンクセレクトとプログラムチェンジも併記するため、sf1に対応していないプレイヤーでの再生には影響しません。テキストとして残るので、将来のプレイヤーからも内容を読み取れます。

## 配布元に依存しない設計

プロトコルは配布元を限定しません。参照にURLは含まれず、[独自のレジストリ](https://github.com/sf1-registry/soundfonts/blob/main/docs/registries.md)を運営することもできます。このサイトがシャットダウンしても、同じファイルを配布するレジストリがあれば、既存の曲の参照は引き続き解決できます。

## 試してみる

[signal](https://signalmidi.app/edit)を開いて楽器のボタンを押し、広大な音のコレクションに飛び込んでみてください。

[SoundFontの投稿](/ja/registry/)や、ほかのMIDIソフトウェアでの[sf1の実装](https://github.com/sf1-registry/soundfonts/blob/main/docs/reference.md)も歓迎します。質問や感想は[signalのDiscord](https://discord.gg/XQxzNdDJse)へどうぞ。
