import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

// FORGE identity: IBM Plex — engineering typography (IBM/Bauhaus),
// no template-default font (Geist/Inter).
// Self-hosted (OFL) — next/font/google downloads at build time and broke
// the Vercel build when the Google Fonts fetch failed.
const plexSans = localFont({
  variable: "--font-plex-sans",
  src: [
    { path: "./fonts/IBMPlexSans-400.ttf", weight: "400" },
    { path: "./fonts/IBMPlexSans-500.ttf", weight: "500" },
    { path: "./fonts/IBMPlexSans-600.ttf", weight: "600" },
    { path: "./fonts/IBMPlexSans-700.ttf", weight: "700" },
  ],
});

const plexMono = localFont({
  variable: "--font-plex-mono",
  src: [
    { path: "./fonts/IBMPlexMono-400.ttf", weight: "400" },
    { path: "./fonts/IBMPlexMono-500.ttf", weight: "500" },
    { path: "./fonts/IBMPlexMono-600.ttf", weight: "600" },
  ],
});

export const viewport: Viewport = { themeColor: "#0a0e14" };

export const metadata: Metadata = {
  title: "AgentForge — Open-source AI agent platform",
  description:
    "Build your own Jarvis. Connect free APIs, talk by voice, use skills with /commands. Open source on GitHub.",
  keywords: ["Jarvis", "AI agent", "personal assistant", "OpenRouter", "Next.js", "open source"],
  authors: [{ name: "AgentForge" }],
  icons: { icon: "/logo.svg" },
  openGraph: {
    title: "AgentForge — Open-source AI agent platform",
    description: "Build your own Jarvis. Open source, free, with skills and tools.",
    url: "https://agentforge-lucsdevgg.vercel.app",
    siteName: "AgentForge",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body
        className={`${plexSans.variable} ${plexMono.variable} antialiased bg-background text-foreground`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
