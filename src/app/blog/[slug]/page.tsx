import dayjs from "dayjs"
import advancedFormat from "dayjs/plugin/advancedFormat"
import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArticleFrame } from "@/components/ArticleFrame"
import { Content } from "@/components/Content"
import { DraftPrefix } from "@/components/DraftPrefix"
import { getBlog, isDev, publishedBlogs, visibleBlogs } from "@/lib/content"
import { extractToc, Markdown } from "@/lib/markdown"
import { site } from "@/lib/site"

dayjs.extend(advancedFormat)

export const dynamicParams = false

export function generateStaticParams() {
  const blogs = process.env.NODE_ENV === "production" ? publishedBlogs() : visibleBlogs()
  return blogs.map((blog) => ({ slug: blog.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const blog = getBlog(slug)
  if (!blog) return { title: "404" }
  return {
    title: `${blog.title} | 博客`,
    description: blog.description,
    keywords: [...site.keywords, ...blog.tags],
  }
}

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const blog = getBlog(slug)
  if (!blog) notFound()

  const series = blog.series
    ? visibleBlogs().filter((item) => item.series === blog.series && item.slug !== blog.slug && (isDev || !item.draft))
    : []

  return (
    <Content className="blog-post">
      <p className="px-[15px] pb-5 pt-[50px]">
        <Link href="/blog" className="text-muted">
          &laquo; 回到博客列表
        </Link>
      </p>
      <article className="relative px-[15px] pb-[50px] pt-2.5 max-[768px]:pb-[15px]">
        <h1 className="relative mb-[0.5em] text-center text-[32px] font-bold leading-10 max-[768px]:text-[28px]">
          <DraftPrefix draft={blog.draft} />
          {blog.title}
        </h1>
        <p className="mb-5 flex justify-center max-[480px]:flex-col">
          {blog.date && (
            <span className="text-sm font-thin leading-5 text-muted">{dayjs(blog.date).format("MMM Do, YYYY")}</span>
          )}
          <span className="relative ml-[30px] text-sm font-thin leading-5 text-muted before:absolute before:left-[-15px] before:top-1/2 before:h-1 before:w-1 before:-translate-x-1/2 before:-translate-y-1/2 before:rounded-full before:bg-current max-[480px]:ml-0 max-[480px]:mt-1 max-[480px]:before:content-none">
            阅读本文大约需要 {blog.readingMinutes} 分钟
          </span>
        </p>
        {blog.cover && blog.coverWidth && blog.coverHeight && (
          <div className="mb-5 overflow-hidden rounded-2xl">
            <Image
              src={blog.cover}
              alt=""
              width={blog.coverWidth}
              height={blog.coverHeight}
              priority
              className="h-auto w-full"
            />
          </div>
        )}
        <ArticleFrame toc={extractToc(blog.body)}>
          <Markdown source={blog.body} />
        </ArticleFrame>
        {series.length > 0 && (
          <section className="mt-[50px]">
            <header className="mb-[30px] w-full border-t border-dashed border-muted pt-[50px]">
              <p className="text-xl text-muted">该系列的其他文章</p>
            </header>
            <ul className="list-disc pl-[30px] text-sm leading-8 text-muted">
              {series.map((item) => (
                <li key={item.slug}>
                  <Link href={`/blog/${item.slug}`} className="text-muted hover:text-white">
                    <DraftPrefix draft={item.draft} />
                    {item.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>
    </Content>
  )
}
