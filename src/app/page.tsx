import { RobloxAvatar } from "@/components/RobloxAvatar";
import { ConnectionGrid } from "@/components/ConnectionGrid";
import { ProfileCard } from "@/components/ProfileCard";
import { FandomCard } from "@/components/FandomCard";
import { Reveal } from "@/components/Reveal";
import { NERO } from "@/lib/config";

export default function Home() {
  return (
    <main
      id="main"
      className="mx-auto flex min-h-[100dvh] w-full max-w-[680px] flex-col gap-8 px-5 py-8 sm:px-8 sm:py-14"
    >
      <Reveal>
        <ProfileCard />
      </Reveal>

      <Reveal delay={80}>
        <p className="max-w-[52ch] text-sm leading-relaxed text-white/65">
          {NERO.bio}
        </p>
      </Reveal>

      <Reveal delay={140}>
        <section className="flex flex-col gap-2">
          <span className="font-mono text-xs text-white/55">— avatar</span>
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
