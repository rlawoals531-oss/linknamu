import Image from "next/image";
import type { ProfileData } from "@/data/profile";

export default function Profile({ name, bio, image }: ProfileData) {
  return (
    <header className="flex flex-col items-center text-center">
      <Image
        src={image}
        alt={`${name} 프로필 사진`}
        width={160}
        height={160}
        preload
        className="size-40 rounded-full object-cover shadow-md"
      />
      <h1 className="mt-5 text-2xl font-bold">{name}</h1>
      <p className="mt-2 text-stone-600">{bio}</p>
    </header>
  );
}
