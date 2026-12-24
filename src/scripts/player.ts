import { WorkletSynthesizer } from "spessasynth_lib"
import processorUrl from "spessasynth_lib/dist/spessasynth_processor.min.js?url"
import { phraseFor } from "./phrase"
import type { Instrument } from "./registry"

interface PlayOptions {
  signal: AbortSignal
  onStart: () => void
}

export async function createPlayer(context: AudioContext): Promise<Player> {
  await context.audioWorklet.addModule(processorUrl)
  return new Player(context)
}

export class Player {
  private readonly volume: GainNode
  private readonly synth: WorkletSynthesizer
  /** There is one synthesizer, so the next one waits until this one has let go of it */
  private previous: Promise<unknown> = Promise.resolve()

  constructor(private readonly context: AudioContext) {
    this.volume = new GainNode(context)
    this.volume.connect(context.destination)
    this.synth = new WorkletSynthesizer(context)
    this.synth.connect(this.volume)
  }

  /** Plays a short phrase. The file cannot be used after this. */
  play(
    instrument: Instrument,
    file: ArrayBuffer,
    options: PlayOptions,
  ): Promise<void> {
    const playing = this.run(instrument, file, options, this.previous)
    this.previous = playing.catch(() => {})
    return playing
  }

  private async run(
    instrument: Instrument,
    file: ArrayBuffer,
    { signal, onStart }: PlayOptions,
    turn: Promise<unknown>,
  ) {
    await turn
    signal.throwIfAborted()
    try {
      await this.context.resume()
      // The same name replaces the instrument before
      await this.synth.soundBankManager.addSoundBank(file, "instrument")
      await this.synth.isReady
      signal.throwIfAborted()
      this.volume.gain.setValueAtTime(1, this.context.currentTime)
      onStart()
      await playPhrase(this.synth, instrument, signal)
    } finally {
      await this.stop()
    }
  }

  /** Fades out first, because a sudden end clicks. Echoes stay silent until the next one. */
  private async stop() {
    const seconds = 0.03
    const { gain } = this.volume
    gain.setValueAtTime(1, this.context.currentTime)
    gain.linearRampToValueAtTime(0, this.context.currentTime + seconds)
    await wait(seconds * 2)
    this.synth.stopAll(true)
  }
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
