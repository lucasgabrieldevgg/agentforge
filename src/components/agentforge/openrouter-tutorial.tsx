"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  KeyRound,
  ExternalLink,
  Sparkles,
  CheckCircle2,
  DollarSign,
  Zap,
  AlertCircle,
} from "lucide-react"
import { useLang } from "@/stores/lang-store"
import { tr } from "@/lib/i18n"


export function OpenRouterTutorial() {
  const lang = useLang()
  return (
    <Card className="p-4 space-y-4 border-primary/30 bg-primary/5">
      <div className="flex items-start gap-3">
        <KeyRound className="w-5 h-5 text-primary shrink-0 mt-0.5" />
        <div className="space-y-1">
          <h3 className="font-semibold">{tr(lang, "How to get your OpenRouter key (step by step)", "Como obter sua chave OpenRouter (passo a passo)")}</h3>
          <p className="text-sm text-muted-foreground">
            {tr(lang, "OpenRouter is an LLM aggregator. You create a key there and use it here. It has free and paid models.", "A OpenRouter é um agregador de LLMs. Você cria uma chave lá e usa aqui. Tem modelos gratuitos e pagos.")}
          </p>
        </div>
      </div>

      <ol className="space-y-3 text-sm">
        <li className="flex items-start gap-3">
          <span className="w-6 h-6 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center text-xs font-mono text-primary shrink-0">
            1
          </span>
          <div className="space-y-1">
            <p className="font-medium">{tr(lang, "Create an account", "Criar conta")}</p>
            <p className="text-muted-foreground text-xs">
              {tr(lang, "Go to", "Acesse")}{" "}
              <a
                href="https://openrouter.ai/signin"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline font-mono inline-flex items-center gap-1"
              >
                openrouter.ai/signin <ExternalLink className="w-3 h-3" />
              </a>{" "}
              {tr(lang, "and sign in with Google or GitHub (free).", "e faça login com Google ou GitHub (gratuito).")}
            </p>
          </div>
        </li>

        <li className="flex items-start gap-3">
          <span className="w-6 h-6 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center text-xs font-mono text-primary shrink-0">
            2
          </span>
          <div className="space-y-1">
            <p className="font-medium">{tr(lang, "Go to Keys", "Ir em Keys (Chaves)")}</p>
            <p className="text-muted-foreground text-xs">
              {tr(lang, "Click your avatar (top right corner) →", "Clique no seu avatar (canto superior direito) →")}{" "}
              <code className="text-foreground font-mono">Keys</code>. {tr(lang, "Or go directly to:", "Ou acesse direto:")}{" "}
              <a
                href="https://openrouter.ai/keys"
                target="_blank"
                rel="noopener noreferrer"
                className="text-primary hover:underline font-mono inline-flex items-center gap-1"
              >
                openrouter.ai/keys <ExternalLink className="w-3 h-3" />
              </a>
            </p>
          </div>
        </li>

        <li className="flex items-start gap-3">
          <span className="w-6 h-6 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center text-xs font-mono text-primary shrink-0">
            3
          </span>
          <div className="space-y-1">
            <p className="font-medium">{tr(lang, "Create a new key", "Criar nova chave")}</p>
            <p className="text-muted-foreground text-xs">
              {tr(lang, "Click", "Clique em")} <code className="text-foreground font-mono">Create Key</code>. {tr(lang, "Give it a name (e.g. \"AgentForge\"). Copy the key that appears — it starts with", "Dê um nome (ex: \"AgentForge\"). Copie a chave que aparece — ela começa com")}{" "}
              <code className="text-foreground font-mono">sk-or-v1-...</code>
            </p>
            <div className="flex items-start gap-2 p-2 rounded-md bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs">
              <AlertCircle className="w-3 h-3 shrink-0 mt-0.5" />
              <span>
                <strong>{tr(lang, "Important:", "Importante:")}</strong> {tr(lang, "the key is shown only once. Copy it and keep it somewhere safe.", "a chave aparece só uma vez. Copie e guarde em local seguro.")}
              </span>
            </div>
          </div>
        </li>

        <li className="flex items-start gap-3">
          <span className="w-6 h-6 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center text-xs font-mono text-primary shrink-0">
            4
          </span>
          <div className="space-y-1">
            <p className="font-medium">{tr(lang, "Paste the key above", "Colar a chave aqui em cima")}</p>
            <p className="text-muted-foreground text-xs">
              {tr(lang, "Paste it into the", "Cole no campo")} <code className="text-foreground font-mono">{tr(lang, "Paste your key here", "Cole sua chave aqui")}</code> {tr(lang, "field right above this tutorial and click", "logo acima deste tutorial e clique em")} <strong>{tr(lang, "Save", "Salvar")}</strong>.
            </p>
          </div>
        </li>

        <li className="flex items-start gap-3">
          <span className="w-6 h-6 rounded-full bg-primary/10 border border-primary/30 flex items-center justify-center text-xs font-mono text-primary shrink-0">
            5
          </span>
          <div className="space-y-1">
            <p className="font-medium">{tr(lang, "Test it in chat", "Testar no chat")}</p>
            <p className="text-muted-foreground text-xs">
              {tr(lang, "Go back to the", "Volte para a aba")} <strong>{tr(lang, "Agent", "Agente")}</strong> {tr(lang, "tab and send a message. If everything is right, the agent will reply in a few seconds.", "e mande uma mensagem. Se tudo estiver certo, o agente vai responder em poucos segundos.")}
            </p>
          </div>
        </li>
      </ol>

      <div className="border-t border-primary/20 pt-3 space-y-3">
        <h4 className="text-sm font-semibold flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-primary" />
          {tr(lang, "Models available on OpenRouter", "Modelos disponíveis na OpenRouter")}
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Card className="p-3 border-primary/30 bg-primary/5">
            <div className="flex items-center gap-2 mb-2">
              <Zap className="w-4 h-4 text-primary" />
              <p className="font-semibold text-sm">{tr(lang, "Free Models", "Modelos Gratuitos")}</p>
              <Badge variant="outline" className="text-[9px] py-0 px-1 text-primary border-primary/30">
                FREE
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground mb-2">
              {tr(lang, "They cost nothing. They have usage limits (rate limits) but work for testing and light use.", "Não custam nada. Têm limites de uso (rate limits) mas funcionam pra testar e uso leve.")}
            </p>
            <ul className="text-xs space-y-1">
              <li className="flex items-start gap-1">
                <CheckCircle2 className="w-3 h-3 text-primary shrink-0 mt-0.5" />
                <span><code className="font-mono">openai/gpt-oss-20b:free</code> — {tr(lang, "recommended (has thinking)", "recomendado (tem thinking)")}</span>
              </li>
              <li className="flex items-start gap-1">
                <CheckCircle2 className="w-3 h-3 text-primary shrink-0 mt-0.5" />
                <span><code className="font-mono">google/gemma-4-31b-it:free</code></span>
              </li>
              <li className="flex items-start gap-1">
                <CheckCircle2 className="w-3 h-3 text-primary shrink-0 mt-0.5" />
                <span><code className="font-mono">nvidia/nemotron-3-ultra-550b-a55b:free</code></span>
              </li>
              <li className="flex items-start gap-1">
                <CheckCircle2 className="w-3 h-3 text-primary shrink-0 mt-0.5" />
                <span>{tr(lang, "And several others (see in chat)", "E vários outros (veja no chat)")}</span>
              </li>
            </ul>
          </Card>

          <Card className="p-3 border-amber-500/30 bg-amber-500/5">
            <div className="flex items-center gap-2 mb-2">
              <DollarSign className="w-4 h-4 text-amber-400" />
              <p className="font-semibold text-sm">{tr(lang, "Paid Models", "Modelos Pagos")}</p>
              <Badge variant="outline" className="text-[9px] py-0 px-1 text-amber-400 border-amber-500/30">
                {tr(lang, "PAID", "PAGO")}
              </Badge>
            </div>
            <p className="text-xs text-muted-foreground mb-2">
              {tr(lang, "You need to add credits on OpenRouter. They cost fractions of a cent per request.", "Você precisa adicionar créditos na OpenRouter. Custam frações de centavos por requisição.")}
            </p>
            <ul className="text-xs space-y-1">
              <li className="flex items-start gap-1">
                <DollarSign className="w-3 h-3 text-amber-400 shrink-0 mt-0.5" />
                <span><code className="font-mono">anthropic/claude-sonnet-4</code></span>
              </li>
              <li className="flex items-start gap-1">
                <DollarSign className="w-3 h-3 text-amber-400 shrink-0 mt-0.5" />
                <span><code className="font-mono">openai/gpt-5</code></span>
              </li>
              <li className="flex items-start gap-1">
                <DollarSign className="w-3 h-3 text-amber-400 shrink-0 mt-0.5" />
                <span><code className="font-mono">google/gemini-pro-2.5</code></span>
              </li>
              <li className="flex items-start gap-1">
                <DollarSign className="w-3 h-3 text-amber-400 shrink-0 mt-0.5" />
                <span>{tr(lang, "And many others", "E muitos outros")}</span>
              </li>
            </ul>
          </Card>
        </div>

        <div className="text-xs text-muted-foreground bg-secondary/40 p-2 rounded-md border border-border/40">
          <strong className="text-foreground">{tr(lang, "How to add credits (optional):", "Como adicionar créditos (opcional):")}</strong>{" "}
          {tr(lang, "on OpenRouter, click", "na OpenRouter, clique em")} <code className="font-mono">Credits</code> {tr(lang, "in the menu and add via card. Minimum $5. You can set spending limits to avoid surprises.", "no menu e adicione via cartão. Mínimo $5. Você pode definir limites de gasto para evitar surpresas.")}
        </div>

        <Button variant="outline" size="sm" asChild className="font-mono text-xs">
          <a href="https://openrouter.ai/keys" target="_blank" rel="noopener noreferrer">
            <ExternalLink className="w-3 h-3 mr-1" />
            {tr(lang, "Open OpenRouter Keys", "Abrir OpenRouter Keys")}
          </a>
        </Button>
      </div>
    </Card>
  )
}
