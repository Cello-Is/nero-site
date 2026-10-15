import Image from "next/image";

export function FandomCard() {
  return (
    <section className="flex flex-col gap-2">
      <span className="font-mono text-xs text-white/45">— into</span>

      <div className="group relative overflow-hidden rounded-lg border border-white/[0.06] bg-white/[0.015] p-3 transition-colors duration-300 hover:border-white/[0.12]">
        <span
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
          style={{
            background:
              "radial-gradient(circle at 12% 50%, rgba(120,90,200,0.12), transparent 60%)",
          }}
        />

        <div className="relative flex items-center gap-4">
          <div
            className="relative size-16 shrink-0 overflow-hidden rounded-md border border-white/[0.06] sm:size-20"
            style={{
              background:
                "linear-gradient(140deg, rgba(60,40,120,1), rgba(20,15,40,1))",
            }}
          >
            <Image
              src="/fandom/iconclover.jpg"
              alt="Black Clover"
              fill
              sizes="80px"
              className="object-cover"
            />
          </div>

          <div className="flex min-w-0 flex-1 flex-col gap-0.5">
            <span className="font-mono text-[0.55rem] uppercase tracking-[0.2em] text-white/35">
              anime
            </span>
            <h3 className="text-base font-medium tracking-tight">
              Black Clover
            </h3>
            <p className="font-mono text-[0.65rem] text-white/45">
              anti-magic · never give up
            </p>
          </div>
        </div>

        <div className="relative mt-3 flex flex-wrap items-center gap-1.5">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.02] py-1 pl-1 pr-2.5">
            <span className="relative size-4 shrink-0 overflow-hidden rounded-full border border-white/[0.1] bg-white/[0.04]">
              <img
                src="/fandom/asta.webp"
                alt="Asta"
                className="absolute inset-0 size-full object-cover"
              />
            </span>
            <span className="font-mono text-[0.65rem] lowercase leading-none text-white/55">
              asta
            </span>
          </span>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.02] py-1 pl-1 pr-2.5">
            <span className="relative size-4 shrink-0 overflow-hidden rounded-full border border-white/[0.1] bg-white/[0.04]">
              <img
                src="/fandom/nero.jpeg"
                alt="Nero"
                className="absolute inset-0 size-full object-cover"
              />
            </span>
            <span className="font-mono text-[0.65rem] lowercase leading-none text-white/55">
              nero
            </span>
          </span>
        </div>
      </div>
    </section>
  );
}
