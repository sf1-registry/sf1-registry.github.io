import type { Messages } from "."

export default {
  language: "English",
  htmlLang: "en",
  nav: {
    home: "sf1",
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
  notOpen:
    "The registry is being set up and has no SoundFonts on npm yet. The examples show how it will work.",
  home: {
    title: "sf1: SoundFont instruments by name",
    description:
      "One line of text that says which SoundFont instrument a song was made with, and a public registry to find it in.",
    headline: "Your song, with the same sounds, years from now",
    lead: "A MIDI file says which notes to play, but not which SoundFont they were written for. sf1 adds that as one line of text per track, and a public registry where any program can find the sound.",
    demoLabel: "What happens when a song is opened",
    found: "The file is found",
    foundText:
      "The hash matches, so channel 1 plays the exact file that the song was made with.",
    missing: "The file is gone",
    missingText:
      "The names are still in the song. The program plays a similar General MIDI sound, says what is missing, and lets you choose a substitute.",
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
        code: "@sha256:3d1418e4…0b93",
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
    stepsTitle: "How a program finds the sound",
    steps: [
      {
        title: "In your own collection",
        text: "A file you already have works without a network, wherever it came from.",
      },
      {
        title: "In the registries you chose",
        text: "sf1 is the first one in the list. You can add others or turn it off.",
      },
      {
        title: "With your help",
        text: "If nobody has the file, the program shows its names and offers similar sounds.",
      },
    ],
    stepsMore: "See all the rules",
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
        text: "Read and write references, look up files, and handle the missing ones.",
        link: "Read the protocol",
        page: "protocol",
      },
      {
        title: "Share a SoundFont",
        text: "Submit one that you may publish, and every instrument in it gets its own file.",
        link: "About the registry",
        page: "registry",
      },
    ],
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
