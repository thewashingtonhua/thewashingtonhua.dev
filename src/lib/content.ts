import fs from "node:fs"
import path from "node:path"
import { cache } from "react"
import matter from "gray-matter"
import readingTime from "reading-time"
import { imageSize } from "image-size"

const BLOG_DIR = path.join(process.cwd(), "content/blog")
const PROJECT_DIR = path.join(process.cwd(), "content/projects")
const DATE_FILE = /^(\d{4})-(\d{2})-(\d{2})-(.+)\.md$/

export const isDev = process.env.NODE_ENV === "development"

export interface TocItem {
  id: string
  text: string
  depth: number
}

export interface BlogEntry {
  type: "blog"
  slug: string
  title: string
  description: string
  tags: string[]
  series: string
  draft: boolean
  original: boolean
  date: string | null
  cover: string | null
  coverWidth: number | null
  coverHeight: number | null
  body: string
  readingMinutes: number
}

export interface ProjectEntry {
  type: "project"
  slug: string
  title: string
  description: string
  cover: string | null
  coverWidth: number | null
  coverHeight: number | null
  from: string | null
  to: string
  draft: boolean
  category: string
  body: string
}

export interface SearchItem {
  type: "blog" | "project"
  title: string
  description: string
  href: string
  draft: boolean
}

export function toPublicImage(raw: unknown): string | null {
  if (typeof raw !== "string" || !raw.trim()) return null
  const normalized = raw.replace(/\\/g, "/")
  const index = normalized.lastIndexOf("images/")
  if (index >= 0) return `/${normalized.slice(index)}`
  if (normalized.startsWith("/")) return normalized
  return null
}

function asString(value: unknown): string {
  return typeof value === "string" ? value.trim() : ""
}

function asStringList(value: unknown): string[] {
  if (Array.isArray(value)) return value.map((item) => String(item))
  if (typeof value === "string" && value) return [value]
  return []
}

function coverSize(src: string | null): { width: number; height: number } | null {
  if (!src || src.endsWith(".svg")) return null
  const file = path.join(process.cwd(), "public", src)
  if (!fs.existsSync(file)) return null
  const size = imageSize(new Uint8Array(fs.readFileSync(file)))
  if (!size.width || !size.height) return null
  return { width: size.width, height: size.height }
}

function walkMarkdown(dir: string): string[] {
  if (!fs.existsSync(dir)) return []
  const files: string[] = []
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name)
    if (entry.isDirectory()) files.push(...walkMarkdown(full))
    else if (entry.name.endsWith(".md")) files.push(full)
  }
  return files
}

function blogSlug(filename: string): { slug: string; date: string | null } {
  const match = filename.match(DATE_FILE)
  if (!match) return { slug: filename.replace(/\.md$/, ""), date: null }
  const [, year, month, day, slug] = match
  return { slug, date: `${year}-${month}-${day}` }
}

function loadBlogs(): BlogEntry[] {
  const seen = new Map<string, string>()
  return walkMarkdown(BLOG_DIR).map((file) => {
    const { slug, date } = blogSlug(path.basename(file))
    const previous = seen.get(slug)
    if (previous) {
      throw new Error(`博客 slug 重复：${slug}\n${previous}\n${file}`)
    }
    seen.set(slug, file)

    const raw = fs.readFileSync(file, "utf8")
    const { data, content } = matter(raw)
    const cover = toPublicImage(data.cover)
    const size = coverSize(cover)
    return {
      type: "blog",
      slug,
      title: asString(data.title) || slug,
      description: asString(data.description),
      tags: asStringList(data.tags),
      series: asString(data.series),
      draft: data.draft === true,
      original: data.original !== false,
      date,
      cover,
      coverWidth: size?.width ?? null,
      coverHeight: size?.height ?? null,
      body: content,
      readingMinutes: Math.max(1, Math.round(readingTime(content).minutes)),
    }
  })
}

function loadProjects(): ProjectEntry[] {
  const seen = new Map<string, string>()
  return walkMarkdown(PROJECT_DIR).map((file) => {
    const slug = path.basename(file, ".md")
    const previous = seen.get(slug)
    if (previous) {
      throw new Error(`项目 slug 重复：${slug}\n${previous}\n${file}`)
    }
    seen.set(slug, file)

    const raw = fs.readFileSync(file, "utf8")
    const { data, content } = matter(raw)
    const from = asString(data.from)
    const cover = toPublicImage(data.cover)
    const size = coverSize(cover)
    return {
      type: "project",
      slug,
      title: asString(data.title) || slug,
      description: asString(data.description),
      cover,
      coverWidth: size?.width ?? null,
      coverHeight: size?.height ?? null,
      from: from || null,
      to: asString(data.to),
      draft: data.draft === true,
      category: asString(data.category),
      body: content,
    }
  })
}

export const getAllBlogs = cache(loadBlogs)
export const getAllProjects = cache(loadProjects)

export function sortByDate<T extends { title: string }>(
  items: T[],
  dateOf: (item: T) => string | null,
): T[] {
  const undated = items
    .filter((item) => !dateOf(item))
    .sort((a, b) => a.title.localeCompare(b.title, "zh"))
  const dated = items
    .filter((item) => dateOf(item))
    .sort((a, b) => {
      const byDate = dateOf(b)!.localeCompare(dateOf(a)!)
      return byDate === 0 ? a.title.localeCompare(b.title, "zh") : byDate
    })
  return [...undated, ...dated]
}

export function visibleBlogs(): BlogEntry[] {
  return sortByDate(
    getAllBlogs().filter((blog) => isDev || !blog.draft),
    (blog) => blog.date,
  )
}

export function publishedBlogs(): BlogEntry[] {
  return sortByDate(
    getAllBlogs().filter((blog) => !blog.draft),
    (blog) => blog.date,
  )
}

export function visibleProjects(): ProjectEntry[] {
  return sortByDate(
    getAllProjects().filter((project) => isDev || !project.draft),
    (project) => project.from,
  )
}

export function publishedProjects(): ProjectEntry[] {
  return sortByDate(
    getAllProjects().filter((project) => !project.draft),
    (project) => project.from,
  )
}

export function getBlog(slug: string): BlogEntry | null {
  const blog = getAllBlogs().find((item) => item.slug === slug)
  if (!blog || (blog.draft && !isDev)) return null
  return blog
}

export function getProject(slug: string): ProjectEntry | null {
  const project = getAllProjects().find((item) => item.slug === slug)
  if (!project || (project.draft && !isDev)) return null
  return project
}

export function getSearchItems(): SearchItem[] {
  return [
    ...visibleBlogs().map((blog) => ({
      type: "blog" as const,
      title: blog.title,
      description: blog.description,
      href: `/blog/${blog.slug}`,
      draft: blog.draft,
    })),
    ...visibleProjects().map((project) => ({
      type: "project" as const,
      title: project.title,
      description: project.description,
      href: `/project/${project.slug}`,
      draft: project.draft,
    })),
  ]
}
