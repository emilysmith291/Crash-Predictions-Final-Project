import type { Metadata } from "next";
import { Inter, Overpass } from "next/font/google";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
// Road-sign typeface (based on Highway Gothic), used for the Crshr wordmark.
const overpass = Overpass({ variable: "--font-overpass", subsets: ["latin"], weight: "800", style: "italic" });

export const metadata: Metadata = {
  title: "Crshr",
  description:
    "Estimate the chance that a vehicle in a reported crash has an occupant killed or seriously injured, from NHTSA CRSS 2020-2024.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} ${overpass.variable} h-full antialiased`}>
      <body className="min-h-full bg-background text-foreground">{children}</body>
    </html>
  );
}
