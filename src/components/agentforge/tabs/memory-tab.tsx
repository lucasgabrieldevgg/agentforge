"use client"

import { Card } from "@/components/ui/card"
import { Brain, Clock, AlertTriangle, Code2 } from "lucide-react"
import { useLang } from "@/stores/lang-store"
import { tr } from "@/lib/i18n"


export function MemoryTab() {
  const lang = useLang()
  return (
    <div className="p-4 sm:p-6 max-w-3xl mx-auto">
      <div className="mb-6 space-y-1">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Brain className="w-6 h-6 text-primary" />
          {tr(lang, "Daily Memory", "Memória Diária")}
        </h2>
        <p className="text-muted-foreground text-sm">
          {tr(lang, "This feature was planned but was removed.", "Este recurso estava planejado mas foi removido.")}
        </p>
      </div>

      <Card className="p-6 border-amber-500/30 bg-amber-500/5 space-y-4">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-6 h-6 text-amber-400 shrink-0 mt-0.5" />
          <div className="space-y-3">
            <h3 className="font-semibold text-lg">{tr(lang, "Feature removed", "Recurso removido")}</h3>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {tr(lang, "Daily Memory was a planned module that would let the agent save conversations into daily TXT files, remembering information between sessions.", "A Memória Diária foi um módulo planejado que permitiria ao agente salvar conversas em arquivos TXT diários, lembrando de informações entre sessões.")}
            </p>
            <p className="text-sm text-muted-foreground leading-relaxed">
              {tr(lang, "It was removed by the developer for significantly increasing the project complexity — both in storage (each user would generate one file per day) and in rotation, search and cleanup logic.", "Foi removido pelo desenvolvedor por aumentar significativamente a complexidade do projeto — tanto em termos de armazenamento (cada usuário geraria um arquivo por dia) quanto em lógica de rotação, busca e limpeza.")}
            </p>
          </div>
        </div>

        <div className="border-t border-amber-500/20 pt-4 space-y-2 text-sm">
          <p className="font-mono text-xs text-muted-foreground uppercase tracking-wider">
            Status
          </p>
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-muted-foreground" />
            <span>{tr(lang, "Planned → implemented → removed (v0.5.0)", "Planejado → implementado → removido (v0.5.0)")}</span>
          </div>
        </div>

        <div className="border-t border-amber-500/20 pt-4 space-y-2 text-sm">
          <p className="font-mono text-xs text-muted-foreground uppercase tracking-wider flex items-center gap-1">
            <Code2 className="w-3 h-3" />
            {tr(lang, "What this changes", "O que isso muda")}
          </p>
          <ul className="space-y-1.5 text-muted-foreground">
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-2 shrink-0" />
              <span>{tr(lang, "The agent does not remember conversations between sessions.", "O agente não lembra de conversas entre sessões.")}</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-2 shrink-0" />
              <span>{tr(lang, "Each conversation starts from scratch (but keeps the current session history).", "Cada conversa começa \"do zero\" (mas mantém o histórico da sessão atual).")}</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-2 shrink-0" />
              <span>{tr(lang, "Less database complexity (DailyLog models are no longer created).", "Menos complexidade no banco de dados (modelos DailyLog não são mais criados).")}</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-2 shrink-0" />
              <span>{tr(lang, "Skills and Tools keep working normally.", "Skills e Tools continuam funcionando normalmente.")}</span>
            </li>
          </ul>
        </div>

        <div className="border-t border-amber-500/20 pt-4 text-xs text-muted-foreground italic">
          {tr(lang, "This tab stays visible to inform users about the removal. It may come back in the future if the complexity is justified.", "Esta aba permanece visível para informar usuários sobre a remoção. Pode ser reposta no futuro se a complexidade for justificada.")}
        </div>
      </Card>
    </div>
  )
}
