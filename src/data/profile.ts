// 보여주기용 더미 데이터입니다. 실제 내용은 이 파일만 수정하면 됩니다.

export type ProfileLink = {
  title: string;
  url: string;
};

export const profile = {
  name: "이키위",
  bio: "개발자 지망생 키위🥝",
  // 외부 이미지 URL 또는 public/ 폴더 기준 경로
  image: "/profile-kiwi.svg",
};

export const links: ProfileLink[] = [
  { title: "🐙 깃허브", url: "https://github.com/hamos" },
  { title: "📝 블로그", url: "https://www.naver.com" },
  { title: "🎬 유튜브", url: "https://www.youtube.com" },
];
