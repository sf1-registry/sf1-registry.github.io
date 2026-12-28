---

title: Registry
description: How to use the files in the sf1 registry, and how to submit a SoundFont.
---

The sf1 registry splits SoundFonts into one file per instrument and publishes them on npm. You can download them without an account from jsDelivr and unpkg, which serve the files of npm packages.

## Finding an instrument

Search the [list of SoundFonts](/soundfonts/). The [developer pages](/developers/) have code that loads an instrument.

Each instrument has two files:

- A SoundFont with only this instrument, as SF2 or SF3.
- A JSON file with its zones, envelopes and samples, for JavaScript code that does not parse SoundFonts.

[format.md](https://github.com/sf1-registry/soundfonts/blob/main/docs/format.md) describes the fields of the JSON file.

You can also get the lists of SoundFonts and instruments as JSON. See the [Registry API](/developers/registry-api/) for the addresses and fields.

## Submitting a SoundFont

You can submit a SoundFont, including one made by someone else, if its license lets anyone redistribute modified copies. If it has sounds recorded from games, commercial libraries or hardware, you need permission from the rights holder.

1. Clone the [registry repository](https://github.com/sf1-registry/soundfonts) and install its tools.
2. Run `pnpm sf1 submit` with the SoundFont, its author and its license. For a license without a well-known name, pass a file with its full text. The command checks the file and then opens a pull request.
3. The pull request is checked automatically. If it passes, the SoundFont is published. If not, a comment tells you why.

[CONTRIBUTING.md](https://github.com/sf1-registry/soundfonts/blob/main/CONTRIBUTING.md) has the full command and the conditions.

If you may not redistribute a SoundFont, you can split it for your own use with `pnpm sf1 split`. The files stay on your computer.

## Names

Each SoundFont has a short name, such as `fluidr3`. The first person to submit under a name holds it, and that person may not be the author of the SoundFont. The page of each SoundFont shows its author and license.

If a name changes hands, songs still sound the same, because apps find files by hash. The rules for names are in [names.md](https://github.com/sf1-registry/soundfonts/blob/main/docs/names.md).

## Other registries

A registry is a web server with files in a fixed layout. Anyone can run one, and users can add it in apps that let them choose registries.

If the sf1 registry shuts down, someone else can publish the same files at another address, and apps can find them there by hash. [registries.md](https://github.com/sf1-registry/soundfonts/blob/main/docs/registries.md) explains how to run a registry.
