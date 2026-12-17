// Safe arithmetic expression evaluator.
//
// Replaces the old `new Function(...)` calculator, whose character
// allowlist still let expressions reach Node globals and execute
// arbitrary code on the server. This is a small recursive-descent
// parser: it only understands numbers, arithmetic operators,
// parentheses, a fixed set of math functions and constants.
// Anything else is rejected — identifiers are never resolved
// against any scope, so there is nothing to escape to.

// Kept import-free so the isolated node test can load this file directly.
export type Lang = "en" | "pt-BR"
function tr(lang: Lang, en: string, pt: string): string {
  return lang === "pt-BR" ? pt : en
}

const FUNCTIONS: Record<string, (...args: number[]) => number> = {
  sqrt: Math.sqrt,
  cbrt: Math.cbrt,
  abs: Math.abs,
  floor: Math.floor,
  ceil: Math.ceil,
  round: Math.round,
  trunc: Math.trunc,
  sin: Math.sin,
  cos: Math.cos,
  tan: Math.tan,
  asin: Math.asin,
  acos: Math.acos,
  atan: Math.atan,
  atan2: Math.atan2,
  sinh: Math.sinh,
  cosh: Math.cosh,
  tanh: Math.tanh,
  exp: Math.exp,
  log: Math.log10,
  ln: Math.log,
  log2: Math.log2,
  pow: Math.pow,
  min: Math.min,
  max: Math.max,
  hypot: Math.hypot,
}

const CONSTANTS: Record<string, number> = {
  pi: Math.PI,
  e: Math.E,
  tau: Math.PI * 2,
}

const MAX_LENGTH = 500
const MAX_DEPTH = 64

type Token =
  | { type: "number"; value: number }
  | { type: "ident"; value: string }
  | { type: "op"; value: string }

function tokenize(input: string, lang: Lang): Token[] {
  const tokens: Token[] = []
  let i = 0
  while (i < input.length) {
    const ch = input[i]
    if (ch === " " || ch === "\t" || ch === "\n" || ch === "\r") {
      i++
      continue
    }
    if (/[0-9]/.test(ch) || (ch === "." && /[0-9]/.test(input[i + 1] || ""))) {
      let j = i
      let seenDot = false
      while (j < input.length && (/[0-9]/.test(input[j]) || input[j] === "." || input[j] === ",")) {
        if (input[j] === "." || input[j] === ",") {
          if (seenDot) break
          seenDot = true
        }
        j++
      }
      // Scientific notation, e.g. 1.5e3 / 2E-2. Only consume the "e"
      // when it is really an exponent, so `2e` stays `2 * e`.
      if (
        (input[j] === "e" || input[j] === "E") &&
        /[0-9]/.test(input[j + 1] || "") ||
        ((input[j] === "e" || input[j] === "E") &&
          (input[j + 1] === "+" || input[j + 1] === "-") &&
          /[0-9]/.test(input[j + 2] || ""))
      ) {
        j++
        if (input[j] === "+" || input[j] === "-") j++
        while (j < input.length && /[0-9]/.test(input[j])) j++
      }
      const raw = input.slice(i, j).replace(",", ".")
      const value = Number(raw)
      if (!Number.isFinite(value)) throw new Error(tr(lang, `Invalid number: ${raw}`, `Número inválido: ${raw}`))
      tokens.push({ type: "number", value })
      i = j
      continue
    }
    if (/[a-zA-Z_]/.test(ch)) {
      let j = i
      while (j < input.length && /[a-zA-Z0-9_]/.test(input[j])) j++
      tokens.push({ type: "ident", value: input.slice(i, j) })
      i = j
      continue
    }
    if ("+-*/%^(),;.".includes(ch)) {
      tokens.push({ type: "op", value: ch })
      i++
      continue
    }
    throw new Error(tr(lang, `Invalid character: ${ch}`, `Caractere inválido: ${ch}`))
  }
  return tokens
}

class Parser {
  private pos = 0
  private tokens: Token[]
  private lang: Lang
  constructor(tokens: Token[], lang: Lang = "en") {
    this.tokens = tokens
    this.lang = lang
  }

  private peek(): Token | undefined {
    return this.tokens[this.pos]
  }

  private next(): Token | undefined {
    return this.tokens[this.pos++]
  }

  private expectOp(op: string) {
    const t = this.next()
    if (!t || t.type !== "op" || t.value !== op) {
      throw new Error(tr(this.lang, `Expected "${op}"`, `Esperado "${op}"`))
    }
  }

  parse(): number {
    const value = this.parseAddSub(0)
    if (this.pos < this.tokens.length) {
      throw new Error(tr(this.lang, "Malformed expression", "Expressão malformada"))
    }
    return value
  }

  private parseAddSub(depth: number): number {
    let value = this.parseMulDiv(depth)
    for (;;) {
      const t = this.peek()
      if (t?.type === "op" && (t.value === "+" || t.value === "-")) {
        this.next()
        const rhs = this.parseMulDiv(depth)
        value = t.value === "+" ? value + rhs : value - rhs
      } else {
        return value
      }
    }
  }

  private parseMulDiv(depth: number): number {
    let value = this.parsePower(depth)
    for (;;) {
      const t = this.peek()
      if (t?.type === "op" && (t.value === "*" || t.value === "/" || t.value === "%")) {
        this.next()
        const rhs = this.parsePower(depth)
        if (t.value === "*") value = value * rhs
        else if (t.value === "/") value = value / rhs
        else value = value % rhs
      } else if (t && (t.type === "number" || t.type === "ident" || (t.type === "op" && t.value === "("))) {
        // Implicit multiplication: 2pi, 3(1+2), 2sqrt(4)
        value = value * this.parsePower(depth)
      } else {
        return value
      }
    }
  }

  private parsePower(depth: number): number {
    const base = this.parseUnary(depth)
    const t = this.peek()
    if (t?.type === "op" && t.value === "^") {
      this.next()
      // Right-associative; exponent may carry its own sign.
      const exponent = this.parsePower(depth)
      return Math.pow(base, exponent)
    }
    return base
  }

  private parseUnary(depth: number): number {
    if (depth > MAX_DEPTH) throw new Error(tr(this.lang, "Expression nested too deeply", "Expressão muito aninhada"))
    const t = this.peek()
    if (t?.type === "op" && (t.value === "-" || t.value === "+")) {
      this.next()
      const value = this.parseUnary(depth + 1)
      return t.value === "-" ? -value : value
    }
    return this.parsePrimary(depth)
  }

  private parsePrimary(depth: number): number {
    if (depth > MAX_DEPTH) throw new Error(tr(this.lang, "Expression nested too deeply", "Expressão muito aninhada"))
    const t = this.next()
    if (!t) throw new Error(tr(this.lang, "Incomplete expression", "Expressão incompleta"))
    if (t.type === "number") return t.value
    if (t.type === "op" && t.value === "(") {
      const value = this.parseAddSub(depth + 1)
      this.expectOp(")")
      return value
    }
    if (t.type === "ident") {
      const name = t.value.toLowerCase()
      // Accept the old Math.xxx spelling for the allowlisted names.
      if (name === "math") {
        this.expectOp(".")
        const member = this.next()
        if (!member || member.type !== "ident") throw new Error(tr(this.lang, "Malformed expression", "Expressão malformada"))
        return this.parseIdent(member.value.toLowerCase(), depth)
      }
      return this.parseIdent(name, depth)
    }
    throw new Error(tr(this.lang, "Malformed expression", "Expressão malformada"))
  }

  private parseIdent(name: string, depth: number): number {
    if (name in CONSTANTS) return CONSTANTS[name]
    const fn = FUNCTIONS[name]
    if (!fn) throw new Error(tr(this.lang, `Function or constant not allowed: ${name}`, `Função ou constante não permitida: ${name}`))
    this.expectOp("(")
    const args: number[] = []
    const first = this.peek()
    if (!(first?.type === "op" && first.value === ")")) {
      for (;;) {
        args.push(this.parseAddSub(depth + 1))
        const sep = this.peek()
        if (sep?.type === "op" && (sep.value === ";" || sep.value === ",")) {
          this.next()
          continue
        }
        break
      }
    }
    this.expectOp(")")
    if (args.length === 0) throw new Error(tr(this.lang, `Function ${name} needs an argument`, `Função ${name} precisa de argumento`))
    if (args.length > 8) throw new Error(tr(this.lang, "Too many arguments", "Argumentos demais"))
    return fn(...args)
  }
}

/**
 * Evaluate an arithmetic expression without eval/Function/vm.
 * Throws on anything outside the allowlist (identifiers other than
 * the math functions/constants above, property access, strings…).
 */
export function evaluateExpression(expression: string, lang: Lang = "en"): number {
  const input = String(expression || "").trim()
  if (!input) throw new Error(tr(lang, "empty expression", "expression vazio"))
  if (input.length > MAX_LENGTH)
    throw new Error(tr(lang, "Expression too long", "Expressão muito longa"))
  const result = new Parser(tokenize(input, lang), lang).parse()
  if (typeof result !== "number" || Number.isNaN(result)) {
    throw new Error(tr(lang, "Invalid result", "Resultado inválido"))
  }
  return result
}
