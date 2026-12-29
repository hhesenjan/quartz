import { RecentNotes, type RecentNotesOptions } from "@quartz-community/recent-notes"
import { releasedPosts } from "../util/releasedPosts"
import type { QuartzComponent, QuartzComponentConstructor } from "./types"

export const RecentBlogPosts: QuartzComponentConstructor<Partial<RecentNotesOptions>> = (
  options,
) => {
  const List = RecentNotes(options) as QuartzComponent
  const render: QuartzComponent = (props) => {
    const posts = releasedPosts(props.allFiles)
    return posts.length ? List({ ...props, allFiles: posts }) : null
  }
  return Object.assign(render, List)
}
