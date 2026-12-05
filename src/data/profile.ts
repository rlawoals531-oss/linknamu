export type ProfileData = {
  name: string;
  bio: string;
  /** public/ 폴더 기준 경로 */
  image: string;
};

export type LinkIconName = "instagram" | "gmail" | "github";

export type LinkItem = {
  icon: LinkIconName;
  /** 클릭 수 집계에 사용할 고유 ID */
  id: string;
  title: string;
  url: string;
};

export const profile: ProfileData = {
  name: "김재민",
  bio: "풀스택 개발자:요즘에는 AI 개발에 관심이 많아요",
  image: "/profile.jpg",
};

export const links: LinkItem[] = [
  {
    id: "instagram",
    icon: "instagram",
    title: "인스타그램",
    url: "https://www.instagram.com/jaeminindae_yeah?gwpx=MW1oNDNwZHZiM3IxYw%3D%3D&utm_source=qr",
  },
  {
    id: "email",
    icon: "gmail",
    title: "이메일",
    url: "mailto:rlawoals531@gmail.com",
  },
  {
    id: "github",
    icon: "github",
    title: "깃허브",
    url: "https://github.com/rlawoals531-oss",
  },
];
