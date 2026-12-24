const cdn = "https://cdn.jsdelivr.net/npm/"

async function get(path) {
  const response = await fetch(cdn + path)
  if (!response.ok) throw new Error(`${response.status}: ${path}`)
  return response
}

// The list of SoundFonts
const { fonts } = await (await get("@sf1/index/index.json")).json()
const font = fonts.find((f) => f.id === "fluidr3")

// The instruments of the newest file with this name
const root = `@sf1/soundfonts@${font.files.at(-1).packageVersion}/`
const { instruments } = await (await get(`${root}manifest.json`)).json()
const harp = instruments.find((i) => i.id === "harp")

const file = await (await get(root + harp.file)).arrayBuffer()
