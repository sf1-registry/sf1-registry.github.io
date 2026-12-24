import type { Messages } from "."

export default {
  language: "日本語",
  htmlLang: "ja",
  nav: {
    home: "sf1",
    soundfonts: "SoundFont一覧",
    developers: "開発者向け",
    protocol: "プロトコル",
    registry: "レジストリ",
    apps: "対応アプリ",
  },
  navLabel: "メイン",
  languageLabel: "言語",
  skip: "本文へ移動",
  footer:
    "sf1はオープンなプロジェクトです。形式は誰のものでもなく、レジストリは誰でも運営できます。",
  siteSource: "このサイトのGitHub",
  registrySource: "レジストリのGitHub",
  home: {
    title: "sf1: SoundFontを、楽器ひとつずつ",
    description:
      "sf1はSoundFontを楽器ごとのファイルに分け、曲に書き残せる名前を1つずつ付けます。",
    headline: "SoundFontを、楽器ひとつずつ",
    lead: "SoundFontはふつう、何百もの楽器が入った1つの大きなファイルです。sf1はそれを楽器ごとの小さなファイルに分け、曲に書き残せる名前を付けます。ピアノはこのSoundFont、ドラムは別のSoundFontという曲が作れて、何年たっても同じ音を探し出せます。",
    differencesTitle: "普通のSoundFontとの違い",
    differencesIntro:
      "分けたあとのファイルも、SF2またはSF3形式の完全なSoundFontです。変わるのは、扱う単位です。",
    differencesHead: ["", "普通のSoundFont", "sf1"],
    differences: [
      [
        "1つのファイルに入るもの",
        "音源一式。General MIDIの128音色以上が入っていることも多い",
        "楽器またはドラムキット1つ",
      ],
      [
        "3つの音を使うには",
        "一式をまるごと読み込む。A320Uなら9.7 MB",
        "小さなファイルを3つ読み込む。A320Uのピアノ、ベース、ドラムなら337 KB",
      ],
      [
        "SoundFontを組み合わせるには",
        "いくつも読み込むか、編集して1つにまとめる",
        "楽器ごとに好きなSoundFontから選ぶ",
      ],
      [
        "曲に残る情報",
        "バンクとプログラムの番号。SoundFontが変わると別の音になる",
        "楽器ごとの名前とハッシュ",
      ],
      [
        "同じ音をもう一度鳴らすには",
        "どのSoundFontだったかを思い出し、そのファイルを探す",
        "曲に書いてある名前とハッシュで探す",
      ],
    ],
    popularTitle: "人気のSoundFont",
    popularMore: "すべてのSoundFontを見る",
    lineTitle: "1行に書いてあること",
    lineIntro:
      "曲のファイルの中に、普通のMIDIテキストイベントとして保存します。",
    parts: [
      {
        code: "sf1:",
        name: "形式",
        text: "場所ではありません。特定のサイトや会社に依存しません。",
      },
      {
        code: "a320u/acoustic-piano",
        name: "名前",
        text: "SoundFontと音色の名前です。人が検索したり、誰かに尋ねたりできます。",
      },
      {
        code: "@sha256:b7280ac8…89f9",
        name: "ハッシュ",
        text: "曲が指しているファイルそのものかどうかを、ソフトが確かめるためのものです。",
      },
      {
        code: "channel=1",
        name: "チャンネル",
        text: "この音色で鳴らすMIDIチャンネルです。1から16まであります。",
      },
    ],
    lineMore: "プロトコルを読む",
    useTitle: "次に読むページ",
    uses: [
      {
        title: "曲を作る",
        text: "sf1を使って曲を保存したり開いたりできるアプリを探せます。",
        link: "アプリを探す",
        page: "apps",
      },
      {
        title: "ソフトを作る",
        text: "JavaScript、Python、Rust、Cで楽器を読み込む例があります。",
        link: "使い方を見る",
        page: "developers",
      },
      {
        title: "SoundFontを公開する",
        text: "公開してよいSoundFontを投稿すると、音色ごとに1つのファイルになります。",
        link: "レジストリについて",
        page: "registry",
      },
    ],
  },
  soundfonts: {
    title: "SoundFont一覧",
    description:
      "sf1公式レジストリのSoundFontを検索し、人気のものを見たり、楽器をひとつずつ入手したりできます。",
    intro:
      "公式レジストリにあるSoundFontの一覧です。開くと、中の楽器を見て、ダウンロードしたり、曲に書く名前をコピーしたりできます。",
    loading: "一覧を読み込んでいます",
    noScript:
      "一覧の表示にはJavaScriptが必要です。同じデータはnpmパッケージ@sf1/indexにもあります。",
    failed:
      "一覧を読み込めませんでした。接続を確かめて、もう一度試してください。",
    retry: "もう一度読み込む",
    empty: "レジストリは始まったばかりで、まだSoundFontがありません。",
    submit: "投稿の方法を見る",
    unknown: "この名前のSoundFontはレジストリにありません。",
    back: "すべてのSoundFontに戻る",
    search: "検索",
    searchHint: "名前、作者、ライセンス",
    order: "並び順",
    orders: { popular: "人気順", newest: "新しい順", name: "名前順" },
    count: "SoundFont: {count}件",
    nothing: "見つかりませんでした。言葉を減らすか、変えてみてください。",
    official: "公式",
    officialNote: "名前どおりのファイルだと、メンテナーが確かめています。",
    id: "sf1での名前",
    sourceHash: "元のSoundFontのSHA-256",
    edition: "版",
    author: "作者",
    license: "ライセンス",
    copyright: "著作権表示",
    submitter: "投稿者",
    date: "追加日",
    packageVersion: "npmパッケージ",
    requests: "30日間の取得回数",
    requestsNote:
      "人気は、直近30日間にjsDelivrでSoundFontのファイルが取得された回数です。ほかのミラーは含みません。",
    files: "この名前のファイル",
    instruments: "楽器",
    instrumentCount: "楽器: {count}件",
    searchInstruments: "楽器を名前かハッシュで検索",
    referenceNote:
      "楽器ごとに書いてあるSHA-256が、そのファイルを特定するハッシュです。「参照をコピー」で、曲に保存する1行をコピーできます。",
    copy: "参照をコピー",
    copied: "コピーしました",
    copyFailed: "コピーできませんでした",
    download: "ダウンロード",
  },
  developers: {
    overview: "はじめに",
    topics: {
      javascript: "JavaScript",
      python: "Python",
      rust: "Rust",
      c: "C, C++",
      "other-languages": "そのほかの言語",
      lookup: "ハッシュからファイルを探す",
    },
    texts: {
      javascript:
        "spessasynth_libは、ブラウザのWeb AudioでSoundFontを鳴らすライブラリです。Node.jsなどブラウザの外では、姉妹ライブラリのspessasynth_coreが使えます。",
      python:
        "TinySoundFontは、スピーカーで鳴らすことも、generate()で波形を受け取ることもできます。",
      rust: "OxiSynthはRustだけで書かれています。SF3を読むには、sf3機能を有効にします。この例はWAVファイルを書き出します。RustySynthというライブラリもありますが、SF3はエラーになります。",
      c: "FluidSynthは、広く使われているSoundFontシンセサイザーで、ほかの多くの言語からも使えます。C++でも同じように書けます。",
      lookup:
        "レジストリには、ハッシュの先頭2桁ごとに小さなJSONファイルがあります。例はJavaScriptですが、HTTPSとJSONを扱える言語なら同じことができます。",
    },
    library: "推奨ライブラリ",
    librariesTitle: "推奨ライブラリ",
    instrumentsTitle: "SoundFontの中身を調べる",
    instruments:
      "レジストリのSoundFontは、それぞれJavaScriptのモジュールにもなっていて、中の楽器とそのハッシュ、アドレスが分かります。",
  },
  apps: {
    empty: "掲載中のアプリはまだありません",
    emptyText:
      "プロトコルはできたばかりです。sf1に対応したアプリがあれば、最初の1つとして掲載できます。",
    add: "GitHubでアプリを追加する",
    source: "ソースコード",
    platforms: {
      web: "ウェブ",
      windows: "Windows",
      macos: "macOS",
      linux: "Linux",
      ios: "iOS",
      android: "Android",
      library: "開発者向けライブラリ",
    },
    features: {
      read: "sf1の参照が入った曲を開ける",
      write: "曲にsf1の参照を保存できる",
      registries: "レジストリを選べる",
      substitutes: "見つからない音の代わりを提案する",
    },
  },
} satisfies Messages
