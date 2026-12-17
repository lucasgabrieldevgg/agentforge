"use client"

import { useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Skeleton } from "@/components/ui/skeleton"
import { useToast } from "@/hooks/use-toast"
import { useLang } from "@/stores/lang-store"
import { tr } from "@/lib/i18n"

import {
  Clock,
  CloudSun,
  BookOpen,
  Calculator,
  Mail,
  MessageCircle,
  DollarSign,
  Globe,
  Ruler,
  KeyRound,
  ExternalLink,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react"

const ICONS: Record<string, typeof Clock> = {
  Clock,
  CloudSun,
  BookOpen,
  Calculator,
  Mail,
  MessageCircle,
  DollarSign,
  Globe,
  Ruler,
  KeyRound,
}

type CatalogItem = {
  service: string
  name: string
  description: string
  category: string
  icon: string
  needsApiKey: boolean
  isFree: boolean
  setupUrl?: string
  enabled: boolean
  hasApiKey: boolean
}

const CATEGORY_LABELS: Record<string, string> = {
  "built-in": "Built-in",
  weather: "Weather",
  information: "Information",
  utility: "Utilities",
  communication: "Communication",
  productivity: "Productivity",
  knowledge: "Knowledge",
  automation: "Automation",
}
const CATEGORY_LABELS_PT: Record<string, string> = {
  "built-in": "Embutido",
  weather: "Clima",
  information: "Informação",
  utility: "Utilitários",
  communication: "Comunicação",
  productivity: "Produtividade",
  knowledge: "Conhecimento",
  automation: "Automação",
}

export function IntegrationsTab() {
  const lang = useLang()
  const [items, setItems] = useState<CatalogItem[]>([])
  const [loading, setLoading] = useState(true)
  const [toggling, setToggling] = useState<string | null>(null)
  const { toast } = useToast()

  const load = () => {
    setLoading(true)
    fetch(`/api/integrations?lang=${lang}`)
      .then((r) => r.json())
      .then((d) => setItems(d.catalog || []))
      .finally(() => setLoading(false))
  }

  useEffect(() => {
    load()
  }, [lang])

  const toggle = async (service: string, enabled: boolean) => {
    setToggling(service)
    try {
      const res = await fetch("/api/integrations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ service, enabled }),
      })
      if (!res.ok) throw new Error(tr(lang, "Failed to update", "Falha ao atualizar"))
      setItems((prev) =>
        prev.map((i) => (i.service === service ? { ...i, enabled } : i))
      )
      toast({
        title: enabled ? tr(lang, "Tool enabled", "Integração ativada") : tr(lang, "Tool disabled", "Integração desativada"),
        description: service,
      })
    } catch (e) {
      toast({
        title: tr(lang, "Error", "Erro"),
        description: (e as Error).message,
        variant: "destructive",
      })
    } finally {
      setToggling(null)
    }
  }

  const grouped = items.reduce<Record<string, CatalogItem[]>>((acc, item) => {
    ;(acc[item.category] ||= []).push(item)
    return acc
  }, {})

  return (
    <div className="p-4 sm:p-6 max-w-5xl mx-auto">
      <div className="mb-6 space-y-1">
        <h2 className="text-2xl font-bold">{tr(lang, "Tools", "Integrações")}</h2>
        <p className="text-muted-foreground text-sm">
          {tr(lang, "Enable the tools the agent can use. Built-in ones are free and need no key. The others require adding your API key in the \"API Keys\" tab.", "Ative as ferramentas que o agente pode usar. As embutidas são grátis e não precisam de chave. As outras exigem que você adicione sua API key na aba \"API Keys\".")}
        </p>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {[...Array(6)].map((_, i) => (
            <Skeleton key={i} className="h-32" />
          ))}
        </div>
      ) : (
        <div className="space-y-8">
          {Object.entries(grouped).map(([cat, list]) => (
            <div key={cat} className="space-y-3">
              <h3 className="text-sm font-mono text-muted-foreground uppercase tracking-wider">
                {tr(lang, CATEGORY_LABELS[cat] || cat, CATEGORY_LABELS_PT[cat] || cat)}
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {list.map((item) => {
                  const Icon = ICONS[item.icon] || Clock
                  const needsKeyMissing = item.needsApiKey && !item.hasApiKey
                  return (
                    <Card
                      key={item.service}
                      className="p-4 flex flex-col gap-3"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-start gap-3">
                          <div className="w-10 h-10 rounded-md bg-primary/10 border border-primary/30 flex items-center justify-center shrink-0">
                            <Icon className="w-5 h-5 text-primary" />
                          </div>
                          <div className="space-y-1 min-w-0">
                            <div className="flex items-center gap-2 flex-wrap">
                              <h4 className="font-semibold">{item.name}</h4>
                              {item.isFree ? (
                                <Badge variant="outline" className="text-[9px] py-0 px-1 text-primary border-primary/30">
                                  {tr(lang, "FREE", "GRÁTIS")}
                                </Badge>
                              ) : (
                                <Badge variant="outline" className="text-[9px] py-0 px-1">
                                  {tr(lang, "PAID", "PAGO")}
                                </Badge>
                              )}
                            </div>
                            <p className="text-xs text-muted-foreground leading-relaxed">
                              {item.description}
                            </p>
                          </div>
                        </div>
                        <Switch
                          checked={item.enabled}
                          disabled={toggling === item.service}
                          onCheckedChange={(v) => toggle(item.service, v)}
                        />
                      </div>
                      <div className="flex items-center justify-between text-xs">
                        {item.enabled ? (
                          <span className="flex items-center gap-1 text-primary font-mono">
                            <CheckCircle2 className="w-3 h-3" />
                            {tr(lang, "Active", "Ativo")}
                          </span>
                        ) : (
                          <span className="text-muted-foreground font-mono">{tr(lang, "Inactive", "Inativo")}</span>
                        )}
                        {needsKeyMissing && (
                          <span className="flex items-center gap-1 text-amber-400 font-mono">
                            <AlertTriangle className="w-3 h-3" />
                            {tr(lang, "Needs an API key", "Precisa de API key")}
                          </span>
                        )}
                        {item.setupUrl && (
                          <a
                            href={item.setupUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex items-center gap-1 text-primary hover:underline font-mono"
                          >
                            {tr(lang, "Get a key", "Pegar chave")}
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    </Card>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
