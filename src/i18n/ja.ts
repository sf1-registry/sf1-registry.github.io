import type { Messages } from "."

export default {
  language: "日本語",
  htmlLang: "ja",
  nav: {
    home: "sf1",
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
  notOpen:
    "レジストリは準備中で、npmにはまだSoundFontがありません。ここにある例は、公開後の使い方を示したものです。",
  home: {
    title: "sf1: SoundFontの音色を名前で指す",
    description:
      "曲がどのSoundFontの音色で作られたかを示す1行のテキストと、その音色を探せる公開レジストリです。",
    headline: "作った曲を、何年後も同じ音で",
    lead: "MIDIファイルには、どの音符を鳴らすかは書いてあっても、どのSoundFontで作ったかは書いてありません。sf1は、それをトラックごとに1行のテキストで書き残す形式と、どのソフトからでも音色を探せる公開レジストリです。",
    demoLabel: "曲を開いたときの動き",
    found: "ファイルが見つかったとき",
    foundText:
      "ハッシュが一致するので、チャンネル1は曲を作ったときとまったく同じファイルで鳴ります。",
    missing: "ファイルが消えていたとき",
    missingText:
      "名前は曲の中に残っています。ソフトは近いGeneral MIDIの音で鳴らしながら、何が足りないかを伝え、代わりの音を選べるようにします。",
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
        code: "@sha256:3d1418e4…0b93",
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
    stepsTitle: "ソフトが音色を探す順番",
    steps: [
      {
        title: "手元のコレクション",
        text: "すでに持っているファイルなら、どこで手に入れたものでも、ネットワークなしで使えます。",
      },
      {
        title: "自分で選んだレジストリ",
        text: "一覧の最初にはsf1が入っています。ほかのレジストリを足すことも、sf1を外すこともできます。",
      },
      {
        title: "使う人の判断",
        text: "どこにもなければ、ソフトが名前を表示し、似た音を候補として出します。",
      },
    ],
    stepsMore: "すべての規則を見る",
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
        text: "参照の読み書き、ファイルの探し方、見つからないときの扱いを説明しています。",
        link: "プロトコルを読む",
        page: "protocol",
      },
      {
        title: "SoundFontを公開する",
        text: "公開してよいSoundFontを投稿すると、音色ごとに1つのファイルになります。",
        link: "レジストリについて",
        page: "registry",
      },
    ],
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
