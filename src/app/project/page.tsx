import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Content } from "@/components/Content"
import { DraftPrefix } from "@/components/DraftPrefix"
import { visibleProjects, type ProjectEntry } from "@/lib/content"

export const metadata: Metadata = {
  title: "项目",
}

function ProjectGroup({ title, projects }: { title: string; projects: ProjectEntry[] }) {
  if (!projects.length) return null
  return (
    <>
      <h2 className="mb-5 mt-[50px] px-[15px] text-2xl font-thin text-white">{title}</h2>
      <div className="mb-10 flex flex-wrap">
        {projects.map((project) => (
          <Link
            key={project.slug}
            href={`/project/${project.slug}`}
            className="block w-1/3 px-[15px] pb-[30px] pt-[15px] max-[768px]:w-1/2 max-[480px]:w-full"
          >
            {project.cover && project.coverWidth && project.coverHeight && (
              <div className="overflow-hidden rounded-[10px]">
                <Image
                  src={project.cover}
                  alt=""
                  width={project.coverWidth}
                  height={project.coverHeight}
                  className="h-auto w-full"
                />
              </div>
            )}
            <div className="py-5">
              <h3 className="mb-2 truncate text-lg text-white">
                <DraftPrefix draft={project.draft} />
                {project.title}
              </h3>
              <p className="truncate text-sm text-muted max-[480px]:text-xs">{project.description}</p>
            </div>
          </Link>
        ))}
      </div>
    </>
  )
}

export default function ProjectPage() {
  const projects = visibleProjects()
  return (
    <Content>
      <h1 className="mb-5 mt-[50px] px-[15px] text-[32px] font-thin text-white max-[768px]:mt-5 max-[768px]:text-[28px]">
        代表作
      </h1>
      <ProjectGroup title="商业作品" projects={projects.filter((project) => project.category === "commercial")} />
      <ProjectGroup title="个人作品" projects={projects.filter((project) => project.category === "individual")} />
    </Content>
  )
}
