import { RobloxAvatar } from "@/components/RobloxAvatar";
import { ConnectionGrid } from "@/components/ConnectionGrid";
import { LiveStatus } from "@/components/LiveStatus";
import { Chip } from "@/components/Chip";
import { NERO, STATUS_CHIPS } from "@/lib/config";

export default function Home() {
  return (
    <main className="mx-auto flex min-h-[100dvh] w-full max-w-[680px] flex-col gap-10 px-5 py-12 sm:px-8 sm:py-16">
      <header className="flex flex-col gap-2">
        <span className="font-mono text-xs text-white/45">— hey there</span>
        <h1 className="text-3xl font-bold tracking-tight lowercase">
          {NERO.brand}
        </h1>
        <p className="font-mono text-xs text-white/50">
          {NERO.username} · {NERO.role}
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          {STATUS_CHIPS.map((s) => (
            <Chip key={s.label} tone={s.tone}>
              {s.label}
            </Chip>
          ))}
        </div>
      </header>

      <p className="max-w-[52ch] text-sm leading-relaxed text-white/60">
        {NERO.bio}
      </p>

      <section className="flex flex-col gap-2">
        <span className="font-mono text-xs text-white/45">— live</span>
        <LiveStatus />
      </section>

      <section className="flex flex-col gap-2">
        <span className="font-mono text-xs text-white/45">— avatar</span>
        <RobloxAvatar />
      </section>

      <ConnectionGrid />
    </main>
  );
}
