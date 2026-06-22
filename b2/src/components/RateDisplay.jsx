import { formatAmount, formatUsd } from '../utils/price.js';

/**
 * "1 X ≈ Y Z" rate line with faint USD references for each side.
 */
export default function RateDisplay({ fromSymbol, toSymbol, rate, fromPrice, toPrice }) {
 if (!fromSymbol || !toSymbol || !Number.isFinite(rate) || rate <= 0) {
 return (
 <div className="mt-4 text-xs text-white/40">
 Pick tokens to see the current rate.
 </div>
 );
 }

 return (
 <div className="mt-4 flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 text-xs text-white/55">
 <span className="tabular">
 1 <span className="text-white/80 font-medium">{fromSymbol}</span> ≈{' '}
 <span className="text-white/90 font-medium tabular">{formatAmount(rate)}</span>{' '}
 <span className="text-white/80 font-medium">{toSymbol}</span>
 </span>
 <span className="tabular text-white/35">
 {formatUsd(fromPrice)} · {formatUsd(toPrice)}
 </span>
 </div>
 );
}
