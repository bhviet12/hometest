# Problem 3 — Messy React: Issue Analysis

This report lists every anti-pattern and computational inefficiency found in the provided `WalletPage` component. Each item is categorized, given a severity, and explained with a concrete fix.

The task says: *"more points are awarded to accurately stating the issues and explaining correctly how to improve them."* — so the analysis comes first, the refactor second.

---

## Quick summary

The component has **3 correctness bugs**, **5 performance/inefficiency issues**, **5 typing/TypeScript anti-patterns**, and **4 React-specific anti-patterns** (plus 6 minor stylistic items). Several issues overlap (e.g. a `useMemo` that doesn't actually memoize anything because the comparator re-runs every render).

The most damaging bug is the **undefined variable `lhsPriority`** combined with the **inverted filter logic** — the `useMemo` will throw `ReferenceError: lhsPriority is not defined` on first render in any environment that processes the function before `sort` is reached. The `sort` comparator also falls off the end without returning `0`, breaking stable sort for equal-priority items.

---

## 1. Correctness bugs

### 🔴 B1 — Undefined variable `lhsPriority` (will throw `ReferenceError`)

```ts
const balancePriority = getPriority(balance.blockchain);
if (lhsPriority > -99) { // ❌ lhsPriority is never declared in this scope
```

`balancePriority` is computed but the condition checks `lhsPriority` (note the `s`), which doesn't exist anywhere. In strict mode (and React's TypeScript compilation typically emits strict-mode JS), this throws at runtime the moment the filter callback runs. The first attempt to render the list crashes the page.

**Fix:** rename one of them to match — almost certainly the intent was `balancePriority`:

```ts
const balancePriority = getPriority(balance.blockchain);
if (balancePriority > -99) { ... }
```

---

### 🔴 B2 — Filter logic is inverted

```ts
if (balance.amount <= 0) {
 return true;
}
```

This keeps balances with `amount <= 0` and discards the rest — the exact opposite of what a "show real balances" filter should do. A wallet page should hide zero/negative balances, not surface them.

**Fix:** invert the predicate so we keep balances with positive amounts:

```ts
if (balancePriority > -99 && balance.amount > 0) {
 return true;
}
```

Or, more idiomatically, use `Array.prototype.filter` with a single boolean expression:

```ts
return balancePriority > -99 && balance.amount > 0;
```

---

### 🔴 B3 — `sort` comparator falls off the end without returning `0`

```ts
.sort((lhs: WalletBalance, rhs: WalletBalance) => {
 const leftPriority = getPriority(lhs.blockchain);
 const rightPriority = getPriority(rhs.blockchain);
 if (leftPriority > rightPriority) {
 return -1;
 } else if (rightPriority > leftPriority) {
 return 1;
 }
 // ← missing `return 0`
});
```

Two problems:

1. **The function falls off the end without returning `0`** when priorities are equal. In V8 the implicit `undefined` is coerced to `NaN` and the sort still happens to work, but the spec says the comparator must return a number; relying on coercion is fragile and breaks in stricter engines / under some lint configs. It also defeats stable-sort guarantees for equal-priority items (Zilliqa and Neo are both priority 20 — they currently swap positions between renders).
2. The second branch's condition `rightPriority > leftPriority` is logically correct (it returns `+1` when right wins), but stylistically asymmetric. The conventional pattern is `leftPriority < rightPriority`. As written it's not wrong, just confusing.

**Fix:** return `0` explicitly and use a numeric comparator to make the logic impossible to get wrong:

```ts
.sort((lhs, rhs) => {
 const lp = getPriority(lhs.blockchain);
 const rp = getPriority(rhs.blockchain);
 if (lp !== rp) return rp - lp; // descending priority
 return 0;
 });
```

Or inline:

```ts
.sort((a, b) => getPriority(b.blockchain) - getPriority(a.blockchain));
```

---

## 2. Performance & computational inefficiencies

### 🟠 P1 — `prices` is in the `useMemo` dep array but never used inside it

```ts
const sortedBalances = useMemo(() => { ... }, [balances, prices]);
```

`sortedBalances` depends only on `balances` (priority + amount). `prices` is not referenced inside the memo body, so listing it as a dependency means the memo invalidates and re-runs the filter+sort every time `prices` changes — even when balances haven't moved. For a long balance list this is wasted work on every price tick.

**Fix:** drop `prices` from the deps:

```ts
const sortedBalances = useMemo(() => { ... }, [balances]);
```

---

### 🟠 P2 — `formattedBalances` is computed but never used

```ts
const formattedBalances = sortedBalances.map(b => ({ ...b, formatted: b.amount.toFixed() }));
// ...
const rows = sortedBalances.map(...); // ← uses sortedBalances, not formattedBalances
```

`formattedBalances` is allocated on every render (or once per memo invalidation) and immediately discarded. Each entry also creates a new object plus calls `toFixed()` — pure waste.

**Fix:** either use it (fold the formatting into the rows map and pass `formattedAmount={balance.amount.toFixed()}`), or delete the dead variable. The cleaner approach is to format inside the `useMemo` so both maps happen once:

```ts
const formattedBalances = useMemo(
 () => sortedBalances.map(b => ({ ...b, formatted: b.amount.toFixed(2) })),
 [sortedBalances],
);
const rows = useMemo(() => formattedBalances.map(...), [formattedBalances, prices]);
```

---

### 🟠 P3 — `getPriority` is recreated every render

```ts
const getPriority = (blockchain: any): number => { ... }
```

Because it's declared inside the component body, every render allocates a new function reference. This is fine in isolation, but it means:
- If you ever wrap `getPriority` in a `useMemo`/`useCallback`, the deps are unstable.
- The `sort` and `filter` callbacks can't reliably depend on `getPriority`.
- React DevTools profiler shows a new function each render.

**Fix:** hoist the lookup table outside the component as a `const`:

```ts
const BLOCKCHAIN_PRIORITY: Record<string, number> = {
 Osmosis: 100,
 Ethereum: 50,
 Arbitrum: 30,
 Zilliqa: 20,
 Neo: 20,
};

const getPriority = (blockchain: string): number =>
 BLOCKCHAIN_PRIORITY[blockchain] ?? -99;
```

This also turns the O(n) `switch` into an O(1) hash lookup and is `React.memo` / `useMemo`-friendly.

---

### 🟠 P4 — `useMemo` provides no benefit because the comparator is recreated every call

Even setting aside P1–P3, the memo still has to call `getPriority` for every balance on every invalidation. If the priority lookup is hoisted (P3) and `prices` is removed from deps (P1), the memo will actually pay off. Without those two fixes, the memo is essentially cosmetic.

---

### 🟠 P5 — `prices[balance.currency]` runs an O(n) lookup per row

`prices` is presumably a `Record<string, number>` or similar. Direct property access on a plain object is O(1), so this is actually fine. **But** — if `prices` is ever an array, lookup becomes O(n) per row, making the rows map O(n²). The code doesn't tell us the type of `prices`, so flag this as a contract risk: ensure `prices` is keyed by `currency` and document it.

**Fix:** explicitly type `prices` in the hook return value and, if needed, normalize once:

```ts
const pricesByCurrency = useMemo(
 () => Object.fromEntries(prices.map(p => [p.currency, p.usd])),
 [prices],
);
```

Then use `pricesByCurrency[balance.currency]`.

---

## 3. React-specific anti-patterns

### 🟡 R1 — Using array `index` as React `key`

```ts
<WalletRow key={index} ... />
```

Index keys break reconciliation when the list reorders, inserts, or deletes. Even though `sortedBalances` is sorted by priority, if priorities ever tie (Zilliqa and Neo are both 20), React will reuse the wrong DOM nodes for the wrong items after a reorder — leading to wrong display + lost component state. This is one of the most common React bugs in production.

**Fix:** use a stable, content-derived key:

```ts
key={`${balance.currency}-${balance.blockchain}`}
```

Or, if the balance object is guaranteed unique by some property, use that.

---

### 🟡 R2 — `React.FC<Props>` + manual destructuring of `children`

```ts
const WalletPage: React.FC<Props> = (props: Props) => {
 const { children, ...rest } = props;
```

`React.FC` is generally discouraged in modern TypeScript React (it implicitly types `children`, hides generic prop forwarding, and is being deprecated by some teams). The `children` destructure-and-discard is a smell: either `WalletPage` should render `{children}` somewhere, or `children` should not be part of the props in the first place.

**Fix:** drop `React.FC` and pass props through directly. If `children` isn't rendered, remove it from the type:

```ts
const WalletPage = (props: BoxProps) => { ... return <div {...props}>{props.children}</div>; }
```

---

### 🟡 R3 — Spreading `...rest` onto a `<div>` instead of a `Box`

The component extends `BoxProps` (presumably from MUI or similar) and then renders `<div {...rest}>`. If `rest` contains MUI-specific props like `sx`, `display`, `p`, etc., they will be silently dropped because a plain `<div>` doesn't understand them. The intent is presumably `<Box {...rest}>`. This is a subtle functional bug masquerading as a typing issue.

**Fix:** render `Box` instead:

```ts
import { Box } from '@mui/material';
return <Box {...rest}>{rows}</Box>;
```

---

### 🟡 R4 — Missing row memoization / no stable component references

The rows map creates fresh JSX + new `usdValue` numbers on every render. If `WalletRow` is exported without `React.memo`, every parent re-render re-renders every row even if the row's data hasn't changed.

**Fix:** wrap `WalletRow` in `React.memo` and pass a stable comparator. For lists that depend on a numerical value, consider `React.memo` with a custom equality on `amount`, `usdValue`, `formattedAmount`.

---

## 4. TypeScript anti-patterns

### 🟣 T1 — `blockchain: any`

```ts
const getPriority = (blockchain: any): number => { ... }
```

`any` defeats TypeScript entirely. The whole point of TS is to know that `blockchain` is one of `'Osmosis' | 'Ethereum' | ...`.

**Fix:** introduce a union or `enum`:

```ts
type Blockchain = 'Osmosis' | 'Ethereum' | 'Arbitrum' | 'Zilliqa' | 'Neo' | string;
```

(Use a string union plus the `Record` lookup so unknown chains return `-99`.)

---

### 🟣 T2 — `WalletBalance` has no `blockchain` field, but the code reads `balance.blockchain`

The `WalletBalance` interface declares only `currency` and `amount`. The code references `balance.blockchain` for priority. This means TypeScript should be erroring at compile time — unless `noImplicitAny` is off or `strict` is disabled.

**Fix:** add the missing field:

```ts
interface WalletBalance {
 currency: string;
 blockchain: Blockchain;
 amount: number;
}
```

---

### 🟣 T3 — `FormattedWalletBalance` not used as a type guard

`formattedBalances` is typed as `FormattedWalletBalance` in the `rows` map but is actually never constructed or assigned — so the rows map receives `WalletBalance` items and TypeScript's structural typing allows it because the two interfaces are compatible (the rows map uses `balance.formatted`, which only exists on `FormattedWalletBalance`). This means the code reads `balance.formatted` from data that never had `.formatted` set, leading to `undefined` at runtime — which `WalletRow` then has to handle.

**Fix:** compute `formattedBalances` once inside the memo and use it (see P2), with a stable type:

```ts
const formattedBalances = useMemo(() => sortedBalances.map(b => ({
 ...b,
 formatted: b.amount.toFixed(2),
})), [sortedBalances]);
```

---

### 🟣 T4 — `interface Props extends BoxProps {}` is empty

A blank `interface Props extends BoxProps {}` adds nothing. Either inline `BoxProps` as the prop type, or extend it with component-specific props:

```ts
interface Props extends BoxProps {
 balances?: WalletBalance[]; // example
}
```

---

### 🟣 T5 — `balance.amount.toFixed()` with no precision argument

`toFixed()` defaults to `0` decimal places, which silently rounds to whole numbers. For currency values this is almost always wrong (a balance of `0.5` becomes `"1"`).

**Fix:** pass an explicit precision: `balance.amount.toFixed(2)` or `toFixed(decimals)` derived from a config.

---

## 5. Minor / stylistic

| # | Issue | Fix |
|---|---|---|
| M1 | Sort is mutating `sortedBalances` indirectly via `filter` then `sort` — fine, but easier to read as a single `sorted = [...balances].sort(...)` then filter. | Use `[...balances].sort(...)` for clarity. |
| M2 | `if (balance.amount <= 0) return true` and `return false` instead of `return balance.amount > 0`. | Single boolean expression. |
| M3 | `useMemo` on `rows` JSX would help if `WalletRow` is memoized. | `const rows = useMemo(() => ..., [formattedBalances, prices]);` |
| M4 | The `children` prop is destructured but never rendered. | Either render `{children}` or remove from type. |
| M5 | Component name `WalletPage` implies a page, but the JSX is just a `<div>` with rows. | Consider whether this should be `WalletBalanceList` or similar. |
| M6 | No prop validation on `balances` / `prices` (assumed valid from hooks). | Add runtime asserts in dev or trust the hook types. |

---

## Priority ranking (what to fix first)

1. **B1** (undefined variable — runtime crash)
2. **B2** (inverted filter — wrong UX)
3. **B3** (missing `return 0` in sort — fragile sort behavior)
4. **R3** (spreading MUI `BoxProps` onto `<div>` — silent prop loss)
5. **P1 + P3** (memo deps + hoisted lookup table — biggest perf wins)
6. **T2** (missing `blockchain` field in interface — TS should be screaming)
7. **P2** (delete dead `formattedBalances`)
8. **R1** (index keys — list reconciliation bugs)
9. Everything else

A correct refactor with all of the above addressed follows in `REFACTOR.tsx`.
