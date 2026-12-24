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
}

export function icon(name: keyof typeof iconPaths): SVGSVGElement {
  const namespace = "http://www.w3.org/2000/svg"
  const svg = document.createElementNS(namespace, "svg")
  svg.setAttribute("viewBox", "0 0 16 16")
  svg.setAttribute("aria-hidden", "true")
  const path = document.createElementNS(namespace, "path")
  path.setAttribute("d", iconPaths[name])
  svg.append(path)
  return svg
}
