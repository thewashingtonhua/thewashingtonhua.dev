import { Html5Canvas } from "@/components/toolbox/Html5Canvas"
import { toolMetadata } from "@/components/toolbox/ToolFrame"

export const metadata = toolMetadata("Canvas")

export default function Page() {
  return <Html5Canvas />
}
