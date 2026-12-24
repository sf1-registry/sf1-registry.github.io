import c from "./examples/c.c?raw"
import instruments from "./examples/instruments.js?raw"
import javascript from "./examples/javascript.js?raw"
import lookup from "./examples/lookup.js?raw"
import python from "./examples/python.py?raw"
import registryApi from "./examples/registry-api.js?raw"
import rust from "./examples/rust.rs?raw"
import type { TopicId } from "./i18n"

/** The recommended library of each language. They read both SF2 and SF3. */
export const libraries = [
  {
    topic: "javascript",
    name: "spessasynth_lib",
    url: "https://github.com/spessasus/spessasynth_lib",
  },
  {
    topic: "python",
    name: "tinysoundfont",
    url: "https://pypi.org/project/tinysoundfont/",
  },
  {
    topic: "rust",
    name: "OxiSynth",
    url: "https://github.com/PolyMeilex/oxisynth",
  },
  {
    topic: "c",
    name: "FluidSynth",
    url: "https://github.com/FluidSynth/fluidsynth",
  },
] as const satisfies { topic: TopicId; name: string; url: string }[]

export const examples: Partial<Record<TopicId, string>> = {
  javascript,
  python,
  rust,
  c,
  "registry-api": registryApi,
  lookup,
}

export const instrumentsExample = instruments
