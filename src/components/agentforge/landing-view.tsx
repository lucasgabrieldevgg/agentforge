"use client"

import { useEffect } from "react"

import { Button } from "@/components/ui/button"
import {
  Mic,
  Brain,
  Plug,
  Github,
  ArrowRight,
  Zap,
  ShieldCheck,
  Code2,
  Sparkles,
  Gauge,
  Languages,
  FolderOpen,
} from "lucide-react"

const FREE_APIS = [
  { name: "Vercel", desc: "Hosting + cron", limit: "100GB/mo" },
  { name: "Supabase", desc: "Database + files", limit: "500MB" },
  { name: "OpenRouter", desc: "Free LLMs", limit: "Free tier" },
  { name: "Pyodide (WASM)", desc: "Python in the browser", limit: "Free" },
  { name: "Open-Meteo", desc: "Weather", limit: "Free" },
  { name: "Frankfurter", desc: "Exchange rates", limit: "Free" },
]

const FEATURES = [
  {
    icon: Mic,
    title: "Runs code in the browser",
    desc: "Python artifacts run right in your browser (Pyodide/WASM): see the output, fix it, and send the result back so the agent closes the generate → run → fix loop.",
  },
  {
    icon: Gauge,
    title: "Model benchmark",
    desc: "Run a battery of tasks through the real agent engine and compare models: right tool? right answer? what latency? All measured on the site itself.",
  },
  {
    icon: Brain,
    title: "Thinking in 3 levels",
    desc: "Quick, High and Max. Native-reasoning models (GPT-OSS, Nemotron) are used directly; the rest get synthetic chain-of-thought, shown live while it thinks.",
  },
  {
    icon: Zap,
    title: "Deep Research multi-idioma",
    desc: "Deep Wikipedia research: Quick (1 language), High (3 + related), Max (5 + 5 related). The agent decides on its own when to research.",
  },
  {
    icon: Languages,
    title: "Multilingual",
    desc: "In Auto mode the agent replies in whatever language you write in — or force one of 8 supported languages (PT-BR, EN, ES, FR, DE, IT, JA, ZH).",
  },
  {
    icon: FolderOpen,
    title: "Projects & auto-saving workspace",
    desc: "Each project has its own messages, settings and workspace. Generated code is saved automatically, with HTML preview, Python execution and download.",
  },
  {
    icon: Plug,
    title: "Ferramentas plug-and-play",
    desc: "Weather, calculator, Wikipedia, exchange rates, countries, unit converter, password generator — all free, no key, and every use shows up live in the chat.",
  },
  {
    icon: Sparkles,
    title: "Skills com /comandos",
    desc: "15 Slack/Discord-style skills: /translate, /summarize, /code, /explain, /joke and more. Type / for the menu — the AI also invokes skills on its own when it makes sense.",
  },
  {
    icon: Code2,
    title: "Open source on GitHub",
    desc: "Fork it, change it, run it on your own machine with no time limit (DEMO_MODE=false). Next.js 16, Prisma, Tailwind 4, shadcn/ui — a modern, documented stack.",
  },
]

export function LandingView({ onEnter }: { onEnter: () => void }) {
  useEffect(() => {
    const els = document.querySelectorAll(".reveal")
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach((el) => el.classList.add("is-visible"))
      return
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target) } }),
      { threshold: 0.12 }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
  return (
    <div className="min-h-screen flex flex-col jarvis-grid" id="top">
      {/* Header */}
      <header className="border-b border-border/50 sticky top-0 z-40 bg-background/85 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <img src="/logo.svg" alt="" width={36} height={36} className="rounded-md" />
            <div>
              <h1 className="font-mono font-bold text-lg leading-none">AgentForge</h1>
              <p className="text-[11px] text-muted-foreground font-mono">v0.22.1 — open source demo</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              asChild
              className="font-mono"
            >
              <a
                href="https://github.com/lucasgabrieldevgg/agentforge"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github className="w-4 h-4 mr-1" />
                GitHub
              </a>
            </Button>
            <Button
              size="sm"
              onClick={onEnter}
              className="font-mono glow-primary"
            >
              Open demo
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <main className="flex-1 flex flex-col">
      <section className="flex-1 flex flex-col items-center justify-center px-4 py-20 sm:py-28 relative">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-primary/30 bg-primary/5 text-primary text-xs font-mono">
            <span className="w-1.5 h-1.5 rounded-full bg-primary voice-pulse" />
            Open-source AI agent platform
          </div>
          <h2 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-[-0.03em] leading-[1.02] text-balance">
            Build your own{" "}
            <span className="text-primary text-glow">Jarvis</span>{" "}
            
          </h2>
          <p className="text-lg sm:text-xl text-muted-foreground max-w-[58ch] mx-auto leading-relaxed text-pretty">
            A platform that turns free APIs into tools and skills for a smart agent.
            You paste your keys, it does the rest — researches, executes and creates.
            It even runs on an old phone.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
            <Button
              size="lg"
              onClick={onEnter}
              className="font-mono text-base px-8 glow-primary"
            >
              Try the demo
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="font-mono text-base px-8"
            >
              <a
                href="https://github.com/lucasgabrieldevgg/agentforge"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github className="w-4 h-4 mr-2" />
                View on GitHub
              </a>
            </Button>
          </div>
          <p className="text-xs text-muted-foreground font-mono pt-2">
            Stack: Next.js 16 · Prisma · Tailwind 4 · shadcn/ui · OpenRouter
          </p>
          <p className="text-xs text-amber-300 font-mono pt-1 leading-relaxed max-w-[62ch] mx-auto">
            Free demo: 60s per reply — the agent adapts thinking, tools and code size to the time it has. Clone the repo to run it with no limit.
          </p>
        </div>
      </section>

      {/* Free APIs table */}
      <section className="reveal px-4 py-16 sm:py-20 border-t border-border/40">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-2xl font-bold text-center mb-2">
            All free. For real.
          </h3>
          <p className="text-center text-muted-foreground mb-8 max-w-2xl mx-auto">
            Built on the free tiers of these services. You bring your own keys —
            the platform itself costs nothing to run.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {FREE_APIS.map((api) => (
              <div
                key={api.name}
                className="p-5 rounded-lg border border-border/60 bg-card hover:border-primary/50 hover:bg-accent/40 hover:-translate-y-0.5 transition duration-200 ease-out"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-mono font-semibold text-primary">{api.name}</p>
                    <p className="text-sm text-muted-foreground">{api.desc}</p>
                  </div>
                  <span className="text-[11px] font-mono px-2 py-1 rounded bg-primary/10 text-primary border border-primary/20 whitespace-nowrap">
                    {api.limit}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="reveal px-4 py-16 sm:py-20 border-t border-border/40">
        <div className="max-w-6xl mx-auto">
          <h3 className="text-2xl font-bold text-center mb-2">
            What it does
          </h3>
          <p className="text-center text-muted-foreground mb-10">
            Demo features — there is more on GitHub.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {FEATURES.map((feat) => (
              <div
                key={feat.title}
                className="group p-6 rounded-lg border border-border/60 bg-card hover:border-primary/50 hover:bg-accent/40 hover:-translate-y-0.5 transition duration-200 ease-out"
              >
                <div className="w-10 h-10 rounded-md bg-primary/10 border border-primary/30 flex items-center justify-center mb-4 transition-colors duration-200 group-hover:bg-primary/20">
                  <feat.icon className="w-5 h-5 text-primary" />
                </div>
                <h4 className="font-semibold mb-1">{feat.title}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed max-w-[46ch]">{feat.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA final */}
      <section className="reveal px-4 py-20 sm:py-24 border-t border-border/40">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h3 className="text-3xl font-bold">
            Ready to try it?
          </h3>
          <p className="text-muted-foreground">
            The demo runs right in the browser. To talk to the agent, paste a free
            OpenRouter key (there is a tutorial inside).
          </p>
          <Button
            size="lg"
            onClick={onEnter}
            className="font-mono text-base px-8 glow-primary"
          >
            Open the demo now
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      </main>
      <footer className="mt-auto border-t border-border/40 py-8 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground font-mono">
          <p>AgentForge — built with Next.js</p>
          <p>MIT License · 2026</p>
        </div>
      </footer>
    </div>
  )
}
