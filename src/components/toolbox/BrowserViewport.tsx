"use client"

import { useEffect, useState } from "react"
import { ToolFrame } from "@/components/toolbox/ToolFrame"

type Metric = {
  api: string
  note?: string
  value: string
}

const empty = {
  clientWidth: "",
  clientHeight: "",
  innerWidth: "",
  innerHeight: "",
  outerWidth: "",
  outerHeight: "",
  screenWidth: "",
  screenHeight: "",
  availWidth: "",
  availHeight: "",
  orientation: "",
  deviceXDPI: "",
  ratio: "",
}

function MetricValue({ value }: { value: string }) {
  if (!value) {
    return <span className="text-[28px] leading-none text-white/25">—</span>
  }

  const pixels = value.match(/^(\d+(?:\.\d+)?) px$/)
  if (pixels) {
    return (
      <span className="text-[28px] leading-none tracking-tight text-white tabular-nums">
        {pixels[1]}
        <span className="ml-1.5 text-[13px] font-normal text-white/40">px</span>
      </span>
    )
  }

  if (/^\d+(?:\.\d+)?$/.test(value)) {
    return <span className="text-[28px] leading-none tracking-tight text-white tabular-nums">{value}</span>
  }

  return <span className="text-lg leading-snug break-words text-white">{value}</span>
}

export function BrowserViewport() {
  const [rows, setRows] = useState(empty)

  useEffect(() => {
    const read = () => {
      const screen = window.screen as Screen & {
        deviceXDPI?: number
        mozOrientation?: { type?: string }
        msOrientation?: { type?: string }
      }
      setRows({
        clientWidth: `${document.documentElement.clientWidth} px`,
        clientHeight: `${document.documentElement.clientHeight} px`,
        innerWidth: `${window.innerWidth} px`,
        innerHeight: `${window.innerHeight} px`,
        outerWidth: `${window.outerWidth} px`,
        outerHeight: `${window.outerHeight} px`,
        screenWidth: `${screen.width} px`,
        screenHeight: `${screen.height} px`,
        availWidth: `${screen.availWidth} px`,
        availHeight: `${screen.availHeight} px`,
        orientation: screen.msOrientation?.type || screen.mozOrientation?.type || screen.orientation?.type || "",
        deviceXDPI: screen.deviceXDPI ? `${screen.deviceXDPI} px` : "N/A",
        ratio: String(window.devicePixelRatio),
      })
    }
    read()
    window.addEventListener("resize", read)
    return () => window.removeEventListener("resize", read)
  }, [])

  const groups: { title: string; items: Metric[] }[] = [
    {
      title: "Content",
      items: [
        { api: "document.documentElement.clientWidth", note: "No ScrollBar", value: rows.clientWidth },
        { api: "document.documentElement.clientHeight", note: "No TopBar, No DevTool", value: rows.clientHeight },
      ],
    },
    {
      title: "Browser",
      items: [
        { api: "window.innerWidth", value: rows.innerWidth },
        { api: "window.innerHeight", note: "No TopBar, No DevTool", value: rows.innerHeight },
        { api: "window.outerWidth", value: rows.outerWidth },
        { api: "window.outerHeight", value: rows.outerHeight },
      ],
    },
    {
      title: "Device",
      items: [
        { api: "window.screen.width", value: rows.screenWidth },
        { api: "window.screen.height", value: rows.screenHeight },
        { api: "window.screen.availWidth", value: rows.availWidth },
        { api: "window.screen.availHeight", note: "No TopBar", value: rows.availHeight },
        { api: "window.screen.orientation", value: rows.orientation },
        { api: "window.screen.deviceXDPI", note: "IE Only", value: rows.deviceXDPI },
        { api: "window.devicePixelRatio", value: rows.ratio },
      ],
    },
  ]

  return (
    <ToolFrame>
      <h1>Viewport</h1>
      {groups.map((group) => (
        <section key={group.title} className="mt-8 first:mt-2">
          <div className="mb-3 flex items-center justify-between gap-4 border-b border-white/10 pb-2">
            <div className="text-sm text-white">{group.title}</div>
            <div className="text-xs text-white/40 tabular-nums">{group.items.length}</div>
          </div>
          <div className="grid grid-cols-1 gap-3 min-[640px]:grid-cols-2 min-[1280px]:grid-cols-3">
            {group.items.map((item) => (
              <div
                key={item.api}
                className="min-w-0 rounded-lg border border-white/10 bg-white/[0.02] px-4 py-3.5 transition-colors hover:border-white/20"
              >
                <div className="font-mono text-[11px] leading-4 break-all text-white/45">{item.api}</div>
                <div className="mt-3 font-mono">
                  <MetricValue value={item.value} />
                </div>
                {item.note && <div className="mt-2 text-xs text-white/40">{item.note}</div>}
              </div>
            ))}
          </div>
        </section>
      ))}
    </ToolFrame>
  )
}
