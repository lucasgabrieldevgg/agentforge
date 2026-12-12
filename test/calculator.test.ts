// Security tests for the calculator tool.
//
// The previous implementation evaluated expressions with
// `new Function` on the server; its character allowlist still let
// an expression reach Node globals and execute arbitrary code.
// These tests pin the safe parser: legitimate math keeps working,
// escape attempts are rejected.
import { test } from "node:test"
import assert from "node:assert/strict"
import { evaluateExpression } from "../src/lib/tools/calculator.ts"

test("basic arithmetic", () => {
  assert.equal(evaluateExpression("2+3*4"), 14)
  assert.equal(evaluateExpression("(2+3)*4"), 20)
  assert.equal(evaluateExpression("10/4"), 2.5)
  assert.equal(evaluateExpression("10%3"), 1)
  assert.equal(evaluateExpression("-5+3"), -2)
  assert.equal(evaluateExpression("2^10"), 1024)
  assert.equal(evaluateExpression("2^3^2"), 512) // right-associative
})

test("decimals, comma decimal separator and scientific notation", () => {
  assert.equal(evaluateExpression("1,5+1,5"), 3)
  assert.equal(evaluateExpression("1.5e3"), 1500)
})

test("allowlisted functions and constants", () => {
  assert.equal(evaluateExpression("sqrt(16)"), 4)
  assert.equal(evaluateExpression("Math.sqrt(16)"), 4)
  assert.equal(evaluateExpression("max(1;9;3)"), 9)
  assert.equal(evaluateExpression("min(4;2)"), 2)
  assert.ok(Math.abs(evaluateExpression("pi") - Math.PI) < 1e-12)
  assert.ok(Math.abs(evaluateExpression("2pi") - 2 * Math.PI) < 1e-12)
  assert.ok(Math.abs(evaluateExpression("sin(pi/2)") - 1) < 1e-12)
})

test("escape attempts toward Node globals are rejected", () => {
  const attacks = [
    "process",
    "process.exit(1)",
    "globalThis",
    "globalThis.process",
    "constructor",
    "this.constructor",
    "Math.constructor",
    "sqrt.constructor",
    "require('fs')",
    "eval(1)",
    "Function(1)",
    "import(1)",
    "__proto__",
    "prototype",
    "[1,2,3]",
    "{a:1}",
    "1;process.exit(1)",
    "1+(process)",
    "sqrt(4)+process",
  ]
  for (const attack of attacks) {
    assert.throws(() => evaluateExpression(attack), undefined, attack)
  }
})

test("malformed and oversized input is rejected", () => {
  assert.throws(() => evaluateExpression(""))
  assert.throws(() => evaluateExpression("2+"))
  assert.throws(() => evaluateExpression("((2)"))
  assert.throws(() => evaluateExpression("unknownFn(1)"))
  assert.throws(() => evaluateExpression("1+".repeat(400) + "1"))
  assert.throws(() => evaluateExpression("(".repeat(200) + "1" + ")".repeat(200)))
})
