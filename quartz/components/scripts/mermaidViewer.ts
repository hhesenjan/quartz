export function prepareMermaidViewer(expand: HTMLButtonElement, signal: AbortSignal) {
  const code = expand.parentElement?.querySelector<HTMLElement>(":scope > code.mermaid")
  if (!code) return

  const label = document.createElement("span")
  label.textContent = "Expand"
  expand.append(label)
  expand.setAttribute("aria-haspopup", "dialog")
  signal.addEventListener("abort", () => label.remove(), { once: true })

  // The renderer reads innerText again on a repeated Quartz render. Give it the
  // authored source before it sees the rendered node labels.
  const restoreSource = () => {
    if (!code.isConnected || !code.dataset.clipboard || !code.querySelector(":scope > svg")) return
    try {
      const source: unknown = JSON.parse(code.dataset.clipboard)
      if (typeof source === "string") code.textContent = source
    } catch {
      // Hand-authored markup may omit Quartz's JSON encoding.
    }
  }
  for (const type of ["render", "nav"]) {
    document.addEventListener(type, restoreSource, { capture: true, signal })
  }

  // Quartz supplies the renderer and launcher. Handle activation before its clone-and-zoom handler.
  expand.addEventListener(
    "click",
    (event) => {
      event.stopImmediatePropagation()
      const svg = code.querySelector<SVGSVGElement>(":scope > svg:not([aria-hidden='true'])")
      if (svg) openDiagram(expand, svg, signal)
    },
    { capture: true, signal },
  )
}

function openDiagram(expand: HTMLButtonElement, svg: SVGSVGElement, pageSignal: AbortSignal) {
  const dialog = document.createElement("dialog")
  dialog.className = "mermaid-viewer"
  dialog.setAttribute("aria-label", "Expanded diagram")

  const session = new AbortController()
  const { signal } = session
  function button(label: string, name: string, action: () => void) {
    const control = document.createElement("button")
    control.type = "button"
    control.textContent = label
    control.setAttribute("aria-label", name)
    control.addEventListener("click", action, { signal })
    return control
  }

  const close = button("Close", "Close diagram", dismiss)
  close.className = "mermaid-dialog-close"
  const surface = document.createElement("div")
  surface.className = "mermaid-viewport"
  const controls = document.createElement("div")
  controls.className = "mermaid-controls"
  controls.setAttribute("role", "group")
  controls.setAttribute("aria-label", "Diagram zoom")
  const zoomOut = button("−", "Zoom out", () => zoom(1 / 1.25))
  const zoomIn = button("+", "Zoom in", () => zoom(1.25))
  controls.append(zoomOut, button("Reset", "Reset zoom and position", reset), zoomIn)
  dialog.append(close, surface, controls)

  // Move the original so its title, description, markers and links keep unique SVG IDs.
  // An empty SVG with the same intrinsic sizing holds the reader's place in the article.
  const placeholder = svg.cloneNode(false) as SVGSVGElement
  placeholder.removeAttribute("id")
  placeholder.removeAttribute("aria-labelledby")
  placeholder.removeAttribute("aria-describedby")
  placeholder.setAttribute("aria-hidden", "true")
  svg.replaceWith(placeholder)
  surface.append(svg)
  expand.parentElement!.append(dialog)

  // The inline placeholder tracks the article's diagram size even while the viewer is open.
  const matchInlineWidth = () => {
    surface.style.setProperty("--diagram-width", `${placeholder.getBoundingClientRect().width}px`)
  }
  matchInlineWidth()
  const sizeObserver = new ResizeObserver(matchInlineWidth)
  sizeObserver.observe(placeholder)
  signal.addEventListener("abort", () => sizeObserver.disconnect(), { once: true })

  function dismiss() {
    if (signal.aborted) return
    session.abort()
    placeholder.replaceWith(svg)
    dialog.close()
    dialog.remove()
    if (expand.isConnected) expand.focus({ preventScroll: true })
  }
  pageSignal.addEventListener("abort", dismiss, { once: true, signal })
  // Restore the source before Quartz redraws it for a new theme or render.
  for (const type of ["themechange", "render", "nav"]) {
    document.addEventListener(type, dismiss, { capture: true, once: true, signal })
  }
  dialog.addEventListener(
    "cancel",
    (event) => {
      event.preventDefault()
      dismiss()
    },
    { signal },
  )
  dialog.addEventListener(
    "click",
    (event) => {
      if (event.target !== dialog) return
      const { left, right, top, bottom } = dialog.getBoundingClientRect()
      if (
        event.clientX < left ||
        event.clientX > right ||
        event.clientY < top ||
        event.clientY > bottom
      )
        dismiss()
    },
    { signal },
  )

  let scale = 1
  let x = 0
  let y = 0
  function update() {
    surface.style.setProperty("--diagram-transform", `translate(${x}px, ${y}px) scale(${scale})`)
    zoomOut.setAttribute("aria-disabled", String(scale === 0.5))
    zoomIn.setAttribute("aria-disabled", String(scale === 4))
  }
  function reset() {
    scale = 1
    x = 0
    y = 0
    update()
  }
  function zoom(factor: number) {
    const next = Math.min(4, Math.max(0.5, scale * factor))
    x *= next / scale
    y *= next / scale
    scale = next
    update()
  }
  dialog.addEventListener(
    "keydown",
    (event) => {
      if (event.key === "Escape") {
        event.preventDefault()
        event.stopPropagation()
        dismiss()
      } else if (event.key === "Tab") {
        const boundary = event.shiftKey ? close : zoomIn
        if (document.activeElement === boundary) {
          event.preventDefault()
          const next = event.shiftKey ? zoomIn : close
          next.focus()
        }
      } else if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(event.key)) {
        event.preventDefault()
        if (event.key === "ArrowUp") y += 40
        if (event.key === "ArrowDown") y -= 40
        if (event.key === "ArrowLeft") x += 40
        if (event.key === "ArrowRight") x -= 40
        update()
      }
    },
    { signal },
  )

  let drag: { pointer: number; left: number; top: number } | undefined
  surface.addEventListener(
    "pointerdown",
    (event) => {
      if (!event.isPrimary || event.button !== 0 || (event.target as Element).closest("a")) return
      surface.setPointerCapture(event.pointerId)
      drag = { pointer: event.pointerId, left: event.clientX - x, top: event.clientY - y }
    },
    { signal },
  )
  surface.addEventListener(
    "pointermove",
    (event) => {
      if (drag?.pointer !== event.pointerId) return
      x = event.clientX - drag.left
      y = event.clientY - drag.top
      update()
    },
    { signal },
  )
  surface.addEventListener(
    "lostpointercapture",
    () => {
      drag = undefined
    },
    { signal },
  )
  dialog.showModal()
  reset()
  close.focus({ preventScroll: true })
}
