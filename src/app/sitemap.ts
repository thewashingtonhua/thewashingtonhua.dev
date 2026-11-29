import type { MetadataRoute } from "next"
import { publishedBlogs, publishedProjects } from "@/lib/content"
import { site } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = ["", "/blog", "/project", "/toolbox", "/friend", "/about"].map((path) => ({
    url: `${site.url}${path || "/"}`,
  }))
  const tools = [
    "browser-ua",
    "browser-viewport",
    "browser-keyboard",
    "html5-canvas",
    "html5-geolocation",
    "html5-input",
    "html5-connection",
    "html5-online",
    "device-data",
  ].map((slug) => ({ url: `${site.url}/toolbox/${slug}` }))

  return [
    ...staticRoutes,
    ...publishedBlogs().map((blog) => ({ url: `${site.url}/blog/${blog.slug}` })),
    ...publishedProjects().map((project) => ({ url: `${site.url}/project/${project.slug}` })),
    ...tools,
  ]
}
