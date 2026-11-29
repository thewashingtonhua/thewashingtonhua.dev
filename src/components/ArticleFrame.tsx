"use client"

import { useEffect, useRef, useState } from "react"
import type { TocItem } from "@/lib/content"

export function ArticleFrame({ toc, children }: { toc: TocItem[]; children: React.ReactNode }) {
  const contentRef = useRef<HTMLDivElement>(null)
  const [offset, setOffset] = useState(0)
  const dev = process.env.NODE_ENV === "development"

  useEffect(() => {
    if (!dev || window.innerWidth < 1280) return
    const onScroll = () => {
      const top = contentRef.current?.getBoundingClientRect().top ?? 0
      setOffset(Math.max(60 - top, 0))
    }
    document.addEventListener("scroll", onScroll, { passive: true })
    return () => document.removeEventListener("scroll", onScroll)
  }, [dev])

  return (
    <div ref={contentRef} className="content-wrapper relative">
      <div className="markdown">{children}</div>
      {dev && toc.length > 0 && (
        <aside className="toc" style={{ transform: `translateY(${offset}px)` }}>
          <ul>
            {toc.map((item) => (
              <li key={item.id} style={{ paddingLeft: `${(item.depth - 2) * 12}px` }}>
                <a href={`#${item.id}`}>{item.text}</a>
              </li>
            ))}
          </ul>
        </aside>
      )}
    </div>
  )
}
