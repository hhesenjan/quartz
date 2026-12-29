import assert from "node:assert/strict"
import { test } from "node:test"
import type { FilePath, FullSlug } from "../../util/path"
import type { QuartzPluginData } from "../vfile"
import { renderRSS } from "./rss"

const cfg = { baseUrl: "example.org/notes/", pageTitle: "Projects & posts" }

function page(slug: string, created = "2022-01-01", published?: string): QuartzPluginData {
  return {
    slug: slug as FullSlug,
    relativePath: (slug + ".md") as FilePath,
    frontmatter: { title: slug, published },
    dates: {
      created: new Date(created),
      modified: new Date("2024-01-01"),
      published: new Date(published ?? "2023-01-01"),
    },
  }
}

function links(xml: string) {
  return [...xml.matchAll(/<item>\s*<title>.*?<\/title>\s*<link>(.*?)<\/link>/g)].map(
    (match) => match[1],
  )
}

test("RSS selects public Blog and Projects releases before applying the ten-item limit", () => {
  const posts = Array.from({ length: 12 }, (_, index) =>
    page("blog/post-" + index, 2000 + index + "-01-01"),
  )
  const xml = renderRSS(cfg, [
    ...Array.from({ length: 12 }, (_, index) => page("tags/tag-" + index)),
    page("index"),
    page("certifications/review"),
    page("blog/index"),
    page("projects/systems/index"),
    { ...page("blog/hidden"), unlisted: true },
    { ...page("projects/private"), encrypted: true },
    { ...page("blog/draft"), frontmatter: { title: "Draft", draft: true } },
    { ...page("blog/image"), relativePath: "blog/image.png" as FilePath },
    page("blog/future", "2999-01-01"),
    page("blog/scheduled", "2021-01-01", "2999-01-01"),
    page("projects/systems/linux", "2015-03-01"),
    ...posts,
  ])
  assert.deepEqual(links(xml), [
    "https://example.org/notes/projects/systems/linux",
    ...posts
      .slice(-9)
      .reverse()
      .map((post) => "https://example.org/notes/" + post.slug),
  ])
})

test("RSS prefers explicit publication dates and ignores modified and inferred publication dates", () => {
  const xml = renderRSS(cfg, [
    page("blog/created", "2020-02-01"),
    page("projects/published", "2010-01-01", "2020-03-01"),
  ])
  assert.deepEqual(links(xml), [
    "https://example.org/notes/projects/published",
    "https://example.org/notes/blog/created",
  ])
  assert.deepEqual(
    [...xml.matchAll(/<pubDate>(.*?)<\/pubDate>/g)].map((match) => match[1]),
    ["Sun, 01 Mar 2020 00:00:00 GMT", "Sat, 01 Feb 2020 00:00:00 GMT"],
  )
})

test("RSS escapes XML and keeps absolute identifiers and the feed URL under the site path", () => {
  const xml = renderRSS(cfg, [
    {
      ...page("blog/a&b"),
      frontmatter: { title: "A & B < C" },
      description: "A ]]> B & C",
    },
  ])
  assert.ok(xml.includes("<title>Projects &amp; posts</title>"))
  assert.ok(xml.includes('href="https://example.org/notes/index.xml" rel="self"'))
  assert.ok(xml.includes("<title>A &amp; B &lt; C</title>"))
  assert.ok(xml.includes("<description>A ]]&gt; B &amp; C</description>"))
  assert.ok(xml.includes("<guid>https://example.org/notes/blog/a&amp;b</guid>"))
})
