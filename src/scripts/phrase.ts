import { drumBank } from "./categories"
import type { Instrument } from "./registry"

interface Note {
  key: number
  /** In seconds */
  start: number
  end: number
}

/** General MIDI programs that play low, and how many octaves below middle C */
const lowPrograms: { from: number; to: number; octaves: number }[] = [
  { from: 32, to: 39, octaves: 2 }, // Basses
  { from: 42, to: 43, octaves: 2 }, // Cello and contrabass
  { from: 47, to: 47, octaves: 2 }, // Timpani
  { from: 57, to: 58, octaves: 1 }, // Trombone and tuba
]
const firstSoundEffect = 120

const middleC = 60

/** The samples that each key plays. Keys without a sound are missing. */
export type KeySamples = ReadonlyMap<number, ReadonlySet<unknown>>

/**
 * A few notes that show what an instrument sounds like. Uses only keys that have
 * a sound, because many instruments do not cover all of them.
 */
export function phraseFor(
  instrument: Pick<Instrument, "isDrum" | "bank" | "program">,
  samples: KeySamples,
): Note[] {
  const { isDrum, bank, program } = instrument
  const hasSound = (note: Note) => samples.has(note.key)

  const melody = melodyFor(program, hasSound)
  // Kits often come as ordinary instruments, when a SoundFont has nothing else
  const isKit =
    isDrum || bank === drumBank || (!melody && hasSamplePerKey(samples))
  if (!isKit && melody) return melody

  const [kick, snare, hat] = generalMidiDrums
  if (isKit && [kick, snare, hat].every((key) => samples.has(key))) {
    return drumBeat().filter(hasSound)
  }
  return tour([...samples.keys()])
}

/** Kick, snare, closed hi-hat, crash cymbal */
const generalMidiDrums = [36, 38, 42, 49] as const

function drumBeat(): Note[] {
  const [kick, snare, hat, crash] = generalMidiDrums
  const beat = 0.25
  return [
    [kick, hat],
    [hat],
    [snare, hat],
    [hat],
    [kick, hat],
    [kick, hat],
    [snare, hat],
    [hat],
    [kick, crash],
  ].flatMap((keys, i) =>
    keys.map((key) => ({ key, start: i * beat, end: (i + 0.9) * beat })),
  )
}

/** Null if the instrument lacks a key for it */
function melodyFor(
  program: number,
  hasSound: (note: Note) => boolean,
): Note[] | null {
  const low = lowPrograms.find((p) => p.from <= program && program <= p.to)
  const root = middleC - 12 * (low?.octaves ?? 0)
  const step = 0.3
  const end = 2.7
  const notes =
    program >= firstSoundEffect
      ? [{ key: middleC, start: 0, end: 3 }]
      : // Low notes are muddy as a chord. Slow pads need the time of the others.
        [0, 4, 7, 12].map((interval, i, { length }) => ({
          key: root + interval,
          start: i * step,
          end: low && i < length - 1 ? (i + 1) * step : end,
        }))
  return notes.every(hasSound) ? notes : null
}

/** Melodic instruments use a sample for several keys next to each other. */
function hasSamplePerKey(samples: KeySamples): boolean {
  const keys = [...samples.keys()]
  const own = keys.filter((key) => {
    const next = samples.get(key + 1)
    return ![...(samples.get(key) ?? [])].some((sample) => next?.has(sample))
  })
  return own.length > keys.length / 2
}

/** Some of the keys from low to high, one after another */
function tour(keys: readonly number[]): Note[] {
  const count = Math.min(keys.length, 8)
  const step = 0.35
  return Array.from({ length: count }, (_, i) => ({
    key: keys[Math.floor((i * keys.length) / count)] as number,
    start: i * step,
    end: (i + 1) * step,
  }))
}
