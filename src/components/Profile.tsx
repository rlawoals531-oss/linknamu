import Image from "next/image";
import type { ProfileData } from "@/data/profile";

export default function Profile({ name, bio, image }: ProfileData) {
  return (
    <header className="flex flex-col items-center text-center">
      {/* 흰 테두리 + 따뜻한 색 그림자로 살짝 떠 있는 느낌 */}
      <div className="rounded-full bg-linear-to-b from-white to-orange-100 p-1.5 shadow-[0_18px_40px_-14px_rgb(154_82_40/0.45),0_4px_10px_-4px_rgb(154_82_40/0.2)]">
        <div className="size-36 overflow-hidden rounded-full">
          {/* 확대 기준점은 현재 profile.jpg의 얼굴 위치에 맞춘 값입니다.
              사진을 바꾸면 함께 조정하거나 지워 주세요. */}
          <Image
            src={image}
            alt={`${name} 프로필 사진`}
            width={288}
            height={288}
            preload
            className="size-full origin-[57%_16%] scale-[1.6] object-cover"
          />
        </div>
      </div>
      <h1 className="mt-6 text-[1.7rem] font-bold tracking-tight text-stone-900">
        {name}
      </h1>
      <p className="mt-2.5 text-[0.95rem] leading-relaxed text-balance break-keep text-stone-600">
        {bio}
      </p>
    </header>
  );
}
