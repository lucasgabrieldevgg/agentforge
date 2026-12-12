import type { Metadata, Viewport } from "next";
import { IBM_Plex_Sans, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

// Identidade FORJA: IBM Plex — tipografia de engenharia (IBM/Bauhaus),
// nada de fonte-default-de-template (Geist/Inter).
const plexSans = IBM_Plex_Sans({
  variable: "--font-plex-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const plexMono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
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
    url: "https://agentforge-blue-zeta.vercel.app",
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
