import { BrowserKeyboard } from "@/components/toolbox/BrowserKeyboard"
import { toolMetadata } from "@/components/toolbox/ToolFrame"

export const metadata = toolMetadata("Keyboard")

export default function Page() {
  return <BrowserKeyboard />
}
