import Profile from "@/components/Profile";
import LinkCard from "@/components/LinkCard";

// TODO: 보여 주기용 더미 값입니다. 실제 내용으로 교체하세요.
const profile = {
  name: "홍길동",
  bio: "한 줄 소개를 여기에 적어 주세요",
  imageSrc: "/profile-placeholder.svg",
};

const links = [
  { title: "GitHub", url: "https://github.com/" },
  { title: "LinkedIn", url: "https://www.linkedin.com/" },
  { title: "Blog", url: "https://example.com/" },
];

export default function Home() {
  return (
    <div className="flex flex-1 justify-center bg-zinc-50 px-4 py-10 sm:py-16 dark:bg-black">
      <main className="flex w-full max-w-md flex-col items-center rounded-3xl border-2 border-zinc-900 bg-white px-6 py-12 sm:px-10 dark:border-zinc-100 dark:bg-zinc-950">
        <Profile {...profile} />
        <nav aria-label="링크 목록" className="mt-10 flex w-full flex-col gap-4">
          {links.map((link) => (
            <LinkCard key={link.title} {...link} />
          ))}
        </nav>
      </main>
    </div>
  );
}
