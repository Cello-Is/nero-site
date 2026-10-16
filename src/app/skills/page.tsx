import { PageLabel } from "@/components/PageLabel";
import { Chip } from "@/components/Chip";
import { SKILLS } from "@/lib/config";

export const metadata = { title: "skills · nero" };

const GROUPS: { label: string; items: readonly string[] }[] = [
  { label: "languages",   items: SKILLS.languages },
  { label: "frameworks",  items: SKILLS.frameworks },
  { label: "tools",       items: SKILLS.tools },
];

export default function Skills() {
  return (
    <main id="main" className="mx-auto flex min-h-[100dvh] w-full max-w-[680px] flex-col gap-10 px-5 py-12 sm:px-8 sm:py-16">
      <PageLabel
        label="what i use"
        title="skills"
        subtitle="languages, frameworks, and tools i reach for."
      />
      {GROUPS.map((g) => (
        <section key={g.label} className="flex flex-col gap-3">
          <span className="font-mono text-xs text-white/55">— {g.label}</span>
          <div className="flex flex-wrap gap-2">
            {g.items.map((s) => (
              <Chip key={s}>{s}</Chip>
            ))}
          </div>
        </section>
      ))}
    </main>
  );
}
