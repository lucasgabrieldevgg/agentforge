// Skills executor — runs the actual skill logic.
//
// Two types of skills:
// 1. Computational skills (uuid, hash) — run pure code, return result
// 2. LLM-powered skills (translate, summarize, code, etc.) — build a specialized prompt
//    and return it. The agent engine will call the LLM with this prompt.

import crypto from "crypto"
import { tr, type Lang } from "@/lib/i18n"

export type SkillContext = {
  userId: string
  userTimezone?: string
  /** UI language: skill prompts and results follow it (EN default). */
  lang?: Lang
}

function ctxLang(ctx?: SkillContext): Lang {
  return ctx?.lang === "pt-BR" ? "pt-BR" : "en"
}

export type SkillResult = {
  ok: boolean
  // For computational skills: the final result (string)
  // For LLM skills: a specialized prompt + system instruction that the engine
  // should send to the LLM instead of the normal flow
  result?: string
  prompt?: string
  systemOverride?: string
  error?: string
}

// ─────────────────────────────────────────────────────────────
// Computational skills
// ─────────────────────────────────────────────────────────────

async function skill_uuid(args: Record<string, unknown>): Promise<SkillResult> {
  const count = Math.min(100, Math.max(1, Number(args.count) || 1))
  const uuids: string[] = []
  for (let i = 0; i < count; i++) {
    uuids.push(crypto.randomUUID())
  }
  return {
    ok: true,
    result: uuids.join("\n"),
  }
}

async function skill_hash(args: Record<string, unknown>, ctx: SkillContext): Promise<SkillResult> {
  const lang = ctxLang(ctx)
  const text = String(args.text || "")
  const algorithm = String(args.algorithm || "sha256").toLowerCase()
  if (!text) return { ok: false, error: tr(lang, "empty text", "text vazio") }
  const validAlgos = ["sha256", "sha1", "md5"]
  if (!validAlgos.includes(algorithm)) {
    return { ok: false, error: tr(lang, `Invalid algorithm. Use: ${validAlgos.join(", ")}`, `Algoritmo inválido. Use: ${validAlgos.join(", ")}`) }
  }
  const hash = crypto.createHash(algorithm).update(text).digest("hex")
  return {
    ok: true,
    result: `${algorithm.toUpperCase()}(${text}):\n${hash}`,
  }
}

// ─────────────────────────────────────────────────────────────
// LLM-powered skills — return a prompt + system override
// ─────────────────────────────────────────────────────────────

async function skill_translate(args: Record<string, unknown>, ctx: SkillContext): Promise<SkillResult> {
  const lang = ctxLang(ctx)
  const text = String(args.text || "").trim()
  const to = String(args.to || "").trim()
  const from = String(args.from || "auto").trim()
  if (!text || !to) return { ok: false, error: tr(lang, "text and to are required", "text e to são obrigatórios") }
  return {
    ok: true,
    systemOverride: tr(lang, "You are a professional translator. Translate the provided text keeping tone, style and formatting. Reply ONLY with the translation, no comments or explanations.", "Você é um tradutor profissional. Traduza o texto fornecido mantendo o tom, estilo e formatação. Responda APENAS com a tradução, sem comentários ou explicações."),
    prompt: tr(lang, `Translate the following text${from !== "auto" ? ` from ${from}` : ""} to ${to}:\n\n${text}`, `Traduza o seguinte texto${from !== "auto" ? ` do ${from}` : ""} para ${to}:\n\n${text}`),
  }
}

async function skill_summarize(args: Record<string, unknown>, ctx: SkillContext): Promise<SkillResult> {
  const lang = ctxLang(ctx)
  const text = String(args.text || "").trim()
  const style = String(args.style || "bullets")
  if (!text) return { ok: false, error: tr(lang, "text is required", "text é obrigatório") }
  const styleInstructions = {
    bullets: tr(lang, "Summarize in concise bullets (max 7 points), each starting with •", "Resuma em bullets concisos (máx 7 pontos), cada um começando com •"),
    paragraph: tr(lang, "Summarize in a single cohesive paragraph (3-5 sentences)", "Resuma em um único parágrafo coeso (3-5 frases)"),
    tldr: tr(lang, "Summarize in ONE sentence (TL;DR)", "Resuma em UMA frase (TL;DR)"),
  }[style] || tr(lang, "Summarize in bullets", "Resuma em bullets")
  return {
    ok: true,
    systemOverride:
      tr(lang, "You are a text summarization specialist. Capture the essential points without losing context. ", "Você é um especialista em resumir textos. Capture os pontos essenciais sem perder contexto. ") +
      styleInstructions +
      tr(lang, ". Reply ONLY with the summary.", ". Responda APENAS com o resumo."),
    prompt: tr(lang, `Summarize the following text:\n\n${text}`, `Resuma o seguinte texto:\n\n${text}`),
  }
}

async function skill_rewrite(args: Record<string, unknown>, ctx: SkillContext): Promise<SkillResult> {
  const lang = ctxLang(ctx)
  const text = String(args.text || "").trim()
  const tone = String(args.tone || "simples")
  if (!text) return { ok: false, error: tr(lang, "text is required", "text é obrigatório") }
  const toneInstructions = {
    formal: tr(lang, "a formal, academic tone with careful vocabulary", "tom formal e acadêmico, vocabulário cuidado"),
    casual: tr(lang, "a casual, relaxed tone, like a conversation between friends", "tom casual e descontraído, como uma conversa entre amigos"),
    tecnico: tr(lang, "a technical, precise tone with domain terminology", "tom técnico e preciso, com terminologia da área"),
    simples: tr(lang, "a simple, direct tone, easy for anyone to understand", "tom simples e direto, fácil de entender para qualquer pessoa"),
    persuasivo: tr(lang, "a persuasive, convincing tone with emotional appeal", "tom persuasivo e convincente, com apelo emocional"),
  }[tone] || tr(lang, "a simple tone", "tom simples")
  return {
    ok: true,
    systemOverride:
      tr(lang, "You are a professional editor. Rewrite the text keeping the meaning but changing the tone. ", "Você é um editor profissional. Reescreva o texto mantendo o sentido mas mudando o tom. ") +
      tr(lang, `Use ${toneInstructions}. Reply ONLY with the rewritten text.`, `Use ${toneInstructions}. Responda APENAS com o texto reescrito.`),
    prompt: tr(lang, `Rewrite the following text:\n\n${text}`, `Reescreva o seguinte texto:\n\n${text}`),
  }
}

async function skill_code(args: Record<string, unknown>, ctx: SkillContext): Promise<SkillResult> {
  const lang = ctxLang(ctx)
  const action = String(args.action || "write")
  const language = String(args.language || "")
  const prompt = String(args.prompt || "").trim()
  if (!prompt) return { ok: false, error: tr(lang, "prompt is required", "prompt é obrigatório") }
  const actionInstructions = {
    write: tr(lang, `Write code ${language ? `in ${language} ` : ""}that solves the request. Use good practices, comment complex parts.`, `Escreva código ${language ? `em ${language} ` : ""}que resolva o pedido. Use boas práticas, comente partes complexas.`),
    explain: tr(lang, `Explain the provided code ${language ? `(${language}) ` : ""}line by line, didactically.`, `Explique o código fornecido ${language ? `(${language}) ` : ""}linha por linha, de forma didática.`),
    refactor: tr(lang, `Refactor the provided code ${language ? `(${language}) ` : ""}improving readability, performance and good practices. Explain the changes.`, `Refatore o código fornecido ${language ? `(${language}) ` : ""}melhorando legibilidade, performance e boas práticas. Explique as mudanças.`),
    debug: tr(lang, `Debug the provided code ${language ? `(${language}) ` : ""}. Identify errors, explain the cause and provide the fixed version.`, `Debug o código fornecido ${language ? `(${language}) ` : ""}. Identifique erros, explique a causa e forneça a versão corrigida.`),
  }[action] || tr(lang, "Write code", "Escreva código")
  return {
    ok: true,
    systemOverride:
      tr(lang, "You are a senior software engineer. ", "Você é um engenheiro de software sênior. ") +
      actionInstructions +
      tr(lang, ". Use markdown code blocks with the appropriate language.", ". Use blocos de código markdown com a linguagem apropriada."),
    prompt,
  }
}

async function skill_explain(args: Record<string, unknown>, ctx: SkillContext): Promise<SkillResult> {
  const lang = ctxLang(ctx)
  const topic = String(args.topic || "").trim()
  const level = String(args.level || "student")
  if (!topic) return { ok: false, error: tr(lang, "topic is required", "topic é obrigatório") }
  const levelInstructions = {
    child: tr(lang, "explain as if to a 10-year-old child, using simple everyday analogies", "explique como se fosse para uma criança de 10 anos, use analogias simples do dia a dia"),
    student: tr(lang, "explain at high-school student level, with practical examples", "explique em nível de estudante do ensino médio, com exemplos práticos"),
    expert: tr(lang, "explain at an advanced technical level, with details, references and nuances", "explique em nível técnico avançado, com detalhes, referências e nuances"),
  }[level] || tr(lang, "explain at an intermediate level", "explique em nível intermediário")
  return {
    ok: true,
    systemOverride:
      tr(lang, `You are a didactic teacher. ${levelInstructions}. `, `Você é um professor didático. ${levelInstructions}. `) +
      tr(lang, "Use practical examples and analogies when helpful.", "Use exemplos práticos e analogias quando ajudar."),
    prompt: tr(lang, `Explain: ${topic}`, `Explique: ${topic}`),
  }
}

async function skill_define(args: Record<string, unknown>, ctx: SkillContext): Promise<SkillResult> {
  const lang = ctxLang(ctx)
  const term = String(args.term || "").trim()
  const defineLang = String(args.lang || (lang === "pt-BR" ? "pt" : "en"))
  if (!term) return { ok: false, error: tr(lang, "term is required", "term é obrigatório") }
  return {
    ok: true,
    systemOverride: tr(lang, `You are a smart dictionary in ${defineLang}. For the provided term, return: 1) clear definition (1-2 sentences), 2) part of speech, 3) 2-3 synonyms, 4) usage example. Format in markdown.`, `Você é um dicionário inteligente em ${defineLang}. Para o termo fornecido, retorne: 1) definição clara (1-2 frases), 2) classe gramatical, 3) 2-3 sinônimos, 4) exemplo de uso. Formate em markdown.`),
    prompt: tr(lang, `Define: ${term}`, `Defina: ${term}`),
  }
}

async function skill_todo(args: Record<string, unknown>, ctx: SkillContext): Promise<SkillResult> {
  const lang = ctxLang(ctx)
  const action = String(args.action || "list")
  const task = String(args.task || "").trim()
  // Note: todos are session-only, stored in memory on the client side.
  // This skill returns instructions for the user; the actual list is managed client-side.
  // For simplicity, return a message that the agent can show.
  if (action === "add") {
    if (!task) return { ok: false, error: tr(lang, "task is required for add", "task é obrigatório para add") }
    return {
      ok: true,
      result: tr(lang, `✅ Task added: "${task}"\n\n(Note: tasks last only for the current session. Write them down elsewhere if you need persistence.)`, `✅ Tarefa adicionada: "${task}"\n\n(Nota: as tarefas duram apenas a sessão atual. Anote em outro lugar se precisar persistir.)`),
    }
  }
  if (action === "list") {
    return {
      ok: true,
      result: tr(lang, "📋 To see your tasks, check the list you are keeping. This session tasks are not persisted between logins.", "📋 Para ver suas tarefas, verifique a lista que você está mantendo. As tarefas desta sessão não são persistidas entre logins."),
    }
  }
  if (action === "done") {
    return {
      ok: true,
      result: tr(lang, `🎉 Task ${task} marked as done!`, `🎉 Tarefa ${task} marcada como concluída!`),
    }
  }
  if (action === "clear") {
    return {
      ok: true,
      result: tr(lang, "🧹 To-do list cleared.", "🧹 Lista de tarefas limpa."),
    }
  }
  return { ok: false, error: tr(lang, "invalid action", "ação inválida") }
}

async function skill_joke(args: Record<string, unknown>, ctx: SkillContext): Promise<SkillResult> {
  const lang = ctxLang(ctx)
  const topic = String(args.topic || "").trim()
  return {
    ok: true,
    systemOverride:
      tr(lang, "You are a comedian. Tell ONE short, funny joke. ", "Você é um comediante. Conte UMA piada curta e engraçada. ") +
      (topic ? tr(lang, `About: ${topic}. `, `Sobre: ${topic}. `) : "") +
      tr(lang, "Reply ONLY with the joke, no introduction.", "Responda APENAS com a piada, sem introdução."),
    prompt: topic ? tr(lang, `Tell a joke about ${topic}`, `Conte uma piada sobre ${topic}`) : tr(lang, "Tell a joke", "Conte uma piada"),
  }
}

// ─────────────────────────────────────────────────────────────
// New skills: color, regex, time, ascii
// ─────────────────────────────────────────────────────────────

async function skill_color(args: Record<string, unknown>, ctx: SkillContext): Promise<SkillResult> {
  const lang = ctxLang(ctx)
  const base = String(args.base || "").trim()
  const type = String(args.type || "complementar")
  if (!base) return { ok: false, error: tr(lang, "base is required", "base é obrigatório") }

  // Simple color generation
  return {
    ok: true,
    systemOverride: tr(lang, "You are a color designer. Generate a harmonious palette based on the provided color. Return colors in hex with evocative names. Format: list of colors with hex and description.", "Você é um designer de cores. Gere uma paleta harmoniosa baseada na cor fornecida. Retorne as cores em hex com nomes sugestivos. Formato: lista de cores com hex e descrição."),
    prompt: tr(lang, `Generate a ${type} color palette based on ${base}. Include 5-7 harmonious colors with their hex codes and a brief description of where each would be used on a website.`, `Gere uma paleta de cores ${type} baseada em ${base}. Inclua 5-7 cores harmoniosas com seus códigos hex e uma breve descrição de onde cada uma seria usada num site.`),
  }
}

async function skill_regex(args: Record<string, unknown>, ctx: SkillContext): Promise<SkillResult> {
  const lang = ctxLang(ctx)
  const description = String(args.description || "").trim()
  if (!description) return { ok: false, error: tr(lang, "description is required", "description é obrigatório") }
  return {
    ok: true,
    systemOverride: tr(lang, "You are a regular expressions specialist. Create a regex that matches the described pattern. Explain each part of the regex. Provide match and non-match examples.", "Você é um especialista em expressões regulares. Crie um regex que matchee o padrão descrito. Explique cada parte do regex. Forneça exemplos de match e não-match."),
    prompt: tr(lang, `Create a regular expression for: ${description}`, `Crie uma expressão regular para: ${description}`),
  }
}

async function skill_time(args: Record<string, unknown>, ctx: SkillContext): Promise<SkillResult> {
  const lang = ctxLang(ctx)
  const city = String(args.city || "").trim()
  if (!city) return { ok: false, error: tr(lang, "city is required", "city é obrigatório") }
  const now = new Date()
  const timeStr = new Intl.DateTimeFormat(lang === "pt-BR" ? "pt-BR" : "en-US", {
    timeZone: cityToTimezone(city),
    weekday: "long",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).format(now)
  return {
    ok: true,
    result: `🕐 ${city}: ${timeStr}`,
  }
}

function cityToTimezone(city: string): string {
  const map: Record<string, string> = {
    "sao paulo": "America/Sao_Paulo",
    "rio de janeiro": "America/Sao_Paulo",
    "brasilia": "America/Sao_Paulo",
    "new york": "America/New_York",
    "los angeles": "America/Los_Angeles",
    "london": "Europe/London",
    "paris": "Europe/Paris",
    "berlin": "Europe/Berlin",
    "tokyo": "Asia/Tokyo",
    "sydney": "Australia/Sydney",
    "dubai": "Asia/Dubai",
    "singapore": "Asia/Singapore",
    "hong kong": "Asia/Hong_Kong",
    "shanghai": "Asia/Shanghai",
    "moscow": "Europe/Moscow",
    "mumbai": "Asia/Kolkata",
    "cairo": "Africa/Cairo",
    "mexico city": "America/Mexico_City",
    "buenos aires": "America/Argentina/Buenos_Aires",
    "toronto": "America/Toronto",
    "chicago": "America/Chicago",
    "denver": "America/Denver",
    "san francisco": "America/Los_Angeles",
    "seattle": "America/Los_Angeles",
    "miami": "America/New_York",
    "boston": "America/New_York",
    "amsterdam": "Europe/Amsterdam",
    "madrid": "Europe/Madrid",
    "rome": "Europe/Rome",
    "lisbon": "Europe/Lisbon",
    "stockholm": "Europe/Stockholm",
    "oslo": "Europe/Oslo",
    "helsinki": "Europe/Helsinki",
    "dublin": "Europe/Dublin",
    "vienna": "Europe/Vienna",
    "zurich": "Europe/Zurich",
    "seoul": "Asia/Seoul",
    "bangkok": "Asia/Bangkok",
    "jakarta": "Asia/Jakarta",
    "manila": "Asia/Manila",
    "auckland": "Pacific/Auckland",
    "johannesburg": "Africa/Johannesburg",
    "nairobi": "Africa/Nairobi",
    "istanbul": "Europe/Istanbul",
    "athens": "Europe/Athens",
    "warsaw": "Europe/Warsaw",
    "prague": "Europe/Prague",
    "budapest": "Europe/Budapest",
    "copenhagen": "Europe/Copenhagen",
    "manaus": "America/Manaus",
    "fortaleza": "America/Fortaleza",
    "recife": "America/Recife",
    "salvador": "America/Bahia",
    "porto alegre": "America/Sao_Paulo",
    "belo horizonte": "America/Sao_Paulo",
    "curitiba": "America/Sao_Paulo",
  }
  const key = city.toLowerCase().trim()
  return map[key] || "UTC"
}

async function skill_ascii(args: Record<string, unknown>, ctx: SkillContext): Promise<SkillResult> {
  const lang = ctxLang(ctx)
  const text = String(args.text || "").trim()
  if (!text) return { ok: false, error: tr(lang, "text is required", "text é obrigatório") }
  // Simple ASCII art generation using a basic font
  return {
    ok: true,
    systemOverride: tr(lang, "You are an ASCII art generator. Create beautiful ASCII art from the provided text. Use characters like #, @, *, +, -, |, /, \\, etc. Reply ONLY with the ASCII art.", "Você é um gerador de ASCII art. Crie arte ASCII bonita do texto fornecido. Use caracteres como #, @, *, +, -, |, /, \\, etc. Responda APENAS com a arte ASCII."),
    prompt: tr(lang, `Create ASCII art for the text: ${text}`, `Crie arte ASCII para o texto: ${text}`),
  }
}

// ─────────────────────────────────────────────────────────────
// Skill router
// ─────────────────────────────────────────────────────────────

export const SKILL_IMPLEMENTATIONS: Record<
  string,
  (args: Record<string, unknown>, ctx: SkillContext) => Promise<SkillResult>
> = {
  uuid: skill_uuid,
  hash: skill_hash,
  translate: skill_translate,
  summarize: skill_summarize,
  rewrite: skill_rewrite,
  code: skill_code,
  explain: skill_explain,
  define: skill_define,
  todo: skill_todo,
  joke: skill_joke,
  color: skill_color,
  regex: skill_regex,
  time: skill_time,
  ascii: skill_ascii,
}

export async function executeSkill(
  builtin: string,
  args: Record<string, unknown>,
  ctx: SkillContext
): Promise<SkillResult> {
  const fn = SKILL_IMPLEMENTATIONS[builtin]
  if (!fn) return { ok: false, error: tr(ctxLang(ctx), `Unknown skill builtin: ${builtin}`, `Skill builtin desconhecido: ${builtin}`) }
  try {
    return await fn(args, ctx)
  } catch (e) {
    return { ok: false, error: (e as Error).message }
  }
}
