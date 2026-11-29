"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { SearchPanel } from "@/components/SearchPanel"
import { menus } from "@/lib/site"
import type { SearchItem } from "@/lib/content"

function isActive(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`)
}

export function SiteHeader({ items }: { items: SearchItem[] }) {
  const pathname = usePathname()
  const [menuOpen, setMenuOpen] = useState(false)
  const [searching, setSearching] = useState(false)
  const [query, setQuery] = useState("")

  useEffect(() => {
    document.body.classList.toggle("overflow-hidden", menuOpen || searching)
    return () => document.body.classList.remove("overflow-hidden")
  }, [menuOpen, searching])

  useEffect(() => {
    setMenuOpen(false)
    setSearching(false)
    setQuery("")
  }, [pathname])

  return (
    <header className="shrink-0">
      <div className="fixed inset-x-0 top-0 z-20 h-12 bg-black shadow-[0_2px_4px_rgba(0,0,0,0.5)]">
        <div className="flex h-full items-center justify-between px-[30px] max-[1280px]:px-[15px]">
          <Link href="/" className="flex h-12 items-center">
            <img src="/images/logo.png" alt="" className="h-8 w-auto rounded-full" />
            <span className="ml-[15px] text-xl leading-[48px] text-white max-[1280px]:hidden">童话说</span>
          </Link>

          <nav className="max-[1280px]:hidden">
            <ul className="flex items-center gap-[30px]">
              {menus.map((menu) => (
                <li key={menu.href}>
                  <Link
                    href={menu.href}
                    className={`block h-10 text-base leading-10 transition-colors ${
                      isActive(pathname, menu.href) ? "text-white" : "text-muted hover:text-white"
                    }`}
                  >
                    {menu.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <button
            type="button"
            aria-label={menuOpen ? "关闭菜单" : "打开菜单"}
            aria-expanded={menuOpen}
            onClick={() => {
              setSearching(false)
              setMenuOpen((open) => !open)
            }}
            className={`relative hidden h-4 w-[22px] border-y-2 transition-[border-color] duration-300 max-[1280px]:block ${
              menuOpen ? "border-transparent" : "border-white"
            }`}
          >
            <span
              className={`absolute left-1/2 top-1/2 h-0.5 w-full -translate-x-1/2 -translate-y-1/2 bg-white transition-transform ${
                menuOpen ? "-rotate-45" : ""
              }`}
            />
            <span
              className={`absolute left-1/2 top-1/2 h-0.5 w-full -translate-x-1/2 -translate-y-1/2 bg-white transition-transform ${
                menuOpen ? "rotate-45" : ""
              }`}
            />
          </button>
        </div>

        <div
          className={`pointer-events-none absolute inset-0 flex items-center justify-center ${
            searching || query ? "pointer-events-auto bg-black" : ""
          }`}
        >
          <form
            className="flex h-[30px] w-full max-w-[350px] items-center rounded-full bg-card px-[15px] max-[480px]:max-w-[calc(100vw-130px)]"
            onSubmit={(event) => event.preventDefault()}
          >
            <svg viewBox="0 0 24 24" className="mr-2 h-3.5 w-3.5 shrink-0 fill-[#333]" aria-hidden="true">
              <path d="M15.5 14h-.79l-.28-.27A6.47 6.47 0 0 0 16 9.5 6.5 6.5 0 1 0 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z" />
            </svg>
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              onFocus={() => {
                setMenuOpen(false)
                setSearching(true)
              }}
              onKeyDown={(event) => {
                if (event.key === "Escape") {
                  setQuery("")
                  setSearching(false)
                  event.currentTarget.blur()
                }
              }}
              placeholder="搜索「童话说」"
              className="h-full min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-white/30"
            />
            {(searching || query) && (
              <button
                type="button"
                className="shrink-0 pl-2.5 text-sm text-muted"
                onClick={() => {
                  setQuery("")
                  setSearching(false)
                }}
              >
                取消
              </button>
            )}
          </form>
        </div>
      </div>
      <div className="h-12" />

      <nav
        className={`fixed inset-x-0 bottom-0 top-12 z-10 flex items-center justify-center bg-[rgba(32,30,30,0.88)] backdrop-blur-xl transition-opacity duration-[660ms] min-[1281px]:hidden ${
          menuOpen ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"
        }`}
      >
        <ul className="flex flex-col items-center gap-[15px]">
          {menus.map((menu) => (
            <li key={menu.href}>
              <Link
                href={menu.href}
                onClick={() => setMenuOpen(false)}
                className={`block w-[180px] text-center ${
                  isActive(pathname, menu.href)
                    ? "text-2xl font-bold text-white"
                    : "h-10 text-base leading-10 text-faint"
                }`}
              >
                {menu.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      <SearchPanel
        items={items}
        open={searching || query.length > 0}
        query={query}
        onClose={() => {
          setQuery("")
          setSearching(false)
        }}
      />
    </header>
  )
}
