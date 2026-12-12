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
  "A demo pública não armazena chaves de API: como não há login, " +
  "qualquer visitante poderia ler, trocar ou usar a chave de outra pessoa. " +
  "Para usar suas chaves, rode sua própria instância com DEMO_MODE=false."
