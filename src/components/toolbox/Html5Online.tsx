"use client"

import { useEffect, useState } from "react"
import { ToolFrame } from "@/components/toolbox/ToolFrame"

export function Html5Online() {
  const [status, setStatus] = useState("")

  useEffect(() => {
    const update = () => setStatus(navigator.onLine ? "online" : "offline")
    update()
    window.addEventListener("online", update)
    window.addEventListener("offline", update)
    return () => {
      window.removeEventListener("online", update)
      window.removeEventListener("offline", update)
    }
  }, [])

  return (
    <ToolFrame id="tool-html5-online">
      <h1>Online</h1>
      <p>
        Status: <span id="status" className={status}>{status}</span>
      </p>
    </ToolFrame>
  )
}
