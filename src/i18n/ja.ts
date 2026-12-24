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
  footer: "sf1はオープンソースです。レジストリは誰でも作れます。",
  siteSource: "このサイトのGitHub",
  registrySource: "レジストリのGitHub",
  home: {
    title: "sf1: SoundFonts, one file per instrument",
    description:
      "sf1はSoundFontを楽器ごとのファイルに分け、どの楽器を使ったかをMIDIファイルに記録できるようにします。",
    headline: "SoundFonts, one file per instrument",
    lead: "SoundFontの多くは、何百もの楽器を1つのファイルにまとめたものです。sf1はこれを楽器ごとのファイルに分け、どの楽器を使ったかをMIDIファイルに記録できるようにします。ピアノとドラムに別々のSoundFontを使った曲でも、あとから同じファイルを探せます。",
    differencesTitle: "普通のSoundFontとの違い",
    differencesIntro:
      "分けたファイルもSF2かSF3形式のSoundFontなので、これまでのシンセサイザーで読み込めます。",
    differencesHead: ["", "普通のSoundFont", "sf1"],
    differences: [
      [
        "ファイルの中身",
        "たくさんの楽器。General MIDIの128音色がそろったものも多い",
        "楽器かドラムキットが1つ",
      ],
      [
        "ピアノ、ベース、ドラムを使うとき",
        "全部入りのファイルを読み込む。Fluid R3なら148 MB",
        "3つのファイルを読み込む。Fluid R3なら圧縮されていて合計2.8 MB",
      ],
      [
        "別のSoundFontの楽器を混ぜるとき",
        "SoundFontをいくつも読み込むか、編集ソフトで1つにまとめる",
        "使いたい楽器のファイルだけを読み込む",
      ],
      [
        "MIDIファイルに残るもの",
        "バンクとプログラムの番号。どのSoundFontの番号かは分からない",
        "SoundFontと楽器の名前、ファイルのハッシュ",
      ],
      [
        "あとで同じ音を鳴らすとき",
        "使ったSoundFontを自分で覚えておく",
        "MIDIファイルに書かれた名前かハッシュで探す",
      ],
    ],
    popularTitle: "人気のSoundFont",
    popularMore: "すべてのSoundFontを見る",
    lineTitle: "MIDIファイルに記録する内容",
    lineIntro:
      "チャンネルごとに、次のような1行をテキストイベントとして書き込みます。これはFluid R3のハープの例です。",
    parts: [
      {
        code: "sf1:",
        name: "目印",
        text: "sf1の記録であることを示します。",
      },
      {
        code: "fluidr3/harp",
        name: "名前",
        text: "SoundFontと楽器の名前です。検索したり、人に聞いたりするときに使えます。",
      },
      {
        code: "@sha256:e2f6e24…",
        name: "ハッシュ",
        text: "見つけたファイルが曲で使ったものと同じかどうかを、アプリが確かめるのに使います。",
      },
      {
        code: "channel=1",
        name: "チャンネル",
        text: "この楽器を鳴らすMIDIチャンネルです。1から16で書きます。",
      },
    ],
    lineMore: "プロトコルを読む",
    useTitle: "sf1を使う",
    uses: [
      {
        title: "曲を作る",
        text: "sf1の記録が入ったMIDIファイルを保存したり、開いたりできるアプリの一覧です。",
        link: "対応アプリを見る",
        page: "apps",
      },
      {
        title: "アプリを作る",
        text: "楽器を読み込むコードの例が、JavaScript、Python、Rust、Cであります。",
        link: "コードの例を見る",
        page: "developers",
      },
      {
        title: "SoundFontを投稿する",
        text: "再配布できるSoundFontを投稿すると、楽器ごとに分けて公開されます。",
        link: "投稿の方法を見る",
        page: "registry",
      },
    ],
  },
  soundfonts: {
    title: "SoundFont一覧",
    description:
      "sf1のレジストリにあるSoundFontを検索して、楽器ごとにダウンロードできます。",
    intro:
      "sf1のレジストリにあるSoundFontの一覧です。それぞれのページで、楽器のダウンロードと参照のコピーができます。作者以外の人が投稿したものもあります。",
    loading: "一覧を読み込んでいます",
    noScript:
      "一覧の表示にはJavaScriptが必要です。データはnpmパッケージ@sf1/indexにあります。",
    failed:
      "一覧を読み込めませんでした。ネットワーク接続を確認して、もう一度読み込んでください。",
    retry: "もう一度読み込む",
    empty: "まだSoundFontがありません。",
    submit: "投稿の方法を見る",
    unknown: "この名前のSoundFontはレジストリにありません。",
    back: "すべてのSoundFontに戻る",
    search: "検索",
    searchHint: "名前、作者、ライセンス",
    order: "並び順",
    orders: { popular: "人気順", newest: "新しい順", name: "名前順" },
    count: "SoundFont: {count}件",
    nothing: "見つかりませんでした。別の言葉で検索してください。",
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
      "人気順は、直近30日間にjsDelivrからファイルが取得された回数で決まります。unpkgなど、ほかの配信元の回数は含みません。",
    files: "この名前のファイル",
    instruments: "楽器",
    instrumentCount: "楽器: {count}件",
    searchInstruments: "楽器を名前かハッシュで検索",
    copy: "参照をコピー",
    copyHash: "ハッシュをコピー",
    copied: "コピーしました",
    download: "ダウンロード",
    play: "再生",
    stop: "停止",
    cancel: "キャンセル",
    playFailed: "再生できませんでした。もう一度試す",
  },
  developers: {
    overview: "はじめに",
    topics: {
      javascript: "JavaScript",
      python: "Python",
      rust: "Rust",
      c: "C, C++",
      "other-languages": "そのほかの言語",
      "registry-api": "Registry API",
      lookup: "ハッシュからファイルを探す",
    },
    texts: {
      javascript:
        "spessasynth_libは、ブラウザのWeb AudioでSoundFontを鳴らすライブラリです。Node.jsでは、同じ作者のspessasynth_coreを使います。",
      python:
        "TinySoundFontはスピーカーから音を鳴らします。波形のデータが欲しいときはgenerate()を使います。",
      rust: "OxiSynthはRustで書かれたシンセサイザーです。SF3を読むには、sf3機能を有効にします。この例はWAVファイルを書き出します。RustySynthは、SF3を読み込むとエラーになります。",
      c: "FluidSynthはCのSoundFontシンセサイザーです。このコードはC++でもほぼ同じように書けます。",
      lookup:
        "ハッシュの先頭2桁ごとにJSONファイルがあり、そこからファイルの場所が分かります。例はJavaScriptです。ほかの言語でも、HTTPSで取得してJSONを読めば同じことができます。",
    },
    library: "推奨ライブラリ",
    librariesTitle: "推奨ライブラリ",
    instrumentsTitle: "SoundFontの中身を調べる",
    instruments:
      "レジストリのSoundFontはJavaScriptのモジュールとしても読み込めます。楽器の一覧と、それぞれのハッシュとURLが入っています。",
  },
  apps: {
    empty: "対応アプリはまだありません",
    emptyText: "sf1に対応したアプリを作ったら、ここに追加してください。",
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
      substitutes: "見つからない楽器の代わりを提案する",
    },
  },
} satisfies Messages
