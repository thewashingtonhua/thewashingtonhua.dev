import type { Metadata } from "next"
import { Content } from "@/components/Content"

export const metadata: Metadata = {
  title: "友人",
}

const developers = [
  { url: "https://silvermac.io/", cover: "/images/friend/silvermac.jpg", name: "Sam", desc: ["Autodesk"] },
  { url: "https://lizhiyao.github.io/", cover: "/images/friend/zhiyao.jpg", name: "志遥", desc: ["Alibaba"] },
  { url: "https://infinitescript.com/", cover: "/images/friend/infinite-script.jpg", name: "Dr.Xie", desc: ["Tencent"] },
  { url: "http://www.lucode.net", cover: "/images/friend/lucode.jpg", name: "CodeSun", desc: ["Alibaba"] },
]

const designers = [
  { url: "https://chara.fm/", cover: "/images/friend/chara-fm.jpg", name: "Chara", desc: ["Alibaba"] },
  { url: "https://excitedcosmos.com/", cover: "/images/friend/excited-cosmos.jpg", name: "XinYu Li", desc: ["Alibaba"] },
  { url: "https://wenhaoqi.com/", cover: "/images/friend/wenhaoqi.jpg", name: "Curiosity Wen", desc: ["Alibaba"] },
  { url: "http://vicjiangyu.com/", cover: "/images/friend/vic.jpg", name: "Vic", desc: ["Dlab"] },
]

function FriendGrid({ people }: { people: typeof developers }) {
  return (
    <div className="flex flex-wrap">
      {people.map((friend) => (
        <a
          key={friend.name}
          href={friend.url}
          target="_blank"
          rel="noopener noreferrer"
          className="block w-1/3 px-[15px] pb-[30px] pt-2.5 max-[768px]:w-1/2 max-[480px]:w-full"
        >
          <div className="overflow-hidden rounded-[10px]">
            <img src={friend.cover} alt="" className="block w-full" />
          </div>
          <div className="py-2.5">
            <h3 className="truncate text-lg leading-normal text-white">{friend.name}</h3>
            <ul>
              {friend.desc.map((line) => (
                <li key={line} className="truncate text-sm leading-normal text-muted max-[480px]:text-xs">
                  {line}
                </li>
              ))}
            </ul>
          </div>
        </a>
      ))}
    </div>
  )
}

export default function FriendPage() {
  return (
    <Content id="friends">
      <h1 className="mb-5 mt-[50px] px-[15px] text-[32px] font-thin text-white max-[768px]:mt-5 max-[768px]:text-[28px]">
        Friends
      </h1>
      <h2 className="mb-5 mt-[50px] px-[15px] text-2xl font-thin text-white max-[768px]:mt-5 max-[768px]:text-xl">
        Developers
      </h2>
      <FriendGrid people={developers} />
      <h2 className="mb-5 mt-[50px] px-[15px] text-2xl font-thin text-white max-[768px]:mt-5 max-[768px]:text-xl">
        Designers
      </h2>
      <FriendGrid people={designers} />
    </Content>
  )
}
