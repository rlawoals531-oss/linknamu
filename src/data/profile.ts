export type ProfileData = {
  name: string;
  bio: string;
  /** public/ 폴더 기준 경로 */
  image: string;
};

export type LinkItem = {
  /** 클릭 수 집계에 사용할 고유 ID */
  id: string;
  title: string;
  url: string;
};

export const profile: ProfileData = {
  name: "김재민",
  bio: "진화하는 트렌드 세터",
  image: "/profile.svg",
};

// TODO: 아래 url은 보여 주기용 더미 값입니다. 실제 주소로 바꿔 주세요.
export const links: LinkItem[] = [
  { id: "github", title: "GitHub", url: "https://github.com/" },
  { id: "linkedin", title: "LinkedIn", url: "https://www.linkedin.com/" },
  { id: "blog", title: "Blog", url: "https://example.com/" },
];
