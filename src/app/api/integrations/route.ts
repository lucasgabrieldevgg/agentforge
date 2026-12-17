import { NextResponse } from "next/server"
import { db } from "@/lib/db"
import { INTEGRATIONS } from "@/lib/tools/registry"
import { getDemoUserId } from "@/lib/demo-user"
import { isDemoMode } from "@/lib/demo-mode"
import { langFromRequest, tr } from "@/lib/i18n"

export async function GET(req: Request) {
  const lang = langFromRequest(req)
  const userId = await getDemoUserId()
  const userIntegrations = await db.integration.findMany({ where: { userId } })
  const userMap = Object.fromEntries(userIntegrations.map((i) => [i.service, i]))

  const catalog = INTEGRATIONS.map((def) => ({
    service: def.service,
    name: lang === "pt-BR" ? def.name_pt ?? def.name : def.name,
    description:
      lang === "pt-BR" ? def.description_pt ?? def.description : def.description,
    category: def.category,
    icon: def.icon,
    needsApiKey: def.needsApiKey,
    isFree: def.isFree,
    setupUrl: def.setupUrl,
    enabled: userMap[def.service]?.enabled ?? false,
    hasApiKey: false as boolean,
  }))

  // Demo mode: stored keys are never read or revealed, not even
  // which services have one (see lib/demo-mode).
  const apiKeys = isDemoMode() ? [] : await db.apiKey.findMany({ where: { userId } })
  const keySet = new Set(apiKeys.map((k) => k.service))
  for (const item of catalog) {
    const def = INTEGRATIONS.find((d) => d.service === item.service)
    if (def?.apiService) {
      item.hasApiKey = keySet.has(def.apiService)
    }
  }

  return NextResponse.json({ catalog })
}

export async function POST(req: Request) {
  const userId = await getDemoUserId()
  const body = await req.json().catch(() => ({}))
  const { service, enabled } = body as { service: string; enabled: boolean; lang?: string }
  if (!service)
    return NextResponse.json(
      { error: tr(langFromRequest(req, (body as { lang?: string }).lang), "service is required", "service obrigatório") },
      { status: 400 }
    )

  const existing = await db.integration.findUnique({
    where: { userId_service: { userId, service } },
  })
  if (existing) {
    await db.integration.update({
      where: { id: existing.id },
      data: { enabled },
    })
  } else {
    await db.integration.create({
      data: { userId, service, enabled, config: "{}" },
    })
  }
  return NextResponse.json({ ok: true })
}
