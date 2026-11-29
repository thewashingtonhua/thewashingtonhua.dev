"use client"

import { useRef, useState, type ChangeEvent, type KeyboardEvent } from "react"
import { ToolFrame } from "@/components/toolbox/ToolFrame"

type KeyRecord = {
  id: number
  key: string
  code: string
  keyCode: number
  shiftKey: boolean
  altKey: boolean
  ctrlKey: boolean
  metaKey: boolean
}

const modifiers = [
  { key: "shiftKey", label: "shift" },
  { key: "altKey", label: "alt" },
  { key: "ctrlKey", label: "ctrl" },
  { key: "metaKey", label: "meta" },
] as const

const rowColumns =
  "min-[640px]:grid-cols-[2.75rem_minmax(3.5rem,0.9fr)_minmax(0,1.2fr)_4.5rem_minmax(12.5rem,1.3fr)] min-[640px]:items-center min-[640px]:gap-x-4"

function visibleKey(key: string) {
  if (key === " ") return "Space"
  return key || "—"
}

function Eyebrow({ children }: { children: React.ReactNode }) {
  return <div className="text-[11px] leading-4 text-white/40 min-[640px]:hidden">{children}</div>
}

function Modifier({ on, label }: { on: boolean; label: string }) {
  return (
    <span
      className={`text-[11px] leading-4 min-[640px]:rounded-full min-[640px]:px-2 min-[640px]:py-0.5 min-[640px]:text-xs ${
        on ? "text-white min-[640px]:bg-white/10" : "text-white/40"
      }`}
    >
      {label}
    </span>
  )
}

function KeyRow({ record, number }: { record: KeyRecord; number: number }) {
  return (
    <div
      className={`relative grid grid-cols-1 gap-y-3 border-b border-white/10 px-4 py-3.5 last:border-b-0 min-[640px]:static min-[640px]:gap-y-0 ${rowColumns}`}
    >
      <div className="absolute top-3.5 right-4 text-[11px] leading-4 text-white/40 tabular-nums min-[640px]:static min-[640px]:order-1 min-[640px]:text-sm">
        <span className="min-[640px]:hidden">#</span>
        {number}
      </div>
      <div className="min-w-0 min-[640px]:order-3">
        <Eyebrow>code</Eyebrow>
        <div className="mt-1 text-[32px] leading-none break-all text-white [overflow-wrap:anywhere] min-[640px]:mt-0 min-[640px]:text-sm min-[640px]:leading-5 min-[640px]:text-white/80">
          {record.code || "—"}
        </div>
      </div>
      <div className="grid min-w-0 grid-cols-2 gap-x-4 min-[640px]:contents">
        <div className="min-w-0 min-[640px]:order-2">
          <Eyebrow>key</Eyebrow>
          <div className="mt-1 text-sm leading-5 break-words text-white/80 [overflow-wrap:anywhere] min-[640px]:mt-0 min-[640px]:text-xl min-[640px]:leading-6 min-[640px]:text-white">
            {visibleKey(record.key)}
          </div>
        </div>
        <div className="min-w-0 min-[640px]:order-4">
          <Eyebrow>keyCode</Eyebrow>
          <div className="mt-1 text-sm leading-5 text-white/55 tabular-nums min-[640px]:mt-0">{record.keyCode}</div>
        </div>
      </div>
      <div className="flex min-w-0 flex-wrap gap-x-2.5 min-[640px]:order-5 min-[640px]:gap-1.5">
        {modifiers.map((modifier) => (
          <Modifier key={modifier.key} label={modifier.label} on={record[modifier.key]} />
        ))}
      </div>
    </div>
  )
}

export function BrowserKeyboard() {
  const [value, setValue] = useState("")
  const [records, setRecords] = useState<KeyRecord[]>([])
  const nextId = useRef(0)

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    setValue(event.target.value)
  }

  const handleKeyDown = (event: KeyboardEvent<HTMLInputElement>) => {
    const record: KeyRecord = {
      id: nextId.current++,
      key: event.key,
      code: event.code,
      keyCode: event.keyCode,
      shiftKey: event.shiftKey,
      altKey: event.altKey,
      ctrlKey: event.ctrlKey,
      metaKey: event.metaKey,
    }
    setRecords((current) => [record, ...current].slice(0, 100))
  }

  return (
    <ToolFrame id="tool-browser-keyboard">
      <h1>Keyboard Event</h1>
      <input
        type="text"
        value={value}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        className="mb-7 box-border h-12 w-full rounded-lg border border-white/20 bg-[#111] px-3 font-mono text-base text-white caret-white outline-none focus:border-white/50"
      />
      <section>
        <div className="mb-3 flex items-center justify-between gap-4 border-b border-white/10 pb-2">
          <div className="text-sm text-white">按键记录</div>
          <div className="text-xs text-white/40 tabular-nums">{records.length}</div>
        </div>
        <div className="mb-3 text-xs leading-5 text-white/40">
          keyCode 已废弃。alt 即 Option，meta 即 Cmd / Win。
        </div>
        <div className="overflow-hidden rounded-lg border border-white/10">
          {records.length === 0 ? (
            <div className="px-4 py-6 text-sm text-white/40">在上方输入并按下按键</div>
          ) : (
            <>
              <div
                className={`hidden border-b border-white/10 px-4 py-2 text-[11px] text-white/40 min-[640px]:grid ${rowColumns}`}
              >
                <div>No.</div>
                <div>key</div>
                <div>code</div>
                <div>keyCode</div>
                <div>modifiers</div>
              </div>
              {records.map((record, index) => (
                <KeyRow key={record.id} record={record} number={records.length - index} />
              ))}
            </>
          )}
        </div>
      </section>
    </ToolFrame>
  )
}
