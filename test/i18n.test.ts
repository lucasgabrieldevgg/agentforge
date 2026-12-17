// i18n contract tests: English is the original/default UI language,
// pt-BR is the alternative, the first-open picker shows once, the choice
// persists under "agentforge-lang", and no Portuguese string is visible
// when English is selected.
import { test } from "node:test"
import assert from "node:assert/strict"
import { readFileSync, readdirSync } from "node:fs"
import { join } from "node:path"
import {
  DEFAULT_LANG,
  LANG_STORAGE_KEY,
  documentTitle,
  htmlLang,
  langFromRequest,
  localizedField,
  normalizeLang,
  resolveInitialLang,
  tr,
} from "../src/lib/i18n.ts"
import { SKILLS, localizeSkill } from "../src/lib/skills/registry.ts"
import { INTEGRATIONS, getEnabledTools } from "../src/lib/tools/registry.ts"
import { RECOMMENDED_MODELS, localizeModel } from "../src/lib/models.ts"
import { BENCHMARK_TASKS, localizeBenchmarkTask } from "../src/lib/benchmark/tasks.ts"
import { evaluateExpression } from "../src/lib/tools/calculator.ts"

const ROOT = join(import.meta.dirname, "..")

test("default is English and the picker shows on first open only", () => {
  assert.equal(DEFAULT_LANG, "en")
  assert.equal(LANG_STORAGE_KEY, "agentforge-lang")
  assert.deepEqual(resolveInitialLang(null), { lang: "en", needsPicker: true })
  assert.deepEqual(resolveInitialLang(undefined), { lang: "en", needsPicker: true })
  assert.deepEqual(resolveInitialLang(""), { lang: "en", needsPicker: true })
  assert.deepEqual(resolveInitialLang("en"), { lang: "en", needsPicker: false })
  assert.deepEqual(resolveInitialLang("pt-BR"), { lang: "pt-BR", needsPicker: false })
  assert.deepEqual(resolveInitialLang("pt"), { lang: "pt-BR", needsPicker: false })
  assert.deepEqual(resolveInitialLang("fr"), { lang: "en", needsPicker: true })
})

test("normalizeLang, tr, html lang and title follow the choice", () => {
  assert.equal(normalizeLang("EN-us"), "en")
  assert.equal(normalizeLang("pt_BR"), "pt-BR")
  assert.equal(normalizeLang(42), null)
  assert.equal(tr("en", "Memory", "Memória"), "Memory")
  assert.equal(tr("pt-BR", "Memory", "Memória"), "Memória")
  assert.equal(htmlLang("en"), "en")
  assert.equal(htmlLang("pt-BR"), "pt-BR")
  assert.match(documentTitle("en"), /Open-source AI agent platform/)
  assert.match(documentTitle("pt-BR"), /Plataforma open-source/)
})

test("API language: body wins, then ?lang=, then English", () => {
  const req = new Request("http://localhost/api/skills?lang=pt-BR")
  assert.equal(langFromRequest(req), "pt-BR")
  assert.equal(langFromRequest(req, "en"), "en")
  assert.equal(langFromRequest(new Request("http://localhost/api/skills")), "en")
})

test("localizedField picks _pt only for pt-BR", () => {
  const entry = { name: "Calculator", name_pt: "Calculadora" }
  assert.equal(localizedField(entry, "name", "en"), "Calculator")
  assert.equal(localizedField(entry, "name", "pt-BR"), "Calculadora")
  assert.equal(localizedField({ name: "Gmail" }, "name", "pt-BR"), "Gmail")
})

const PT_ACCENTS = /[áàâãéêíóôõúçÁÀÂÃÉÊÍÓÔÕÚÇ]/
const PT_WORDS =
  /\b(ferramentas?|usuário|configurações|descrição|tradução|pesquisa|conversa|mensagem|arquivos?|projetos?|chaves?|idiomas?|grátis|obrigatório|disponível|resposta|pergunta|calculadora|senhas?|países|moedas?)\b/i

function assertEnglish(label: string, value: string) {
  // Proper-noun examples (São Paulo) are not Portuguese UI text.
  const cleaned = value.replace(/São Paulo/g, "Sao Paulo")
  assert.ok(!PT_ACCENTS.test(cleaned), `${label} has PT accents in EN: ${value}`)
  assert.ok(!PT_WORDS.test(cleaned), `${label} has PT words in EN: ${value}`)
}

test("skills catalog: EN original, pt-BR complete", () => {
  assert.equal(SKILLS.length, 14)
  for (const skill of SKILLS) {
    assertEnglish(`skill ${skill.name} display_name`, skill.display_name)
    assertEnglish(`skill ${skill.name} description`, skill.description)
    assertEnglish(`skill ${skill.name} long_description`, skill.long_description)
    for (const p of skill.parameters) {
      assertEnglish(`skill ${skill.name} param ${p.key}`, p.description)
      assert.ok(p.description_pt, `skill ${skill.name} param ${p.key} missing description_pt`)
    }
    const pt = localizeSkill(skill, "pt-BR")
    assert.ok(pt.display_name.length > 0)
    assert.notEqual(pt.description, skill.description)
  }
})

test("tools catalog: EN original, pt-BR complete", () => {
  assert.ok(INTEGRATIONS.length >= 10)
  for (const def of INTEGRATIONS) {
    assertEnglish(`tool ${def.service} name`, def.name)
    assertEnglish(`tool ${def.service} description`, def.description)
    assert.ok(def.name_pt || def.name === "Gmail" || def.name === "WhatsApp")
    assert.ok(def.description_pt, `tool ${def.service} missing description_pt`)
    for (const tool of def.tools) {
      assertEnglish(`tool ${tool.name} description`, tool.description)
      for (const [key, param] of Object.entries(tool.parameters)) {
        assertEnglish(`tool ${tool.name} param ${key}`, param.description)
      }
    }
  }
  const enTools = getEnabledTools([{ service: "calculator", enabled: true }], "en")
  const ptTools = getEnabledTools([{ service: "calculator", enabled: true }], "pt-BR")
  assert.match(enTools[0].description, /math expression/i)
  assert.match(ptTools[0].description, /expressão matemática/i)
})

test("models and benchmark tasks: EN original, pt-BR complete", () => {
  for (const model of RECOMMENDED_MODELS) {
    assertEnglish(`model ${model.id}`, model.description)
    assert.ok(model.description_pt, `model ${model.id} missing description_pt`)
    assert.equal(localizeModel(model, "pt-BR").description, model.description_pt)
  }
  for (const task of BENCHMARK_TASKS) {
    assertEnglish(`benchmark ${task.id} label`, task.label)
    if (task.id !== "skill-translate") assertEnglish(`benchmark ${task.id} prompt`, task.prompt)
    const pt = localizeBenchmarkTask(task, "pt-BR")
    assert.ok(pt.label.length > 0 && pt.prompt.length > 0)
    // Scoring never changes with language.
    assert.equal(pt.expectContains, task.expectContains)
    assert.equal(pt.expectTool, task.expectTool)
  }
})

test("calculator errors follow the language, math is unchanged", () => {
  assert.equal(evaluateExpression("2+3*4"), 14)
  assert.equal(evaluateExpression("2+3*4", "pt-BR"), 14)
  assert.throws(() => evaluateExpression("process.exit(1)"), /not allowed|Invalid/)
  assert.throws(() => evaluateExpression("process.exit(1)", "pt-BR"), /não permitida|inválid/)
})

test("picker, header button and persistence are wired", () => {
  const picker = readFileSync(join(ROOT, "src/components/agentforge/language-picker.tsx"), "utf8")
  assert.match(picker, /English/)
  assert.match(picker, /Português \(BR\)/)
  assert.match(picker, /role="dialog"/)
  assert.match(picker, /aria-modal/)
  assert.match(picker, /LanguageButton/)

  const store = readFileSync(join(ROOT, "src/stores/lang-store.ts"), "utf8")
  assert.match(store, /LANG_STORAGE_KEY/)
  assert.match(store, /localStorage\.setItem/)
  assert.match(store, /localStorage\.getItem/)
  assert.match(store, /document\.documentElement\.lang/)
  // Closing the picker keeps English and saves it (picker shows once).
  assert.match(store, /dismissPicker/)

  const shell = readFileSync(join(ROOT, "src/components/agentforge/agent-forge.tsx"), "utf8")
  assert.match(shell, /<LanguagePicker \/>/)
  assert.match(shell, /initLang\(\)/)

  for (const file of ["dashboard.tsx", "landing-view.tsx"]) {
    const src = readFileSync(join(ROOT, "src/components/agentforge", file), "utf8")
    assert.match(src, /<LanguageButton \/>/, `${file} missing header language button`)
  }

  // Saved project data key is never renamed by language switching.
  const projects = readFileSync(join(ROOT, "src/stores/project-store.ts"), "utf8")
  assert.match(projects, /name: "agentforge-projects"/)
})

test("zero Portuguese visible in EN across UI components", () => {
  const dir = join(ROOT, "src/components/agentforge")
  const files: string[] = []
  const walk = (d: string) => {
    for (const entry of readdirSync(d, { withFileTypes: true })) {
      if (entry.isDirectory()) walk(join(d, entry.name))
      else if (entry.name.endsWith(".tsx")) files.push(join(d, entry.name))
    }
  }
  walk(dir)
  assert.ok(files.length >= 15)

  const PT_UI_WORDS =
    /\b(Salvar|Baixar|Excluir|Arquivo|Arquivos|Projeto|Projetos|Ferramenta|Ferramentas|Conversa|Limpar|Cancelar|Buscar|Selecione|Nenhum|Nenhuma|Criar|Editar|Copiar|Rodar|Ativo|Inativo|Chave|Chaves|Idioma|Mensagem|Modelos|Disponíveis|Integrações|Memória|Parâmetros|Obrigatório|Grátis|Pegar|Comece|Cole|Digite|Ver projetos|Novo)\b/
  const allowed = (line: string) =>
    line.includes("tr(lang") ||
    line.includes("_pt") ||
    line.includes("_PT") ||
    line.includes("Português (BR)") ||
    line.includes("Español") ||
    line.includes("Français") ||
    line.includes("Escolha seu idioma") || // picker is bilingual by design
    line.includes("Language / Idioma") ||
    line.trim().startsWith("//") ||
    line.trim().startsWith("{/*")

  const offenders: string[] = []
  for (const file of files) {
    const lines = readFileSync(file, "utf8").split("\n")
    let inPtBlock = false
    lines.forEach((line, i) => {
      if (/(SUGGESTIONS_PT|MARQUEE_PT|CATEGORY_LABELS_PT)\b.*=/.test(line)) inPtBlock = true
      const wasInPtBlock = inPtBlock
      if (inPtBlock && /^\s*(\];|\})/.test(line)) inPtBlock = false
      if (wasInPtBlock || allowed(line)) return
      if (PT_ACCENTS.test(line) || PT_UI_WORDS.test(line)) {
        offenders.push(`${file.replace(ROOT + "/", "")}:${i + 1}: ${line.trim()}`)
      }
    })
  }
  assert.deepEqual(offenders, [])
})
