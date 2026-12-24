---

title: Apps that support sf1
description: Music apps and libraries that support sf1, and how to add yours.
---

## Add your app

You add an app with a pull request. You can do all of it in the browser with a GitHub account.

1. Press the button below to open an example file in the GitHub editor.
2. Name the file after your app, such as `my-sequencer.json`, and fill in the fields.
3. Commit the change and open a pull request. An automatic check finds mistakes in the fields.
4. A maintainer reviews and merges it. The app then appears on the English, Japanese and Chinese pages.

### Which apps you can add

- The app is released and people can use it now. If it does not support sf1 yet, add it when it does.
- It has at least one of the `features` in the table below.
- If it reads or writes references, it passes the [test examples](https://github.com/sf1-registry/soundfonts/blob/main/test/reference-vectors.json).

### Fields

| Field         | Value                                                                                                                                                               |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`        | The name of the app                                                                                                                                                 |
| `url`         | Where people can get it, starting with `https://`                                                                                                                   |
| `source`      | Optional: its source code                                                                                                                                           |
| `platforms`   | `web`, `windows`, `macos`, `linux`, `ios`, `android`, `library`                                                                                                     |
| `features`    | `read`: opens songs with references. `write`: saves them. `registries`: lets people choose registries. `substitutes`: suggests substitutes for missing instruments. |
| `description` | One sentence in English as `en`. You can add `ja` and `zh`.                                                                                                         |
