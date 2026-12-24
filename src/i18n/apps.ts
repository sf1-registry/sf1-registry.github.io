/** What an app can run on, as written in apps/*.json. */
export const platforms = [
  "web",
  "windows",
  "macos",
  "linux",
  "ios",
  "android",
  "library",
] as const

/** Parts of the protocol that an app can support, as written in apps/*.json. */
export const features = ["read", "write", "registries", "substitutes"] as const

export type Platform = (typeof platforms)[number]
export type Feature = (typeof features)[number]
