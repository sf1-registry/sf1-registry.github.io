/** Text of a registry is written by strangers. This only ever adds it as text. */
export function element<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  props: Partial<HTMLElementTagNameMap[K]> = {},
  ...children: (Node | string)[]
): HTMLElementTagNameMap[K] {
  const node = Object.assign(document.createElement(tag), props)
  node.append(...children)
  return node
}

const iconPaths = {
  copy: "M5.5 5.5v-3h8v8h-3m-8-5h8v8h-8z",
  check: "m2.5 8.5 3.5 3.5 7.5-8",
  play: "M5.75 4.25v7.5l6-3.75z",
  stop: "M5 5h6v6h-6z",
}

export function icon(name: keyof typeof iconPaths): SVGSVGElement {
  return svgOf("path", { d: iconPaths[name] })
}

/** A circle that fills up from the top */
export function progressRing() {
  const svg = svgOf("circle", { cx: 8, cy: 8, r: 7, pathLength: 1 })
  svg.classList.add("ring")
  return {
    svg,
    set: (progress: number) => {
      svg.style.setProperty("--progress", String(progress))
    },
  }
}

function svgOf(tag: string, attributes: Record<string, string | number>) {
  const namespace = "http://www.w3.org/2000/svg"
  const svg = document.createElementNS(namespace, "svg")
  svg.setAttribute("viewBox", "0 0 16 16")
  svg.setAttribute("aria-hidden", "true")
  const shape = document.createElementNS(namespace, tag)
  for (const [name, value] of Object.entries(attributes)) {
    shape.setAttribute(name, String(value))
  }
  svg.append(shape)
  return svg
}
