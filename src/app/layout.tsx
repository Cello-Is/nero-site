import type { Metadata, Viewport } from "next";
import { Geist, JetBrains_Mono, Instrument_Serif } from "next/font/google";
import { SideRail } from "@/components/SideRail";
import { AmbientAudio } from "@/components/AmbientAudio";
import { EntryGate } from "@/components/EntryGate";
import { BackgroundVideo } from "@/components/BackgroundVideo";
import { PageTransition } from "@/components/PageTransition";
import { CommandPalette } from "@/components/CommandPalette";
import { ScrollProgress } from "@/components/ScrollProgress";
import "./globals.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"], display: "swap" });
const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
  weight: ["300", "400", "500"],
});
const instrument = Instrument_Serif({
  variable: "--font-instrument",
  subsets: ["latin"],
  display: "swap",
  weight: "400",
});

export const viewport: Viewport = { themeColor: "#0e0e0e" };

export const metadata: Metadata = {
  title: "nero",
  description: "locked in",
  openGraph: { title: "nero", description: "locked in", url: "https://nerolog.dev", siteName: "nero", type: "website" },
  twitter: { card: "summary_large_image", title: "nero", description: "locked in" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geist.variable} ${jetbrains.variable} ${instrument.variable}`}>
      <body className="scanlines">
      <a
  href="#main"
  className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[300] focus:rounded-md focus:border focus:border-white/20 focus:bg-bg focus:px-3 focus:py-2 focus:font-mono focus:text-xs focus:text-white"
>
  skip to content
</a>
        <BackgroundVideo />
        <EntryGate />
        <SideRail />
        <AmbientAudio />
        <ScrollProgress />
        <CommandPalette />
        <div className="relative z-10 pl-12 sm:pl-14">
          <PageTransition>{children}</PageTransition>
        </div>
      </body>
    </html>
  );
}
