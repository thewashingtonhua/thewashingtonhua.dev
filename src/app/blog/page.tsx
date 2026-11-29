import type { Metadata } from "next"
import { BlogCatalog } from "@/components/BlogCatalog"
import { Content } from "@/components/Content"
import { visibleBlogs } from "@/lib/content"

export const metadata: Metadata = {
  title: "博客",
}

export default function BlogPage() {
  return (
    <Content>
      <BlogCatalog
        blogs={visibleBlogs().map(({ slug, title, description, draft, date, cover, coverWidth, coverHeight }) => ({
          slug,
          title,
          description,
          draft,
          date,
          cover,
          coverWidth,
          coverHeight,
        }))}
      />
    </Content>
  )
}
