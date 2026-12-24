// Checks that links between the built pages lead to a file, and to a heading if they name one.
import { existsSync, globSync, readFileSync } from "node:fs"
import { join } from "node:path"

const root = "dist"
const pages = globSync("**/*.html", { cwd: root })
if (pages.length === 0) throw new Error("dist has no pages")

const problems: string[] = []
for (const page of pages) {
  const html = readFileSync(join(root, page), "utf8")
  const base = new URL(page.replace(/index\.html$/, ""), "https://site.invalid")
  for (const [, link = ""] of html.matchAll(/(?:href|src)="([^"]*)"/g)) {
    const url = new URL(link, base)
    if (url.host !== base.host) continue
    const path = decodeURIComponent(url.pathname)
    const file = join(root, path.endsWith("/") ? `${path}index.html` : path)
    if (!existsSync(file)) {
      problems.push(`${page}: ${link} does not exist`)
    } else if (url.hash) {
      const id = decodeURIComponent(url.hash.slice(1))
      if (!readFileSync(file, "utf8").includes(`id="${id}"`)) {
        problems.push(`${page}: ${link} names a missing heading`)
      }
    }
  }
}

if (problems.length > 0) {
  console.error(problems.join("\n"))
  process.exit(1)
}
console.log(`Links of ${pages.length} pages are fine`)
