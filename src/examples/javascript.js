// npm install spessasynth_lib
import { WorkletSynthesizer } from "spessasynth_lib"
// Vite and similar tools turn this into the address of the file
import processorUrl from "spessasynth_lib/dist/spessasynth_processor.min.js?url"

const url =
  "https://cdn.jsdelivr.net/npm/@sf1/soundfonts@1.2.0/instruments/acoustic-piano.sf3"

document.querySelector("button").onclick = async () => {
  const context = new AudioContext()
  await context.audioWorklet.addModule(processorUrl)

  const synth = new WorkletSynthesizer(context)
  synth.connect(context.destination)
  const file = await (await fetch(url)).arrayBuffer()
  await synth.soundBankManager.addSoundBank(file, "acoustic-piano")
  await synth.isReady

  synth.programChange(0, 0)
  synth.noteOn(0, 60, 100)
}
