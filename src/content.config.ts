import { defineCollection } from "astro:content"
import { glob } from "astro/loaders"
import { z } from "astro/zod"
import { features, platforms } from "./i18n/apps"

const httpsUrl = z.url({ protocol: /^https$/ })
const text = z.string().trim().min(1).max(200)

const pages = defineCollection({
  loader: glob({ pattern: "*/*.md", base: "src/content" }),
  schema: z.strictObject({ title: z.string(), description: z.string() }),
})

const news = defineCollection({
  loader: glob({ pattern: "*/*.md", base: "src/news" }),
  schema: z.strictObject({
    title: z.string(),
    description: z.string(),
    date: z.date(),
    author: z.string(),
  }),
})

const apps = defineCollection({
  loader: glob({ pattern: "*.json", base: "apps" }),
  schema: z.strictObject({
    name: z.string().trim().min(1).max(60),
    url: httpsUrl,
    source: httpsUrl.optional(),
    platforms: z.array(z.enum(platforms)).min(1),
    features: z.array(z.enum(features)).min(1),
    description: z.strictObject({
      en: text,
      ja: text.optional(),
      zh: text.optional(),
    }),
  }),
})

export const collections = { pages, news, apps }
