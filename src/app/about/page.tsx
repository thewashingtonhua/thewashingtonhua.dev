import type { Metadata } from "next"
import { Content } from "@/components/Content"

export const metadata: Metadata = {
  title: "关于",
}

export default function AboutPage() {
  return (
    <Content id="about">
      <article className="px-[15px]">
        <h1 className="mb-[0.5em] mt-[50px] text-[32px] font-bold leading-normal max-[768px]:text-[28px]">我</h1>
        <img
          src="/images/about/brain.png"
          alt="Code in my left brain. Color in my right brain."
          className="mb-4 w-full rounded-2xl"
        />
        <p className="mb-3 text-base leading-5 text-muted max-[480px]:text-sm">Washington Hua，花名「童话」。</p>
        <p className="mb-3 text-base leading-5 text-muted max-[480px]:text-sm">职业开发者 / 业余设计师 / 摄影爱好者 / 咖啡爱好者</p>
        <p className="mb-3 text-base leading-5 text-muted max-[480px]:text-sm">目前在国内某互联网动物园养动物</p>
        <p className="mb-3 text-base leading-5 text-muted max-[480px]:text-sm">长期拖更原创博客主</p>
        <p className="mb-3 text-base leading-5 text-muted max-[480px]:text-sm">征途是成为「懂设计会开发的产品经理」</p>

        <h2 className="mb-6 mt-[50px] text-[22px] font-bold leading-[30px] max-[768px]:text-2xl">为什么写博客</h2>
        <ul className="mb-3 list-disc pl-5 text-base leading-5 text-muted max-[480px]:text-sm">
          <li className="mb-3">把「以为懂了」的东西讲出来，看是不是真的懂了。</li>
          <li className="mb-3">让自己懂和让别人懂是两个境界。</li>
          <li className="mb-3">找个机会 Review 自己的代码。</li>
          <li className="mb-3">用大白话分享技术内容，为社区贡献一点有价值的内容。</li>
          <li className="mb-3">装逼这事儿没什么说不出口的。</li>
        </ul>

        <h2 className="mb-6 mt-[50px] text-[22px] font-bold leading-[30px] max-[768px]:text-2xl">联系方式</h2>
        <ul className="list-disc pl-5 text-base leading-5 text-muted max-[480px]:text-sm">
          <li className="mb-3">
            Github:{" "}
            <a className="text-white hover:underline" href="https://github.com/thewashingtonhua" target="_blank" rel="noopener noreferrer">
              @thewashingtonhua
            </a>
          </li>
          <li className="mb-3">
            掘金:{" "}
            <a className="text-white hover:underline" href="https://juejin.im/user/57b5967479bc44005e11f313/posts" target="_blank" rel="noopener noreferrer">
              @Washington Hua
            </a>
          </li>
          <li className="mb-3">
            知乎专栏:{" "}
            <a className="text-white hover:underline" href="https://zhuanlan.zhihu.com/thewashingtonhua" target="_blank" rel="noopener noreferrer">
              @童话说
            </a>
          </li>
          <li className="mb-3">微信公众号: 童话说</li>
          <li className="mb-3">微信号: thewashingtonhua</li>
        </ul>
      </article>
    </Content>
  )
}
