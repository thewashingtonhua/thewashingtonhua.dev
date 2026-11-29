"use client"

import { useEffect, useState } from "react"
import { ToolFrame } from "@/components/toolbox/ToolFrame"

const errors = [undefined, "service denied", "cannot access geolocation info", "timeout"]

const watchOptions: PositionOptions = { enableHighAccuracy: true }

type Status = "pending" | "ready" | "error"

type Fix = {
  latitude: number
  longitude: number
  accuracy: number
  altitude: number | null
  altitudeAccuracy: number | null
  heading: number | null
  speed: number | null
}

function readFix(coords: GeolocationCoordinates): Fix {
  return {
    latitude: coords.latitude,
    longitude: coords.longitude,
    accuracy: coords.accuracy,
    altitude: coords.altitude,
    altitudeAccuracy: coords.altitudeAccuracy,
    heading: coords.heading,
    speed: coords.speed,
  }
}

function MetricValue({ value, unit }: { value: number | null; unit?: string }) {
  if (value == null || Number.isNaN(value)) {
    return <span className="text-[28px] leading-none text-white/25">—</span>
  }

  const text = String(value)
  const compact = text.length > 12

  return (
    <span
      className={`leading-none tracking-tight text-white tabular-nums ${
        compact ? "text-xl break-words" : "text-[28px]"
      }`}
    >
      {text}
      {unit && <span className="ml-1.5 text-[13px] font-normal text-white/40">{unit}</span>}
    </span>
  )
}

function HemisphereValue({
  value,
  positive,
  negative,
}: {
  value: number | null
  positive: string
  negative: string
}) {
  if (value == null || Number.isNaN(value)) {
    return <span className="text-[28px] leading-none text-white/25">—</span>
  }

  const text = String(Math.abs(value))
  const compact = text.length > 12

  return (
    <span
      className={`leading-none tracking-tight text-white tabular-nums ${
        compact ? "text-xl break-words" : "text-[28px]"
      }`}
    >
      {text}
      <span className="ml-1.5 text-[13px] font-normal text-white/40">°</span>
      <span className="ml-1.5">{value < 0 ? negative : positive}</span>
    </span>
  )
}

function AccuracyLine({ value }: { value: number | null }) {
  return (
    <div className="mt-3 flex min-w-0 flex-wrap items-baseline gap-x-2 gap-y-1 text-[13px] leading-5">
      <span className="text-white/40">Accuracy</span>
      {value == null || Number.isNaN(value) ? (
        <span className="text-white/25">—</span>
      ) : (
        <span className="min-w-0 break-words text-white/70 tabular-nums">
          {String(value)}
          <span className="ml-1 text-white/40">m</span>
        </span>
      )}
    </div>
  )
}

function MetricCard({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="min-w-0 rounded-lg border border-white/10 bg-white/[0.02] px-4 py-3.5">
      <div className="font-mono text-[11px] leading-4 break-words text-white/45">{label}</div>
      <div className="mt-3 font-mono">{children}</div>
    </div>
  )
}

function Group({ title, count, children }: { title: string; count: number; children: React.ReactNode }) {
  return (
    <section className="mt-8 first:mt-2">
      <div className="mb-3 flex items-center justify-between gap-4 border-b border-white/10 pb-2">
        <div className="text-sm text-white">{title}</div>
        <div className="text-xs text-white/40 tabular-nums">{count}</div>
      </div>
      <div className="grid grid-cols-1 gap-3 min-[640px]:grid-cols-2 min-[1280px]:grid-cols-3">{children}</div>
    </section>
  )
}

export function Html5Geolocation() {
  const [fix, setFix] = useState<Fix | null>(null)
  const [error, setError] = useState("")
  const [status, setStatus] = useState<Status>("pending")

  useEffect(() => {
    if (!navigator.geolocation) {
      setStatus("error")
      setError("[Error] Geolocation is not supported on this browser.")
      return
    }

    let active = true
    let watchId: number | undefined

    const stop = () => {
      if (watchId != null) navigator.geolocation.clearWatch(watchId)
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        if (!active) return
        setFix(readFix(position.coords))
        setStatus("ready")
        watchId = navigator.geolocation.watchPosition(
          (next) => {
            if (!active) return
            setFix(readFix(next.coords))
            setError("")
            setStatus("ready")
          },
          (failure) => {
            if (!active) return
            setError(`[Error] ${errors[failure.code] ?? "unknown"}`)
          },
          watchOptions,
        )
        if (!active) stop()
      },
      (failure) => {
        if (!active) return
        setStatus("error")
        setError(`[Error] ${errors[failure.code] ?? "unknown"}`)
      },
      watchOptions,
    )

    return () => {
      active = false
      stop()
    }
  }, [])

  return (
    <ToolFrame>
      <h1>Geolocation</h1>
      {status === "pending" && <div className="mb-4 text-sm text-white/40">正在请求位置…</div>}
      {status === "ready" && !error && <div className="mb-4 text-sm text-white/40">持续监听中</div>}
      {error && (
        <div id="error" className="mb-4 text-sm break-words">
          {error}
        </div>
      )}
      <Group title="经纬海拔" count={3}>
        <MetricCard label="Latitude">
          <HemisphereValue value={fix?.latitude ?? null} positive="N" negative="S" />
          <AccuracyLine value={fix?.accuracy ?? null} />
        </MetricCard>
        <MetricCard label="Longitude">
          <HemisphereValue value={fix?.longitude ?? null} positive="E" negative="W" />
          <AccuracyLine value={fix?.accuracy ?? null} />
        </MetricCard>
        <MetricCard label="Altitude">
          <MetricValue value={fix?.altitude ?? null} unit="m" />
          <AccuracyLine value={fix?.altitudeAccuracy ?? null} />
        </MetricCard>
      </Group>
      <Group title="方向与速度" count={2}>
        <MetricCard label="Heading">
          <MetricValue value={fix?.heading ?? null} unit="°" />
        </MetricCard>
        <MetricCard label="Speed">
          <MetricValue value={fix?.speed ?? null} unit="m/s" />
        </MetricCard>
      </Group>
    </ToolFrame>
  )
}
