import clsx from "clsx";

type Props = {
  children: React.ReactNode;
  tone?: "default" | "live" | "accent";
  className?: string;
};

export function Chip({ children, tone = "default", className }: Props) {
  return (
    <span
      className={clsx(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[0.65rem] tracking-tight",
        tone === "default" && "border-white/[0.08] bg-white/[0.02] text-white/55",
        tone === "live" && "border-emerald-400/20 bg-emerald-400/[0.06] text-emerald-300/85",
        tone === "accent" && "border-white/[0.08] bg-white/[0.03] text-white/70",
        className
      )}
    >
      {tone === "live" && (
        <span className="relative flex size-1.5 shrink-0 items-center justify-center">
          <span className="absolute inline-flex size-1.5 rounded-full bg-emerald-400/50 animate-ping" />
          <span className="relative inline-flex size-1.5 rounded-full bg-emerald-400" />
        </span>
      )}
      {children}
    </span>
  );
}
