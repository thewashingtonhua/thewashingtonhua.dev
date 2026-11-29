import { BrowserViewport } from "@/components/toolbox/BrowserViewport"
import { toolMetadata } from "@/components/toolbox/ToolFrame"

export const metadata = toolMetadata("Viewport")

export default function Page() {
  return <BrowserViewport />
}
