"use client"

import { useEffect } from "react"

import { Button } from "@/components/ui/button"
import { LanguageButton } from "@/components/agentforge/language-picker"
import { useLang } from "@/stores/lang-store"
import { tr } from "@/lib/i18n"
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
  { name: "Vercel", desc: "Hosting + cron", desc_pt: "Hospedagem + cron", limit: "100GB/mo", limit_pt: "100GB/mês" },
  { name: "Supabase", desc: "Database + files", desc_pt: "Banco de dados + arquivos", limit: "500MB", limit_pt: "500MB" },
  { name: "OpenRouter", desc: "Free LLMs", desc_pt: "LLMs gratuitas", limit: "Free tier", limit_pt: "Plano gratuito" },
  { name: "Pyodide (WASM)", desc: "Python in the browser", desc_pt: "Python no navegador", limit: "Free", limit_pt: "Grátis" },
  { name: "Open-Meteo", desc: "Weather", desc_pt: "Clima", limit: "Free", limit_pt: "Grátis" },
  { name: "Frankfurter", desc: "Exchange rates", desc_pt: "Cotações de moedas", limit: "Free", limit_pt: "Grátis" },
]

const FEATURES = [
  {
    icon: Mic,
    title: "Runs code in the browser",
    desc: "Python artifacts run right in your browser (Pyodide/WASM): see the output, fix it, and send the result back so the agent closes the generate → run → fix loop.",
    title_pt: "Roda código no navegador",
    desc_pt: "Artefatos Python rodam direto no seu navegador (Pyodide/WASM): veja a saída, corrija e envie o resultado de volta pro agente fechar o ciclo gerar → rodar → corrigir.",
  },
  {
    icon: Gauge,
    title: "Model benchmark",
    desc: "Run a battery of tasks through the real agent engine and compare models: right tool? right answer? what latency? All measured on the site itself.",
    title_pt: "Benchmark de modelos",
    desc_pt: "Rode uma bateria de tarefas no motor real do agente e compare modelos: ferramenta certa? resposta certa? qual latência? Tudo medido no próprio site.",
  },
  {
    icon: Brain,
    title: "Thinking in 3 levels",
    desc: "Quick, High and Max. Native-reasoning models (GPT-OSS, Nemotron) are used directly; the rest get synthetic chain-of-thought, shown live while it thinks.",
    title_pt: "Raciocínio em 3 níveis",
    desc_pt: "Quick, High e Max. Modelos com raciocínio nativo (GPT-OSS, Nemotron) são usados direto; os outros recebem chain-of-thought sintético, mostrado ao vivo enquanto pensa.",
  },
  {
    icon: Zap,
    title: "Multilingual Deep Research",
    desc: "Deep Wikipedia research: Quick (1 language), High (3 + related), Max (5 + 5 related). The agent decides on its own when to research.",
    title_pt: "Deep Research multilíngue",
    desc_pt: "Pesquisa profunda na Wikipedia: Quick (1 idioma), High (3 + relacionados), Max (5 + 5 relacionados). O agente decide sozinho quando pesquisar.",
  },
  {
    icon: Languages,
    title: "Multilingual",
    desc: "In Auto mode the agent replies in whatever language you write in — or force one of 8 supported languages (PT-BR, EN, ES, FR, DE, IT, JA, ZH).",
    title_pt: "Multilíngue",
    desc_pt: "No modo Auto o agente responde no idioma em que você escrever — ou force um dos 8 idiomas suportados (PT-BR, EN, ES, FR, DE, IT, JA, ZH).",
  },
  {
    icon: FolderOpen,
    title: "Projects & auto-saving workspace",
    desc: "Each project has its own messages, settings and workspace. Generated code is saved automatically, with HTML preview, Python execution and download.",
    title_pt: "Projetos e workspace que salva sozinho",
    desc_pt: "Cada projeto tem suas mensagens, configurações e workspace. O código gerado é salvo automaticamente, com preview HTML, execução Python e download.",
  },
  {
    icon: Plug,
    title: "Plug-and-play tools",
    desc: "Weather, calculator, Wikipedia, exchange rates, countries, unit converter, password generator — all free, no key, and every use shows up live in the chat.",
    title_pt: "Ferramentas plug-and-play",
    desc_pt: "Clima, calculadora, Wikipedia, cotações, países, conversor de unidades, gerador de senhas — tudo grátis, sem chave, e cada uso aparece ao vivo no chat.",
  },
  {
    icon: Sparkles,
    title: "Skills with /commands",
    desc: "14 Slack/Discord-style skills: /translate, /summarize, /code, /explain, /joke and more. Type / for the menu — the AI also invokes skills on its own when it makes sense.",
    title_pt: "Skills com /comandos",
    desc_pt: "14 skills estilo Slack/Discord: /translate, /summarize, /code, /explain, /joke e mais. Digite / pro menu — a IA também chama skills sozinha quando faz sentido.",
  },
  {
    icon: Code2,
    title: "Open source on GitHub",
    desc: "Fork it, change it, run it on your own machine with no time limit (DEMO_MODE=false). Next.js 16, Prisma, Tailwind 4, shadcn/ui — a modern, documented stack.",
    title_pt: "Open source no GitHub",
    desc_pt: "Faça fork, mude, rode na sua máquina sem limite de tempo (DEMO_MODE=false). Next.js 16, Prisma, Tailwind 4, shadcn/ui — stack moderna e documentada.",
  },
]

const MARQUEE = ["Research", "Run code", "Benchmark", "Skills", "Projects", "8 languages", "Free APIs", "Open source"]
const MARQUEE_PT = ["Pesquisa", "Roda código", "Benchmark", "Skills", "Projetos", "8 idiomas", "APIs grátis", "Open source"]
const STATS = [
  { value: 14, suffix: "", label: "slash skills", label_pt: "skills com /" },
  { value: 8, suffix: "", label: "languages", label_pt: "idiomas" },
  { value: 60, suffix: "s", label: "free demo reply", label_pt: "resposta na demo grátis" },
  { value: 0, suffix: "", label: "cost to run", label_pt: "custo pra rodar", prefix: "$" },
]

export function LandingView({ onEnter }: { onEnter: () => void }) {
  const lang = useLang()
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    const els = document.querySelectorAll(".reveal")
    if (reduced) {
      els.forEach((el) => el.classList.add("is-visible"))
      document.querySelectorAll<HTMLElement>("[data-count]").forEach((el) => {
        el.textContent = (el.dataset.prefix ?? "") + el.dataset.count + (el.dataset.suffix ?? "")
      })
      return
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target) } }),
      { threshold: 0.05, rootMargin: '0px 0px -6% 0px' }
    )
    els.forEach((el) => io.observe(el))
    const revealFallback = window.setTimeout(() => {
      els.forEach((el) => { const r = el.getBoundingClientRect(); if (r.top < window.innerHeight && r.bottom > 0) el.classList.add("is-visible") })
    }, 1800)

    // Counters: rise once, via rAF, when they enter the screen.
    const cio = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (!e.isIntersecting) return
      cio.unobserve(e.target)
      const el = e.target as HTMLElement
      const target = Number(el.dataset.count ?? 0)
      const t0 = performance.now()
      const tick = (t: number) => {
        const k = Math.min(1, (t - t0) / 1100)
        el.textContent = (el.dataset.prefix ?? "") + Math.round(target * (1 - Math.pow(1 - k, 3))) + (el.dataset.suffix ?? "")
        if (k < 1) requestAnimationFrame(tick)
      }
      requestAnimationFrame(tick)
    }), { threshold: 0.2, rootMargin: '0px 0px -6% 0px' })
    document.querySelectorAll("[data-count]").forEach((el) => cio.observe(el))

    const cleanups: Array<() => void> = []
    if (window.matchMedia("(pointer: fine)").matches) {
      // Contained hero parallax: grid/aura follows the pointer via rAF.
      const hero = document.querySelector<HTMLElement>(".forge-hero")
      if (hero) {
        let raf = 0
        const move = (ev: PointerEvent) => {
          cancelAnimationFrame(raf)
          raf = requestAnimationFrame(() => {
            const r = hero.getBoundingClientRect()
            hero.style.setProperty("--mx", String(((ev.clientX - r.left) / r.width - 0.5) * 2))
            hero.style.setProperty("--my", String(((ev.clientY - r.top) / r.height - 0.5) * 2))
          })
        }
        hero.addEventListener("pointermove", move)
        cleanups.push(() => { hero.removeEventListener("pointermove", move); cancelAnimationFrame(raf) })
      }
      // Subtle magnetic CTA (max 4px) + light card tilt (max 3deg).
      document.querySelectorAll<HTMLElement>("[data-magnetic]").forEach((el) => {
        const move = (ev: PointerEvent) => {
          const r = el.getBoundingClientRect()
          el.style.transform = `translate(${((ev.clientX - r.left) / r.width - 0.5) * 8}px, ${((ev.clientY - r.top) / r.height - 0.5) * 6}px)`
        }
        const leave = () => { el.style.transform = "" }
        el.addEventListener("pointermove", move); el.addEventListener("pointerleave", leave)
        cleanups.push(() => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave) })
      })
      document.querySelectorAll<HTMLElement>("[data-tilt]").forEach((el) => {
        const move = (ev: PointerEvent) => {
          const r = el.getBoundingClientRect()
          const x = (ev.clientX - r.left) / r.width - 0.5
          const y = (ev.clientY - r.top) / r.height - 0.5
          el.style.transform = `perspective(720px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-2px)`
        }
        const leave = () => { el.style.transform = "" }
        el.addEventListener("pointermove", move); el.addEventListener("pointerleave", leave)
        cleanups.push(() => { el.removeEventListener("pointermove", move); el.removeEventListener("pointerleave", leave) })
      })
    }
    return () => { window.clearTimeout(revealFallback); io.disconnect(); cio.disconnect(); cleanups.forEach((fn) => fn()) }
  }, [lang])
  return (
    <div className="min-h-screen flex flex-col jarvis-grid" id="top">
      <div className="forge-progress" aria-hidden="true" />
      {/* Header */}
      <header className="border-b border-border/50 sticky top-0 z-40 bg-background/85 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <img src="/logo.svg" alt="" width={36} height={36} className="rounded-md" />
            <div>
              <h1 className="font-mono font-bold text-base sm:text-lg leading-none truncate">AgentForge</h1>
              <p className="hidden sm:block text-[11px] text-muted-foreground font-mono">{tr(lang, "v0.23.0 — open source demo", "v0.23.0 — demo open source")}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <LanguageButton />
            <Button
              variant="ghost"
              size="sm"
              asChild
              className="font-mono forge-link hidden min-[420px]:inline-flex"
            >
              <a
                href="https://github.com/lucsdevgg/agentforge"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github className="w-4 h-4 shrink-0 sm:mr-1" />
                <span className="hidden sm:inline">GitHub</span>
              </a>
            </Button>
            <Button
              size="sm"
              onClick={onEnter}
              className="font-mono glow-primary forge-cta" data-magnetic
            >
              {tr(lang, "Open demo", "Abrir demo")}
              <ArrowRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <main className="flex-1 flex flex-col">
      <section className="forge-hero flex-1 flex flex-col items-center justify-center px-4 py-20 sm:py-28 relative overflow-hidden">
        <div className="forge-aura" aria-hidden="true" />
        <div className="forge-ring" aria-hidden="true" />
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <div className="forge-in inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-primary/30 bg-primary/5 text-primary text-xs font-mono" style={{ "--i": 0 } as React.CSSProperties}>
            <span className="w-1.5 h-1.5 rounded-full bg-primary voice-pulse" />
            {tr(lang, "Open-source AI agent platform", "Plataforma open-source de agentes de IA")}
          </div>
          <h2 className="text-5xl sm:text-6xl md:text-7xl font-bold tracking-[-0.03em] leading-[1.02] text-balance">
            <span className="forge-line" style={{ "--i": 0 } as React.CSSProperties}><span>{tr(lang, "Build your own", "Construa seu próprio")}</span></span>
            <span className="forge-line" style={{ "--i": 1 } as React.CSSProperties}><span className="text-primary text-glow">Jarvis</span></span>
          </h2>
          <p className="forge-in text-lg sm:text-xl text-muted-foreground max-w-[58ch] mx-auto leading-relaxed text-pretty" style={{ "--i": 3 } as React.CSSProperties}>
            {tr(lang, "A platform that turns free APIs into tools and skills for a smart agent. You paste your keys, it does the rest — researches, executes and creates. It even runs on an old phone.", "Uma plataforma que transforma APIs gratuitas em ferramentas e skills pra um agente inteligente. Você cola suas chaves, ele faz o resto — pesquisa, executa e cria. Roda até num celular antigo.")}
          </p>
          <div className="forge-in flex flex-col sm:flex-row gap-3 justify-center pt-4" style={{ "--i": 4 } as React.CSSProperties}>
            <Button
              size="lg"
              onClick={onEnter}
              className="font-mono text-base px-8 glow-primary forge-cta" data-magnetic
            >
              {tr(lang, "Try the demo", "Testar a demo")}
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              asChild
              className="font-mono text-base px-8 forge-cta" data-magnetic
            >
              <a
                href="https://github.com/lucsdevgg/agentforge"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github className="w-4 h-4 mr-2" />
                {tr(lang, "View on GitHub", "Ver no GitHub")}
              </a>
            </Button>
          </div>
          <p className="forge-in text-xs text-muted-foreground font-mono pt-2" style={{ "--i": 5 } as React.CSSProperties}>
            Stack: Next.js 16 · Prisma · Tailwind 4 · shadcn/ui · OpenRouter
          </p>
          <p className="forge-in text-xs text-amber-300 font-mono pt-1 leading-relaxed max-w-[62ch] mx-auto" style={{ "--i": 6 } as React.CSSProperties}>
            {tr(lang, "Free demo: 60s per reply — the agent adapts thinking, tools and code size to the time it has. Clone the repo to run it with no limit.", "Demo gratuita: 60s por resposta — o agente adapta raciocínio, ferramentas e tamanho do código ao tempo que tem. Clone o repo pra rodar sem limite.")}
          </p>
        </div>
      </section>

      <div className="forge-marquee" aria-hidden="true">
        <div className="forge-marquee-track">
          {[...(lang === "pt-BR" ? MARQUEE_PT : MARQUEE), ...(lang === "pt-BR" ? MARQUEE_PT : MARQUEE)].map((word, i) => (
            <span key={i}><b>◆</b>&nbsp;&nbsp;{word}</span>
          ))}
        </div>
      </div>

      <section className="reveal px-4 py-12 sm:py-14">
        <dl className="max-w-5xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
          {STATS.map((stat, i) => (
            <div key={stat.label} className="forge-stat stagger-item" style={{ "--i": i } as React.CSSProperties}>
              <dt className="order-2 text-xs font-mono uppercase tracking-[0.14em] text-muted-foreground">{tr(lang, stat.label, stat.label_pt)}</dt>
              <dd className="text-4xl sm:text-5xl font-bold tracking-tight text-primary">
                <b data-count={stat.value} data-suffix={stat.suffix} data-prefix={stat.prefix ?? ""}>0{stat.suffix}</b>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Free APIs table */}
      <section className="reveal px-4 py-16 sm:py-20 border-t border-border/40">
        <div className="max-w-5xl mx-auto">
          <h3 className="text-2xl font-bold text-center mb-2">
            {tr(lang, "All free. For real.", "Tudo grátis. De verdade.")}
          </h3>
          <p className="text-center text-muted-foreground mb-8 max-w-2xl mx-auto">
            {tr(lang, "Built on the free tiers of these services. You bring your own keys — the platform itself costs nothing to run.", "Construído nos planos gratuitos destes serviços. Você traz suas próprias chaves — a plataforma em si não custa nada pra rodar.")}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {FREE_APIS.map((api, i) => (
              <div
                key={api.name}
                data-tilt style={{ "--i": i } as React.CSSProperties} className="stagger-item forge-card p-5 rounded-lg border border-border/60 bg-card hover:border-primary/50 hover:bg-accent/40"
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="font-mono font-semibold text-primary">{api.name}</p>
                    <p className="text-sm text-muted-foreground">{tr(lang, api.desc, api.desc_pt)}</p>
                  </div>
                  <span className="text-[11px] font-mono px-2 py-1 rounded bg-primary/10 text-primary border border-primary/20 whitespace-nowrap">
                    {tr(lang, api.limit, api.limit_pt)}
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
            {tr(lang, "What it does", "O que ele faz")}
          </h3>
          <p className="text-center text-muted-foreground mb-10">
            {tr(lang, "Demo features — there is more on GitHub.", "Recursos da demo — tem mais no GitHub.")}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {FEATURES.map((feat, i) => (
              <div
                key={feat.title}
                data-tilt style={{ "--i": i % 3 } as React.CSSProperties} className="stagger-item forge-card group p-6 rounded-lg border border-border/60 bg-card hover:border-primary/50 hover:bg-accent/40"
              >
                <div className="forge-icon w-10 h-10 rounded-md bg-primary/10 border border-primary/30 flex items-center justify-center mb-4 group-hover:bg-primary/20">
                  <feat.icon className="w-5 h-5 text-primary" />
                </div>
                <h4 className="font-semibold mb-1">{tr(lang, feat.title, feat.title_pt)}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed max-w-[46ch]">{tr(lang, feat.desc, feat.desc_pt)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="reveal px-4 py-20 sm:py-24 border-t border-border/40">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          <h3 className="text-3xl font-bold">
            {tr(lang, "Ready to try it?", "Pronto pra testar?")}
          </h3>
          <p className="text-muted-foreground">
            {tr(lang, "The demo runs right in the browser. To talk to the agent, paste a free OpenRouter key (there is a tutorial inside).", "A demo roda direto no navegador. Pra falar com o agente, cole uma chave gratuita da OpenRouter (tem um tutorial dentro).")}
          </p>
          <Button
            size="lg"
            onClick={onEnter}
            className="font-mono text-base px-8 glow-primary forge-cta" data-magnetic
          >
            {tr(lang, "Open the demo now", "Abrir a demo agora")}
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      </main>
      <footer className="mt-auto border-t border-border/40 py-8 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-muted-foreground font-mono">
          <p>{tr(lang, "AgentForge — built with Next.js", "AgentForge — feito com Next.js")}</p>
          <p>{tr(lang, "MIT License · 2026", "Licença MIT · 2026")}</p>
        </div>
      </footer>
    </div>
  )
}
