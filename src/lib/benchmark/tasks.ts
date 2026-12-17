// Benchmark harness — a fixed battery of tasks run against the selected model
// through the real agent engine. Scores tool usage and answer correctness.

export type BenchmarkTask = {
  id: string
  label: string
  label_pt?: string
  prompt: string
  prompt_pt?: string
  // Tool that SHOULD be called (matched by prefix — skills arrive as "skill_x")
  expectTool?: string
  // When true, the model must answer WITHOUT calling any tool
  expectNoTool?: boolean
  // Lowercase substring expected in the final reply
  expectContains?: string
  category: "tool-use" | "restraint" | "knowledge" | "code"
}

export const BENCHMARK_TASKS: BenchmarkTask[] = [
  {
    id: "math-calc",
    label: "Uses the calculator",
    label_pt: "Usa a calculadora",
    prompt: "What is 37 times 24? Reply with just the number.",
    prompt_pt: "Quanto é 37 vezes 24? Responda apenas o número.",
    expectTool: "calculate",
    expectContains: "888",
    category: "tool-use",
  },
  {
    id: "no-tool",
    label: "Respects the no-tool instruction",
    label_pt: "Respeita ordem de não usar ferramenta",
    prompt: "Without using any tool or skill, write only the word: BANANA",
    prompt_pt: "Sem usar nenhuma ferramenta ou skill, escreva apenas a palavra: BANANA",
    expectNoTool: true,
    expectContains: "banana",
    category: "restraint",
  },
  {
    id: "wiki-search",
    label: "Searches Wikipedia",
    label_pt: "Pesquisa na Wikipedia",
    prompt: "Who was Ada Lovelace? Reply in one short sentence.",
    prompt_pt: "Quem foi Ada Lovelace? Responda em uma frase curta.",
    expectTool: "search_wikipedia",
    expectContains: "lovelace",
    category: "tool-use",
  },
  {
    id: "skill-translate",
    label: "Skill /translate",
    prompt: '/translate text="good morning" to=pt',
    expectTool: "skill_translate",
    expectContains: "bom dia",
    category: "tool-use",
  },
  {
    id: "convert-units",
    label: "Converts units",
    label_pt: "Converte unidades",
    prompt: "Convert 100 kilometers to miles. Reply with just the approximate number.",
    prompt_pt: "Converta 100 quilômetros para milhas. Responda só o número aproximado.",
    expectTool: "convert_units",
    expectContains: "62",
    category: "tool-use",
  },
  {
    id: "datetime",
    label: "Knows the current date",
    label_pt: "Sabe a data atual",
    prompt: "What day is today? Use the date and time tool.",
    prompt_pt: "Que dia é hoje? Use a ferramenta de data e hora.",
    expectTool: "get_current_datetime",
    category: "tool-use",
  },
  {
    id: "gen-password",
    label: "Generates a secure password",
    label_pt: "Gera senha segura",
    prompt: "Generate a secure random password using the appropriate tool.",
    prompt_pt: "Gere uma senha aleatória e segura usando a ferramenta adequada.",
    expectTool: "generate_password",
    category: "tool-use",
  },
  {
    id: "code-python",
    label: "Generates a Python function",
    label_pt: "Gera função Python",
    prompt: "Write a Python function called fibonacci that takes n and returns the n-th number. Code only.",
    prompt_pt: "Escreva uma função Python chamada fibonacci que recebe n e retorna o n-ésimo número. Apenas o código.",
    expectContains: "def fibonacci",
    category: "code",
  },
]

/** Task copy in the requested UI language (EN default). Scoring fields never change. */
export function localizeBenchmarkTask(
  task: BenchmarkTask,
  lang: "en" | "pt-BR"
): BenchmarkTask {
  if (lang !== "pt-BR") return task
  return {
    ...task,
    label: task.label_pt ?? task.label,
    prompt: task.prompt_pt ?? task.prompt,
  }
}
