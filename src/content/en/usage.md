---

title: Using sf1 in your software
description: Examples and recommended libraries to load sf1 instruments in JavaScript, Python, Rust, C and C++.
---

An sf1 file is an ordinary SoundFont with one instrument at bank 0, program 0, so any synthesizer that reads its format can play it. There is nothing to install for sf1 itself.

**Choose a library that reads SF3.** Every instrument is published in the smaller of two formats: SF2, or SF3 with Ogg Vorbis samples. In A320U, 166 of the 325 instruments are SF3. All libraries in the examples read both.

The examples play middle C on the piano of A320U. We ran each one with an instrument from A320U.
