import { Html5Geolocation } from "@/components/toolbox/Html5Geolocation"
import { toolMetadata } from "@/components/toolbox/ToolFrame"

export const metadata = toolMetadata("Geolocation")

export default function Page() {
  return <Html5Geolocation />
}
