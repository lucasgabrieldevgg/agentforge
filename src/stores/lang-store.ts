"use client"

import { create } from "zustand"
import {
  DEFAULT_LANG,
  LANG_STORAGE_KEY,
  documentTitle,
  htmlLang,
  resolveInitialLang,
  type Lang,
} from "@/lib/i18n"

type LangState = {
  lang: Lang
  /** First-open picker visibility (only when no choice is stored yet). */
  pickerOpen: boolean
  initialized: boolean
  initLang: () => void
  setLang: (lang: Lang) => void
  /** Closing the picker without choosing keeps English (and saves it). */
  dismissPicker: () => void
}

function applyToDocument(lang: Lang) {
  if (typeof document === "undefined") return
  document.documentElement.lang = htmlLang(lang)
  document.title = documentTitle(lang)
}

function persist(lang: Lang) {
  try {
    window.localStorage.setItem(LANG_STORAGE_KEY, lang)
  } catch {
    // Storage unavailable (private mode): language still applies this session.
  }
}

export const useLangStore = create<LangState>((set, get) => ({
  lang: DEFAULT_LANG,
  pickerOpen: false,
  initialized: false,

  initLang: () => {
    if (get().initialized) return
    let stored: string | null = null
    try {
      stored = window.localStorage.getItem(LANG_STORAGE_KEY)
    } catch {
      stored = null
    }
    const { lang, needsPicker } = resolveInitialLang(stored)
    applyToDocument(lang)
    set({ lang, pickerOpen: needsPicker, initialized: true })
  },

  setLang: (lang) => {
    persist(lang)
    applyToDocument(lang)
    set({ lang, pickerOpen: false, initialized: true })
  },

  dismissPicker: () => {
    // Fechar = English: persist the default so the picker shows only once.
    persist(DEFAULT_LANG)
    applyToDocument(DEFAULT_LANG)
    set({ lang: DEFAULT_LANG, pickerOpen: false, initialized: true })
  },
}))

/** Convenience selector hook for components. */
export function useLang(): Lang {
  return useLangStore((s) => s.lang)
}
