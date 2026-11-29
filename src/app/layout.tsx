import type { Metadata } from "next"
import { SiteFooter } from "@/components/SiteFooter"
import { SiteHeader } from "@/components/SiteHeader"
import { getSearchItems } from "@/lib/content"
import { site } from "@/lib/site"
import "./globals.css"
import "@/styles/article.scss"

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: `%s | ${site.title}`,
  },
  description: site.description,
  keywords: [...site.keywords],
  authors: [{ name: site.author }],
  icons: { icon: "/images/logo.png" },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="zh">
      <body className="bg-black font-sans text-white antialiased">
        <div className="flex min-h-screen flex-col">
          <SiteHeader items={getSearchItems()} />
          <main className="flex-1">{children}</main>
          <SiteFooter />
        </div>
      </body>
    </html>
  )
}
