---

title: Protocol
description: How a song names its SoundFont instruments, and how programs read, write and look up those names.
---

A reference is one line of text that tells a program which instrument a song was made with. This page is an overview. The full specification is in English: [reference.md](https://github.com/sf1-registry/soundfonts/blob/main/docs/reference.md).

## The reference

```
sf1:a320u/acoustic-piano@sha256:3d1418e4…0b93
sf1:@sha256:3d1418e4…0b93?title=Harp&font=Minecraft%20Pack
```

The first form names an instrument in a registry. The second one is for a file from your own collection. The examples shorten the hash, but a real reference always has all 64 digits.

| Part     | Required                   | Meaning                                                                                   |
| -------- | -------------------------- | ----------------------------------------------------------------------------------------- |
| `sha256` | Yes                        | The hash of the SoundFont file with this one instrument, in lower-case hexadecimal digits |
| Path     | No                         | What a registry calls it: SoundFont, slash, instrument                                    |
| `title`  | Without a path             | The name of the instrument, in any language                                               |
| `font`   | Recommended without a path | The name of the SoundFont or pack, as people would ask for it                             |
| `from`   | No                         | The name of the registry that the path is from, if it is not sf1                          |

The hash and the names have different jobs. The hash tells a program whether it has the same file. The names let people find the sound when that file is gone.

Read references strictly: refuse what does not match the grammar, repair nothing, and ignore parameters that you do not know.

## In MIDI files

Write the reference as a text event (`FF 01`), followed by a space and the MIDI channel from 1 to 16:

```
sf1:a320u/acoustic-piano@sha256:3d1418e4…0b93 channel=1
```

- The event acts like a program change: the channel plays this instrument from there on.
- Put it at the start of the track.
- Always write normal bank and program changes with a similar General MIDI sound too, for programs that do not know sf1.

## Finding the file

1. Look for the hash in the local collection.
2. Look for it in the registries that the user has chosen, in their order.
3. If nobody has it, play the General MIDI sound and help the user to find a substitute.

Compute the SHA-256 of every file you find. If it differs, the file is not the one that the song means.

## When a sound is missing

This is normal, and a slightly different sound is much better than none.

- Say the names, not only the hash: "Harp from Minecraft Pack is missing".
- Offer similar sounds, and let the user listen and choose.
- Remember the choice for this hash, so that it works in every song.
- Keep the reference in the song. The next person may have the original.

## Safety

Songs come from strangers, so a song must not be able to choose a server or pass off another sound as the original.

- A reference never contains an address, and only the user adds a registry.
- Always show a substitute as one.
- Show names from a song as plain text. They are claims, not proof of origin.
- A matching hash does not make a file harmless. Read SoundFonts with limits of size and memory.

## Implementing it

- [reference.ts](https://github.com/sf1-registry/soundfonts/blob/main/src/reference.ts) is an implementation in TypeScript without dependencies.
- [reference-vectors.json](https://github.com/sf1-registry/soundfonts/blob/main/test/reference-vectors.json) has valid and invalid examples for tests in any language.
- [registries.md](https://github.com/sf1-registry/soundfonts/blob/main/docs/registries.md) describes how to look up a file, and how to run a registry.

When your app works with sf1, [add it to the list](/apps/).
