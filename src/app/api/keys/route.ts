import { NextResponse } from "next/server"
import { db } from "@/lib/db"
import { INTEGRATION_MAP } from "@/lib/tools/registry"
import { getDemoUserId } from "@/lib/demo-user"
import { isDemoMode, demoKeysMessage } from "@/lib/demo-mode"
import { langFromRequest, tr, type Lang } from "@/lib/i18n"

// API keys are sensitive settings. The public demo has no auth and a
// single shared demo user, so in demo mode keys are never listed,
// stored, changed or deleted through this API — otherwise any
// visitor could read (partially), overwrite or erase someone else's
// key and spend their quota. Self-hosters set DEMO_MODE=false.

function demoBlocked(lang: Lang) {
  return NextResponse.json(
    { error: demoKeysMessage(lang), demoMode: true },
    { status: 403 }
  )
}

export async function GET(req: Request) {
  const lang = langFromRequest(req)
  if (isDemoMode()) {
    return NextResponse.json({ keys: [], demoMode: true, message: demoKeysMessage(lang) })
  }
  const userId = await getDemoUserId()
  const keys = await db.apiKey.findMany({ where: { userId } })
  const masked = keys.map((k) => ({
    id: k.id,
    service: k.service,
    name: (lang === "pt-BR" ? INTEGRATION_MAP[k.service]?.name_pt : undefined) || INTEGRATION_MAP[k.service]?.name || k.service,
    isActive: k.isActive,
    // Never echo key material back: last 4 chars only, for recognition.
    masked: k.keyValue ? `••••${k.keyValue.slice(-4)}` : "",
    createdAt: k.createdAt,
  }))
  return NextResponse.json({ keys: masked })
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => ({}))
  const lang = langFromRequest(req, (body as { lang?: string }).lang)
  if (isDemoMode()) return demoBlocked(lang)
  const userId = await getDemoUserId()
  const { service, keyValue } = body as { service: string; keyValue: string }
  if (!service || !keyValue) {
    return NextResponse.json(
      { error: tr(lang, "service and keyValue are required", "service e keyValue obrigatórios") },
      { status: 400 }
    )
  }
  const existing = await db.apiKey.findUnique({
    where: { userId_service: { userId, service } },
  })
  let row
  if (existing) {
    row = await db.apiKey.update({
      where: { id: existing.id },
      data: { keyValue, isActive: true },
    })
  } else {
    row = await db.apiKey.create({
      data: { userId, service, keyValue, isActive: true },
    })
  }
  return NextResponse.json({ ok: true, id: row.id })
}

export async function DELETE(req: Request) {
  const lang = langFromRequest(req)
  if (isDemoMode()) return demoBlocked(lang)
  const userId = await getDemoUserId()
  const { searchParams } = new URL(req.url)
  const service = searchParams.get("service")
  if (!service)
    return NextResponse.json(
      { error: tr(lang, "service is required", "service obrigatório") },
      { status: 400 }
    )
  await db.apiKey.deleteMany({ where: { userId, service } })
  return NextResponse.json({ ok: true })
}
