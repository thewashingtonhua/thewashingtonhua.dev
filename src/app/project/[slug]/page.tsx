import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { Content } from "@/components/Content"
import { getProject, publishedProjects, visibleProjects } from "@/lib/content"
import { Markdown } from "@/lib/markdown"
import { site } from "@/lib/site"

export const dynamicParams = false

export function generateStaticParams() {
  const projects = process.env.NODE_ENV === "production" ? publishedProjects() : visibleProjects()
  return projects.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) return { title: "404" }
  return {
    title: `${project.title} | 代表作`,
    description: project.description,
    keywords: [...site.keywords],
  }
}

export default async function ProjectPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const project = getProject(slug)
  if (!project) notFound()

  return (
    <Content className="project-post">
      <p className="px-[15px] pb-5 pt-[50px]">
        <Link href="/project" className="text-muted">
          &laquo; 回到项目列表
        </Link>
      </p>
      <article className="markdown px-[15px] pb-[50px] pt-2.5">
        <Markdown source={project.body} draft={project.draft} />
      </article>
    </Content>
  )
}
