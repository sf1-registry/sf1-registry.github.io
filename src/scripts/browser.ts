import type { Messages } from "../i18n"
import { categorize } from "./categories"
import { element, icon, linked } from "./dom"
import { playButton, stopIfHidden } from "./play-button"
import {
  type Font,
  type FontFile,
  fontFileUrls,
  type Instrument,
  loadFonts,
  loadManifest,
  loadRequests,
  matches,
  matchesFont,
  type Order,
  requestsOf,
  sortFonts,
} from "./registry"

type Texts = Messages["soundfonts"]

interface InstrumentGroup {
  node: HTMLElement
  /** Shows the instruments that match, and returns how many */
  show: (query: string) => number
}

/** The list and the page of one SoundFont, or only the most popular ones. */
export class FontBrowser extends HTMLElement {
  private get texts(): Texts {
    return JSON.parse(this.dataset["texts"] ?? "{}")
  }
  private get listPath() {
    return this.dataset["path"] ?? ""
  }
  private get locale() {
    return document.documentElement.lang
  }

  connectedCallback() {
    this.load().catch((error) => {
      console.error(error)
      this.replaceChildren(
        element("p", {}, this.texts.failed),
        element(
          "button",
          {
            type: "button",
            className: "button",
            onclick: () => location.reload(),
          },
          this.texts.retry,
        ),
      )
    })
  }

  private async load() {
    const [fonts, requests] = await Promise.all([loadFonts(), loadRequests()])
    const limit = Number(this.dataset["limit"])
    const query = new URLSearchParams(location.search)
    const id = query.get("font")

    if (fonts.length === 0) {
      this.showEmpty()
    } else if (limit > 0) {
      const popular = sortFonts(fonts, "popular", requests).slice(0, limit)
      this.replaceChildren(this.list(popular, requests))
    } else if (id !== null) {
      const font = fonts.find((f) => f.id === id)
      if (font) await this.showFont(font, query.get("file"))
      else
        this.replaceChildren(element("p", {}, this.texts.unknown), this.back())
    } else {
      this.showSearch(fonts, requests)
    }
  }

  private showEmpty() {
    this.replaceChildren(
      element("p", {}, this.texts.empty),
      element(
        "p",
        {},
        element("a", { href: this.dataset["submit"] ?? "" }, this.texts.submit),
      ),
    )
  }

  private showSearch(fonts: Font[], requests: Map<string, number> | null) {
    const t = this.texts
    const params = new URLSearchParams(location.search)
    const input = element("input", {
      type: "search",
      value: params.get("q") ?? "",
      placeholder: t.searchHint,
    })
    const orders: Order[] = requests
      ? ["popular", "newest", "name"]
      : ["newest", "name"]
    const select = element(
      "select",
      {},
      ...orders.map((o) => element("option", { value: o }, t.orders[o])),
    )
    const order = params.get("sort") as Order
    if (orders.includes(order)) select.value = order

    const count = element("p", { className: "count", role: "status" })
    const results = element("div")
    const update = () => {
      const query = input.value.trim()
      const found = sortFonts(
        fonts.filter((f) => matchesFont(query, f)),
        select.value as Order,
        requests,
      )
      count.textContent = t.count.replace("{count}", this.number(found.length))
      results.replaceChildren(
        found.length > 0
          ? this.list(found, requests)
          : element("p", {}, t.nothing),
      )
    }
    const remember = () => {
      const next = new URLSearchParams()
      if (input.value.trim()) next.set("q", input.value.trim())
      if (select.value !== orders[0]) next.set("sort", select.value)
      history.replaceState(null, "", next.size ? `?${next}` : this.listPath)
      update()
    }
    input.oninput = remember
    select.onchange = remember
    this.replaceChildren(
      element("p", {}, t.intro),
      element(
        "div",
        { className: "search" },
        element("label", {}, t.search, input),
        element("label", {}, t.order, select),
      ),
      count,
      results,
    )
    if (requests)
      this.append(element("p", { className: "hint" }, t.requestsNote))
    update()
  }

  private list(fonts: Font[], requests: Map<string, number> | null) {
    const t = this.texts
    return element(
      "ul",
      { className: "fonts" },
      ...fonts.map((font) => {
        const item = element(
          "li",
          {},
          element(
            "h3",
            {},
            element("a", { href: this.fontPath(font) }, font.name),
          ),
        )
        item.append(
          element("p", {}, font.description),
          this.facts([
            [t.id, font.id],
            [t.author, font.author],
            [t.license, this.licenseName(font)],
            ...(requests
              ? ([
                  [t.requests, this.number(requestsOf(font, requests))],
                ] as const)
              : []),
          ]),
        )
        return item
      }),
    )
  }

  private async showFont(font: Font, version: string | null) {
    const t = this.texts
    const file =
      font.files.find((f) => f.packageVersion === version) ??
      (font.files.at(-1) as FontFile)
    const { instruments, copyright } = await loadManifest(file.packageVersion)

    document.title = `${font.name} | sf1`
    const heading = document.querySelector("h1")
    if (heading) heading.textContent = font.name

    const facts: [string, string | Node][] = [
      [t.id, font.id],
      [t.author, font.author],
      [
        t.license,
        element(
          "a",
          { href: fontFileUrls(file.packageVersion, "LICENSE")[0] ?? "" },
          this.licenseName(font),
        ),
      ],
      [t.copyright, linked(copyright)],
      [t.submitter, file.owner],
      [t.date, this.date(file)],
      [t.packageVersion, `@sf1/soundfonts@${file.packageVersion}`],
      [t.sourceHash, this.copyLabel(file.sourceSha256, t.copyHash)],
    ]
    if (file.edition) facts.splice(1, 0, [t.edition, file.edition])

    const input = element("input", { type: "search" })
    const count = element("p", { className: "count", role: "status" })
    const list = element("div")
    // Made once, so that a search does not reset the buttons
    const categories = categorize(instruments)
    const groups = categories
      ? [...categories].map(([id, group]) =>
          this.instrumentGroup(font, file, group, t.categories[id]),
        )
      : [this.instrumentGroup(font, file, instruments)]
    const update = () => {
      const query = input.value.trim()
      const found = groups
        .map(({ node, show }) => ({ node, size: show(query) }))
        .filter((g) => g.size > 0)
      const total = found.reduce((sum, g) => sum + g.size, 0)
      count.textContent = t.instrumentCount.replace(
        "{count}",
        this.number(total),
      )
      list.replaceChildren(...found.map((g) => g.node))
      stopIfHidden()
    }
    input.oninput = update
    update()

    this.replaceChildren(
      element("p", { className: "lead" }, font.description),
      this.facts(facts),
    )
    if (font.files.length > 1) {
      this.append(element("h2", {}, t.files), this.files(font, file))
    }
    this.append(
      element("h2", {}, t.instruments),
      element(
        "div",
        { className: "search" },
        element("label", {}, t.searchInstruments, input),
      ),
      count,
      list,
      this.back(),
    )
  }

  /** A table of instruments. With a title, people can open and close it. */
  private instrumentGroup(
    font: Font,
    file: FontFile,
    instruments: readonly Instrument[],
    title?: string,
  ): InstrumentGroup {
    const rows = instruments.map((i) => ({
      texts: [i.id, i.name, i.sha256],
      row: this.instrumentRow(font, file, i),
    }))
    const body = element("tbody")
    const table = element("table", { className: "instruments" }, body)
    const show = (query: string) => {
      const found = rows.filter((r) => matches(query, r.texts))
      body.replaceChildren(...found.map((r) => r.row))
      return found.length
    }
    if (title === undefined) return { node: table, show }

    const count = element("span", { className: "group-count" })
    const details = element(
      "details",
      { className: "group", ontoggle: stopIfHidden },
      element("summary", {}, title, count),
      table,
    )
    let openBefore: boolean | null = null
    return {
      node: details,
      show: (query) => {
        const found = show(query)
        count.textContent = this.number(found)
        // A search shows what it found, and leaves the groups as they were
        if (query) {
          openBefore ??= details.open
          details.open = true
        } else if (openBefore !== null) {
          details.open = openBefore
          openBefore = null
        }
        return found
      },
    }
  }

  private instrumentRow(font: Font, file: FontFile, i: Instrument) {
    const t = this.texts
    const reference = `sf1:${font.id}/${i.id}@sha256:`
    const urls = fontFileUrls(file.packageVersion, i.file)
    return element(
      "tr",
      {},
      element(
        "td",
        {},
        element(
          "div",
          { className: "instrument-name" },
          playButton(i, urls, t),
          i.name,
        ),
        this.copyLabel(
          reference + i.sha256,
          t.copy,
          reference + shortHash(i.sha256),
        ),
      ),
      element(
        "td",
        {},
        `${i.format.toUpperCase()}, ${this.number(Math.ceil(i.size / 1000))} KB`,
      ),
      element(
        "td",
        { className: "actions" },
        element(
          "a",
          { href: urls[0] ?? "", ariaLabel: `${t.download}: ${i.name}` },
          t.download,
        ),
      ),
    )
  }

  private files(font: Font, current: FontFile) {
    return element(
      "ul",
      {},
      ...font.files.toReversed().map((file) => {
        const label = [
          file.edition ?? shortHash(file.sourceSha256),
          this.date(file),
        ].join(", ")
        return element(
          "li",
          {},
          file === current
            ? element("strong", {}, label)
            : element(
                "a",
                {
                  href: `${this.fontPath(font)}&file=${encodeURIComponent(file.packageVersion)}`,
                },
                label,
              ),
        )
      }),
    )
  }

  /** Copies the value when clicked, and shows a check mark for a moment. */
  private copyLabel(value: string, title: string, shown = value) {
    const { copied } = this.texts
    const text = element("span", {}, shown)
    const button = element(
      "button",
      { type: "button", className: "reference", title },
      icon("copy"),
      text,
    )
    let timer: number | undefined
    const show = (isCopied: boolean) => {
      button.classList.toggle("copied", isCopied)
      button.title = isCopied ? copied : title
      button.firstElementChild?.replaceWith(icon(isCopied ? "check" : "copy"))
    }
    button.onclick = async () => {
      try {
        await navigator.clipboard.writeText(value)
      } catch {
        // Without permission, people can still copy the selected text
        text.textContent = value
        getSelection()?.selectAllChildren(text)
        return
      }
      show(true)
      clearTimeout(timer)
      timer = window.setTimeout(() => show(false), 2000)
    }
    return button
  }

  private facts(entries: readonly (readonly [string, string | Node])[]) {
    return element(
      "dl",
      { className: "facts" },
      ...entries.map(([name, value]) =>
        element("div", {}, element("dt", {}, name), element("dd", {}, value)),
      ),
    )
  }

  private back() {
    return element(
      "p",
      {},
      element("a", { href: this.listPath }, this.texts.back),
    )
  }

  private licenseName(font: Font) {
    return font.license === "custom" ? this.texts.customLicense : font.license
  }

  private fontPath(font: Font) {
    return `${this.listPath}?font=${encodeURIComponent(font.id)}`
  }

  private number(value: number) {
    return value.toLocaleString(this.locale)
  }

  private date(file: FontFile) {
    return new Date(file.acceptedAt).toLocaleDateString(this.locale, {
      dateStyle: "medium",
    })
  }
}

/** As many digits as Git shows */
function shortHash(hash: string) {
  return hash.slice(0, 7)
}

customElements.define("font-browser", FontBrowser)
