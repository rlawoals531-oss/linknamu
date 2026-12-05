import LinkIcon from "@/components/LinkIcon";
import type { LinkItem } from "@/data/profile";

export default function LinkCard({ icon, title, url }: LinkItem) {
  // mailto 링크는 새 탭으로 열면 빈 탭이 남을 수 있어 제외합니다.
  const isWeb = url.startsWith("http");

  return (
    <a
      href={url}
      target={isWeb ? "_blank" : undefined}
      rel={isWeb ? "noopener noreferrer" : undefined}
      className="grid w-full grid-cols-[2.75rem_1fr_2.75rem] items-center rounded-3xl border border-white/70 bg-white/45 p-3 shadow-[0_8px_24px_-12px_rgb(154_82_40/0.28),inset_0_1px_0_rgb(255_255_255/0.8)] backdrop-blur-xl transition duration-200 ease-out hover:-translate-y-0.5 hover:bg-white/65 hover:shadow-[0_14px_30px_-14px_rgb(154_82_40/0.38),inset_0_1px_0_rgb(255_255_255/0.9)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-500 active:translate-y-0 motion-reduce:transform-none motion-reduce:transition-none"
    >
      <span className="flex size-11 items-center justify-center rounded-2xl bg-white/80 shadow-sm">
        <LinkIcon name={icon} />
      </span>
      {/* 좌우 열 너비가 같아 제목이 카드 정중앙에 옵니다. */}
      <span className="text-center font-semibold tracking-tight">{title}</span>
    </a>
  );
}
