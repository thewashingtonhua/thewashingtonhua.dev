"use client"

import { useEffect, useState } from "react"
import { ToolFrame } from "@/components/toolbox/ToolFrame"

interface NetworkInformation extends EventTarget {
  type?: string
  effectiveType?: string
}

export function Html5Connection() {
  const [connectionType, setConnectionType] = useState("unknown")

  useEffect(() => {
    const nav = navigator as Navigator & {
      connection?: NetworkInformation
      mozConnection?: NetworkInformation
      webkitConnection?: NetworkInformation
    }
    const connection = nav.connection || nav.mozConnection || nav.webkitConnection
    const read = () => {
      if (!connection) return
      setConnectionType([connection.type, connection.effectiveType].filter(Boolean).join(" / ") || "unknown")
    }
    read()
    connection?.addEventListener("change", read)
    return () => connection?.removeEventListener("change", read)
  }, [])

  return (
    <ToolFrame>
      <h1>Connection</h1>
      <p>Type: <span id="type">{connectionType}</span></p>
    </ToolFrame>
  )
}
