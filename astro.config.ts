import { defineConfig } from "astro/config"

export default defineConfig({
  site: "https://sf1-registry.github.io",
  trailingSlash: "always",
  i18n: {
    locales: ["en", "ja", { path: "zh", codes: ["zh-Hans"] }],
    defaultLocale: "en",
  },
  markdown: { syntaxHighlight: false },
})
