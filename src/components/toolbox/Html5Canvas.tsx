"use client"

import { useEffect, useRef } from "react"
import { ToolFrame } from "@/components/toolbox/ToolFrame"

export function Html5Canvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    const context = canvas?.getContext("2d")
    if (!context) return
    context.fillStyle = "#999"
    context.font = "18px Arial"
    context.fillText("This browser supports canvas.", 25, 100)
  }, [])

  return (
    <ToolFrame>
      <h1>Canvas</h1>
      <canvas ref={canvasRef} height={200} width={300} className="mt-5 bg-[#ddd]">
        Canvas is not supported on this browser
      </canvas>
    </ToolFrame>
  )
}
