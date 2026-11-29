import fs from "node:fs"
import path from "node:path"
import GithubSlugger from "github-slugger"
import parse, { type DOMNode, domToReact, Element } from "html-react-parser"
import { imageSize } from "image-size"
import Image from "next/image"
import Link from "next/link"
import { unified } from "unified"
import remarkParse from "remark-parse"
import remarkGfm from "remark-gfm"
import remarkRehype from "remark-rehype"
import rehypeRaw from "rehype-raw"
import rehypeSlug from "rehype-slug"
import rehypePrismPlus from "rehype-prism-plus"
import rehypeStringify from "rehype-stringify"
import type { TocItem } from "@/lib/content"

const processor = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkRehype, { allowDangerousHtml: true })
  .use(rehypeRaw)
  .use(rehypeSlug)
  .use(rehypePrismPlus, { showLineNumbers: true, ignoreMissing: true })
  .use(rehypeStringify)

function rewriteImagePaths(source: string): string {
  return source
    .replace(/(\]\()(?:\.\.\/)+images\//g, "$1/images/")
    .replace(/(src=["'])(?:\.\.\/)+images\//g, "$1/images/")
}

export function markdownToHtml(source: string): string {
  return String(processor.processSync(rewriteImagePaths(source)))
}

export function extractToc(source: string): TocItem[] {
  const slugger = new GithubSlugger()
  const items: TocItem[] = []
  let inFence = false

  for (const line of source.split("\n")) {
    if (line.trim().startsWith("```")) {
      inFence = !inFence
      continue
    }
    if (inFence) continue
    const match = /^(#{2,4})\s+(.+)$/.exec(line.trim())
    if (!match) continue
    const text = match[2].replace(/[`*_]/g, "").trim()
    items.push({
      depth: match[1].length,
      text,
      id: slugger.slug(text),
    })
  }

  return items
}

function isElement(node: DOMNode): node is Element {
  return node.type === "tag"
}

function localImageSize(src: string): { width: number; height: number } | null {
  if (!src.startsWith("/") || src.startsWith("//")) return null
  const file = path.join(process.cwd(), "public", src)
  if (!fs.existsSync(file)) return null
  const size = imageSize(fs.readFileSync(file))
  if (!size.width || !size.height) return null
  return { width: size.width, height: size.height }
}

export function Markdown({ source, draft = false }: { source: string; draft?: boolean }) {
  const html = markdownToHtml(source)
  let usedDraftTitle = false

  return (
    <>
      {parse(html, {
        replace(node) {
          if (!isElement(node)) return undefined

          if (node.name === "img") {
            const src = node.attribs.src ?? ""
            const alt = node.attribs.alt ?? ""
            const size = localImageSize(src)
            if (size && !src.endsWith(".svg")) {
              return (
                <Image
                  src={src}
                  alt={alt}
                  width={size.width}
                  height={size.height}
                  className="h-auto w-full"
                />
              )
            }
            return <img src={src} alt={alt} className="h-auto w-full" />
          }

          if (node.name === "a") {
            const href = node.attribs.href ?? ""
            const children = domToReact(node.children as DOMNode[])
            const external = /^https?:\/\//.test(href)
            if (href.startsWith("/")) {
              return <Link href={href}>{children}</Link>
            }
            return (
              <a
                href={href}
                target={external ? "_blank" : undefined}
                rel={external ? "noopener noreferrer" : undefined}
              >
                {children}
              </a>
            )
          }

          if (node.name === "h1" && draft && !usedDraftTitle) {
            usedDraftTitle = true
            return (
              <h1>
                <span className="text-[#fc0266]">[Draft] </span>
                {domToReact(node.children as DOMNode[])}
              </h1>
            )
          }

          return undefined
        },
      })}
    </>
  )
}
