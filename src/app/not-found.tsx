import Link from "next/link";
import { PageLabel } from "@/components/PageLabel";

export default function NotFound() {
  return (
    <main className="mx-auto flex min-h-[100dvh] w-full max-w-[680px] flex-col justify-center gap-6 px-5 py-12 sm:px-8 sm:py-16">
      <PageLabel label="404" title="not found" subtitle="that page isn't here." />
      <Link
        href="/"
        className="font-mono text-xs text-white/55 underline-offset-4 hover:text-white hover:underline"
      >
        ← back home
      </Link>
    </main>
  );
}
