import type { Messages } from "../i18n"
import { element, icon, progressRing } from "./dom"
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
  player ??= import("./player").then(
    ({ Player }) => new Player(context),
    (error) => {
      player = undefined
      throw error
    },
  )
  return player
}

export function stopPlaying() {
  active?.controller.abort()
}

/** Stops an instrument that a search has hidden, because its button is gone too. */
export function stopIfHidden() {
  if (active && !active.button.isConnected) stopPlaying()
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
      const player = await loadPlayer(context)
      signal.throwIfAborted()
      await player.play(instrument, urls, {
        signal,
        onProgress: ring.set,
        onStart: () => show("playing", texts.stop),
      })
      show("idle", texts.play)
    } catch (error) {
      if (signal.aborted) return
      console.error(error)
      show("idle", texts.playFailed)
      button.classList.add("failed")
    }
    active = null
  }
  return button
}
