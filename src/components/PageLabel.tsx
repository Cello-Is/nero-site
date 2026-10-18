import clsx from "clsx";

type Props = {
  label: string;
  title: string;
  subtitle?: string;
  className?: string;
};

export function PageLabel({ label, title, subtitle, className }: Props) {
  return (
    <div className={clsx("flex flex-col gap-1", className)}>
      <span className="font-mono text-xs font-light tracking-tight text-white/55">
        — {label}
      </span>
      <h1 className="text-3xl font-semibold tracking-tight lowercase sm:text-4xl">{title}</h1>
      {subtitle && (
        <p className="mt-1 max-w-[52ch] text-sm leading-relaxed text-white/55">
          {subtitle}
        </p>
      )}
    </div>
  );
}
