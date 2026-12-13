import assert from "node:assert/strict"
import { mkdtemp, rm, writeFile } from "node:fs/promises"
import { tmpdir } from "node:os"
import path from "node:path"
import test from "node:test"
import type { Element } from "hast"
import { fromHtml } from "hast-util-from-html"
import { sizeImages } from "./imageDimensions"

test("resolve Quartz image paths and preserve authored layout", async (t) => {
  const dir = await mkdtemp(path.join(tmpdir(), "quartz-images-"))
  t.after(() => rm(dir, { recursive: true, force: true }))
  const source = path.join(dir, "An Image.svg")
  await writeFile(source, '<svg xmlns="http://www.w3.org/2000/svg" width="50" height="32"/>')
  const tree = fromHtml(
    '<img src="../images/an-image.svg" width="auto" height="auto" alt="Example">' +
      '<img src="/images/an-image.svg?v=2" style="width:65%">' +
      '<img src="../images/an-image.svg" width="25">',
    { fragment: true },
  )
  await sizeImages(tree, "blog/article", new Map([["images/an-image.svg", source]]))
  const [auto, percent, authored] = tree.children as Element[]
  assert.equal(auto.properties.alt, "Example")
  assert.equal(percent.properties.style, "width:65%")
  for (const { properties } of [auto, percent]) {
    assert.equal(properties.width, 50)
    assert.equal(properties.height, 32)
    assert.equal(properties["data-intrinsic"], "")
  }
  assert.equal(authored.properties.width, 25)
  assert.equal(authored.properties.height, undefined)
})

test("leave unknown, external and embedded image sources alone", async () => {
  const tree = fromHtml(
    '<img src="missing.png"><img src="https://example.org/image.svg">' +
      '<img src="//example.org/image.svg"><img src="data:image/png;base64,AA==">',
    { fragment: true },
  )
  const original = structuredClone(tree)
  await sizeImages(tree, "index", new Map())
  assert.deepEqual(tree, original)
})
