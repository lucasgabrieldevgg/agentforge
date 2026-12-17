"use client"

import { useEffect, useState } from "react"
import { LandingView } from "@/components/agentforge/landing-view"
import { Dashboard } from "@/components/agentforge/dashboard"
import { LanguagePicker } from "@/components/agentforge/language-picker"
import { useLangStore } from "@/stores/lang-store"

export function AgentForge() {
  // Demo mode — no auth. Either show landing or dashboard.
  const [view, setView] = useState<"landing" | "dashboard">("landing")
  const initLang = useLangStore((s) => s.initLang)

  useEffect(() => {
    initLang()
  }, [initLang])

  return (
    <>
      <LanguagePicker />
      {view === "dashboard" ? (
        <Dashboard onExit={() => setView("landing")} />
      ) : (
        <LandingView onEnter={() => setView("dashboard")} />
      )}
    </>
  )
}
