---

title: レジストリ
description: SoundFontの音色を集めた公開レジストリsf1と、ファイルの使い方、SoundFontの投稿方法です。
---

sf1のレジストリは、SoundFontを音色ごとの小さなファイルに分けて、npmで公開します。ファイルは、jsDelivrやunpkgなどのnpmのミラーから配信されます。最初から選ばれている標準のレジストリですが、ほかのレジストリも使えます。

## JavaScriptで音色を使う

```js
import { instruments } from "https://cdn.jsdelivr.net/npm/@sf1/soundfonts@1.12.0/index.js"

const { url, metadataUrl } = instruments["acoustic-piano"]
const metadata = await (await fetch(metadataUrl)).json()
const soundFont = await (await fetch(url)).arrayBuffer()
```

`@sf1/soundfonts`は1つのバージョンに1つのSoundFontが入っているので、バージョン番号でSoundFontを選びます。音色ごとに2つのファイルがあります。

- その音色だけを入れた完全なSoundFont(SF2またはSF3)。どのシンセサイザーでも使えます。
- ゾーン、エンベロープ、サンプルを書いたJSON。JavaScriptでSoundFontを解析する必要がありません。

各項目の説明は[format.md](https://github.com/sf1-registry/soundfonts/blob/main/docs/format.md)(英語)にあります。

## SoundFontを投稿する

改変したものを誰でも再配布できるライセンスのSoundFontなら投稿できます。ゲーム、市販の音源、ハードウェアから取った音には、権利者の許可が必要です。

1. [レジストリのリポジトリ](https://github.com/sf1-registry/soundfonts)を手元に取得し、ツールをインストールします。
2. SoundFont、作者、ライセンスを指定して`pnpm sf1 submit`を実行します。手元でファイルを検査し、プルリクエストを作ります。
3. プログラムがプルリクエストを検査し、SoundFontを公開します。問題があれば、コメントで理由を知らせます。

コマンドの全体と条件は[CONTRIBUTING.md](https://github.com/sf1-registry/soundfonts/blob/main/CONTRIBUTING.md)(英語)にあります。

公開できないSoundFontには`pnpm sf1 split`を使ってください。同じ形式のファイルを手元に作るだけで、どこにも送信しません。

## 名前

SoundFontは`a320u`のような短い名前を1つ持ち、最初に投稿した人がその名前を使えます。名前は、本物であることの証明ではありません。名前どおりのものだとメンテナーが確かめたファイルには、公式の印が付きます。

曲はハッシュでファイルを見つけるので、名前の持ち主が変わっても曲の音は変わりません。規則は[names.md](https://github.com/sf1-registry/soundfonts/blob/main/docs/names.md)(英語)にあります。

## ほかのレジストリ

レジストリは静的ファイルの置き場で、誰でも公開できます。アプリはレジストリの一覧を持ち、ユーザーが変更できます。アプリはすべてのファイルのハッシュを確かめるので、ミラーを特別に信頼する必要はありません。

いつかsf1がなくなっても、誰かが同じファイルを別の場所で公開すれば、昔の曲からも見つけられます。運営方法は[registries.md](https://github.com/sf1-registry/soundfonts/blob/main/docs/registries.md)(英語)にあります。
