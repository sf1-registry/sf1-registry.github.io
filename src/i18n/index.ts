import type { CategoryId } from "../scripts/categories"
import type { Feature, Platform } from "./apps"
import en from "./en"
import ja from "./ja"
import zh from "./zh"

export const locales = ["en", "ja", "zh"] as const
export type Locale = (typeof locales)[number]

export const pageIds = [
  "home",
  "soundfonts",
  "developers",
  "protocol",
  "registry",
  "apps",
  "news",
] as const
export type PageId = (typeof pageIds)[number]

/** Pages below the one for developers */
export const topicIds = [
  "javascript",
  "python",
  "rust",
  "c",
  "other-languages",
  "registry-api",
  "lookup",
] as const
export type TopicId = (typeof topicIds)[number]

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
    id: string
    sourceHash: string
    edition: string
    author: string
    license: string
    customLicense: string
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
    categories: Record<CategoryId, string>
    searchInstruments: string
    copy: string
    copyHash: string
    copied: string
    download: string
    play: string
    stop: string
    cancel: string
    playFailed: string
  }
  developers: {
    overview: string
    topics: Record<TopicId, string>
    /** Not for pages that have a Markdown file */
    texts: Partial<Record<TopicId, string>>
    library: string
    librariesTitle: string
    instrumentsTitle: string
    instruments: string
  }
  news: {
    description: string
  }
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

export function pagePath(
  locale: Locale,
  page: PageId,
  /** A page below this one: a topic for developers, or a news post */
  child?: string,
): string {
  const prefix = locale === "en" ? "/" : `/${locale}/`
  if (page === "home") return prefix
  return child ? `${prefix}${page}/${child}/` : `${prefix}${page}/`
}
