---

title: Protocol
description: How to record SoundFont instruments in a MIDI file, and how an app finds the files.
---

An sf1 reference is one line of text that says which instrument a song uses. This page covers the main points. The full specification is [reference.md](https://github.com/sf1-registry/soundfonts/blob/main/docs/reference.md).

## The reference

```
sf1:fluidr3/harp@sha256:e2f6e243…0f3d
sf1:@sha256:e2f6e243…0f3d?title=Harp&font=FluidR3_GM
```

Both lines mean the harp of Fluid R3. The first is for an instrument in a registry. The second is for a SoundFont that you split on your own computer. The hash is shortened here. A real reference has all 64 digits.

| Part     | Required                   | Content                                                                 |
| -------- | -------------------------- | ----------------------------------------------------------------------- |
| `sha256` | Yes                        | The hash of the instrument's file, in lower-case hexadecimal            |
| Path     | No                         | Its name in the registry, written as `soundfont/instrument`             |
| `title`  | Without a path             | The name of the instrument, in any language                             |
| `font`   | Recommended without a path | The name of the SoundFont, as other people would recognize it           |
| `from`   | No                         | The name of the registry, if the path is from a registry other than sf1 |

Apps use the hash to check that they have the same file. If no copy of that file is left, people can search by name.

If a reference does not match the grammar, reject it and do not try to repair it. Ignore parameters you do not know.

## In MIDI files

Write the reference as a text event (`FF 01`). Add a space and the MIDI channel, from 1 to 16:

```
sf1:fluidr3/harp@sha256:e2f6e243…0f3d channel=1
```

- Put the event at the start of the track.
- Like a program change, it switches the instrument of the channel from that point on.
- Always write bank and program changes too, for apps that do not support sf1. Pick a similar General MIDI sound.

## Finding the file

1. Look for the hash among the files on the user's computer.
2. If it is not there, try the user's registries from top to bottom.
3. If no registry has it, play a General MIDI sound and let the user choose a substitute.

Compute the SHA-256 of the file you found and compare it with the reference. If they differ, do not use the file.

## When an instrument is missing

With old songs, or songs from other people, you will sometimes not find the file. Play the song anyway, even if it sounds a little different.

- Show the names in the message, for example "Harp from FluidR3_GM is missing".
- Suggest similar instruments, and let the user listen before choosing.
- Remember the choice for that hash and use it in other songs too.
- Keep the original reference in the song. The next person to open it may have the file.

## Safety

Users will open MIDI files from strangers, so follow these rules.

- A reference cannot contain a URL. Only the user can add a registry.
- When a substitute is playing, say so.
- Show names from a reference as plain text. Anyone can write any name, so a name does not prove where a file came from.
- A file with the right hash can still be harmful. Limit the size and memory you use to read it.

## Resources for implementers

- [reference.ts](https://github.com/sf1-registry/soundfonts/blob/main/src/reference.ts): TypeScript code that reads and writes references, with no dependencies.
- [reference-vectors.json](https://github.com/sf1-registry/soundfonts/blob/main/test/reference-vectors.json): valid and invalid references, for tests in any language.
- [registries.md](https://github.com/sf1-registry/soundfonts/blob/main/docs/registries.md): how to look up a file, and how to run a registry.

When your app supports sf1, [add it to the list](/apps/).
