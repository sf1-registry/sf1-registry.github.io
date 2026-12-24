---

title: Apps that support sf1
description: Music apps and libraries that can read or write sf1 references, and how to add yours.
---

## Add your app

The list is a set of files in this website's repository, and you add an app with a pull request. You need a GitHub account, but no tools on your computer.

1. Follow the button below. GitHub opens an editor with an example file.
2. Name the file after your app, such as `my-sequencer.json`, and fill in the fields.
3. Commit the change and open a pull request. A check tells you if a field is wrong.
4. A maintainer looks at it. After the merge, the app appears here in all three languages.

### What an app needs

- People can use it today. Apps that only plan to support sf1 can be added later.
- It supports at least one feature from the table below in a released version.
- If it reads or writes references, it passes the [test examples](https://github.com/sf1-registry/soundfonts/blob/main/test/reference-vectors.json).

### Fields

| Field         | Value                                                                                                                                                       |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`        | The name of the app                                                                                                                                         |
| `url`         | Where people can get it, starting with `https://`                                                                                                           |
| `source`      | Optional: its source code                                                                                                                                   |
| `platforms`   | `web`, `windows`, `macos`, `linux`, `ios`, `android`, `library`                                                                                             |
| `features`    | `read`: opens songs with references. `write`: saves them. `registries`: lets people choose registries. `substitutes`: offers other sounds for missing ones. |
| `description` | One sentence in English as `en`. You can add `ja` and `zh`.                                                                                                 |
