import LinkCard from "@/components/LinkCard";
import Profile from "@/components/Profile";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center px-7 py-16 sm:justify-center sm:py-20">
      <div className="w-full max-w-sm">
        <Profile name={profile.name} bio={profile.bio} image={profile.image} />
        <ul className="mt-12 flex flex-col gap-5">
          {links.map((link) => (
            <li key={link.url}>
              <LinkCard title={link.title} url={link.url} />
            </li>
          ))}
        </ul>
      </div>
    </main>
  );
}
