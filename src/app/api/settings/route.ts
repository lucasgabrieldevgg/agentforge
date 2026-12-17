import { NextResponse } from "next/server"
import { db } from "@/lib/db"
import { RECOMMENDED_MODELS, DEFAULT_MODEL, localizeModel } from "@/lib/models"
import { langFromRequest, tr } from "@/lib/i18n"
import { getDemoUserId } from "@/lib/demo-user"
import { updateLastActive } from "@/lib/activity"

const VALID_LEVELS = ["quick", "high", "max"] as const
type DeepResearchLevel = (typeof VALID_LEVELS)[number]

export async function GET(req: Request) {
  const lang = langFromRequest(req)
  const userId = await getDemoUserId()
  const user = await db.user.findUnique({
    where: { id: userId },
    select: { deepResearchLevel: true, preferredModel: true },
  })
  return NextResponse.json({
    deepResearchLevel: user?.deepResearchLevel || "high",
    preferredModel: user?.preferredModel || DEFAULT_MODEL,
    demoMode: process.env.DEMO_MODE !== "false",
    models: RECOMMENDED_MODELS.map((m) => localizeModel(m, lang)),
    levels: [
      { id: "quick", name: "Quick", description: tr(lang, "1 language, no related articles. ~1s.", "1 idioma, sem artigos relacionados. ~1s."), icon: "Zap" },
      { id: "high", name: "High", description: tr(lang, "3 languages in parallel (pt, en, es) + 3 related. ~3s. (default)", "3 idiomas em paralelo (pt, en, es) + 3 relacionados. ~3s. (padrão)"), icon: "Layers" },
      { id: "max", name: "Max", description: tr(lang, "5 languages in parallel + 5 related. ~5s. Most complete.", "5 idiomas em paralelo + 5 relacionados. ~5s. Mais completo."), icon: "Crown" },
    ],
  })
}

export async function POST(req: Request) {
  const userId = await getDemoUserId()
  const body = await req.json().catch(() => ({}))
  const lang = langFromRequest(req, (body as { lang?: string }).lang)
  const { deepResearchLevel, preferredModel } = body as {
    deepResearchLevel?: string
    preferredModel?: string
  }

  const data: { deepResearchLevel?: DeepResearchLevel; preferredModel?: string } = {}

  if (deepResearchLevel !== undefined) {
    if (!VALID_LEVELS.includes(deepResearchLevel as DeepResearchLevel)) {
      return NextResponse.json(
        { error: tr(lang, "Invalid deepResearchLevel. Use: quick, high or max.", "deepResearchLevel inválido. Use: quick, high ou max.") },
        { status: 400 }
      )
    }
    data.deepResearchLevel = deepResearchLevel as DeepResearchLevel
  }

  if (preferredModel !== undefined) {
    if (typeof preferredModel !== "string" || preferredModel.length > 200) {
      return NextResponse.json({ error: tr(lang, "Invalid preferredModel.", "preferredModel inválido.") }, { status: 400 })
    }
    data.preferredModel = preferredModel
  }

  if (Object.keys(data).length === 0) {
    return NextResponse.json({ error: tr(lang, "Nothing to update", "Nada para atualizar") }, { status: 400 })
  }

  await db.user.update({
    where: { id: userId },
    data,
  })
  void updateLastActive(userId)
  return NextResponse.json({ ok: true, ...data })
}
