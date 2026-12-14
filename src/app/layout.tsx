import type { Metadata } from "next";
import "./globals.css";
import { SmoothScrollProvider } from "@/components/motion/SmoothScrollProvider";

export const metadata: Metadata = {
  title: "RailPulse UK v5.1 — End-to-End National Rail Executive Intelligence",
  description:
    "Motion-led full project story & live interactive intelligence suite for UK Train Rides Analytics (31,653 transactions, SQL Server Star Schema, 17 DAX measures, 49 Vector-SVG visuals).",
  openGraph: {
    title: "RailPulse UK v5.1 — National Rail Executive Intelligence",
    description:
      "From raw CSV & SQL Star Schema to 17 DAX measures, 49 Vector-SVG visuals, forensic refund discoveries, and a live 6-page interactive dashboard.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body className="font-sans text-slate-100 antialiased selection:bg-sky-500/30 selection:text-sky-100">
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
