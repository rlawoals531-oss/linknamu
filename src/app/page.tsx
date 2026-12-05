import LinkList from "@/components/LinkList";
import Profile from "@/components/Profile";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-dvh w-full max-w-md flex-col justify-center gap-10 px-7 py-14 sm:gap-12">
      <Profile {...profile} />
      <LinkList links={links} />
    </main>
  );
}
