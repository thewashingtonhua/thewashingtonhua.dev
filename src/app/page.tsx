import dayjs from "dayjs"
import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { Content } from "@/components/Content"
import { publishedBlogs } from "@/lib/content"
import { site } from "@/lib/site"

export const metadata: Metadata = {
  title: { absolute: site.title },
}

export default function HomePage() {
  const latest = publishedBlogs().find((blog) => blog.date) ?? publishedBlogs()[0]

  return (
    <Content>
      <div className="relative">
        <header className="mt-[50px] flex items-end justify-between px-[15px] py-2.5 max-[480px]:mt-5">
          <p className="text-[28px] leading-8 text-white">最新博客</p>
          <Link href="/blog" className="text-base leading-8 text-muted">
            查看全部 &raquo;
          </Link>
        </header>
        {latest && (
          <section className="mb-10 max-[480px]:mb-5">
            <Link href={`/blog/${latest.slug}`} className="block px-[15px] py-[15px]">
              {latest.cover && latest.coverWidth && latest.coverHeight && (
                <div className="overflow-hidden rounded-2xl">
                  <Image
                    src={latest.cover}
                    alt=""
                    width={latest.coverWidth}
                    height={latest.coverHeight}
                    priority
                    className="h-auto w-full"
                  />
                </div>
              )}
              <div className="py-2.5">
                <h2 className="mb-3 text-[22px] font-bold leading-snug max-[480px]:text-xl">{latest.title}</h2>
                <p className="mb-2.5 text-sm leading-snug text-muted">{latest.description}</p>
                {latest.date && (
                  <time dateTime={latest.date} className="text-sm text-muted">
                    {dayjs(latest.date).format("MMM DD, YYYY")}
                  </time>
                )}
              </div>
            </Link>
          </section>
        )}
      </div>
    </Content>
  )
}
