import { PageLabel } from "@/components/PageLabel";

export const metadata = { title: "music · nero" };

export default function Music() {
  return (
    <main className="mx-auto flex min-h-[100dvh] w-full max-w-[680px] flex-col gap-10 px-5 py-12 sm:px-8 sm:py-16">
      <PageLabel
        label="what i play"
        title="music"
        subtitle="what's on repeat. spotify integration coming."
      />
      <div className="rounded-md border border-white/[0.06] bg-white/[0.015] p-6 text-center">
        <span className="font-mono text-xs text-white/40">no tracks yet</span>
      </div>
    </main>
  );
}
