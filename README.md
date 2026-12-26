# sf1 website

[soundfont.one](https://soundfont.one/), the website of
[sf1](https://github.com/sf1-registry/soundfonts), in English, Japanese and
Simplified Chinese: the protocol, the registry, and the apps that support it.

## Adding an app

Add a file `apps/<your-app>.json` in a pull request:

```json
{
  "name": "My Sequencer",
  "url": "https://example.com",
  "source": "https://github.com/me/my-sequencer",
  "platforms": ["web", "macos"],
  "features": ["read", "write"],
  "description": {
    "en": "A MIDI sequencer that runs in the browser.",
    "ja": "ブラウザで動くMIDIシーケンサーです。",
    "zh": "在浏览器中运行的 MIDI 音序器。"
  }
}
```

`source`, `ja` and `zh` are optional. The fields and conditions are in
[src/content/en/apps.md](src/content/en/apps.md), and `src/content.config.ts` checks them.

## Changing a text

- Pages: `src/content/<language>/*.md`
- News: `src/news/<language>/*.md`. A post has the same file name in every language.
- Home page, navigation and labels: `src/i18n/<language>.ts`

Change all three languages, or say in the pull request which ones need a translation. The
specification itself is in the
[registry repository](https://github.com/sf1-registry/soundfonts/tree/main/docs). If this
website differs from it, the specification is right.

The list of SoundFonts is not in this repository. The browser loads it from `@sf1/index`, and the
numbers behind "popular" from the jsDelivr API.

The play buttons use [spessasynth_lib](https://github.com/spessasus/spessasynth_lib) (Apache-2.0). It
only loads after the first click, because it is large.

The code on the pages for developers is in `src/examples`. Run an example before you change it.

## Development

```sh
pnpm install
pnpm dev
```

`pnpm lint`, `pnpm typecheck` and `pnpm build` have to pass. Every push to `main` is published
on GitHub Pages.

## License

MIT
