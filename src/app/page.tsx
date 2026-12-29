import LinkCard from "@/components/LinkCard";
import Profile from "@/components/Profile";
import { links, profile } from "@/data/profile";

export default function Home() {
  return (
    <main className="flex flex-1 flex-col items-center sm:justify-center sm:py-10">
      <div className="w-full max-w-md px-6 py-14 sm:rounded-3xl sm:border sm:border-zinc-300 sm:px-16 dark:sm:border-zinc-700">
        <Profile name={profile.name} bio={profile.bio} image={profile.image} />
        <ul className="mt-8 flex flex-col gap-6">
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
