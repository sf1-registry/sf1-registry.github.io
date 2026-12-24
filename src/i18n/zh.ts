import type { Messages } from "."

export default {
  language: "简体中文",
  htmlLang: "zh-Hans",
  nav: {
    home: "sf1",
    soundfonts: "SoundFont 列表",
    developers: "开发者",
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
  home: {
    title: "sf1：把 SoundFont 拆成一件件乐器",
    description:
      "sf1 把 SoundFont 按乐器拆分成单独的文件，并为每件乐器取一个可以写进乐曲的名称。",
    headline: "把 SoundFont 拆成一件件乐器",
    lead: "SoundFont 通常是一个包含数百件乐器的大文件。sf1 把它按乐器拆分成小文件，并为每件乐器取一个可以写进乐曲的名称。这样，一首乐曲可以用这个 SoundFont 的钢琴，配上另一个 SoundFont 的鼓，多年以后仍能找到同样的声音。",
    differencesTitle: "与普通 SoundFont 的区别",
    differencesIntro:
      "拆分后的每个文件仍然是完整的 SoundFont，格式为 SF2 或 SF3。改变的是使用的单位。",
    differencesHead: ["", "普通的 SoundFont", "sf1"],
    differences: [
      [
        "一个文件包含",
        "整套音色，往往有 128 个 General MIDI 音色甚至更多",
        "一件乐器或一套鼓",
      ],
      [
        "使用三个音色时",
        "加载整套音色，A320U 为 9.7 MB",
        "加载三个小文件，A320U 的钢琴、贝斯和鼓共 337 KB",
      ],
      [
        "组合不同的 SoundFont 时",
        "加载多套音色，或者编辑合并成新的一套",
        "每件乐器都从你喜欢的 SoundFont 中选取",
      ],
      [
        "乐曲中保存的信息",
        "音色库和音色编号，换一个 SoundFont 就是另一种声音",
        "每件乐器的名称和哈希值",
      ],
      [
        "想再次得到同样的声音时",
        "要知道当时用的是哪个 SoundFont，并找到那个文件",
        "按乐曲中写的名称和哈希值查找",
      ],
    ],
    popularTitle: "热门 SoundFont",
    popularMore: "查看全部 SoundFont",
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
        code: "@sha256:b7280ac8…89f9",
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
        text: "提供用 JavaScript、Python、Rust 和 C 加载乐器的示例。",
        link: "查看示例",
        page: "developers",
      },
      {
        title: "分享 SoundFont",
        text: "提交你有权发布的 SoundFont，其中每个音色都会成为单独的文件。",
        link: "了解注册表",
        page: "registry",
      },
    ],
  },
  soundfonts: {
    title: "SoundFont 列表",
    description:
      "搜索 sf1 官方注册表中的 SoundFont，查看热门内容，并获取单件乐器。",
    intro:
      "这里是官方注册表中的 SoundFont。打开其中一个，可以查看里面的乐器、下载文件，或者复制写进乐曲的名称。",
    loading: "正在加载列表",
    noScript: "显示列表需要 JavaScript。npm 包 @sf1/index 中也有同样的数据。",
    failed: "无法加载列表。请检查网络连接，然后重试。",
    retry: "重试",
    empty: "注册表刚刚起步，目前还没有 SoundFont。",
    submit: "查看提交方法",
    unknown: "注册表中没有这个名称的 SoundFont。",
    back: "返回全部 SoundFont",
    search: "搜索",
    searchHint: "名称、作者或许可证",
    order: "排序",
    orders: { popular: "最热门", newest: "最新", name: "名称" },
    count: "SoundFont：{count} 个",
    nothing: "没有找到匹配的内容。请减少或更换关键词。",
    official: "官方",
    officialNote: "维护者已确认这个文件与名称相符。",
    id: "在 sf1 中的名称",
    sourceHash: "原始 SoundFont 的 SHA-256",
    edition: "版本",
    author: "作者",
    license: "许可证",
    copyright: "版权声明",
    submitter: "提交者",
    date: "添加日期",
    packageVersion: "npm 包",
    requests: "30 天内的请求次数",
    requestsNote:
      "热门程度是最近 30 天内 jsDelivr 上该 SoundFont 文件的请求次数，不包括其他镜像。",
    files: "这个名称下的文件",
    instruments: "乐器",
    instrumentCount: "乐器：{count} 件",
    searchInstruments: "按名称或哈希值搜索乐器",
    referenceNote:
      "每件乐器下方的 SHA-256 用来确定它的文件。“复制引用”会复制乐曲中为它保存的那一行文本。",
    copy: "复制引用",
    copied: "已复制",
    copyFailed: "无法复制",
    download: "下载",
  },
  developers: {
    overview: "概览",
    topics: {
      javascript: "JavaScript",
      python: "Python",
      rust: "Rust",
      c: "C, C++",
      "other-languages": "其他语言",
      lookup: "根据哈希值查找文件",
    },
    texts: {
      javascript:
        "spessasynth_lib 使用 Web Audio 在浏览器中播放 SoundFont。在 Node.js 等浏览器以外的环境中，可以使用同系列的 spessasynth_core。",
      python:
        "TinySoundFont 可以直接通过扬声器播放，也可以用 generate() 获取波形数据。",
      rust: "OxiSynth 完全用 Rust 编写。要读取 SF3 文件，需要启用它的 sf3 功能。这个示例会生成一个 WAV 文件。RustySynth 也是一个可选的库，但读取 SF3 会报错。",
      c: "FluidSynth 是广泛使用的 SoundFont 合成器，许多其他语言也有它的绑定。在 C++ 中用法相同。",
      lookup:
        "注册表按照哈希值的前两位分成多个小的 JSON 文件。示例使用 JavaScript，任何能处理 HTTPS 和 JSON 的语言都可以这样做。",
    },
    library: "推荐的库",
    librariesTitle: "推荐的库",
    instrumentsTitle: "查看 SoundFont 的内容",
    instruments:
      "注册表中的每个 SoundFont 同时也是一个 JavaScript 模块，列出其中的乐器以及它们的哈希值和地址。",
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
