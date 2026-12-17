// Skills registry — inspired by Slack slash commands, Discord, MCP, and Raycast.
//
// A Skill is a higher-level capability than a Tool:
// - Tools are low-level API calls the agent can make (search_wikipedia, calculate)
// - Skills are user-facing capabilities that may compose multiple tools or use prompts
//
// Skills can be:
//   1. Invoked explicitly by the user via /skill-name in the chat (like Slack/Discord)
//   2. Invoked automatically by the AI when relevant (like ChatGPT/MCP function calling)
//
// Each skill has:
//   - slash_command: the /name users type
//   - aliases: alternative names
//   - auto_trigger: can the AI use it without explicit /command?
//   - requires_consent: should we ask the user before running? (destructive ops)
//   - parameters: typed args (string/number/enum)
//   - executor: builtin function that runs the skill

export type SkillParameter = {
  key: string
  type: "string" | "number" | "boolean"
  description: string
  description_pt?: string
  required?: boolean
  default?: string | number | boolean
  enum?: string[]
  placeholder?: string
}

export type SkillSchema = {
  name: string
  display_name: string
  display_name_pt?: string
  description: string
  description_pt?: string
  long_description: string
  long_description_pt?: string
  icon: string
  category: "writing" | "dev" | "knowledge" | "productivity" | "fun" | "utility"
  slash_command: string
  aliases?: string[]
  auto_trigger: boolean
  requires_consent: boolean
  parameters: SkillParameter[]
  builtin: string
  version?: string
}

export const SKILLS: SkillSchema[] = [
  {
    name: "translate",
    display_name: "Translate",
    display_name_pt: "Traduzir",
    description: "Translates text into another language. Detects the source language automatically. Use when the user asks to translate something.",
    description_pt: "Traduz um texto para outro idioma. Detecta o idioma de origem automaticamente. Use quando o usuário pedir para traduzir algo.",
    long_description: "Translates text between any pair of languages. Detects the source automatically. Use /translate [text] to [language] or let the AI decide.",
    long_description_pt: "Traduz texto entre qualquer par de idiomas. Detecta a origem automaticamente. Use /translate [texto] para [idioma] ou deixe a IA decidir.",
    icon: "Languages",
    category: "writing",
    slash_command: "translate",
    aliases: ["tr", "traduzir"],
    auto_trigger: true,
    requires_consent: false,
    parameters: [
      { key: "text", type: "string", description: "Text to translate", description_pt: "Texto a traduzir", required: true, placeholder: "Hello world" },
      { key: "to", type: "string", description: "Target language (e.g. en, pt, es, fr, de, ja)", description_pt: "Idioma de destino (ex: en, pt, es, fr, de, ja)", required: true, placeholder: "pt" },
      { key: "from", type: "string", description: "Source language (auto-detected if omitted)", description_pt: "Idioma de origem (auto-detecta se omitido)", required: false, placeholder: "auto" },
    ],
    builtin: "translate",
    version: "1.0.0",
  },
  {
    name: "summarize",
    display_name: "Summarize",
    display_name_pt: "Resumir",
    description: "Summarizes a long text into key points. Use when the user pastes a long text or asks for a summary.",
    description_pt: "Resume um texto longo em pontos principais. Use quando o usuário colar um texto longo ou pedir um resumo.",
    long_description: "Summarizes long texts as bullets or a paragraph. TL;DR style available. Use /summarize [text].",
    long_description_pt: "Resume textos longos em bullets ou parágrafo. Estilo TL;DR disponível. Use /summarize [texto].",
    icon: "FileText",
    category: "writing",
    slash_command: "summarize",
    aliases: ["resumo", "tldr"],
    auto_trigger: true,
    requires_consent: false,
    parameters: [
      { key: "text", type: "string", description: "Text to summarize", description_pt: "Texto a resumir", required: true },
      { key: "style", type: "string", description: "Summary style", description_pt: "Estilo do resumo", enum: ["bullets", "paragraph", "tldr"], default: "bullets", required: false },
    ],
    builtin: "summarize",
    version: "1.0.0",
  },
  {
    name: "rewrite",
    display_name: "Rewrite",
    display_name_pt: "Reescrever",
    description: "Rewrites text in another tone (formal, casual, technical, simple). Useful to improve clarity or adapt to an audience.",
    description_pt: "Reescreve um texto em outro tom (formal, casual, técnico, simples). Útil para melhorar clareza ou adaptar audiência.",
    long_description: "Rewrites text keeping the meaning but changing the tone. Use /rewrite [text] tone=[formal|casual|tecnico|simples].",
    long_description_pt: "Reescreve textos mantendo o sentido mas mudando o tom. Use /rewrite [texto] tom=[formal|casual|tecnico|simples].",
    icon: "PenLine",
    category: "writing",
    slash_command: "rewrite",
    aliases: ["reescrever"],
    auto_trigger: false,
    requires_consent: false,
    parameters: [
      { key: "text", type: "string", description: "Text to rewrite", description_pt: "Texto a reescrever", required: true },
      { key: "tone", type: "string", description: "Desired tone", description_pt: "Tom desejado", enum: ["formal", "casual", "tecnico", "simples", "persuasivo"], default: "simples", required: false },
    ],
    builtin: "rewrite",
    version: "1.0.0",
  },
  {
    name: "code",
    display_name: "Code",
    display_name_pt: "Código",
    description: "Generates, explains, refactors or debugs code. Use when the user asks for programming help.",
    description_pt: "Gera, explica, refatora ou debuga código. Use quando o usuário pedir ajuda com programação.",
    long_description: "Complete code assistant. Generates code from scratch, explains existing code, refactors to improve it, or helps debug errors. Use /code [action] [language] [prompt].",
    long_description_pt: "Assistente de código completo. Gera código do zero, explica código existente, refatora para melhorar, ou ajuda a debugar erros. Use /code [ação] [linguagem] [prompt].",
    icon: "Code2",
    category: "dev",
    slash_command: "code",
    aliases: ["codigo", "dev"],
    auto_trigger: true,
    requires_consent: false,
    parameters: [
      { key: "action", type: "string", description: "Action", description_pt: "Ação", enum: ["write", "explain", "refactor", "debug"], default: "write", required: true },
      { key: "language", type: "string", description: "Language (e.g. python, javascript, rust)", description_pt: "Linguagem (ex: python, javascript, rust)", required: false, placeholder: "python" },
      { key: "prompt", type: "string", description: "What to do", description_pt: "O que fazer", required: true },
    ],
    builtin: "code",
    version: "1.0.0",
  },
  {
    name: "explain",
    display_name: "Explain",
    display_name_pt: "Explicar",
    description: "Explains a concept at different levels (child, student, expert). Use when the user asks to explain something.",
    description_pt: "Explica um conceito em diferentes níveis (criança, estudante, especialista). Use quando o usuário pedir para explicar algo.",
    long_description: "Explains concepts at 3 levels: ELI5 (child), student, expert. Use /explain [concept] level=[child|student|expert].",
    long_description_pt: "Explica conceitos em 3 níveis: ELI5 (criança), estudante, especialista. Use /explain [conceito] nivel=[child|student|expert].",
    icon: "GraduationCap",
    category: "knowledge",
    slash_command: "explain",
    aliases: ["explicar"],
    auto_trigger: true,
    requires_consent: false,
    parameters: [
      { key: "topic", type: "string", description: "Concept to explain", description_pt: "Conceito a explicar", required: true },
      { key: "level", type: "string", description: "Level", description_pt: "Nível", enum: ["child", "student", "expert"], default: "student", required: false },
    ],
    builtin: "explain",
    version: "1.0.0",
  },
  {
    name: "define",
    display_name: "Define",
    display_name_pt: "Definir",
    description: "Defines a word or term (dictionary). Returns definition, synonyms and examples.",
    description_pt: "Define uma palavra ou termo (dicionário). Retorna definição, sinônimos e exemplos.",
    long_description: "Smart dictionary. Defines words, technical terms or expressions. Use /define [word].",
    long_description_pt: "Dicionário inteligente. Define palavras, termos técnicos ou expressões. Use /define [palavra].",
    icon: "BookOpen",
    category: "knowledge",
    slash_command: "define",
    aliases: ["definir", "dicionario"],
    auto_trigger: true,
    requires_consent: false,
    parameters: [
      { key: "term", type: "string", description: "Word or term to define", description_pt: "Palavra ou termo a definir", required: true },
      { key: "lang", type: "string", description: "Language (default: pt)", description_pt: "Idioma (padrão: pt)", default: "pt", required: false },
    ],
    builtin: "define",
    version: "1.0.0",
  },
  {
    name: "todo",
    display_name: "To-do List",
    display_name_pt: "Lista de Tarefas",
    description: "Adds, lists or marks tasks as done. Tasks last for the current session.",
    description_pt: "Adiciona, lista ou marca tarefas como concluídas. As tarefas duram a sessão atual.",
    long_description: "Simple to-do list for the current session. Use /todo add [task], /todo list, /todo done [number].",
    long_description_pt: "Lista de tarefas simples pra sessão atual. Use /todo add [tarefa], /todo list, /todo done [número].",
    icon: "ListTodo",
    category: "productivity",
    slash_command: "todo",
    aliases: ["tarefa", "task"],
    auto_trigger: true,
    requires_consent: false,
    parameters: [
      { key: "action", type: "string", description: "Action", description_pt: "Ação", enum: ["add", "list", "done", "clear"], default: "list", required: true },
      { key: "task", type: "string", description: "Task text (for add) or number (for done)", description_pt: "Texto da tarefa (para add) ou número (para done)", required: false },
    ],
    builtin: "todo",
    version: "1.0.0",
  },
  {
    name: "joke",
    display_name: "Joke",
    display_name_pt: "Piada",
    description: "Tells a joke. You can specify a topic.",
    description_pt: "Conta uma piada. Pode especificar o tema.",
    long_description: "Tells a joke. Topic optional. Use /joke or /joke topic=[programming].",
    long_description_pt: "Conta uma piada. Tema opcional. Use /joke ou /joke tema=[programação].",
    icon: "Smile",
    category: "fun",
    slash_command: "joke",
    aliases: ["piada"],
    auto_trigger: false,
    requires_consent: false,
    parameters: [
      { key: "topic", type: "string", description: "Joke topic (optional)", description_pt: "Tema da piada (opcional)", required: false },
    ],
    builtin: "joke",
    version: "1.0.0",
  },
  {
    name: "uuid",
    display_name: "Generate UUID",
    display_name_pt: "Gerar UUID",
    description: "Generates a random UUID v4. Useful for unique IDs.",
    description_pt: "Gera um UUID v4 aleatório. Útil para IDs únicos.",
    long_description: "Generates one or more UUID v4s. Use /uuid or /uuid count=5.",
    long_description_pt: "Gera um ou mais UUIDs v4. Use /uuid ou /uuid count=5.",
    icon: "Fingerprint",
    category: "utility",
    slash_command: "uuid",
    aliases: ["guid"],
    auto_trigger: false,
    requires_consent: false,
    parameters: [
      { key: "count", type: "number", description: "How many UUIDs to generate (1-100)", description_pt: "Quantos UUIDs gerar (1-100)", default: 1, required: false },
    ],
    builtin: "uuid",
    version: "1.0.0",
  },
  {
    name: "hash",
    display_name: "Hash",
    description: "Hashes a text (SHA-256, SHA-1, MD5). Useful to verify integrity.",
    description_pt: "Calcula hash de um texto (SHA-256, SHA-1, MD5). Útil para verificar integridade.",
    long_description: "Computes a cryptographic hash. Use /hash [text] algorithm=[sha256|sha1|md5].",
    long_description_pt: "Calcula hash criptográfico. Use /hash [texto] algoritmo=[sha256|sha1|md5].",
    icon: "Hash",
    category: "utility",
    slash_command: "hash",
    auto_trigger: false,
    requires_consent: false,
    parameters: [
      { key: "text", type: "string", description: "Text to hash", description_pt: "Texto para hashear", required: true },
      { key: "algorithm", type: "string", description: "Algorithm", description_pt: "Algoritmo", enum: ["sha256", "sha1", "md5"], default: "sha256", required: false },
    ],
    builtin: "hash",
    version: "1.0.0",
  },
  {
    name: "color",
    display_name: "Color Palette",
    display_name_pt: "Paleta de Cores",
    description: "Generates a harmonious color palette from a base color. Useful for design and websites.",
    description_pt: "Gera uma paleta de cores harmoniosa baseada em uma cor base. Útil para design e sites.",
    long_description: "Generates a color palette (complementary, analogous, triadic). Use /color [base_color] type=[complementar|analog|triad].",
    long_description_pt: "Gera paleta de cores (complementar, análoga, triádica). Use /color [cor_base] tipo=[complementar|analog|triad].",
    icon: "Palette",
    category: "utility",
    slash_command: "color",
    aliases: ["cores", "palette"],
    auto_trigger: false,
    requires_consent: false,
    parameters: [
      { key: "base", type: "string", description: "Base color (hex e.g. #FF5733 or name e.g. blue)", description_pt: "Cor base (hex ex: #FF5733 ou nome ex: blue)", required: true },
      { key: "type", type: "string", description: "Palette type", description_pt: "Tipo de paleta", enum: ["complementar", "analog", "triad", "mono"], default: "complementar", required: false },
    ],
    builtin: "color",
    version: "1.0.0",
  },
  {
    name: "regex",
    display_name: "Regex Helper",
    description: "Creates and explains regular expressions. Use when the user asks for regex help.",
    description_pt: "Cria e explica expressões regulares. Use quando o usuário pedir ajuda com regex.",
    long_description: "Generates and explains regex. Use /regex [description of what to match].",
    long_description_pt: "Gera e explica regex. Use /regex [descrição do que quer matchear].",
    icon: "Regex",
    category: "dev",
    slash_command: "regex",
    auto_trigger: true,
    requires_consent: false,
    parameters: [
      { key: "description", type: "string", description: "What you want the regex to match", description_pt: "O que você quer que o regex matchee", required: true },
    ],
    builtin: "regex",
    version: "1.0.0",
  },
  {
    name: "time",
    display_name: "Time Converter",
    display_name_pt: "Conversor de Tempo",
    description: "Converts between time zones. Say 'what time is it in Tokyo' and it converts.",
    description_pt: "Converte entre fusos horários. Diga 'que horas em Tóquio' e ele converte.",
    long_description: "Converts times between zones. Use /time [city] or /time [time] from=[city] to=[city].",
    long_description_pt: "Converte horários entre fusos. Use /time [cidade] ou /time [hora] de=[cidade] para=[cidade].",
    icon: "Clock",
    category: "utility",
    slash_command: "time",
    aliases: ["fuso", "timezone"],
    auto_trigger: true,
    requires_consent: false,
    parameters: [
      { key: "city", type: "string", description: "City to see the current time for", description_pt: "Cidade para ver a hora atual", required: true },
    ],
    builtin: "time",
    version: "1.0.0",
  },
  {
    name: "ascii",
    display_name: "ASCII Art",
    description: "Generates ASCII art from text. Useful for banners or decoration.",
    description_pt: "Gera arte ASCII a partir de texto. Útil para criar banners ou decoração.",
    long_description: "Generates ASCII art. Use /ascii [text].",
    long_description_pt: "Gera arte ASCII. Use /ascii [texto].",
    icon: "Type",
    category: "fun",
    slash_command: "ascii",
    auto_trigger: false,
    requires_consent: false,
    parameters: [
      { key: "text", type: "string", description: "Text to convert to ASCII", description_pt: "Texto para converter em ASCII", required: true },
    ],
    builtin: "ascii",
    version: "1.0.0",
  },
]

export const SKILL_MAP: Record<string, SkillSchema> = Object.fromEntries(
  SKILLS.map((s) => [s.name, s])
)

export function getAutoTriggerSkills(enabledSkillNames: string[]): SkillSchema[] {
  return SKILLS.filter(
    (s) => enabledSkillNames.includes(s.name) && s.auto_trigger
  )
}

export function findSkillByCommand(command: string): SkillSchema | undefined {
  return SKILLS.find(
    (s) => s.slash_command === command || s.aliases?.includes(command)
  )
}

/** Skill copy with display text in the requested UI language (EN default). */
export function localizeSkill(skill: SkillSchema, lang: "en" | "pt-BR"): SkillSchema {
  if (lang !== "pt-BR") return skill
  return {
    ...skill,
    display_name: skill.display_name_pt ?? skill.display_name,
    description: skill.description_pt ?? skill.description,
    long_description: skill.long_description_pt ?? skill.long_description,
    parameters: skill.parameters.map((p) => ({
      ...p,
      description: p.description_pt ?? p.description,
    })),
  }
}

export function skillToToolSchema(skill: SkillSchema, lang: "en" | "pt-BR" = "en") {
  skill = localizeSkill(skill, lang)
  const properties: Record<string, unknown> = {}
  const required: string[] = []
  for (const param of skill.parameters) {
    const prop: Record<string, unknown> = {
      type: param.type,
      description: param.description,
    }
    if (param.enum) prop.enum = param.enum
    if (param.default !== undefined) prop.default = param.default
    properties[param.key] = prop
    if (param.required) required.push(param.key)
  }
  return {
    type: "function" as const,
    function: {
      name: `skill_${skill.name}`,
      description: `[SKILL] ${skill.description}`,
      parameters: {
        type: "object",
        properties,
        required,
      },
    },
  }
}
