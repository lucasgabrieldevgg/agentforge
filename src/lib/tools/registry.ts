// Central registry of all integrations the platform supports.
// Each entry describes: display info, what API key it needs, and the tool
// schema exposed to the LLM. To add a new integration, just append here.

export type ToolParam = {
  type: "string" | "number" | "boolean"
  description: string
  description_pt?: string
  enum?: string[]
  required?: boolean
}

export type ToolSchema = {
  name: string
  description: string
  description_pt?: string
  parameters: Record<string, ToolParam>
}

export type IntegrationDef = {
  service: string
  name: string
  name_pt?: string
  description: string
  description_pt?: string
  category: "built-in" | "weather" | "information" | "utility" | "communication" | "productivity" | "knowledge" | "automation"
  icon: string // lucide icon name
  needsApiKey: boolean
  apiService?: string // which ApiKey.service to look up
  isFree: boolean
  setupUrl?: string
  tools: ToolSchema[]
}

export const INTEGRATIONS: IntegrationDef[] = [
  {
    service: "time",
    name: "Date & Time",
    name_pt: "Data & Hora",
    description: "Lets the agent know the current date and time. Free and always available.",
    description_pt: "Permite ao agente saber a data e hora atuais. Gratuito e sempre disponível.",
    category: "built-in",
    icon: "Clock",
    needsApiKey: false,
    isFree: true,
    tools: [
      {
        name: "get_current_datetime",
        description: "Returns the current date and time in the user's time zone.",
        description_pt: "Retorna a data e hora atuais no fuso do usuário.",
        parameters: {},
      },
    ],
  },
  {
    service: "wikipedia",
    name: "Multilingual Wikipedia",
    name_pt: "Wikipedia Multi-idioma",
    description: "Searches Wikipedia summaries in any language (PT, EN, ES, FR, DE, etc). Free, no API key.",
    description_pt: "Busca resumos na Wikipedia em qualquer idioma (PT, EN, ES, FR, DE, etc). Gratuito, sem chave de API.",
    category: "knowledge",
    icon: "BookOpen",
    needsApiKey: false,
    isFree: true,
    tools: [
      {
        name: "search_wikipedia",
        description: "Searches Wikipedia for a summary on any topic. You can specify the language (default: pt). Use EN for technical topics, PT for Brazilian topics, etc. If the article does not exist in the requested language, the tool automatically tries other languages.",
        description_pt: "Busca um resumo na Wikipedia sobre qualquer assunto. Você pode especificar o idioma (padrão: pt). Use EN para tópicos técnicos, PT para tópicos brasileiros, etc. Se o artigo não existir no idioma pedido, a ferramenta tenta automaticamente outros idiomas.",
        parameters: {
          query: {
            type: "string",
            description: "Search term (in the preferred language).",
            description_pt: "Termo de busca (no idioma de preferência).",
            required: true,
          },
          lang: {
            type: "string",
            description: "ISO 639-1 language code (e.g. pt, en, es, fr, de, ja, zh). Default: pt.",
            description_pt: "Código do idioma ISO 639-1 (ex: pt, en, es, fr, de, ja, zh). Padrão: pt.",
            required: false,
          },
        },
      },
      {
        name: "deep_research",
        description: "In-depth research: searches multiple languages, collects summaries of related articles and synthesizes a complete report. Use for complex questions that need context from several sources. Slower than search_wikipedia, but much more complete. Levels: 'quick' (1 language, no related), 'high' (3 languages + 3 related, default), 'max' (5 languages + 5 related). The user can configure the default in Settings.",
        description_pt: "Pesquisa aprofundada: busca em múltiplos idiomas, coleta resumos de artigos relacionados e sintetiza um relatório completo. Use para perguntas complexas que exigem contexto de várias fontes. Mais lento que search_wikipedia, mas muito mais completo. Níveis: 'quick' (1 idioma, sem relacionados), 'high' (3 idiomas + 3 relacionados, padrão), 'max' (5 idiomas + 5 relacionados). O usuário pode configurar o padrão nas Settings.",
        parameters: {
          query: {
            type: "string",
            description: "Topic to research in depth.",
            description_pt: "Tópico a pesquisar a fundo.",
            required: true,
          },
          level: {
            type: "string",
            description: "Depth level: 'quick', 'high' or 'max'. If omitted, uses the user's default (configurable in Settings).",
            description_pt: "Nível de profundidade: 'quick', 'high' ou 'max'. Se omitido, usa o padrão do usuário (configurável em Settings).",
            required: false,
            enum: ["quick", "high", "max"],
          },
          langs: {
            type: "string",
            description: "List of languages to search, comma-separated (e.g. 'pt,en,es'). Overrides the level. Maximum 5 languages.",
            description_pt: "Lista de idiomas para pesquisar, separados por vírgula (ex: 'pt,en,es'). Sobrescreve o nível. Máximo 5 idiomas.",
            required: false,
          },
        },
      },
    ],
  },
  {
    service: "calculator",
    name: "Calculator",
    name_pt: "Calculadora",
    description: "Performs math calculations. Free, no API key.",
    description_pt: "Realiza cálculos matemáticos. Gratuito, sem chave de API.",
    category: "built-in",
    icon: "Calculator",
    needsApiKey: false,
    isFree: true,
    tools: [
      {
        name: "calculate",
        description: "Evaluates a math expression and returns the result. Supports + - * / % parentheses and basic functions.",
        description_pt: "Avalia uma expressão matemática e retorna o resultado. Suporta + - * / % parênteses e funções básicas.",
        parameters: {
          expression: {
            type: "string",
            description: "Math expression (e.g. '2 + 2 * 3', '(10 + 5) / 3').",
            description_pt: "Expressão matemática (ex: '2 + 2 * 3', '(10 + 5) / 3').",
            required: true,
          },
        },
      },
    ],
  },
  {
    service: "open-meteo",
    name: "Weather Forecast (Open-Meteo)",
    name_pt: "Previsão do Tempo (Open-Meteo)",
    description: "Checks current weather and forecast for any city. Free, no API key.",
    description_pt: "Consulta clima atual e previsão para qualquer cidade. Gratuito, sem chave de API.",
    category: "weather",
    icon: "CloudSun",
    needsApiKey: false,
    isFree: true,
    tools: [
      {
        name: "get_weather",
        description: "Returns a city's current weather (temperature, wind, rain, humidity, UV). Useful when the user asks about weather anywhere.",
        description_pt: "Retorna o clima atual de uma cidade (temperatura, vento, chuva, umidade, UV). Útil quando o usuário pergunta sobre tempo/clima em qualquer lugar.",
        parameters: {
          city: {
            type: "string",
            description: "City name (e.g. 'São Paulo', 'Tokyo', 'New York').",
            description_pt: "Nome da cidade (ex: 'São Paulo', 'Tokyo', 'New York').",
            required: true,
          },
        },
      },
    ],
  },
  {
    service: "frankfurter",
    name: "Currency Exchange (Frankfurter)",
    name_pt: "Cotação de Moedas (Frankfurter)",
    description: "Current exchange rates and conversion between currencies (USD, EUR, BRL, etc). Free, no API key.",
    description_pt: "Cotação atual e conversão entre moedas (USD, EUR, BRL, etc). Gratuito, sem chave de API.",
    category: "information",
    icon: "DollarSign",
    needsApiKey: false,
    isFree: true,
    tools: [
      {
        name: "get_exchange_rate",
        description: "Converts an amount from one currency to another. Use when the user asks about exchange rates or converting amounts. Data from the European Central Bank.",
        description_pt: "Converte um valor de uma moeda para outra. Use quando o usuário perguntar sobre cotação de moedas ou conversão de valores. Dados do Banco Central Europeu.",
        parameters: {
          amount: {
            type: "number",
            description: "Amount to convert (e.g. 100).",
            description_pt: "Valor a converter (ex: 100).",
            required: true,
          },
          from: {
            type: "string",
            description: "Source currency (ISO 4217 code: USD, EUR, BRL, GBP, JPY, etc).",
            description_pt: "Moeda de origem (código ISO 4217: USD, EUR, BRL, GBP, JPY, etc).",
            required: true,
          },
          to: {
            type: "string",
            description: "Target currency (ISO 4217 code).",
            description_pt: "Moeda de destino (código ISO 4217).",
            required: true,
          },
        },
      },
    ],
  },
  {
    service: "rest-countries",
    name: "Country Data (REST Countries)",
    name_pt: "Dados de Países (REST Countries)",
    description: "Information about any country: capital, languages, currency, flag, population, borders. Free, no key.",
    description_pt: "Informações sobre qualquer país: capital, idiomas, moeda, bandeira, população, fronteiras. Gratuito, sem chave.",
    category: "information",
    icon: "Globe",
    needsApiKey: false,
    isFree: true,
    tools: [
      {
        name: "get_country_info",
        description: "Returns country data: capital, languages, currency, population, flag, region, borders. Use when the user asks about a specific country.",
        description_pt: "Retorna dados de um país: capital, idiomas, moeda, população, bandeira, região, fronteiras. Use quando o usuário perguntar sobre um país específico.",
        parameters: {
          country: {
            type: "string",
            description: "Country name (e.g. 'Brazil', 'Japan', 'France') or ISO code (BR, JP, FR).",
            description_pt: "Nome do país (ex: 'Brazil', 'Japan', 'France') ou código ISO (BR, JP, FR).",
            required: true,
          },
        },
      },
    ],
  },
  {
    service: "unit-converter",
    name: "Unit Converter",
    name_pt: "Conversor de Unidades",
    description: "Converts units (length, weight, temperature, volume, speed, data, time). Free, no API.",
    description_pt: "Converte unidades (comprimento, peso, temperatura, volume, velocidade, dados, tempo). Gratuito, sem API.",
    category: "utility",
    icon: "Ruler",
    needsApiKey: false,
    isFree: true,
    tools: [
      {
        name: "convert_units",
        description: "Converts between units. Supports: length (m, km, mi, ft, in), weight (kg, g, lb, oz), temperature (C, F, K), volume (l, ml, gal, qt), speed (m/s, km/h, mph), data (B, KB, MB, GB, TB), time (s, min, h, day). Use when the user asks for unit conversion.",
        description_pt: "Converte entre unidades. Suporta: comprimento (m, km, mi, ft, in), peso (kg, g, lb, oz), temperatura (C, F, K), volume (l, ml, gal, qt), velocidade (m/s, km/h, mph), dados (B, KB, MB, GB, TB), tempo (s, min, h, day). Use quando o usuário pedir conversão de unidades.",
        parameters: {
          value: {
            type: "number",
            description: "Amount to convert (e.g. 100).",
            description_pt: "Valor a converter (ex: 100).",
            required: true,
          },
          from: {
            type: "string",
            description: "Source unit (e.g. 'F', 'mi', 'GB').",
            description_pt: "Unidade de origem (ex: 'F', 'mi', 'GB').",
            required: true,
          },
          to: {
            type: "string",
            description: "Target unit (e.g. 'C', 'km', 'MB').",
            description_pt: "Unidade de destino (ex: 'C', 'km', 'MB').",
            required: true,
          },
        },
      },
    ],
  },
  {
    service: "password-gen",
    name: "Password Generator",
    name_pt: "Gerador de Senhas",
    description: "Generates secure random passwords with customizable criteria. Free, no API.",
    description_pt: "Gera senhas seguras aleatórias com critérios personalizáveis. Gratuito, sem API.",
    category: "utility",
    icon: "KeyRound",
    needsApiKey: false,
    isFree: true,
    tools: [
      {
        name: "generate_password",
        description: "Generates a secure random password. Use when the user asks for a password. By default generates a 16-char password with letters, numbers and symbols.",
        description_pt: "Gera uma senha aleatória segura. Use quando o usuário pedir uma senha. Por padrão gera senha de 16 chars com letras, números e símbolos.",
        parameters: {
          length: {
            type: "number",
            description: "Password length (default: 16, max: 128).",
            description_pt: "Tamanho da senha (padrão: 16, máx: 128).",
            required: false,
          },
          include_symbols: {
            type: "boolean",
            description: "Include symbols (!@#$%&*). Default: true.",
            description_pt: "Incluir símbolos (!@#$%&*). Padrão: true.",
            required: false,
          },
          include_numbers: {
            type: "boolean",
            description: "Include numbers. Default: true.",
            description_pt: "Incluir números. Padrão: true.",
            required: false,
          },
          count: {
            type: "number",
            description: "How many passwords to generate (default: 1, max: 20).",
            description_pt: "Quantas senhas gerar (padrão: 1, máx: 20).",
            required: false,
          },
        },
      },
    ],
  },
  {
    service: "gmail",
    name: "Gmail",
    description: "Sends and reads email via Gmail. Requires Google OAuth2 (coming soon). Integration demo.",
    description_pt: "Envia e lê emails pelo Gmail. Requer OAuth2 do Google (em breve). Demonstração de integração.",
    category: "communication",
    icon: "Mail",
    needsApiKey: true,
    apiService: "gmail",
    isFree: true,
    setupUrl: "https://console.cloud.google.com/",
    tools: [
      {
        name: "send_email",
        description: "Sends an email via Gmail.",
        description_pt: "Envia um email pelo Gmail.",
        parameters: {
          to: { type: "string", description: "Recipient email.", description_pt: "Email do destinatário.", required: true },
          subject: { type: "string", description: "Subject.", description_pt: "Assunto.", required: true },
          body: { type: "string", description: "Email body.", description_pt: "Corpo do email.", required: true },
        },
      },
    ],
  },
  {
    service: "whatsapp",
    name: "WhatsApp",
    description: "Sends WhatsApp messages via Twilio. Requires a Twilio account (coming soon). Integration demo.",
    description_pt: "Envia mensagens no WhatsApp via Twilio. Requer conta Twilio (em breve). Demonstração de integração.",
    category: "communication",
    icon: "MessageCircle",
    needsApiKey: true,
    apiService: "twilio",
    isFree: false,
    setupUrl: "https://www.twilio.com/",
    tools: [
      {
        name: "send_whatsapp",
        description: "Sends a WhatsApp message.",
        description_pt: "Envia uma mensagem de WhatsApp.",
        parameters: {
          to: { type: "string", description: "Number in international format (e.g. 5511999999999).", description_pt: "Número no formato internacional (ex: 5511999999999).", required: true },
          message: { type: "string", description: "Message.", description_pt: "Mensagem.", required: true },
        },
      },
    ],
  },
]

export const INTEGRATION_MAP: Record<string, IntegrationDef> = Object.fromEntries(
  INTEGRATIONS.map((i) => [i.service, i])
)

/** Tool copy with descriptions in the requested UI language (EN default). */
export function localizeTool(tool: ToolSchema, lang: "en" | "pt-BR"): ToolSchema {
  if (lang !== "pt-BR") return tool
  return {
    ...tool,
    description: tool.description_pt ?? tool.description,
    parameters: Object.fromEntries(
      Object.entries(tool.parameters).map(([k, p]) => [
        k,
        { ...p, description: p.description_pt ?? p.description },
      ])
    ),
  }
}

export function getEnabledTools(
  integrations: { service: string; enabled: boolean }[],
  lang: "en" | "pt-BR" = "en"
) {
  const enabled = integrations.filter((i) => i.enabled).map((i) => i.service)
  const tools: ToolSchema[] = []
  for (const svc of enabled) {
    const def = INTEGRATION_MAP[svc]
    if (def) tools.push(...def.tools.map((t) => localizeTool(t, lang)))
  }
  return tools
}
