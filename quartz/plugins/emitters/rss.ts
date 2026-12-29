import { h } from "preact"
import type { GlobalConfiguration } from "../../cfg"
import { escapeHTML } from "../../util/escape"
import type { FullSlug } from "../../util/path"
import { releasedPosts } from "../../util/releasedPosts"
import type { QuartzEmitterPluginInstance } from "../types"
import type { QuartzPluginData } from "../vfile"
import { write } from "./helpers"

const feedSlug = "index" as FullSlug
const feedLimit = 10

function siteUrl(baseUrl: string | undefined) {
  if (!baseUrl) throw new Error("RSS requires a baseUrl in quartz.config.yaml")
  return `https://${baseUrl.replace(/\/+$/, "")}/`
}

export function renderRSS(
  { baseUrl, pageTitle }: Pick<GlobalConfiguration, "baseUrl" | "pageTitle">,
  files: QuartzPluginData[],
) {
  const base = siteUrl(baseUrl)
  const title = escapeHTML(pageTitle)
  const items = releasedPosts(files.filter((file) => !file.encrypted))
    .sort(
      (a, b) =>
        b.dates[b.defaultDateType].getTime() - a.dates[a.defaultDateType].getTime() ||
        a.slug.localeCompare(b.slug),
    )
    .slice(0, feedLimit)
    .map((post) => {
      const link = escapeHTML(new URL(post.slug, base).href)
      const date = post.dates[post.defaultDateType]
      return `    <item>
      <title>${escapeHTML(post.frontmatter?.title || post.slug)}</title>
      <link>${link}</link>
      <guid>${link}</guid>
      <description>${escapeHTML(post.description?.trim() ?? "")}</description>
      <pubDate>${date.toUTCString()}</pubDate>
    </item>`
    })
  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${title}</title>
    <link>${escapeHTML(base)}</link>
    <description>Recent posts on ${title}</description>
    <atom:link href="${escapeHTML(base)}${feedSlug}.xml" rel="self" type="application/rss+xml" />
${items.join("\n")}
  </channel>
</rss>
`
}

export const rss: QuartzEmitterPluginInstance = {
  name: "RSS",
  async emit(ctx, content) {
    const xml = renderRSS(
      ctx.cfg.configuration,
      content.map(([, file]) => file.data),
    )
    return [await write({ ctx, slug: feedSlug, ext: ".xml", content: xml })]
  },
  externalResources({ cfg }) {
    const { baseUrl, pageTitle } = cfg.configuration
    return {
      additionalHead: [
        h("link", {
          rel: "alternate",
          type: "application/rss+xml",
          title: pageTitle,
          href: `${siteUrl(baseUrl)}${feedSlug}.xml`,
        }),
      ],
    }
  },
}
