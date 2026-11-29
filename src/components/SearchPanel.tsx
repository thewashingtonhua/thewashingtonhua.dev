"use client"

import Link from "next/link"
import { useEffect, useMemo, useState } from "react"
import { DraftPrefix } from "@/components/DraftPrefix"
import type { SearchItem } from "@/lib/content"

interface Match {
  index: number
  char: string
}

function blurSearch(source: string, query: string): { valid: boolean; matches: Match[] } {
  if (!source || !query) return { valid: false, matches: [] }
  const lowerSource = source.toLowerCase()
  const lowerQuery = query.toLowerCase()
  const matches: Match[] = []
  let cursor = -1

  for (const char of lowerQuery) {
    cursor = lowerSource.indexOf(char, cursor + 1)
    if (cursor === -1) return { valid: false, matches: [] }
    matches.push({ index: cursor, char: source[cursor] })
  }

  return { valid: true, matches }
}

function Highlight({ source, matches }: { source: string; matches: Match[] }) {
  if (!matches.length) return source
  const pieces: { highlight: boolean; text: string }[] = []
  const pending = [...matches]

  for (let index = 0; index < source.length; index += 1) {
    const next = pending[0]
    const last = pieces[pieces.length - 1]
    if (next && index === next.index) {
      pending.shift()
      if (last?.highlight) last.text += next.char
      else pieces.push({ highlight: true, text: next.char })
    } else if (last && !last.highlight) {
      last.text += source[index]
    } else {
      pieces.push({ highlight: false, text: source[index] })
    }
  }

  return pieces.map((piece, index) =>
    piece.highlight ? (
      <span key={index} className="bg-white/20 font-bold text-white">
        {piece.text}
      </span>
    ) : (
      <span key={index}>{piece.text}</span>
    ),
  )
}

export function SearchPanel({
  items,
  open,
  query,
  onClose,
}: {
  items: SearchItem[]
  open: boolean
  query: string
  onClose: () => void
}) {
  const [current, setCurrent] = useState(-1)

  const results = useMemo(() => {
    if (!query) return []
    return items.flatMap((item) => {
      const title = blurSearch(item.title, query)
      const description = blurSearch(item.description, query)
      if (!title.valid && !description.valid) return []
      return [{ item, title: title.matches, description: description.matches }]
    })
  }, [items, query])

  useEffect(() => {
    setCurrent(-1)
  }, [query])

  const blogs = results.filter((result) => result.item.type === "blog")
  const projects = results.filter((result) => result.item.type === "project")
  const groups = [
    blogs.length ? { title: "博客", items: blogs } : null,
    projects.length ? { title: "项目", items: projects } : null,
  ].filter((group): group is { title: string; items: typeof results } => Boolean(group))

  return (
    <div
      className={`fixed inset-x-0 bottom-0 top-12 z-30 bg-black transition-opacity duration-300 ${
        open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
      }`}
    >
      <div className="mx-auto h-full w-full max-w-[480px] overflow-y-auto px-4 py-4 max-[1280px]:max-w-[350px]">
        {!query && <p className="pt-16 text-center text-muted">输入标题或简介开始搜索</p>}
        {query && results.length === 0 && <p className="pt-16 text-center text-muted">没有找到相关内容</p>}
        {groups.map((group) => (
          <section key={group.title} className="mb-6">
            <h2 className="px-1 py-3 text-muted">{group.title}</h2>
            <ul>
              {group.items.map((result, index) => {
                const active = current === index && group.items[current]?.item.href === result.item.href
                return (
                  <li
                    key={result.item.href}
                    className={`mt-[15px] rounded-2xl bg-card first:mt-0 ${active ? "bg-card-hover" : ""}`}
                    onMouseEnter={() => setCurrent(index)}
                  >
                    <Link href={result.item.href} onClick={onClose} className="block px-[15px] py-[15px] text-muted">
                      <p>
                        <DraftPrefix draft={result.item.draft} />
                        <Highlight source={result.item.title} matches={result.title} />
                      </p>
                      <p className="mt-1 text-sm">
                        <Highlight source={result.item.description} matches={result.description} />
                      </p>
                    </Link>
                  </li>
                )
              })}
            </ul>
          </section>
        ))}
      </div>
    </div>
  )
}
