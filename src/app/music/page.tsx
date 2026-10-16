import { PageLabel } from "@/components/PageLabel";
import { NowPlaying } from "@/components/NowPlaying";

export const metadata = { title: "music · nero" };

export default function Music() {
  return (
    <main id="main" className="mx-auto flex min-h-[100dvh] w-full max-w-[680px] flex-col gap-10 px-5 py-12 sm:px-8 sm:py-16">
      <PageLabel
        label="what i play"
        title="music"
        subtitle="live from spotify. updates every 15 seconds."
      />
      <section className="flex flex-col gap-2">
        <span className="font-mono text-xs text-white/55">— now playing</span>
        <NowPlaying />
      </section>
    </main>
  );
}
