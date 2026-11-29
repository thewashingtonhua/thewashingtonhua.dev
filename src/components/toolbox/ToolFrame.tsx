import type { Metadata } from "next"
import Link from "next/link"
import { Content } from "@/components/Content"

export function toolMetadata(title: string): Metadata {
  return { title: `${title} | 工具` }
}

export function ToolFrame({ id, children }: { id?: string; children: React.ReactNode }) {
  return (
    <Content id={id} className="lab-item">
      <article>
        <Link href="/toolbox" className="back">
          &laquo; Back
        </Link>
        {children}
      </article>
    </Content>
  )
}
