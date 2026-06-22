# Problem 3 — Messy React

Two deliverables, in priority order:

1. **`ANALYSIS.md`** — exhaustive list of every anti-pattern and inefficiency in the provided `WalletPage`. Per the task, this is where most of the points come from.
2. **`REFACTOR.tsx`** — a clean, fully-typed refactor that addresses every issue identified.

## How to read

Start with `ANALYSIS.md`. It is organized into:

1. Correctness bugs (B1–B3)
2. Performance & computational inefficiencies (P1–P5)
3. React-specific anti-patterns (R1–R4)
4. TypeScript anti-patterns (T1–T5)
5. Minor / stylistic (M1–M6)
6. Priority ranking — what to fix first

Each issue has: a code excerpt, a severity tag, an explanation of why it's wrong, and a concrete fix.

Then read `REFACTOR.tsx` for the working, drop-in replacement. Comments at the top of the file map each line back to the issue it addresses.

## Files

```
b3/
├── README.md # this file
├── ANALYSIS.md # the analysis (most of the work)
└── REFACTOR.tsx # the refactor
```
