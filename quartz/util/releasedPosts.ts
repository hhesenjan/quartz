import type { QuartzPluginData } from "../plugins/vfile"
import { isFolderPath } from "./path"

// Recent posts and RSS use the same release date, independent of later edits.
export function releasedPosts(files: QuartzPluginData[]) {
  const now = Date.now()
  return files.flatMap((page) => {
    const { slug, dates, frontmatter } = page
    if (
      !(slug?.startsWith("blog/") || slug?.startsWith("projects/")) ||
      !page.relativePath?.endsWith(".md") ||
      isFolderPath(slug) ||
      page.unlisted ||
      frontmatter?.draft === true ||
      frontmatter?.draft === "true" ||
      !dates
    )
      return []

    // Quartz synthesizes dates.published even when the author omitted it.
    const defaultDateType: "published" | "created" = frontmatter?.published
      ? "published"
      : "created"
    const released = dates[defaultDateType]
    return released && released.getTime() <= now ? [{ ...page, slug, dates, defaultDateType }] : []
  })
}
