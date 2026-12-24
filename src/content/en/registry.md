---

title: Registry
description: The public sf1 registry of SoundFont instruments, how to use its files, and how to submit a SoundFont.
---

The sf1 registry splits SoundFonts into one small file per instrument and publishes them on npm. CDNs that mirror npm, such as jsDelivr and unpkg, deliver the files. It is the default registry, but not the only possible one.

## Using an instrument in JavaScript

```js
import { instruments } from "https://cdn.jsdelivr.net/npm/@sf1/soundfonts@1.12.0/index.js"

const { url, metadataUrl } = instruments["acoustic-piano"]
const metadata = await (await fetch(metadataUrl)).json()
const soundFont = await (await fetch(url)).arrayBuffer()
```

Every version of `@sf1/soundfonts` contains one SoundFont, so the version number selects the SoundFont. Each instrument has two files:

- A complete SoundFont with only this instrument, as SF2 or SF3, for any synthesizer.
- A JSON file with its zones, envelopes and samples, so that JavaScript needs no SoundFont parser.

[format.md](https://github.com/sf1-registry/soundfonts/blob/main/docs/format.md) describes every field.

## Submitting a SoundFont

You can submit a SoundFont if its license allows everybody to redistribute modified copies. Sounds from games, commercial libraries or hardware need the permission of their owner.

1. Get the [registry repository](https://github.com/sf1-registry/soundfonts) and install its tools.
2. Run `pnpm sf1 submit` with the SoundFont, its author and its license. It checks the file on your computer and opens a pull request.
3. A program checks the pull request and publishes the SoundFont, or explains in a comment what is wrong.

[CONTRIBUTING.md](https://github.com/sf1-registry/soundfonts/blob/main/CONTRIBUTING.md) has the full command and all the conditions.

For a SoundFont that you may not publish, use `pnpm sf1 split`. It makes the same kind of files on your computer and sends nothing anywhere.

## Names

A SoundFont has one short name, such as `a320u`, and whoever is first gets it. A name does not say that the file is the original. Maintainers mark files that are what their name says as official.

A song finds its file by the hash, so a name can change hands without changing how any song sounds. [names.md](https://github.com/sf1-registry/soundfonts/blob/main/docs/names.md) has the rules.

## Other registries

A registry is a directory of static files that anybody can publish. Apps have a list of registries that you can change, and they check the hash of every file, so a mirror needs no more trust than the original.

If sf1 ends one day, somebody else can publish the same files at another address, and old songs still find them. [registries.md](https://github.com/sf1-registry/soundfonts/blob/main/docs/registries.md) describes how to run one.
