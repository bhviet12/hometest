import { useMemo } from 'react';

/**
 * Decorative 24h % change pill. Derived deterministically from a hash of the
 * price so it doesn't flicker between renders but is stable for the same input.
 */
function hashStringToUnitFloat(s) {
 let h = 2166136261 >>> 0; // FNV-1a
 for (let i = 0; i < s.length; i++) {
 h ^= s.charCodeAt(i);
 h = Math.imul(h, 16777619) >>> 0;
 }
 return (h % 10000) / 10000; // [0,1)
}

export default function PriceChange({ symbol, price }) {
 const change = useMemo(() => {
 if (!symbol) return 0;
 // Range ~ [-6.5%, +6.5%]
 return (hashStringToUnitFloat(`${symbol}:${price}`) - 0.5) * 13;
 }, [symbol, price]);

 const up = change >= 0;
 const color = up ? 'text-neon-emerald' : 'text-neon-rose';
 const bg = up ? 'bg-neon-emerald/10 ring-neon-emerald/25' : 'bg-neon-rose/10 ring-neon-rose/25';
 const arrow = up ? '▲' : '▼';

 return (
 <span
 className={[
 'inline-flex items-center gap-1 rounded-full px-2 py-[2px] text-[10px] font-semibold tabular ring-1',
 color,
 bg,
 ].join(' ')}
 aria-label={`${symbol} 24h change ${change.toFixed(2)} percent`}
 >
 <span className="text-[8px] leading-none">{arrow}</span>
 {Math.abs(change).toFixed(2)}%
 </span>
 );
}
