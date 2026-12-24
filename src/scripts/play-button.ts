import type { Messages } from "../i18n"
import { element, icon, progressRing } from "./dom"
import { download } from "./download"
import type { Player } from "./player"
import type { Instrument } from "./registry"

type Texts = Pick<
  Messages["soundfonts"],
  "play" | "stop" | "cancel" | "playFailed"
>
type State = "idle" | "loading" | "playing"

/** Only one instrument loads or plays at a time */
let active: { button: HTMLButtonElement; controller: AbortController } | null =
  null

let context: AudioContext | undefined
let player: Promise<Player> | undefined

/** The synthesizer is large, so it only loads with the first instrument. */
function loadPlayer(context: AudioContext) {
  player ??= import("./player")
    .then(({ createPlayer }) => createPlayer(context))
    .catch((error) => {
      player = undefined
      throw error
    })
  return player
}

export function stopPlaying() {
  active?.controller.abort()
}

/** Stops an instrument that is hidden now, because its button is hidden too. */
export function stopIfHidden() {
  if (!active) return
  const { button } = active
  if (!button.isConnected || button.closest("details:not([open])")) {
    stopPlaying()
  }
}

/** Loads and plays the instrument. While it does, the same button stops it. */
export function playButton(
  instrument: Instrument,
  urls: readonly string[],
  texts: Texts,
): HTMLButtonElement {
  const ring = progressRing()
  const button = element("button", { type: "button", className: "play" })
  const show = (state: State, title: string) => {
    button.dataset["state"] = state
    button.title = title
    button.ariaLabel = `${title}: ${instrument.name}`
    button.replaceChildren(ring.svg, icon(state === "idle" ? "play" : "stop"))
  }
  show("idle", texts.play)

  button.onclick = async () => {
    const isStop = active?.button === button
    stopPlaying()
    if (isStop) return

    // Browsers only turn the sound on during a click, so this cannot wait
    context ??= new AudioContext()
    context.resume().catch(console.error)

    const controller = new AbortController()
    const { signal } = controller
    active = { button, controller }
    ring.set(0)
    button.classList.remove("failed")
    show("loading", texts.cancel)
    // Shows the change at once, although the player ends a moment later
    signal.addEventListener("abort", () => {
      active = null
      show("idle", texts.play)
    })
    try {
      // At the same time, because the player also takes a while the first time
      const [player, file] = await Promise.all([
        loadPlayer(context),
        download(urls, instrument.size, signal, ring.set),
      ])
      signal.throwIfAborted()
      await player.play(instrument, file, {
        signal,
        onStart: () => show("playing", texts.stop),
      })
      show("idle", texts.play)
    } catch (error) {
      if (!signal.aborted) {
        console.error(error)
        show("idle", texts.playFailed)
        button.classList.add("failed")
      }
    }
    if (!signal.aborted) active = null
    // Without this, the synthesizer uses the processor all the time
    if (!active) context.suspend().catch(console.error)
  }
  return button
}
