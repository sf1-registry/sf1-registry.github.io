export const siteRepository =
  "https://github.com/sf1-registry/sf1-registry.github.io"
export const registryRepository = "https://github.com/sf1-registry/soundfonts"

/** Set to true when the first SoundFont is on npm. Removes the notes that say it is not. */
export const isRegistryOpen = false

const exampleApp = `{
  "name": "My Sequencer",
  "url": "https://example.com",
  "source": "https://github.com/me/my-sequencer",
  "platforms": ["web", "macos"],
  "features": ["read", "write"],
  "description": {
    "en": "A MIDI sequencer that runs in the browser."
  }
}
`

/** GitHub forks the repository for visitors who cannot write to it. */
export const newAppUrl = `${siteRepository}/new/main/apps?${new URLSearchParams(
  { filename: "my-sequencer.json", value: exampleApp },
)}`
