import type { Feature, Platform } from "./apps"
import en from "./en"
import ja from "./ja"
import zh from "./zh"

export const locales = ["en", "ja", "zh"] as const
export type Locale = (typeof locales)[number]

export const pageIds = [
  "home",
  "soundfonts",
  "usage",
  "protocol",
  "registry",
  "apps",
] as const
export type PageId = (typeof pageIds)[number]

export interface Messages {
  /** The name of the language in itself */
  language: string
  htmlLang: string
  nav: Record<PageId, string>
  navLabel: string
  languageLabel: string
  skip: string
  footer: string
  siteSource: string
  registrySource: string
  home: {
    title: string
    description: string
    headline: string
    lead: string
    /** {count}, {used} and {original} are replaced */
    figure: { before: string; after: string; caption: string }
    differencesTitle: string
    differencesIntro: string
    /** What is compared, an ordinary SoundFont, sf1 */
    differencesHead: [string, string, string]
    differences: [string, string, string][]
    popularTitle: string
    popularMore: string
    lineTitle: string
    lineIntro: string
    parts: { code: string; name: string; text: string }[]
    lineMore: string
    useTitle: string
    uses: { title: string; text: string; link: string; page: PageId }[]
  }
  soundfonts: {
    title: string
    description: string
    intro: string
    loading: string
    noScript: string
    failed: string
    retry: string
    empty: string
    submit: string
    unknown: string
    back: string
    search: string
    searchHint: string
    order: string
    orders: Record<"popular" | "newest" | "name", string>
    /** {count} is replaced */
    count: string
    nothing: string
    official: string
    officialNote: string
    id: string
    edition: string
    author: string
    license: string
    copyright: string
    submitter: string
    date: string
    packageVersion: string
    requests: string
    requestsNote: string
    files: string
    instruments: string
    /** {count} is replaced */
    instrumentCount: string
    searchInstruments: string
    referenceNote: string
    copy: string
    copied: string
    copyFailed: string
    download: string
  }
  usage: Record<
    | "javascript"
    | "python"
    | "rust"
    | "c"
    | "lookupTitle"
    | "notYet"
    | "lookup",
    string
  >
  apps: {
    empty: string
    emptyText: string
    add: string
    source: string
    platforms: Record<Platform, string>
    features: Record<Feature, string>
  }
}

export const messages: Record<Locale, Messages> = { en, ja, zh }

export function pagePath(locale: Locale, page: PageId): string {
  const prefix = locale === "en" ? "/" : `/${locale}/`
  return page === "home" ? prefix : `${prefix}${page}/`
}
