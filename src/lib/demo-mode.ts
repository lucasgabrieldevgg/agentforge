// Demo mode is ON unless explicitly disabled (DEMO_MODE=false).
//
// The public demo has no authentication and every visitor shares the
// same demo user, so anything stored server-side for that user is
// effectively public: readable, writable and usable by anyone.
// Security rule: in demo mode, API keys are never read from or
// written to the database. Self-hosters who run their own instance
// set DEMO_MODE=false to enable stored keys for themselves.

export function isDemoMode(): boolean {
  return process.env.DEMO_MODE !== "false"
}

export const DEMO_KEYS_MESSAGE =
  "The public demo does not store API keys: with no login, " +
  "any visitor could read, replace or use someone else's key. " +
  "To use your own keys, run your own instance with DEMO_MODE=false."

export const DEMO_KEYS_MESSAGE_PT =
  "A demo pública não armazena chaves de API: como não há login, " +
  "qualquer visitante poderia ler, trocar ou usar a chave de outra pessoa. " +
  "Para usar suas chaves, rode sua própria instância com DEMO_MODE=false."

export function demoKeysMessage(lang: "en" | "pt-BR"): string {
  return lang === "pt-BR" ? DEMO_KEYS_MESSAGE_PT : DEMO_KEYS_MESSAGE
}
