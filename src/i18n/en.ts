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
  footer: "sf1 is open source. Anyone can run a registry.",
  siteSource: "This website on GitHub",
  registrySource: "The registry on GitHub",
  home: {
    title: "sf1: SoundFonts, one file per instrument",
    description:
      "sf1 splits SoundFonts into one file per instrument, and lets a MIDI file record which instruments it uses.",
    headline: "SoundFonts, one file per instrument",
    lead: "Most SoundFonts pack hundreds of instruments into one file. sf1 splits them into one file per instrument, and lets a MIDI file record which instruments it uses. If your song has a piano from one SoundFont and drums from another, you can look up the same files later.",
    differencesTitle: "How it differs from an ordinary SoundFont",
    differencesIntro:
      "The split files are still SoundFonts, in SF2 or SF3 format, so existing synthesizers can load them.",
    differencesHead: ["", "Ordinary SoundFont", "sf1"],
    differences: [
      [
        "What is in a file",
        "Many instruments, often the full set of 128 General MIDI sounds",
        "One instrument or drum kit",
      ],
      [
        "To use a piano, a bass and drums",
        "Load the file with everything in it: 148 MB for Fluid R3",
        "Load three files: 2.8 MB in total for Fluid R3, compressed",
      ],
      [
        "To mix in instruments from another SoundFont",
        "Load several SoundFonts, or combine them in an editor",
        "Load the files of the instruments you want",
      ],
      [
        "What the MIDI file stores",
        "Bank and program numbers, but not which SoundFont they belong to",
        "The names of the SoundFont and the instrument, and the hash of the file",
      ],
      [
        "To play the same sound later",
        "Remember which SoundFont you used",
        "Search for the name or hash in the MIDI file",
      ],
    ],
    popularTitle: "Popular SoundFonts",
    popularMore: "See all SoundFonts",
    lineTitle: "What goes into the MIDI file",
    lineIntro:
      "Each channel gets one line like this, written as a text event. This one is for the harp of Fluid R3.",
    parts: [
      {
        code: "sf1:",
        name: "Prefix",
        text: "Marks the line as an sf1 reference.",
      },
      {
        code: "fluidr3/harp",
        name: "Name",
        text: "The SoundFont and the instrument. You can search for it or ask other people about it.",
      },
      {
        code: "@sha256:e2f6e24…",
        name: "Hash",
        text: "An app uses it to check that a file is the same one the song was made with.",
      },
      {
        code: "channel=1",
        name: "Channel",
        text: "The MIDI channel that plays the instrument, from 1 to 16.",
      },
    ],
    lineMore: "Read the protocol",
    useTitle: "Use sf1",
    uses: [
      {
        title: "Make music",
        text: "Apps that can save and open MIDI files with sf1 references.",
        link: "See the apps",
        page: "apps",
      },
      {
        title: "Build an app",
        text: "Code that loads an instrument in JavaScript, Python, Rust and C.",
        link: "See the examples",
        page: "developers",
      },
      {
        title: "Submit a SoundFont",
        text: "If its license allows redistribution, the registry splits it and publishes every instrument.",
        link: "How to submit",
        page: "registry",
      },
    ],
  },
  soundfonts: {
    title: "SoundFonts",
    description:
      "Search the SoundFonts in the sf1 registry and download single instruments.",
    intro:
      "These are the SoundFonts in the sf1 registry. Each one has a page where you can download its instruments and copy their references. Some were submitted by people other than the author.",
    loading: "Loading the list",
    noScript:
      "The list needs JavaScript. Its data is in the npm package @sf1/index.",
    failed:
      "The list could not be loaded. Check your connection, and try again.",
    retry: "Try again",
    empty: "There are no SoundFonts yet.",
    submit: "How to submit one",
    unknown: "There is no SoundFont with this name in the registry.",
    back: "Back to all SoundFonts",
    search: "Search",
    searchHint: "Name, author or license",
    order: "Order",
    orders: { popular: "Most popular", newest: "Newest", name: "Name" },
    count: "SoundFonts: {count}",
    nothing: "Nothing found. Try another word.",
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
      "Popularity is the number of times jsDelivr served files of the SoundFont in the last 30 days. Downloads from unpkg and other CDNs are not counted.",
    files: "Files under this name",
    instruments: "Instruments",
    instrumentCount: "Instruments: {count}",
    searchInstruments: "Search instruments by name or hash",
    copy: "Copy reference",
    copyHash: "Copy hash",
    copied: "Copied",
    download: "Download",
    play: "Play",
    stop: "Stop",
    cancel: "Cancel",
    playFailed: "Could not play this. Try again",
  },
  developers: {
    overview: "Overview",
    topics: {
      javascript: "JavaScript",
      python: "Python",
      rust: "Rust",
      c: "C, C++",
      "other-languages": "Other languages",
      "registry-api": "Registry API",
      lookup: "Find a file by hash",
    },
    texts: {
      javascript:
        "spessasynth_lib plays SoundFonts in the browser with Web Audio. For Node.js, use spessasynth_core by the same author.",
      python:
        "TinySoundFont plays through your speakers. If you want the audio data, call generate().",
      rust: "OxiSynth is a synthesizer written in Rust. To read SF3 files, turn on its sf3 feature. This example writes a WAV file. RustySynth returns an error for SF3 files.",
      c: "FluidSynth is a SoundFont synthesizer written in C. The code is almost the same in C++.",
      lookup:
        "The registry has a JSON file for each two-digit prefix of a hash, which tells you where the file is. The example is in JavaScript. In another language, fetch the same file over HTTPS and parse the JSON.",
    },
    library: "Recommended library",
    librariesTitle: "Recommended libraries",
    instrumentsTitle: "See what a SoundFont contains",
    instruments:
      "You can import a SoundFont from the registry as a JavaScript module. It has the list of instruments with their hashes and URLs.",
  },
  apps: {
    empty: "No apps yet",
    emptyText: "If you make an app that works with sf1, add it here.",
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
      substitutes: "Suggests substitutes for missing instruments",
    },
  },
} satisfies Messages
