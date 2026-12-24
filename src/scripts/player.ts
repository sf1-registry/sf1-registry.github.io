import { WorkletSynthesizer } from "spessasynth_lib"
import processorUrl from "spessasynth_lib/dist/spessasynth_processor.min.js?url"
import { phraseFor } from "./phrase"
import type { Instrument } from "./registry"

interface PlayOptions {
  signal: AbortSignal
  /** From 0 to 1, while the file loads */
  onProgress: (progress: number) => void
  onStart: () => void
}

export class Player {
  private readonly volume: GainNode
  private synth: Promise<WorkletSynthesizer> | undefined
  private latest: AbortSignal | undefined
  /** There is one synthesizer, so the next one waits until this one has let go of it */
  private previous: Promise<unknown> = Promise.resolve()

  constructor(private readonly context: AudioContext) {
    this.volume = new GainNode(context)
    this.volume.connect(context.destination)
  }

  /** Loads the first of the addresses that works, and plays a short phrase. */
  play(
    instrument: Instrument,
    urls: readonly string[],
    options: PlayOptions,
  ): Promise<void> {
    this.latest = options.signal
    const playing = this.run(instrument, urls, options, this.previous)
    this.previous = playing.catch(() => {})
    return playing
  }

  private async run(
    instrument: Instrument,
    urls: readonly string[],
    { signal, onProgress, onStart }: PlayOptions,
    turn: Promise<unknown>,
  ) {
    const [synth, file] = await Promise.all([
      this.loadSynth(),
      download(urls, instrument.size, signal, onProgress),
      turn,
    ])
    signal.throwIfAborted()
    try {
      await this.context.resume()
      // The same name replaces the instrument before
      await synth.soundBankManager.addSoundBank(file, "instrument")
      await synth.isReady
      signal.throwIfAborted()
      this.volume.gain.setValueAtTime(1, this.context.currentTime)
      onStart()
      await playPhrase(synth, instrument, signal)
    } finally {
      await this.stop(synth)
      // Without this, the synthesizer uses the processor all the time
      if (this.latest === signal) await this.context.suspend()
    }
  }

  private loadSynth() {
    this.synth ??= this.createSynth().catch((error) => {
      this.synth = undefined
      throw error
    })
    return this.synth
  }

  private async createSynth() {
    await this.context.audioWorklet.addModule(processorUrl)
    const synth = new WorkletSynthesizer(this.context)
    synth.connect(this.volume)
    return synth
  }

  /** Fades out first, because a sudden end clicks. Echoes stay silent until the next one. */
  private async stop(synth: WorkletSynthesizer) {
    const seconds = 0.03
    const { gain } = this.volume
    gain.setValueAtTime(1, this.context.currentTime)
    gain.linearRampToValueAtTime(0, this.context.currentTime + seconds)
    await wait(seconds * 2)
    synth.stopAll(true)
  }
}

async function download(
  urls: readonly string[],
  size: number,
  signal: AbortSignal,
  onProgress: (progress: number) => void,
): Promise<ArrayBuffer> {
  let error: unknown
  for (const url of urls) {
    try {
      const response = await fetch(url, { signal })
      if (!response.ok || !response.body) {
        throw new Error(`${response.status}: ${url}`)
      }
      let loaded = 0
      const counter = new TransformStream<Uint8Array, Uint8Array>({
        transform(chunk, controller) {
          loaded += chunk.length
          // Content-Length can be the compressed size, so this uses the known one
          onProgress(Math.min(loaded / size, 1))
          controller.enqueue(chunk)
        },
      })
      const body = response.body.pipeThrough(counter)
      return await new Response(body).arrayBuffer()
    } catch (e) {
      signal.throwIfAborted()
      error = e
    }
  }
  throw error
}

async function playPhrase(
  synth: WorkletSynthesizer,
  instrument: Instrument,
  signal: AbortSignal,
) {
  const channel = instrument.isDrum ? 9 : 0
  synth.programChange(channel, 0)
  const events = phraseFor(instrument)
    .flatMap(({ key, start, end }) => [
      { key, time: start, isOn: true },
      { key, time: end, isOn: false },
    ])
    .sort((a, b) => a.time - b.time)

  let now = 0
  for (const { key, time, isOn } of events) {
    await wait(time - now, signal)
    now = time
    if (isOn) synth.noteOn(channel, key, 100)
    else synth.noteOff(channel, key)
  }

  const maxTail = 4
  for (let tail = 0; tail < maxTail; tail += 0.2) {
    await wait(0.2, signal)
    if (synth.voiceCount === 0) break
  }
}

function wait(seconds: number, signal?: AbortSignal): Promise<void> {
  return new Promise((resolve, reject) => {
    signal?.throwIfAborted()
    const abort = () => {
      clearTimeout(timer)
      reject(signal?.reason)
    }
    const timer = setTimeout(() => {
      signal?.removeEventListener("abort", abort)
      resolve()
    }, seconds * 1000)
    signal?.addEventListener("abort", abort, { once: true })
  })
}
