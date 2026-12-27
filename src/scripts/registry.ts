/** Reads the public files of the sf1 registry. The same as what any other program sees. */

const cdns = ["https://cdn.jsdelivr.net/npm/", "https://unpkg.com/"]
const cdnApi = "https://data.jsdelivr.com/v1"

export interface FontFile {
  sourceSha256: string
  owner: string
  edition?: string
  acceptedAt: string
  /** Version of @sf1/soundfonts */
  packageVersion: string
}

export interface Font {
  id: string
  owner: string
  name: string
  description: string
  author: string
  /** An SPDX identifier, or "custom" */
  license: string
  /** Oldest first */
  files: FontFile[]
}

export interface Manifest {
  copyright: string
  instruments: Instrument[]
}

export interface Instrument {
  id: string
  name: string
  format: "sf2" | "sf3"
  file: string
  /** In bytes */
  size: number
  sha256: string
  isDrum: boolean
  /** Both in the original SoundFont. They are 0 in the file of the instrument. */
  bank: number
  program: number
}

async function getJson<T>(url: string): Promise<T> {
  const response = await fetch(url)
  if (!response.ok) throw new Error(`${response.status}: ${url}`)
  return response.json()
}

async function getPackageFile<T>(path: string): Promise<T> {
  let error: unknown
  for (const cdn of cdns) {
    try {
      return await getJson<T>(cdn + path)
    } catch (e) {
      error = e
    }
  }
  throw error
}

export async function loadFonts(): Promise<Font[]> {
  // CDNs keep "the latest version" for hours. This API knows about it within minutes.
  const version = await getJson<{ version: string }>(
    `${cdnApi}/packages/npm/@sf1/index/resolved`,
  ).then(
    (resolved) => `@${resolved.version}`,
    () => "",
  )
  const { fonts } = await getPackageFile<{ fonts: Font[] }>(
    `@sf1/index${version}/index.json`,
  )
  return fonts
}

/** The same file on each CDN */
export const fontFileUrls = (packageVersion: string, file: string) =>
  cdns.map((cdn) => `${cdn}@sf1/soundfonts@${packageVersion}/${file}`)

export const loadManifest = (packageVersion: string) =>
  getPackageFile<Manifest>(`@sf1/soundfonts@${packageVersion}/manifest.json`)

/**
 * How often files were requested from jsDelivr in the last 30 days, by package
 * version. Null if that is unknown: the list works without it.
 */
export async function loadRequests(): Promise<Map<string, number> | null> {
  try {
    const versions = await getJson<
      { version: string; hits: { total: number } }[]
    >(`${cdnApi}/stats/packages/npm/@sf1/soundfonts/versions?period=month`)
    return new Map(versions.map((v) => [v.version, v.hits.total]))
  } catch {
    return null
  }
}

export type Order = "popular" | "newest" | "name"

const latest = (font: Font) => font.files.at(-1)?.acceptedAt ?? ""

export const requestsOf = (font: Font, requests: Map<string, number>) =>
  font.files.reduce((sum, f) => sum + (requests.get(f.packageVersion) ?? 0), 0)

export function sortFonts(
  fonts: readonly Font[],
  order: Order,
  requests: Map<string, number> | null,
): Font[] {
  const byDate = (a: Font, b: Font) => latest(b).localeCompare(latest(a))
  return [...fonts].sort((a, b) => {
    if (order === "name") return a.name.localeCompare(b.name)
    if (order === "newest" || requests === null) return byDate(a, b)
    return requestsOf(b, requests) - requestsOf(a, requests) || byDate(a, b)
  })
}

const normalize = (text: string) => text.normalize("NFKC").toLowerCase()

/** Every word has to occur somewhere. */
export function matches(query: string, texts: readonly string[]): boolean {
  const all = normalize(texts.join("\n"))
  return normalize(query)
    .split(/\s+/)
    .every((word) => all.includes(word))
}

export const matchesFont = (query: string, font: Font) =>
  matches(query, [
    font.id,
    font.name,
    font.description,
    font.author,
    font.owner,
    font.license,
  ])
