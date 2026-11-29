import fs from "node:fs"
import path from "node:path"
import type { NextConfig } from "next"
import matter from "gray-matter"

function draftFiles(): string[] {
  const files: string[] = []

  const walk = (dir: string) => {
    if (!fs.existsSync(dir)) return
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name)
      if (entry.isDirectory()) {
        walk(full)
        continue
      }
      if (!entry.name.endsWith(".md")) continue
      const { data } = matter(fs.readFileSync(full, "utf8"))
      if (data.draft === true) {
        files.push(`./${full.split(path.sep).join("/")}`)
      }
    }
  }

  walk("content/blog")
  walk("content/projects")
  return files
}

const nextConfig: NextConfig = {
  outputFileTracingExcludes: {
    "*": draftFiles(),
  },
}

export default nextConfig
