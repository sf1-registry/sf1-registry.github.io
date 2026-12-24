---

title: Registry API
description: How to get the list of SoundFonts, their instruments and the files from the sf1 registry.
---

The registry is a set of JSON and SoundFont files in npm packages. You get them with HTTPS GET requests and need no API key. JavaScript in a browser can load them directly.

## Addresses

Put one of these in front of a path. Both have the same files, so if one is down, use the other.

- `https://cdn.jsdelivr.net/npm/`
- `https://unpkg.com/`

| What you get              | Path                                        |
| ------------------------- | ------------------------------------------- |
| The list of SoundFonts    | `@sf1/index/index.json`                     |
| The instruments in one    | `@sf1/soundfonts@<version>/manifest.json`   |
| The file of an instrument | `@sf1/soundfonts@<version>/<file>`          |
| Search by hash            | `@sf1/index/hashes/<first two digits>.json` |

For example, the list of SoundFonts is at [https://cdn.jsdelivr.net/npm/@sf1/index/index.json](https://cdn.jsdelivr.net/npm/@sf1/index/index.json).

## List of SoundFonts

`fonts` in `index.json` has one entry per SoundFont. These are the main fields:

```json
{
  "id": "fluidr3",
  "owner": "ryohey",
  "name": "Fluid R3",
  "description": "Fluid R3 GM",
  "author": "Frank Wen",
  "license": "MIT",
  "files": [
    {
      "sourceSha256": "74594e8f4250680adf590507a306655a299935343583256f3b722c48a1bc1cb0",
      "isRecommended": true,
      "owner": "ryohey",
      "acceptedAt": "2026-12-24T00:48:22.981Z",
      "packageVersion": "1.6.0"
    }
  ]
}
```

| Field            | Content                                                                                           |
| ---------------- | ------------------------------------------------------------------------------------------------- |
| `id`             | The name in sf1: `fluidr3` in the reference `sf1:fluidr3/harp`                                    |
| `owner`          | The GitHub account that holds the name. Inside `files`, the account that submitted that file      |
| `license`        | An SPDX license identifier                                                                        |
| `files`          | The files submitted under this name, oldest first                                                 |
| `sourceSha256`   | The SHA-256 of the SoundFont before it was split                                                  |
| `isRecommended`  | `true` if the maintainers of the registry recommend the file. It is not a statement by its author |
| `edition`        | The name of the edition, if it has one                                                            |
| `acceptedAt`     | When it was published                                                                             |
| `packageVersion` | The version of `@sf1/soundfonts` that has the instruments                                         |

Each version of `@sf1/soundfonts` holds one SoundFont. The latest version does not include the others, so always use the value of `packageVersion`.

## List of instruments

Put `packageVersion` into the path of `manifest.json`. For Fluid R3 it is `@sf1/soundfonts@1.6.0/manifest.json`. `instruments` has one entry per instrument:

```json
{
  "id": "harp",
  "name": "Harp",
  "format": "sf3",
  "file": "instruments/harp.sf3",
  "metadata": "instruments/harp.json",
  "size": 219248,
  "sha256": "e2f6e2438a0e28a265e8647e9633b6e80bf7c90e94f763d89d72603de54c0f3d",
  "isDrum": false,
  "bank": 0,
  "program": 46
}
```

| Field                       | Content                                                                                  |
| --------------------------- | ---------------------------------------------------------------------------------------- |
| `id`                        | `harp` in the reference `sf1:fluidr3/harp`                                               |
| `format`                    | `sf2` or `sf3`                                                                           |
| `file`                      | The path of the SoundFont, below `@sf1/soundfonts@1.6.0/`                                |
| `metadata`                  | The path of a JSON file with its zones and samples                                       |
| `size`                      | The size of the SoundFont in bytes                                                       |
| `sha256`                    | The hash of the SoundFont, as written in references                                      |
| `isDrum`, `bank`, `program` | Its place in the original SoundFont. In the split file, every instrument is at program 0 |

[format.md](https://github.com/sf1-registry/soundfonts/blob/main/docs/format.md) describes all fields, and the JSON file in `metadata`.

## Search by hash

Use this to find the file for a reference in a MIDI file. Get the JSON file named after the first two digits of the hash, and look up all 64 digits in it. For `e2f6e24…` it is `@sf1/index/hashes/e2.json`.

```json
{
  "e2f6e2438a0e28a265e8647e9633b6e80bf7c90e94f763d89d72603de54c0f3d": {
    "name": "Harp",
    "font": "fluidr3",
    "owner": "ryohey",
    "file": "@sf1/soundfonts@1.6.0/instruments/harp.sf3"
  }
}
```

Put one of the addresses above in front of `file` to download it. An instrument that was removed from the registry has no `file`. It has `substitutes` instead, with the hashes of similar instruments.

There is code for this in [Find a file by hash](/developers/lookup/).

## Updates and caching

A path without a version means the latest one, but a CDN can return an older copy for a while. If you want to show SoundFonts as soon as they are added, ask for the latest version first:

```
https://data.jsdelivr.com/v1/packages/npm/@sf1/index/resolved
```

Then use the `version` from the response, as in `@sf1/index@1.14.1/index.json`.

Files with a version in the path never change, so you can cache them forever.

## Example

This finds the harp of Fluid R3 in the list and downloads it.
