"use client"

import platform from "platform"
import { useEffect, useState } from "react"
import { ToolFrame } from "@/components/toolbox/ToolFrame"

type Info = {
  browser: string
  electron: string | null
  os: string
  device: string
  ua: string
}

function joinPresent(parts: Array<string | null | undefined>) {
  const text = parts
    .map((part) => part?.trim())
    .filter((part): part is string => Boolean(part))
    .join(" ")
  return text || "Unknown"
}

function deviceLine(manufacturer?: string | null, product?: string | null) {
  const brand = manufacturer?.trim()
  const name = product?.trim()
  if (brand && name) {
    return name.toLowerCase().includes(brand.toLowerCase()) ? name : `${brand} ${name}`
  }
  return brand || name || "Unknown"
}

function tokenVersion(ua: string, name: string) {
  return new RegExp(`\\b${name}\\/([\\d.]+)`).exec(ua)?.[1]
}

function Row({
  label,
  value,
  pending,
  raw = false,
}: {
  label: string
  value: string
  pending: boolean
  raw?: boolean
}) {
  return (
    <div
      className={
        raw
          ? "grid grid-cols-1 gap-1 border-t border-dashed border-white/15 bg-black px-4 py-4 min-[640px]:grid-cols-[6.5rem_minmax(0,1fr)] min-[640px]:items-baseline min-[640px]:gap-6"
          : "grid grid-cols-1 gap-1 px-4 py-4 min-[640px]:grid-cols-[6.5rem_minmax(0,1fr)] min-[640px]:items-baseline min-[640px]:gap-6"
      }
    >
      <div>
        <div className={raw ? "text-sm text-white/55" : "text-sm text-white/45"}>{label}</div>
        {raw && <div className="mt-1 text-xs text-white/35">用于人工校验</div>}
      </div>
      <div
        className={`min-w-0 font-mono leading-6 break-words [overflow-wrap:anywhere] ${
          raw ? "text-[13px] text-white/70 select-all" : "text-base text-white"
        }`}
      >
        {pending ? "—" : value}
      </div>
    </div>
  )
}

export function BrowserUa() {
  const [info, setInfo] = useState<Info | null>(null)

  useEffect(() => {
    const ua = navigator.userAgent
    const parsed = platform.parse(ua)
    const os = parsed.os
    const osText = os?.family || os?.version ? os.toString() : ""
    const electronVersion = tokenVersion(ua, "Electron")
    const chromeVersion = tokenVersion(ua, "Chrome")
    const isElectron = parsed.name === "Electron" || Boolean(electronVersion)
    const splitElectron = isElectron && Boolean(chromeVersion)
    setInfo({
      browser: splitElectron
        ? `Chrome ${chromeVersion}`
        : joinPresent([parsed.name, parsed.version]),
      electron: splitElectron ? electronVersion || parsed.version || "Unknown" : null,
      os: osText && osText !== "null" ? osText : "Unknown",
      device: deviceLine(parsed.manufacturer, parsed.product),
      ua,
    })
  }, [])

  const pending = info == null

  return (
    <ToolFrame>
      <h1>User Agent</h1>
      <div className="mt-2 overflow-hidden rounded-lg border border-white/10">
        <Row label="浏览器" value={info?.browser ?? ""} pending={pending} />
        {info?.electron && (
          <div className="border-t border-white/10">
            <Row label="Electron" value={info.electron} pending={pending} />
          </div>
        )}
        <div className="border-t border-white/10">
          <Row label="操作系统" value={info?.os ?? ""} pending={pending} />
        </div>
        <div className="border-t border-white/10">
          <Row label="设备" value={info?.device ?? ""} pending={pending} />
        </div>
        <Row label="UA" value={info?.ua ?? ""} pending={pending} raw />
      </div>
    </ToolFrame>
  )
}
