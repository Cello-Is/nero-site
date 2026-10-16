import { PageLabel } from "@/components/PageLabel";

export const metadata = { title: "setup · nero" };

const GROUPS = [
  { label: "hardware", items: ["phone only", "whatever works"] },
  { label: "editor",   items: ["VS Code", "nvim on termux"] },
  { label: "shell",    items: ["zsh", "git"] },
] as const;

export default function Setup() {
  return (
    <main id="main" className="mx-auto flex min-h-[100dvh] w-full max-w-[680px] flex-col gap-10 px-5 py-12 sm:px-8 sm:py-16">
      <PageLabel
        label="what i use"
        title="setup"
        subtitle="the hardware and software behind my workflow."
      />
      {GROUPS.map((g) => (
        <section key={g.label} className="flex flex-col gap-2">
          <span className="font-mono text-xs text-white/55">— {g.label}</span>
          <ul className="flex flex-col divide-y divide-white/[0.06] rounded-md border border-white/[0.06] bg-white/[0.015]">
            {g.items.map((item) => (
              <li key={item} className="px-4 py-3 text-sm text-white/70">
                {item}
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  );
}
