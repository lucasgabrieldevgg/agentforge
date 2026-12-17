"use client"

import { useEffect, useRef, useState } from "react"
import { Globe, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { tr, type Lang } from "@/lib/i18n"
import { useLangStore } from "@/stores/lang-store"

const OPTIONS: { value: Lang; label: string }[] = [
  { value: "en", label: "English" },
  { value: "pt-BR", label: "Português (BR)" },
]

/**
 * First-open language picker. Shows once, when no choice is stored yet:
 * English is pre-selected, closing (X / Escape / backdrop) keeps English.
 * Native radio inputs keep keyboard and screen-reader behavior correct.
 */
export function LanguagePicker() {
  const pickerOpen = useLangStore((s) => s.pickerOpen)
  const setLang = useLangStore((s) => s.setLang)
  const dismissPicker = useLangStore((s) => s.dismissPicker)
  const [selected, setSelected] = useState<Lang>("en")
  const [wasOpen, setWasOpen] = useState(false)
  const firstOptionRef = useRef<HTMLInputElement>(null)

  // English is pre-selected every time the picker opens (adjust state
  // during render — official pattern, no effect).
  if (pickerOpen && !wasOpen) {
    setWasOpen(true)
    setSelected("en")
  } else if (!pickerOpen && wasOpen) {
    setWasOpen(false)
  }

  useEffect(() => {
    if (!pickerOpen) return
    firstOptionRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") dismissPicker()
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [pickerOpen, dismissPicker])

  if (!pickerOpen) return null

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-background/80 backdrop-blur-sm px-4"
      onClick={dismissPicker}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="agentforge-lang-title"
        className="w-full max-w-sm rounded-lg border border-border/60 bg-card p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-2">
            <Globe className="w-5 h-5 text-primary" aria-hidden="true" />
            <h2 id="agentforge-lang-title" className="font-mono font-bold text-base">
              Choose your language
            </h2>
          </div>
          <button
            type="button"
            onClick={dismissPicker}
            aria-label="Close — keep English"
            className="p-1.5 -m-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary"
          >
            <X className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
        <p className="mt-1 text-sm text-muted-foreground">Escolha seu idioma</p>

        <div className="mt-5 space-y-2" role="radiogroup" aria-label="Language / Idioma">
          {OPTIONS.map((opt, i) => (
            <label
              key={opt.value}
              className={`flex items-center gap-3 rounded-md border px-4 py-3 cursor-pointer text-sm font-medium transition-colors ${
                selected === opt.value
                  ? "border-primary/60 bg-primary/10 text-foreground"
                  : "border-border/60 text-muted-foreground hover:text-foreground hover:bg-secondary/60"
              }`}
            >
              <input
                ref={i === 0 ? firstOptionRef : undefined}
                type="radio"
                name="agentforge-language"
                value={opt.value}
                checked={selected === opt.value}
                onChange={() => setSelected(opt.value)}
                className="accent-emerald-500"
              />
              {opt.label}
            </label>
          ))}
        </div>

        <Button className="mt-5 w-full font-mono" onClick={() => setLang(selected)}>
          {tr(selected, "Continue", "Continuar")}
        </Button>
      </div>
    </div>
  )
}

/**
 * Header language button (normal flow, never overlaid). Toggles between
 * English and pt-BR immediately, without a reload.
 */
export function LanguageButton({ className = "" }: { className?: string }) {
  const lang = useLangStore((s) => s.lang)
  const setLang = useLangStore((s) => s.setLang)
  const next: Lang = lang === "en" ? "pt-BR" : "en"
  return (
    <Button
      variant="outline"
      size="sm"
      onClick={() => setLang(next)}
      className={`font-mono text-xs shrink-0 ${className}`}
      aria-label={tr(
        lang,
        "Switch language to Português (BR)",
        "Switch language to English"
      )}
      title={tr(lang, "Idioma: English", "Language: Português (BR)")}
    >
      <Globe className="w-3.5 h-3.5 mr-1" aria-hidden="true" />
      {lang === "en" ? "EN" : "PT-BR"}
    </Button>
  )
}
