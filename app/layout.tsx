import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "PIERO — Lasciatelo bere il caffè",
  description: "Disturba Piero o aiutalo a bere il suo caffè. La battaglia si chiude ogni notte a mezzanotte.",
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"),
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="it"><body>{children}</body></html>;
}