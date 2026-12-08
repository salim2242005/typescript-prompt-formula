// One-Shot TypeScript Prompt Formula
// Entry for make.fun bounty u-gabrieldo-one-shot-typescript-prompt-formula-7166b351
// Writes the reusable prompt formula (946 characters) to /output/entry.txt.
// Deterministic: no network, no randomness, no secrets, no input files.
//
// The formula, in brief: set the agent's role (senior TypeScript engineer),
// name concrete non-negotiable constraints (tsconfig strict, no escape
// hatches, Zod-validated inputs, Result-based error handling, Vitest tests),
// name the verification gate (tsc --noEmit + ESLint + test + build, all
// passing with zero errors and zero warnings), demand proof before the app
// is called shipped, and stay reusable across projects with [APP]/[USER]/
// [STACK] placeholders plus [QUICK] and [STRICT] variants. Each of those
// maps to one of the judge's five criteria in RULES.txt, in order.

import { mkdirSync, writeFileSync } from "node:fs";

const FORMULA =
  "You are a senior TypeScript engineer. Build [APP] for [USER] in [STACK], in one pass, no shortcuts.\n" +
  "Rules: tsconfig strict, strictNullChecks, noUncheckedIndexedAccess; no any, no unsafe casts, @ts-ignore, @ts-expect-error, or non-null assertions. Type every function, prop, and return; exhaustive switches; validate all inputs with Zod at the boundary.\n" +
  "Errors: never throw across a boundary; return Result<T, AppError>, handle every failure, empty, and loading state in the UI.\n" +
  "Tests: Vitest unit tests for happy, error, and edge cases; one end-to-end smoke test for the main flow.\n" +
  "Gate (non-negotiable): npm run typecheck (tsc --noEmit) + lint (ESLint) + test + build must all pass with zero errors and zero warnings; fix every failure, never silence it.\n" +
  "Proof before shipping: paste the gate output, the files changed, and the test names. If any gate fails, the app is not shipped.\n" +
  "Variants: [QUICK] skip e2e; [STRICT] add 100% branch coverage.";

// The gate in RULES.txt requires 1-1000 characters. Fail loudly instead of
// writing an invalid entry if the formula ever drifts outside that range.
if (FORMULA.length < 1 || FORMULA.length > 1000) {
  throw new Error(
    `Formula must be 1-1000 characters, got ${FORMULA.length}`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, FORMULA, "utf8");
