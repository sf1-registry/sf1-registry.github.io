---

title: Registry API
description: sf1のレジストリから、SoundFontの一覧、楽器の一覧、楽器のファイルを取得する方法です。
---

レジストリのデータは、npmパッケージに入ったJSONとSoundFontのファイルです。HTTPSのGETで取得でき、APIキーは要りません。ブラウザのJavaScriptからも直接読み込めます。

## アドレス

次のどちらかの後ろにパスを付けます。中身は同じなので、片方につながらないときはもう片方を使ってください。

- `https://cdn.jsdelivr.net/npm/`
- `https://unpkg.com/`

| 取得するもの       | パス                                         |
| ------------------ | -------------------------------------------- |
| SoundFontの一覧    | `@sf1/index/index.json`                      |
| 楽器の一覧         | `@sf1/soundfonts@<version>/manifest.json`    |
| 楽器のファイル     | `@sf1/soundfonts@<version>/<file>`           |
| ハッシュからの検索 | `@sf1/index/hashes/<ハッシュの先頭2桁>.json` |

たとえばSoundFontの一覧は、[https://cdn.jsdelivr.net/npm/@sf1/index/index.json](https://cdn.jsdelivr.net/npm/@sf1/index/index.json)で見られます。

## SoundFontの一覧

`index.json`の`fonts`に、SoundFontが1つずつ入っています。主な項目は次のとおりです。

```json
{
  "id": "fluidr3",
  "owner": "ryohey",
  "name": "Fluid R3",
  "description": "Fluid R3 GM",
  "author": "Frank Wen",
  "license": "MIT",
  "files": [
    {
      "sourceSha256": "74594e8f4250680adf590507a306655a299935343583256f3b722c48a1bc1cb0",
      "isRecommended": true,
      "owner": "ryohey",
      "acceptedAt": "2026-12-24T00:48:22.981Z",
      "packageVersion": "1.6.0"
    }
  ]
}
```

| 項目             | 内容                                                                                      |
| ---------------- | ----------------------------------------------------------------------------------------- |
| `id`             | sf1での名前。参照の`sf1:fluidr3/harp`では`fluidr3`の部分                                  |
| `owner`          | 名前の持ち主のGitHubアカウント。`files`の中では、そのファイルを投稿したアカウント         |
| `license`        | SPDXのライセンス識別子。独自のライセンスなら`custom`。全文は各パッケージの`LICENSE`にある |
| `files`          | この名前で投稿されたファイル。古い順に並ぶ                                                |
| `sourceSha256`   | 分ける前のSoundFontのSHA-256                                                              |
| `isRecommended`  | レジストリのメンテナーが勧めているファイルなら`true`。作者による推薦ではない              |
| `edition`        | 版の名前。ない場合もある                                                                  |
| `acceptedAt`     | 公開された日時                                                                            |
| `packageVersion` | 楽器が入っている`@sf1/soundfonts`のバージョン                                             |

`@sf1/soundfonts`は、1つのバージョンに1つのSoundFontが入っています。最新のバージョンを指定しても全部は手に入らないので、必ず`packageVersion`の値を使ってください。

## 楽器の一覧

`packageVersion`をパスに入れて`manifest.json`を取得します。Fluid R3なら`@sf1/soundfonts@1.6.0/manifest.json`です。`instruments`に楽器が1つずつ入っています。

```json
{
  "id": "harp",
  "name": "Harp",
  "format": "sf3",
  "file": "instruments/harp.sf3",
  "metadata": "instruments/harp.json",
  "size": 219248,
  "sha256": "e2f6e2438a0e28a265e8647e9633b6e80bf7c90e94f763d89d72603de54c0f3d",
  "isDrum": false,
  "bank": 0,
  "program": 46
}
```

| 項目                        | 内容                                                                     |
| --------------------------- | ------------------------------------------------------------------------ |
| `id`                        | 参照の`sf1:fluidr3/harp`では`harp`の部分                                 |
| `format`                    | `sf2`か`sf3`                                                             |
| `file`                      | SoundFontのパス。`@sf1/soundfonts@1.6.0/`の後ろに付ける                  |
| `metadata`                  | ゾーンやサンプルの情報を書いたJSONのパス                                 |
| `size`                      | SoundFontのバイト数                                                      |
| `sha256`                    | SoundFontのハッシュ。参照に書く値                                        |
| `isDrum`, `bank`, `program` | 元のSoundFontでの場所。分けたファイルでは、どれもプログラム0に入っている |

すべての項目と、`metadata`のJSONの中身は[format.md](https://github.com/sf1-registry/soundfonts/blob/main/docs/format.md)(英語)で説明しています。

## ハッシュからの検索

MIDIファイルの参照からファイルを探すときに使います。ハッシュの先頭2桁のファイルを取得し、64桁のハッシュで項目を引きます。`e2f6e24…`なら`@sf1/index/hashes/e2.json`です。

```json
{
  "e2f6e2438a0e28a265e8647e9633b6e80bf7c90e94f763d89d72603de54c0f3d": {
    "name": "Harp",
    "font": "fluidr3",
    "owner": "ryohey",
    "file": "@sf1/soundfonts@1.6.0/instruments/harp.sf3"
  }
}
```

`file`の前に、上のアドレスを付けるとダウンロードできます。レジストリから削除された楽器には`file`がなく、代わりに似た楽器のハッシュが`substitutes`に入ります。

コードは[ハッシュからファイルを探す](/ja/developers/lookup/)にあります。

## 更新とキャッシュ

バージョンを付けないパスは最新版を指しますが、CDNがしばらく古い内容を返すことがあります。追加されたばかりのSoundFontも表示したいときは、先に最新のバージョンを調べます。

```
https://data.jsdelivr.com/v1/packages/npm/@sf1/index/resolved
```

返ってきた`version`を使って、`@sf1/index@1.14.1/index.json`のように取得してください。

バージョンを付けたファイルの中身は変わらないので、ずっとキャッシュしておけます。

## コードの例

一覧からFluid R3のハープを探してダウンロードします。
