import type { Messages } from "."

export default {
  language: "简体中文",
  htmlLang: "zh-Hans",
  nav: {
    home: "sf1",
    protocol: "协议",
    registry: "注册表",
    apps: "支持的应用",
  },
  navLabel: "主导航",
  languageLabel: "语言",
  skip: "跳到正文",
  footer: "sf1 是一个开放项目。格式不属于任何人，任何人都可以运营注册表。",
  siteSource: "本网站的 GitHub 仓库",
  registrySource: "注册表的 GitHub 仓库",
  notOpen:
    "注册表仍在准备中，npm 上还没有 SoundFont。这里的示例展示的是开放之后的用法。",
  home: {
    title: "sf1：用名称指定 SoundFont 音色",
    description:
      "用一行文本记录乐曲使用了哪个 SoundFont 音色，并提供可以查找音色的公共注册表。",
    headline: "多年以后，你的乐曲依然是同样的声音",
    lead: "MIDI 文件记录了要演奏哪些音符，却没有记录乐曲是用哪个 SoundFont 制作的。sf1 为每条音轨加上一行文本来说明这一点，并提供一个公共注册表，让任何软件都能找到对应的音色。",
    demoLabel: "打开乐曲时会发生什么",
    found: "找到文件时",
    foundText: "哈希值一致，因此通道 1 使用的正是制作乐曲时的那个文件。",
    missing: "文件已经消失时",
    missingText:
      "名称仍然保存在乐曲里。软件会先用相近的 General MIDI 音色播放，说明缺少什么，并让你选择替代音色。",
    lineTitle: "这一行写了什么",
    lineIntro: "它作为普通的 MIDI 文本事件，保存在乐曲文件里。",
    parts: [
      {
        code: "sf1:",
        name: "格式",
        text: "它不代表某个地址，也不依赖某个网站或公司。",
      },
      {
        code: "a320u/acoustic-piano",
        name: "名称",
        text: "SoundFont 和音色的名称。人们可以用它搜索，也可以用它向别人询问。",
      },
      {
        code: "@sha256:3d1418e4…0b93",
        name: "哈希值",
        text: "软件用它来确认某个文件是否正是乐曲所指的文件。",
      },
      {
        code: "channel=1",
        name: "通道",
        text: "用这个音色演奏的 MIDI 通道，范围是 1 到 16。",
      },
    ],
    lineMore: "阅读协议",
    stepsTitle: "软件如何查找音色",
    steps: [
      {
        title: "你自己的收藏",
        text: "已经拥有的文件无需联网即可使用，无论它来自哪里。",
      },
      {
        title: "你选择的注册表",
        text: "列表中的第一个是 sf1。你可以添加其他注册表，也可以停用 sf1。",
      },
      {
        title: "由你来决定",
        text: "如果哪里都没有这个文件，软件会显示它的名称，并列出相似的音色。",
      },
    ],
    stepsMore: "查看全部规则",
    useTitle: "接下来看什么",
    uses: [
      {
        title: "制作音乐",
        text: "看看哪些应用可以用 sf1 保存和打开乐曲。",
        link: "查找应用",
        page: "apps",
      },
      {
        title: "开发软件",
        text: "了解如何读写引用、查找文件，以及处理找不到的文件。",
        link: "阅读协议",
        page: "protocol",
      },
      {
        title: "分享 SoundFont",
        text: "提交你有权发布的 SoundFont，其中每个音色都会成为单独的文件。",
        link: "了解注册表",
        page: "registry",
      },
    ],
  },
  apps: {
    empty: "目前还没有收录应用",
    emptyText:
      "协议刚刚推出。如果你的应用已经支持 sf1，它可以成为这里的第一个。",
    add: "在 GitHub 上添加应用",
    source: "源代码",
    platforms: {
      web: "网页",
      windows: "Windows",
      macos: "macOS",
      linux: "Linux",
      ios: "iOS",
      android: "Android",
      library: "面向开发者的库",
    },
    features: {
      read: "可以打开含有 sf1 引用的乐曲",
      write: "可以在乐曲中保存 sf1 引用",
      registries: "可以选择注册表",
      substitutes: "为找不到的音色提供替代",
    },
  },
} satisfies Messages
