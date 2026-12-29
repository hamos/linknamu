import Image from "next/image";

type ProfileProps = {
  name: string;
  bio: string;
  image: string;
};

export default function Profile({ name, bio, image }: ProfileProps) {
  return (
    <header className="flex flex-col items-center text-center">
      <Image
        src={image}
        alt={`${name} 프로필 사진`}
        width={144}
        height={144}
        loading="eager"
        className="size-36 rounded-full object-cover shadow-[0_20px_40px_-14px_rgb(0_0_0/0.7),0_4px_10px_-4px_rgb(0_0_0/0.4)] ring-4 ring-white/15"
      />
      <h1 className="mt-7 text-2xl font-bold tracking-tight">{name}</h1>
      <p className="mt-2 text-[15px] leading-relaxed text-muted">{bio}</p>
    </header>
  );
}
