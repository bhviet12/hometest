/**
 * Tiny presentational primitives used inside the swap card. Splitting these
 * keeps SwapCard.jsx focused on form state.
 */

export function FieldShell({ children, hasError = false, readOnly = false }) {
 return (
 <div
 className={[
 'field-shell p-3.5 sm:p-4',
 readOnly ? 'opacity-90' : '',
 hasError ? 'is-error' : '',
 ].join(' ')}
 >
 {children}
 </div>
 );
}

export function FieldHeader({ label, meta }) {
 return (
 <div className="flex items-center justify-between">
 <span className="text-[11px] font-medium uppercase tracking-[0.12em] text-white/45">
 {label}
 </span>
 {meta}
 </div>
 );
}

export function FieldFooter({ price, symbol, muted = false }) {
 if (!symbol || !Number.isFinite(price) || price <= 0) {
 return <div className="mt-2 text-[11px] text-white/30">—</div>;
 }
 return (
 <div className="mt-2 flex items-center justify-between text-[11px]">
 <span className="text-white/35">Balance</span>
 <span className={['tabular', muted ? 'text-white/35' : 'text-white/55'].join(' ')}>
 {price.toLocaleString('en-US', { maximumFractionDigits: 6 })} {symbol}
 </span>
 </div>
 );
}
