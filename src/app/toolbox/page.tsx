import type { Metadata } from "next"
import Link from "next/link"
import { Content } from "@/components/Content"

export const metadata: Metadata = {
  title: "工具",
}

const tools = [
  { category: "Browser", href: "/toolbox/browser-ua", title: "User Agent" },
  { category: "Browser", href: "/toolbox/browser-viewport", title: "Viewport" },
  { category: "Browser", href: "/toolbox/browser-keyboard", title: "Keyboard Event" },
  { category: "HTML5", href: "/toolbox/html5-canvas", title: "Canvas" },
  { category: "HTML5", href: "/toolbox/html5-geolocation", title: "Geolocation" },
  { category: "HTML5", href: "/toolbox/html5-input", title: "Input Type" },
  { category: "HTML5", href: "/toolbox/html5-connection", title: "Connection" },
  { category: "HTML5", href: "/toolbox/html5-online", title: "Online" },
  { category: "Device", href: "/toolbox/device-data", title: "Device Data" },
]

export default function ToolboxPage() {
  const categories = [...new Set(tools.map((tool) => tool.category))]

  return (
    <Content>
      {categories.map((category, index) => (
        <section key={category}>
          <h1
            className={`mb-5 px-[15px] font-mono text-[32px] text-white max-[768px]:text-[28px] ${
              index === 0 ? "mt-[50px] max-[768px]:mt-5" : ""
            }`}
          >
            {category}
          </h1>
          <div className="mb-5 flex flex-wrap gap-2.5 px-[15px]">
            {tools
              .filter((tool) => tool.category === category)
              .map((tool) => (
                <Link
                  key={tool.href}
                  href={tool.href}
                  className="block w-[calc((100%-20px)/3)] shrink-0 truncate rounded-[10px] bg-card px-2.5 py-[50px] text-center font-mono text-muted hover:bg-card-hover hover:text-white max-[768px]:w-[calc((100%-10px)/2)] max-[480px]:w-full"
                >
                  {tool.title}
                </Link>
              ))}
          </div>
        </section>
      ))}
    </Content>
  )
}
