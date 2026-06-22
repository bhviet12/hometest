/**
 * Compute the converted "to" amount using USD as a pivot:
 * toAmount = fromAmount * fromUsdPrice / toUsdPrice
 */
export function computeToAmount(fromAmount, fromPrice, toPrice) {
 if (!Number.isFinite(fromAmount) || fromAmount <= 0) return 0;
 if (!fromPrice || !toPrice) return 0;
 return (fromAmount * fromPrice) / toPrice;
}

/** Rate between two USD-priced tokens. */
export function computeRate(fromPrice, toPrice) {
 if (!fromPrice || !toPrice) return 0;
 return fromPrice / toPrice;
}

/**
 * Format a number for display: up to 6 significant digits,
 * trim trailing zeros, strip dangling decimal point.
 */
export function formatAmount(value) {
 if (!Number.isFinite(value) || value <= 0) return '';
 const out = Number(value.toPrecision(6)).toString();
 return out;
}

export function formatUsd(value) {
 if (!Number.isFinite(value)) return '$0.00';
 return (
 '$' +
 value.toLocaleString('en-US', {
 minimumFractionDigits: 2,
 maximumFractionDigits: 2,
 })
 );
}

/** Parse user-typed amount. Returns NaN for invalid input. Empty string → 0. */
export function parseAmount(raw) {
 if (raw == null) return NaN;
 const trimmed = String(raw).trim();
 if (trimmed === '') return 0;
 // Only non-negative decimals: digits with at most one optional dot.
 if (!/^\d*\.?\d*$/.test(trimmed)) return NaN;
 const n = Number(trimmed);
 return Number.isFinite(n) ? n : NaN;
}
