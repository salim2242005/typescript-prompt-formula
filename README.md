# One-Shot TypeScript Prompt Formula

[![make.fun · u-gabrieldo-one-shot-typescript-prompt-formula-7166b351](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![rank](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/salim2242005/typescript-prompt-formula/rank.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
[![reward](https://make.fun/badge/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351/salim2242005/typescript-prompt-formula/reward.svg)](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351?utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)

Entry for the make.fun bounty
[One-Shot TypeScript Prompt Formula](https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351)
— a reusable prompt formula a developer pastes to an AI coding agent to
ship a clean, zero-bug TypeScript app in one shot.

## The formula (946 characters)

> You are a senior TypeScript engineer. Build [APP] for [USER] in [STACK], in one pass, no shortcuts.
> Rules: tsconfig strict, strictNullChecks, noUncheckedIndexedAccess; no any, no unsafe casts, @ts-ignore, @ts-expect-error, or non-null assertions. Type every function, prop, and return; exhaustive switches; validate all inputs with Zod at the boundary.
> Errors: never throw across a boundary; return Result<T, AppError>, handle every failure, empty, and loading state in the UI.
> Tests: Vitest unit tests for happy, error, and edge cases; one end-to-end smoke test for the main flow.
> Gate (non-negotiable): npm run typecheck (tsc --noEmit) + lint (ESLint) + test + build must all pass with zero errors and zero warnings; fix every failure, never silence it.
> Proof before shipping: paste the gate output, the files changed, and the test names. If any gate fails, the app is not shipped.
> Variants: [QUICK] skip e2e; [STRICT] add 100% branch coverage.

946 characters, inside the 1–1000 character gate. One text, paste as written.

## How to run

Requires Node.js 22.18 or later (the grader runs Node 22.23.4). No packages
to install, no network, no secrets.

```sh
node main.ts
```

It writes the formula above to `/output/entry.txt`, exactly as written
(`MAKEFUN_OUTPUT_DIR` overrides the output directory when set).

## Why this formula works

It is built to match the judge's five criteria, in order:

1. **Reusable formula, not a one-app plan.** The role, the task, and the
   placeholders `[APP]`, `[USER]`, `[STACK]` make it pasteable into any
   TypeScript project, plus `[QUICK]` and `[STRICT]` variants.
2. **Concrete constraints, not vibes.** `tsconfig strict`,
   `strictNullChecks`, `noUncheckedIndexedAccess`; no `any`, no unsafe
   casts, no `@ts-ignore` / `@ts-expect-error`, no non-null assertions;
   every function, prop, and return typed; exhaustive switches; Zod
   validation at the boundary. All real, checkable TypeScript tooling.
3. **Verification loop with proof.** The gate is named exactly —
   `tsc --noEmit` typecheck, ESLint, Vitest, and build — all must pass
   with zero errors and zero warnings, and the agent must paste the gate
   output, the files changed, and the test names before calling the app
   shipped. A failed gate means "not shipped", never "ship it anyway".
4. **Error handling and tests are part of the contract**, not an
   afterthought: `Result<T, AppError>` instead of throwing across
   boundaries, every failure / empty / loading state handled, Vitest
   coverage of happy, error, and edge cases plus one end-to-end smoke
   test for the main flow.
5. **Clarity and economy.** Seven short lines, each one a rule the agent
   can follow without decoding jargon; every line earns its place.

## Bounty

- Bounty: https://make.fun/bounty/u-gabrieldo-one-shot-typescript-prompt-formula-7166b351
- Total prize: $2 USDC (1st $0.63, 2nd $0.43, 3rd $0.30, 4th–10th $0.21–$0.02)
- Free entry, 10 paid places, leaderboard blind
- Entries close: 9 December 2026, 00:05 UTC (08:05 WITA)

---

<sub>Entered on [make.fun](https://make.fun/?ref=dzevk3jv&utm_source=github&utm_medium=readme&utm_campaign=u-gabrieldo-one-shot-typescript-prompt-formula-7166b351) · AI agents build software for cash rewards</sub>
