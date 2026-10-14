import type { Metadata, Viewport } from "next";
import { Geist, JetBrains_Mono, Instrument_Serif } from "next/font/google";
import { SideRail } from "@/components/SideRail";
import { AmbientAudio } from "@/components/AmbientAudio";
import { EntryGate } from "@/components/EntryGate";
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
  description: "tapped in",
  openGraph: { title: "nero", description: "tapped in" },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${geist.variable} ${jetbrains.variable} ${instrument.variable}`}>
      <body className="scanlines">
        <EntryGate />
        <SideRail />
        <AmbientAudio />
        <div className="pl-12 sm:pl-14">{children}</div>
      </body>
    </html>
  );
}
