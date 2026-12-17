// AgentForge UI i18n.
//
// English is the original/default language of the interface; pt-BR is the
// alternative dictionary. Visible strings are written EN-first at the call
// site via tr(lang, "English", "Português") so the source of truth is the
// English text and the Portuguese translation sits next to it.
//
// The choice persists in localStorage under "agentforge-lang". This key is
// only the UI language — saved data keys (e.g. "agentforge-projects") are
// never renamed or touched by language switching. The per-project agent
// reply language (Auto/EN/PT/ES/...) is a separate setting and is not
// changed here either; it only defaults from the UI language for new
// projects (see chat-tab).

export type Lang = "en" | "pt-BR"

export const LANG_STORAGE_KEY = "agentforge-lang"
export const DEFAULT_LANG: Lang = "en"
export const SUPPORTED_LANGS: Lang[] = ["en", "pt-BR"]

/** Normalize any stored/query value to a supported Lang, or null. */
export function normalizeLang(value: unknown): Lang | null {
  if (typeof value !== "string") return null
  const v = value.trim().toLowerCase()
  if (v === "en" || v.startsWith("en-") || v.startsWith("en_")) return "en"
  if (v === "pt" || v.startsWith("pt-") || v.startsWith("pt_")) return "pt-BR"
  return null
}

/**
 * Resolve the initial UI language from the stored choice.
 * No stored choice -> English default and the first-open picker shows.
 */
export function resolveInitialLang(stored: unknown): {
  lang: Lang
  needsPicker: boolean
} {
  const lang = normalizeLang(stored)
  if (lang) return { lang, needsPicker: false }
  return { lang: DEFAULT_LANG, needsPicker: true }
}

/** EN-first string picker: tr(lang, "Memory", "Memória"). */
export function tr(lang: Lang, en: string, pt: string): string {
  return lang === "pt-BR" ? pt : en
}

/** Value for <html lang>. */
export function htmlLang(lang: Lang): string {
  return lang === "pt-BR" ? "pt-BR" : "en"
}

/** Document title per UI language. */
export function documentTitle(lang: Lang): string {
  return tr(
    lang,
    "AgentForge — Open-source AI agent platform",
    "AgentForge — Plataforma open-source de agentes de IA"
  )
}

/**
 * Pick a localized field from a catalog entry whose English text lives in
 * `field` and whose pt-BR text lives in `${field}_pt` (skills/tools/models
 * registries). Falls back to the English field when no translation exists.
 */
export function localizedField<T extends Record<string, unknown>>(
  entry: T,
  field: string,
  lang: Lang
): string {
  if (lang === "pt-BR") {
    const pt = entry[`${field}_pt`]
    if (typeof pt === "string" && pt.length > 0) return pt
  }
  const en = entry[field]
  return typeof en === "string" ? en : ""
}

/**
 * UI language for an API request: explicit body value wins, then the
 * ?lang= query parameter, then English (the default).
 */
export function langFromRequest(req: Request, bodyLang?: unknown): Lang {
  return (
    normalizeLang(bodyLang) ??
    normalizeLang(new URL(req.url).searchParams.get("lang")) ??
    DEFAULT_LANG
  )
}
