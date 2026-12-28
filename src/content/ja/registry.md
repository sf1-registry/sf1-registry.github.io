---

title: レジストリ
description: sf1のレジストリにあるファイルの使い方と、SoundFontの投稿方法です。
---

sf1のレジストリは、SoundFontを楽器ごとのファイルに分けてnpmで公開しています。npmのファイルを配信するjsDelivrやunpkgから、ログインせずにダウンロードできます。

## 楽器を探す

[SoundFont一覧](/ja/soundfonts/)で検索できます。プログラムから読み込むコードは[開発者向けページ](/ja/developers/)にあります。

楽器ごとに、次の2つのファイルがあります。

- 楽器が1つだけ入ったSoundFont(SF2またはSF3)。
- ゾーン、エンベロープ、サンプルの情報を書いたJSON。JavaScriptでSoundFontを解析せずに使えます。

JSONの項目は[format.md](https://github.com/sf1-registry/soundfonts/blob/main/docs/format.md)(英語)で説明しています。

SoundFontや楽器の一覧もJSONで取得できます。アドレスと項目は[Registry API](/ja/developers/registry-api/)を見てください。

## SoundFontを投稿する

改変したものを誰でも再配布できるライセンスなら、自分が作ったSoundFontでなくても投稿できます。ゲーム、市販の音源、ハードウェアから録った音が入っている場合は、権利者の許可が必要です。

1. [レジストリのリポジトリ](https://github.com/sf1-registry/soundfonts)をクローンし、ツールをインストールします。
2. SoundFont、作者、ライセンスを指定して`pnpm sf1 submit`を実行します。独自のライセンスは、全文を書いたテキストファイルで渡します。ファイルの検査が終わると、プルリクエストができます。
3. プルリクエストは自動で検査され、問題がなければSoundFontが公開されます。問題があれば、理由がコメントに書かれます。

コマンドの書き方と投稿の条件は[CONTRIBUTING.md](https://github.com/sf1-registry/soundfonts/blob/main/CONTRIBUTING.md)(英語)にあります。

再配布できないSoundFontは、`pnpm sf1 split`で分けて自分だけで使えます。ファイルは手元のパソコンに保存され、外部には送信されません。

## 名前

SoundFontには`fluidr3`のような短い名前を付けます。同じ名前は1つしか使えず、先に投稿した人のものになります。投稿した人がSoundFontの作者とは限りません。作者とライセンスは、それぞれのページで確認してください。

名前の持ち主が変わっても、曲は同じ音で鳴ります。アプリは名前ではなくハッシュでファイルを探すからです。名前の規則は[names.md](https://github.com/sf1-registry/soundfonts/blob/main/docs/names.md)(英語)にあります。

## ほかのレジストリ

レジストリは、決まった形式のファイルを置いたウェブサーバーです。誰でも作れます。レジストリを選べるアプリなら、ユーザーが追加して使えます。

sf1のレジストリがなくなっても、誰かが同じファイルを別の場所で公開すれば、昔の曲で使ったファイルをハッシュで探せます。レジストリの作り方は[registries.md](https://github.com/sf1-registry/soundfonts/blob/main/docs/registries.md)(英語)にあります。
