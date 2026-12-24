import type { Messages } from "."

export default {
  language: "English",
  htmlLang: "en",
  nav: {
    home: "sf1",
    soundfonts: "SoundFonts",
    developers: "Developers",
    protocol: "Protocol",
    registry: "Registry",
    apps: "Apps",
  },
  navLabel: "Main",
  languageLabel: "Language",
  skip: "Skip to content",
  footer:
    "sf1 is an open project. The format belongs to nobody, and anybody can run a registry.",
  siteSource: "This website on GitHub",
  registrySource: "The registry on GitHub",
  home: {
    title: "sf1: SoundFonts, one instrument at a time",
    description:
      "sf1 splits SoundFonts into one file per instrument, and gives every one of them a name that songs can store.",
    headline: "SoundFonts, one instrument at a time",
    lead: "A SoundFont is usually one large file with hundreds of instruments. sf1 splits it into one small file per instrument, and gives each one a name that a song can store. So a song can use a piano from one SoundFont and drums from another, and still find the same sounds years later.",
    differencesTitle: "What is different",
    differencesIntro:
      "Every file is still a complete SoundFont, in the SF2 or SF3 format. What changes is the unit.",
    differencesHead: ["", "Ordinary SoundFont", "sf1"],
    differences: [
      [
        "One file has",
        "A whole bank, often all 128 General MIDI sounds and more",
        "One instrument or drum kit",
      ],
      [
        "To play three sounds",
        "Load the whole bank: 9.7 MB for A320U",
        "Load three small files: 337 KB for piano, bass and drums of A320U",
      ],
      [
        "To mix SoundFonts",
        "Load several banks, or edit a new one together",
        "Take each instrument from the SoundFont you like",
      ],
      [
        "The song stores",
        "Bank and program numbers, which mean another sound in another SoundFont",
        "The name and the hash of each instrument",
      ],
      [
        "To get the same sound again",
        "Know which SoundFont it was, and find that file",
        "Look up what is written in the song",
      ],
    ],
    popularTitle: "Popular SoundFonts",
    popularMore: "See all SoundFonts",
    lineTitle: "What the line says",
    lineIntro:
      "It is stored in the song itself, as an ordinary MIDI text event.",
    parts: [
      {
        code: "sf1:",
        name: "The format",
        text: "Not a place. The line does not depend on one website or company.",
      },
      {
        code: "a320u/acoustic-piano",
        name: "The name",
        text: "SoundFont and instrument. People can search for it, and ask others for it.",
      },
      {
        code: "@sha256:b7280ac8…89f9",
        name: "The hash",
        text: "Tells a program whether a file is exactly the one that the song means.",
      },
      {
        code: "channel=1",
        name: "The channel",
        text: "The MIDI channel that plays the instrument, from 1 to 16.",
      },
    ],
    lineMore: "Read the protocol",
    useTitle: "Where to go next",
    uses: [
      {
        title: "Make music",
        text: "See which apps can save and open songs with sf1.",
        link: "Find an app",
        page: "apps",
      },
      {
        title: "Write software",
        text: "Load an instrument in JavaScript, Python, Rust or C.",
        link: "See the examples",
        page: "developers",
      },
      {
        title: "Share a SoundFont",
        text: "Submit one that you may publish, and every instrument in it gets its own file.",
        link: "About the registry",
        page: "registry",
      },
    ],
  },
  soundfonts: {
    title: "SoundFonts",
    description:
      "Search the SoundFonts in the official sf1 registry, see the most popular ones, and get single instruments.",
    intro:
      "These are the SoundFonts in the official registry. Open one to see its instruments, download them, or copy their names for a song.",
    loading: "Loading the list",
    noScript:
      "The list needs JavaScript. The data is also in the npm package @sf1/index.",
    failed:
      "The list could not be loaded. Check your connection, and try again.",
    retry: "Try again",
    empty: "The registry has just started and has no SoundFonts yet.",
    submit: "How to submit one",
    unknown: "There is no SoundFont with this name in the registry.",
    back: "Back to all SoundFonts",
    search: "Search",
    searchHint: "Name, author or license",
    order: "Order",
    orders: { popular: "Most popular", newest: "Newest", name: "Name" },
    count: "SoundFonts: {count}",
    nothing: "Nothing matches. Try fewer or other words.",
    official: "Official",
    officialNote: "Maintainers found this file to be what its name says.",
    id: "Name in sf1",
    sourceHash: "SHA-256 of the original SoundFont",
    edition: "Edition",
    author: "Author",
    license: "License",
    copyright: "Copyright",
    submitter: "Submitted by",
    date: "Added",
    packageVersion: "npm package",
    requests: "Requests in 30 days",
    requestsNote:
      "Popularity is the number of requests for files of a SoundFont on jsDelivr in the last 30 days. Other mirrors are not counted.",
    files: "Files under this name",
    instruments: "Instruments",
    instrumentCount: "Instruments: {count}",
    searchInstruments: "Search instruments by name or hash",
    referenceNote:
      "The SHA-256 below each instrument identifies its file. “Copy reference” copies the line that a song stores for it.",
    copy: "Copy reference",
    copied: "Copied",
    copyFailed: "Could not copy",
    download: "Download",
  },
  developers: {
    overview: "Overview",
    topics: {
      javascript: "JavaScript",
      python: "Python",
      rust: "Rust",
      c: "C, C++",
      "other-languages": "Other languages",
      lookup: "Find a file by hash",
    },
    texts: {
      javascript:
        "spessasynth_lib plays SoundFonts in the browser with Web Audio. Its sister library spessasynth_core does the same without a browser, for example in Node.js.",
      python:
        "TinySoundFont plays on the speakers, or gives you the samples with generate().",
      rust: "OxiSynth is written in Rust only. It reads SF3 files if you turn on its sf3 feature. This example writes a WAV file. RustySynth is another library, but it refuses SF3 files.",
      c: "FluidSynth is a widely used SoundFont synthesizer, and has bindings for many other languages. This works the same in C++.",
      lookup:
        "The registry has a small JSON file for each first two digits of a hash. This example is in JavaScript, but any language can do the same with HTTPS and JSON.",
    },
    library: "Recommended library",
    librariesTitle: "Recommended libraries",
    instrumentsTitle: "See what a SoundFont contains",
    instruments:
      "Every SoundFont in the registry is also a JavaScript module that lists its instruments, with their hashes and addresses.",
  },
  apps: {
    empty: "No app is listed yet",
    emptyText:
      "The protocol is new. If your app works with sf1, it can be the first one here.",
    add: "Add your app on GitHub",
    source: "Source code",
    platforms: {
      web: "Web",
      windows: "Windows",
      macos: "macOS",
      linux: "Linux",
      ios: "iOS",
      android: "Android",
      library: "Library for developers",
    },
    features: {
      read: "Opens songs with sf1 references",
      write: "Saves sf1 references in songs",
      registries: "Lets you choose registries",
      substitutes: "Offers substitutes for missing sounds",
    },
  },
} satisfies Messages
