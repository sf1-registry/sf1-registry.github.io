import { type Locale, messages } from "."

/** Dates in Markdown files are midnight in UTC. */
export function formatDate(locale: Locale, date: Date): string {
  return date.toLocaleDateString(messages[locale].htmlLang, {
    dateStyle: "long",
    timeZone: "UTC",
  })
}
