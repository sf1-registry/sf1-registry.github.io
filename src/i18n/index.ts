import type { Feature, Platform } from "./apps"
import en from "./en"
import ja from "./ja"
import zh from "./zh"

export const locales = ["en", "ja", "zh"] as const
export type Locale = (typeof locales)[number]

export const pageIds = ["home", "protocol", "registry", "apps"] as const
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
  notOpen: string
  home: {
    title: string
    description: string
    headline: string
    lead: string
    demoLabel: string
    found: string
    foundText: string
    missing: string
    missingText: string
    lineTitle: string
    lineIntro: string
    parts: { code: string; name: string; text: string }[]
    lineMore: string
    stepsTitle: string
    steps: { title: string; text: string }[]
    stepsMore: string
    useTitle: string
    uses: { title: string; text: string; link: string; page: PageId }[]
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

export function pagePath(locale: Locale, page: PageId): string {
  const prefix = locale === "en" ? "/" : `/${locale}/`
  return page === "home" ? prefix : `${prefix}${page}/`
}
