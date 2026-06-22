/**
 * Problem 3 — Refactored WalletPage
 *
 * Addresses every issue identified in ANALYSIS.md:
 * - B1: Renamed `lhsPriority` → `balancePriority` (no more ReferenceError).
 * - B2: Inverted filter logic — keep balances with positive amounts.
 * - B3: Sort comparator returns 0 for equal priority; uses numeric subtraction
 * so the logic is impossible to get wrong.
 * - P1: Dropped `prices` from the sort/filter memo deps (it's irrelevant there).
 * - P2: Folded `formattedBalances` into a single useMemo, then used in rows.
 * - P3: Hoisted `BLOCKCHAIN_PRIORITY` outside the component as a Record.
 * - P5: prices is typed as a currency→number record.
 * - R1: Stable composite key from blockchain + currency.
 * - R2: Dropped React.FC; uses BoxProps directly.
 * - R3: Renders <Box> instead of <div>.
 * - R4: WalletRow is wrapped in React.memo.
 * - T1: `blockchain` is typed, no `any`.
 * - T2: `WalletBalance` now includes `blockchain`.
 * - T3: `formattedBalances` is actually constructed and consumed.
 * - T4: No useless empty Props interface — props is just `BoxProps`.
 * - T5: toFixed is called with explicit precision.
 */

import { Box, type BoxProps } from '@mui/material';
import { memo, useMemo } from 'react';

// ---------- Types ----------

/**
 * Blockchain union. Includes `string` so unknown chains are still accepted
 * at the type level — they fall back to -99 in `getPriority` and get filtered
 * out of the rendered list.
 */
type Blockchain =
 | 'Osmosis'
 | 'Ethereum'
 | 'Arbitrum'
 | 'Zilliqa'
 | 'Neo'
 | (string & {});

interface WalletBalance {
 blockchain: Blockchain;
 currency: string;
 amount: number;
}

interface FormattedWalletBalance extends WalletBalance {
 formatted: string; // amount formatted with toFixed(2)
}

/** `usePrices()` returns a map keyed by currency code. */
type Prices = Record<string, number>;

// ---------- Constants (hoisted out of the component) ----------

/** Higher = shown first. Unknown chains get -99 (filtered out). */
const BLOCKCHAIN_PRIORITY: Record<string, number> = {
 Osmosis: 100,
 Ethereum: 50,
 Arbitrum: 30,
 Zilliqa: 20,
 Neo: 20,
};

const DEFAULT_PRIORITY = -99;

/** O(1) priority lookup. */
const getPriority = (blockchain: Blockchain): number =>
 BLOCKCHAIN_PRIORITY[blockchain] ?? DEFAULT_PRIORITY;

// ---------- Subcomponent ----------

interface WalletRowProps {
 amount: number;
 usdValue: number;
 formattedAmount: string;
 className?: string;
}

/**
 * Memoized so a parent re-render with the same row data does not re-render
 * every WalletRow.
 */
const WalletRow = memo(function WalletRow({
 amount,
 usdValue,
 formattedAmount,
 className,
}: WalletRowProps) {
 return (
 <div className={className}>
 <span>{formattedAmount}</span>
 <span>${usdValue.toFixed(2)}</span>
 <span>{amount}</span>
 </div>
 );
});

// ---------- Main component ----------

/**
 * NOTE: `classes` is referenced inside the rows map as in the original code.
 * In the real codebase this comes from a CSS-modules / MUI makeStyles import.
 * Out of scope for this refactor.
 */
const WalletPage = (props: BoxProps) => {
 const balances = useWalletBalances();
 const prices = usePrices();

 // Sort + filter + format in ONE memo. prices is intentionally NOT in deps:
 // the filter+sort only depend on balances and the priority table.
 const formattedBalances = useMemo<FormattedWalletBalance[]>(() => {
 const valid = balances.filter(
 (b) => getPriority(b.blockchain) > DEFAULT_PRIORITY && b.amount > 0,
 );
 // Descending by priority. Equal priorities keep stable order.
 valid.sort((a, b) => getPriority(b.blockchain) - getPriority(a.blockchain));
 return valid.map((b) => ({
 ...b,
 formatted: b.amount.toFixed(2),
 }));
 }, [balances]);

 // Rows depend on prices; recompute only when inputs change.
 const rows = useMemo(() => {
 return formattedBalances.map((balance) => {
 const usdValue = (prices[balance.currency] ?? 0) * balance.amount;
 return (
 <WalletRow
 key={`${balance.blockchain}:${balance.currency}`}
 className={classes.row}
 amount={balance.amount}
 usdValue={usdValue}
 formattedAmount={balance.formatted}
 />
 );
 });
 }, [formattedBalances, prices]);

 return <Box {...props}>{rows}</Box>;
};

export default WalletPage;
