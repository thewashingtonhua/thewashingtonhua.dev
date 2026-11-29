import Link from "next/link"
import { Content } from "@/components/Content"

const code = `(function whatJustHappened () {
  return \`
    Whatever you are looking for.
    It's not here.
    (any more)
  \`
})()`

export default function NotFound() {
  return (
    <Content id="page-not-found" className="flex h-[calc(100vh-48px)] flex-col items-center justify-center px-[15px]">
      <h1 className="text-4xl text-white">404</h1>
      <pre className="mt-10">
        <code className="whitespace-pre font-mono text-base leading-7 text-muted max-[480px]:text-sm">{code}</code>
      </pre>
      <Link
        href="/"
        className="mt-[50px] rounded border border-white px-[30px] py-[15px] font-mono text-base text-white transition-colors hover:bg-white hover:text-black"
      >
        return
      </Link>
    </Content>
  )
}
