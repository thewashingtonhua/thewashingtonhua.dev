import { BrowserUa } from "@/components/toolbox/BrowserUa"
import { toolMetadata } from "@/components/toolbox/ToolFrame"

export const metadata = toolMetadata("User Agent")

export default function Page() {
  return <BrowserUa />
}
