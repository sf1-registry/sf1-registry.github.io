import type { Instrument } from "./registry"

/** The 16 groups of General MIDI in their order, 8 programs each, and two more */
export const categoryIds = [
  "piano",
  "chromaticPercussion",
  "organ",
  "guitar",
  "bass",
  "strings",
  "ensemble",
  "brass",
  "reed",
  "pipe",
  "synthLead",
  "synthPad",
  "synthEffects",
  "ethnic",
  "percussive",
  "soundEffects",
  "drums",
  "mt32",
] as const
export type CategoryId = (typeof categoryIds)[number]

const programsPerGroup = 8
/** General MIDI 2 has its drum kits here */
export const drumBank = 120
/** Roland GS has the sounds of the MT-32 here, in an order of their own */
const mt32Bank = 127
/** Of 128. Some General MIDI SoundFonts lack a few. */
const enoughPrograms = 100

const melodicIn = (bank: number, instruments: readonly Instrument[]) =>
  new Set(
    instruments
      .filter((i) => i.bank === bank && !i.isDrum)
      .map((i) => i.program),
  ).size

/**
 * Groups the instruments of a General MIDI SoundFont, variations next to each
 * other. Null for other SoundFonts, whose program numbers say nothing about the
 * sound.
 */
export function categorize<T extends Instrument>(
  instruments: readonly T[],
): Map<CategoryId, T[]> | null {
  if (melodicIn(0, instruments) < enoughPrograms) return null
  // Yamaha XG has drum kits in the same bank, but only a few
  const hasMt32 = melodicIn(mt32Bank, instruments) >= enoughPrograms

  const categoryOf = ({ bank, program, isDrum }: Instrument): CategoryId => {
    if (isDrum || bank === drumBank) return "drums"
    if (bank === mt32Bank) return hasMt32 ? "mt32" : "drums"
    return categoryIds[Math.floor(program / programsPerGroup)] as CategoryId
  }
  const sorted = [...instruments].sort(
    (a, b) => a.program - b.program || a.bank - b.bank,
  )
  const groups = Map.groupBy(sorted, categoryOf)
  return new Map(
    categoryIds.flatMap((id) => {
      const group = groups.get(id)
      return group ? [[id, group] as const] : []
    }),
  )
}
