import { PageLabel } from "@/components/PageLabel";
import { CONNECTIONS, NERO } from "@/lib/config";

export const metadata = { title: "contact · nero" };

export default function Contact() {
  const discord = CONNECTIONS.find((c) => c.label === "Discord");
  const email = CONNECTIONS.find((c) => c.label === "Email");

  return (
    <main id="main" className="mx-auto flex min-h-[100dvh] w-full max-w-[680px] flex-col gap-10 px-5 py-12 sm:px-8 sm:py-16">
      <PageLabel
        label="get in touch"
        title="contact"
        subtitle="open for collabs, questions, or a hello."
      />

      {discord && (
        <a
          href={discord.href}
          target="_blank"
          rel="noreferrer"
          className="group flex flex-col gap-2 rounded-md border border-white/[0.06] bg-white/[0.015] p-4 transition-colors hover:border-white/[0.12] hover:bg-white/[0.03]"
        >
          <span className="font-mono text-xs text-white/55">— fastest</span>
          <div className="flex items-baseline justify-between gap-3">
            <span className="text-sm text-white/85">Discord</span>
            <span className="font-mono text-xs text-white/55 group-hover:text-white/80">
              {discord.handle}
            </span>
          </div>
        </a>
      )}

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        {email && (
          <a
            href={email.href}
            className="flex flex-col gap-2 rounded-md border border-white/[0.06] bg-white/[0.015] p-4 transition-colors hover:border-white/[0.12] hover:bg-white/[0.03]"
          >
            <span className="font-mono text-xs text-white/55">— email</span>
            <span className="font-mono text-xs text-white/70">{email.handle}</span>
          </a>
        )}
      </div>

      <p className="font-mono text-xs text-white/40">
        timezone · {NERO.timezone}
      </p>
    </main>
  );
}
