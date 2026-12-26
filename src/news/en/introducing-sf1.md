---

title: "sf1: a protocol for embedding SoundFont references in MIDI"
description: What building signal taught me about sharing MIDI, and why I made sf1.
date: 2026-12-26
author: ryohey
---

Today I'm announcing sf1, a protocol for splitting SoundFonts into individual instruments and referencing them from MIDI files, along with a registry that distributes those instruments. With it, a MIDI file can carry its author's choice of sounds.

## Why I built signal

I started [signal](https://signalmidi.app/) in 2016 because I couldn't find a lightweight, easy-to-use piano roll MIDI editor that worked on both Windows and Mac. Windows had [dropped the MIDI Mapper](https://coolsoft.altervista.org/en/blog/2013/03/what-happened-midi-mapper-windows-8), and playing MIDI through a synth of your choice meant installing something like VirtualMIDISynth or BASSMIDI Driver. The stock synth also differed between operating systems, so there was no common environment in which a MIDI file would sound the same.

signal runs in the browser and has its own SoundFont synth. Ten years on, its users compose across platforms with whatever sounds they want, and most of the problems I set out to fix are behind us.

## Sharing songs and SoundFonts

Meanwhile, the community on signal's Discord had started sharing SoundFonts as well as songs, as separate things. MIDI records bank and program numbers, with no standard way to say which SoundFont they refer to. There was still no way to share a MIDI file that would sound the same for the person receiving it.

What makes MIDI wonderful is that anyone can look inside a song and play around with it, changing the instruments or the speed, without knowing anything about music. My own life in music began that way: speeding up and slowing down game music in XG Player, then placing notes in Cherry, a MIDI sequencer, by copying what I saw others do. After that came an electric guitar, friends, a number of CD releases, and music for games. Open source opens up to people through tinkering in the same way.

There is a wide gap, though, between people who have started playing with MIDI and producers who work with a DAW and real instruments. The first wall is the belief that MIDI sounds cheap and isn't the real thing. People who discover SoundFonts learn to use things like high-quality piano sounds, and they get over that wall. But that experience is rarely shared.

I came to think that swapping SoundFonts stays a bit of fun, or a step along the way, because there is no de facto standard for managing SoundFonts together with MIDI and combining several of them in one song. It doesn't help that a typical SoundFont bundles many instruments into one enormous binary (148 MB for Fluid R3), which is unwieldy to keep with a song. So I split SoundFonts by instrument and made them something a MIDI file can reference.

## What sf1 consists of

sf1 is a proposal for a new ecosystem around these problems. It has three parts:

- a format that splits SoundFonts by instrument, gives each instrument a stable identifier, and embeds references in MIDI
- a method for resolving those references and fetching the files from a CDN
- a community-run SoundFont registry

The identifier is the SHA-256 of the split file. A reference to the harp in Fluid R3 looks like this, with the hash truncated:

```
sf1:fluidr3/harp@sha256:e2f6e24… channel=1
```

The [protocol page](/protocol/) covers the format and how references are resolved.

The registry was inspired by [MIDI.js](https://github.com/mudcube/MIDI.js) and is published through npm. It currently holds about 1,500 instruments from [more than 60 SoundFonts](/soundfonts/). Any npm CDN, such as jsDelivr or unpkg, can serve them straight to JavaScript in the browser. See the [developer reference](/developers/) for usage in JavaScript and other languages.

## Compatibility with existing software

Each instrument in the registry is a fully valid SoundFont in its own right, in SF2 or SF3 format, and works in existing MIDI players and VST plugins that support the format.

References are embedded as MIDI text events, alongside the usual bank select and program change messages, so playback in software without sf1 support is unaffected. Because they are plain text, future players will be able to read them too.

## No single point of distribution

The protocol isn't tied to any one distributor. References contain no URLs, and anyone can [run their own registry](https://github.com/sf1-registry/soundfonts/blob/main/docs/registries.md). If this site shuts down, references in existing songs will still resolve through any registry that carries the same files.

## Try it

Open [signal](https://signalmidi.app/edit), press the instrument button, and dive into a vast collection of sounds.

[SoundFont submissions](/registry/) and [implementations](https://github.com/sf1-registry/soundfonts/blob/main/docs/reference.md) in other MIDI software are welcome. For questions and feedback, join us on [signal's Discord](https://discord.gg/XQxzNdDJse).
