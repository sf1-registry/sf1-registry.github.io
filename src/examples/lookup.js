// "sf1:a320u/acoustic-piano@sha256:<this>"
const sha256 =
  "b7280ac858c8c14cad1f6a3cbd337c721172f84a7ecedade59502720ac7689f9"

const registry = "https://cdn.jsdelivr.net/npm/@sf1/index/"
const { files } = await (await fetch(`${registry}registry.json`)).json()
const known = await (
  await fetch(`${registry}hashes/${sha256.slice(0, 2)}.json`)
).json()

const entry = known[sha256]
if (!entry?.file) throw new Error("Not in this registry")
const file = await (await fetch(files[0] + entry.file)).arrayBuffer()

const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", file))
const hex = [...digest].map((b) => b.toString(16).padStart(2, "0")).join("")
if (hex !== sha256) throw new Error("Not the same file")
