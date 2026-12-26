---

title: "Introducing sf1: MIDI files that name their SoundFonts"
description: Why I made sf1, a way to share a MIDI file so that other people hear it with the same instruments.
date: 2026-12-26
author: ryohey
---

Today I'm releasing sf1. It lets a MIDI file record which SoundFont instruments it was made with, so that whoever opens the file can get the same instruments and hear the same song.

## It started with a MIDI editor

In 2016 I started writing [signal](https://signalmidi.app/), a MIDI editor that runs in the browser. I wanted a light, easy piano roll that worked on both Windows and Mac, and I couldn't find one.

Playback was a problem too. Windows and macOS each come with their own synthesizer, so the same MIDI file sounded different on each. Then Windows 8 [removed the MIDI Mapper](https://coolsoft.altervista.org/en/blog/2013/03/what-happened-midi-mapper-windows-8), which used to send MIDI to the synthesizer you had chosen. If you wanted better sound than the built-in one, you installed something like VirtualMIDISynth or BASSMIDI Driver and went looking for a SoundFont, a file of sampled instruments, to load into it.

signal has its own SoundFont synthesizer, so a song sounds the same on every OS, and you can load a SoundFont of your own. Ten years later, people use it to write music with the sounds they like, on whatever computer they have. Most of the problems I started with are solved.

## Sharing a song was still broken

They are solved as long as you only play your own songs. On signal's Discord server, people share SoundFonts as well as songs, and I noticed that the two travel separately. A MIDI file can say "program 46", which is usually a harp, but it can't say whose harp. If you don't have the SoundFont the author used, you hear something else.

That bothers me because of what I love about MIDI. You can open a MIDI file and see every note in it, even if you know nothing about music theory. You can find out how someone wrote a bass line you like, copy it, change it, and end up with something of your own. Art starts with imitation, and MIDI is very good for imitating. But if the file plays with the wrong instruments, you aren't studying the song its author made.

SoundFonts themselves make this harder. A typical one packs a whole set of instruments into a single huge file. Fluid R3 is 148 MB, even if your song only needs its harp. And there is no common way to say that a song takes its piano from one SoundFont and its drums from another.

## What sf1 does

sf1 splits SoundFonts into one file per instrument, and puts references to those files in the MIDI file. It has three parts.

**A format for references.** Each instrument file is identified by its SHA-256 hash, which never changes. The MIDI file gets one line of text for each instrument. This is the harp of Fluid R3, with the hash shortened:

```
sf1:fluidr3/harp@sha256:e2f6e24… channel=1
```

**A way to find the files.** An app looks up the hash in a registry, downloads the file from a CDN, and checks that it is the right one. The [protocol page](/protocol/) explains both of these parts.

**A community registry.** It already has [more than 60 SoundFonts](/soundfonts/), split into about 1,500 instruments, and anyone can [submit another](/registry/) if its license allows that. The idea comes from [MIDI.js](https://github.com/mudcube/MIDI.js), which loads its instruments one file at a time. The registry is published on npm, so CDNs that mirror npm, such as jsDelivr and unpkg, serve every instrument, and JavaScript in a browser can load them directly. The [developer pages](/developers/) have code for JavaScript, Python, Rust and C.

## It works with the software you have

Every file in the registry is a complete SoundFont. You can download a single instrument and use it in a MIDI player or a VST plugin that loads SoundFonts. Most of the files are SF3, the compressed variant, so check that your software reads it.

The reference is an ordinary MIDI text event, so the file is still a normal MIDI file. Software that doesn't know sf1 skips the text and plays the song with the usual program numbers. And because it is plain text with a name in it, a person or a player written many years from now can still read what the song was supposed to sound like.

## It doesn't depend on this website

A reference contains no web address, and the `sf1:` at the start doesn't mean this registry. [Anyone can run a registry](https://github.com/sf1-registry/soundfonts/blob/main/docs/registries.md), and apps can let you choose which ones to use. If this site shuts down, someone else can publish the same files somewhere else, and old songs will find them by their hashes.

## Try it

Open [signal](https://signalmidi.app/edit), press the instrument button on a track, and start listening. There is a lot in there. When you save the song, the references go with it, so you can send someone the MIDI file and nothing else.

If you make music software, I'd love to see it support sf1. The [specification](https://github.com/sf1-registry/soundfonts/blob/main/docs/reference.md) and all of the code are on GitHub. You can also find me on [signal's Discord server](https://discord.gg/XQxzNdDJse).
