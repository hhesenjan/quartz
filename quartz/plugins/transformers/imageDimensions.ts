import path from "node:path"
import type { Root } from "hast"
import sharp from "sharp"
import { visit } from "unist-util-visit"
import type { VFile } from "vfile"
import { slugifyFilePath } from "../../util/path"
import type { QuartzTransformerPluginInstance } from "../types"

export async function sizeImages(tree: Root, slug: string, assets: ReadonlyMap<string, string>) {
  const pending: Promise<void>[] = []
  visit(tree, "element", ({ tagName, properties }) => {
    if (tagName !== "img") return
    const { src, width, height } = properties
    if (typeof src !== "string" || /^(?:[a-z]+:|\/\/)/i.test(src)) return
    // Preserve explicit dimensions, including a single authored width or height.
    if ([width, height].some((value) => value != null && value !== "auto")) return
    const key = path.posix.resolve("/", path.posix.dirname(slug), src.split(/[?#]/)[0]).slice(1)
    const filename = assets.get(key)
    if (!filename) return
    pending.push(
      sharp(filename)
        .metadata()
        .then(({ autoOrient }) => {
          if (!autoOrient?.width || !autoOrient.height) return
          properties.width = autoOrient.width
          properties.height = autoOrient.height
          properties["data-intrinsic"] = ""
        })
        .catch(() => {
          console.warn(`Unable to read image dimensions for ${key} on ${slug}`)
        }),
    )
  })
  await Promise.all(pending)
}

export const imageDimensions: QuartzTransformerPluginInstance = {
  name: "ImageDimensions",
  htmlPlugins: (ctx) => {
    // Only inspect assets known to Quartz. Never open a path supplied by an img tag.
    const assets = new Map<string, string>()
    for (const file of ctx.allFiles) {
      if (/\.(?:png|jpe?g|gif|webp|svg|avif)$/i.test(file))
        assets.set(slugifyFilePath(file), path.join(ctx.argv.directory, file))
    }
    return [() => (tree: Root, file: VFile) => sizeImages(tree, file.data.slug!, assets)]
  },
}
