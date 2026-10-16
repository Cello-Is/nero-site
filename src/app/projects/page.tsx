import { PageLabel } from "@/components/PageLabel";
import { FEATURED_PROJECT, PAST_PROJECTS } from "@/lib/config";

export const metadata = { title: "projects · nero" };

export default function Projects() {
  return (
    <main id="main" className="mx-auto flex min-h-[100dvh] w-full max-w-[680px] flex-col gap-10 px-5 py-12 sm:px-8 sm:py-16">
      <PageLabel
        label="my work"
        title="projects"
        subtitle="things i've built or helped build. more coming."
      />

      <section className="flex flex-col gap-2">
        <span className="font-mono text-xs text-white/55">— featured</span>
        <div className="rounded-md border border-white/[0.06] bg-white/[0.015] p-4">
          <div className="flex items-baseline justify-between gap-3">
            <h2 className="text-base font-medium lowercase">{FEATURED_PROJECT.name}</h2>
            <span className="font-mono text-xs tabular-nums text-white/40">
              {FEATURED_PROJECT.year}
            </span>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-white/60">
            {FEATURED_PROJECT.description}
          </p>
        </div>
      </section>

      <section className="flex flex-col gap-2">
        <span className="font-mono text-xs text-white/55">— past</span>
        <ul className="flex flex-col divide-y divide-white/[0.06] rounded-md border border-white/[0.06] bg-white/[0.015]">
          {PAST_PROJECTS.map((p) => (
            <li key={p.name} className="flex items-baseline justify-between gap-3 px-4 py-3">
              <div className="flex flex-col gap-1">
                <span className="text-sm text-white/75 lowercase">{p.name}</span>
                <span className="text-xs text-white/45">{p.description}</span>
              </div>
              <span className="font-mono text-xs tabular-nums text-white/40">{p.year}</span>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
