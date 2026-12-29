// 보여주기용 더미 데이터입니다. 실제 내용은 이 파일만 수정하면 됩니다.

export type ProfileLink = {
  title: string;
  url: string;
};

export const profile = {
  name: "김클로",
  bio: "세계 최강 바이브 코더",
  // public/ 폴더 기준 경로
  image: "/profile-placeholder.svg",
};

export const links: ProfileLink[] = [
  { title: "블로그", url: "https://example.com/blog" },
  { title: "인스타그램", url: "https://example.com/instagram" },
  { title: "GitHub", url: "https://example.com/github" },
];
