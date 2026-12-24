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

/** A few notes that show what an instrument sounds like */
export function phraseFor({
  isDrum,
  program,
}: Pick<Instrument, "isDrum" | "program">): Note[] {
  if (isDrum) {
    const [kick, snare, hat, crash] = [36, 38, 42, 49]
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

  const middleC = 60
  if (program >= firstSoundEffect) return [{ key: middleC, start: 0, end: 3 }]

  const low = lowPrograms.find((p) => p.from <= program && program <= p.to)
  const root = middleC - 12 * (low?.octaves ?? 0)
  const step = 0.3
  const end = 2.7
  // Low notes are muddy as a chord. Slow pads need the time of the others.
  return [0, 4, 7, 12].map((interval, i, { length }) => ({
    key: root + interval,
    start: i * step,
    end: low && i < length - 1 ? (i + 1) * step : end,
  }))
}
