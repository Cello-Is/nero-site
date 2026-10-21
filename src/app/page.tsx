import { RobloxAvatar } from "@/components/RobloxAvatar";
import { ConnectionGrid } from "@/components/ConnectionGrid";
import { ProfileCard } from "@/components/ProfileCard";
import { FandomCard } from "@/components/FandomCard";
import { Reveal } from "@/components/Reveal";

export default function Home() {
  return (
    <main
      id="main"
      className="mx-auto flex min-h-[100dvh] w-full max-w-[680px] flex-col gap-8 px-5 py-8 sm:px-8 sm:py-14"
    >
      <Reveal>
        <ProfileCard />
      </Reveal>

      <Reveal delay={140}>
        <section className="flex flex-col gap-2">
          <RobloxAvatar />
        </section>
      </Reveal>

      <Reveal delay={200}>
        <ConnectionGrid />
      </Reveal>

      <Reveal delay={260}>
        <FandomCard />
      </Reveal>
    </main>
  );
}
