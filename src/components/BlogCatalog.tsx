"use client"

import dayjs from "dayjs"
import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"
import { DraftPrefix } from "@/components/DraftPrefix"
import type { BlogEntry } from "@/lib/content"

export type BlogCard = Pick<
  BlogEntry,
  "slug" | "title" | "description" | "draft" | "date" | "cover" | "coverWidth" | "coverHeight"
>

type ViewMode = "normal" | "archive"

function groupArchive(blogs: BlogCard[]) {
  const undated = blogs.filter((blog) => !blog.date)
  const years = new Map<number, BlogCard[]>()
  for (const blog of blogs) {
    if (!blog.date) continue
    const year = Number(blog.date.slice(0, 4))
    const list = years.get(year) ?? []
    list.push(blog)
    years.set(year, list)
  }
  return {
    undated,
    years: [...years.entries()].sort((a, b) => b[0] - a[0]),
  }
}

export function BlogCatalog({ blogs }: { blogs: BlogCard[] }) {
  const dev = process.env.NODE_ENV === "development"
  const [mode, setMode] = useState<ViewMode>("normal")

  useEffect(() => {
    const stored = window.localStorage.getItem("blog-view-mode")
    if (stored === "normal" || stored === "archive") setMode(stored)
  }, [])

  const changeMode = (next: ViewMode) => {
    setMode(next)
    window.localStorage.setItem("blog-view-mode", next)
  }

  const archive = groupArchive(blogs)

  return (
    <div className="pt-[50px] max-[768px]:pt-0">
      {dev && (
        <div className="flex justify-end px-[15px] py-[15px] max-[768px]:hidden">
          {(["normal", "archive"] as const).map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => changeMode(item)}
              className={`ml-4 text-xs first:ml-0 ${mode === item ? "text-white" : "text-muted"}`}
            >
              {item === "normal" ? "图文视图" : "归档视图"}
            </button>
          ))}
        </div>
      )}

      {mode === "archive" && dev ? (
        <div className="px-[15px]">
          {archive.undated.length > 0 && (
            <section className="mb-6">
              <h2 className="mb-6 text-base text-white">未定日期</h2>
              <ul>
                {archive.undated.map((blog) => (
                  <li key={blog.slug} className="mb-3 text-sm leading-7 text-muted">
                    <Link href={`/blog/${blog.slug}`}>
                      <DraftPrefix draft={blog.draft} />
                      <span>{blog.title}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          )}
          {archive.years.map(([year, posts]) => (
            <section key={year} className="mb-6">
              <h2 className="mb-6 text-base text-white">{year}</h2>
              <ul>
                {posts.map((blog) => (
                  <li key={blog.slug} className="mb-3 text-sm leading-7 text-muted">
                    <Link href={`/blog/${blog.slug}`}>
                      <span className="font-mono">[{blog.date}]</span>
                      <span className="ml-3">
                        <DraftPrefix draft={blog.draft} />
                        {blog.title}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      ) : (
        <div className="max-[768px]:px-[15px] max-[768px]:pt-[15px]">
          {blogs.map((blog) => (
            <Link
              key={blog.slug}
              href={`/blog/${blog.slug}`}
              className="mb-5 flex flex-row-reverse overflow-hidden rounded-[10px] bg-card max-[768px]:mb-[15px]"
            >
              <div className="relative h-[135px] w-[240px] shrink-0 max-[768px]:h-auto max-[768px]:min-h-[135px] max-[768px]:w-[200px] max-[480px]:min-h-[90px] max-[480px]:w-[120px]">
                {blog.cover && blog.coverWidth && blog.coverHeight && (
                  <Image
                    src={blog.cover}
                    alt=""
                    fill
                    sizes="240px"
                    className="object-cover"
                  />
                )}
              </div>
              <div className="flex flex-1 flex-col justify-between px-6 py-5">
                <div>
                  <p className="mb-3 text-[22px] font-bold leading-[30px] max-[768px]:mb-2 max-[768px]:text-lg max-[480px]:mb-1 max-[480px]:text-sm">
                    <DraftPrefix draft={blog.draft} />
                    {blog.title}
                  </p>
                  <p className="mb-2 text-sm leading-5 text-muted max-[480px]:text-xs">{blog.description}</p>
                </div>
                <time className="text-sm text-muted max-[768px]:text-xs" dateTime={blog.date ?? undefined}>
                  {blog.date ? dayjs(blog.date).format("MMM DD, YYYY") : "Unknown"}
                </time>
              </div>
            </Link>
          ))}
        </div>
      )}

      <div className="flex h-[30px] items-center text-muted">
        <span className="h-px flex-1 bg-current" />
        <span className="px-2">That will be all</span>
        <span className="h-px flex-1 bg-current" />
      </div>
    </div>
  )
}
