import { instruments } from "https://cdn.jsdelivr.net/npm/@sf1/soundfonts@1.3.0/index.js"

const { url, sha256, metadataUrl } = instruments["acoustic-piano"]
const file = await (await fetch(url)).arrayBuffer()

// Zones, envelopes and samples, without a SoundFont parser
const { zones } = await (await fetch(metadataUrl)).json()
