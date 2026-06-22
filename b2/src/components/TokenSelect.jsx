import { useEffect, useId, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import TokenIcon from './TokenIcon.jsx';
import { formatUsd } from '../utils/price.js';

/**
 * Searchable token dropdown.
 *
 * Props:
 * - symbol: currently selected symbol
 * - symbols: array of all available symbols (alphabetical)
 * - priceMap: Map<symbol, { price }>
 * - onChange(symbol)
 * - label: "From" | "To"
 * - exclude: symbol to exclude from the list (e.g. the other side)
 */
export default function TokenSelect({
 symbol,
 symbols,
 priceMap,
 onChange,
 label,
 exclude,
}) {
 const [open, setOpen] = useState(false);
 const [query, setQuery] = useState('');
 const [highlighted, setHighlighted] = useState(0);
 const wrapRef = useRef(null);
 const searchRef = useRef(null);
 const listboxId = useId();

 const filtered = useMemo(() => {
 const q = query.trim().toLowerCase();
 const base = exclude ? symbols.filter((s) => s !== exclude) : symbols;
 if (!q) return base;
 return base.filter((s) => s.toLowerCase().includes(q));
 }, [symbols, query, exclude]);

 // Reset highlight when filter changes.
 useEffect(() => {
 setHighlighted(0);
 }, [query]);

 // Click outside closes the menu.
 useEffect(() => {
 if (!open) return;
 const onDown = (e) => {
 if (!wrapRef.current?.contains(e.target)) setOpen(false);
 };
 document.addEventListener('mousedown', onDown);
 return () => document.removeEventListener('mousedown', onDown);
 }, [open]);

 // Autofocus search when opened.
 useEffect(() => {
 if (open) {
 // Slight delay so the AnimatePresence exit/enter doesn't steal focus.
 const t = setTimeout(() => searchRef.current?.focus(), 30);
 return () => clearTimeout(t);
 }
 }, [open]);

 const pick = (s) => {
 onChange(s);
 setOpen(false);
 setQuery('');
 };

 const onKeyDown = (e) => {
 if (!open) {
 if (e.key === 'Enter' || e.key === ' ' || e.key === 'ArrowDown') {
 e.preventDefault();
 setOpen(true);
 }
 return;
 }
 if (e.key === 'Escape') {
 e.preventDefault();
 setOpen(false);
 } else if (e.key === 'ArrowDown') {
 e.preventDefault();
 setHighlighted((h) => Math.min(h + 1, Math.max(filtered.length - 1, 0)));
 } else if (e.key === 'ArrowUp') {
 e.preventDefault();
 setHighlighted((h) => Math.max(h - 1, 0));
 } else if (e.key === 'Enter') {
 e.preventDefault();
 const s = filtered[highlighted];
 if (s) pick(s);
 }
 };

 return (
 <div
 ref={wrapRef}
 className="relative"
 onKeyDown={onKeyDown}
 >
 <button
 type="button"
 aria-haspopup="listbox"
 aria-expanded={open}
 aria-controls={listboxId}
 onClick={() => setOpen((o) => !o)}
 className={[
 'group inline-flex items-center gap-2 rounded-full bg-white/[0.06] pl-1.5 pr-3 py-1.5',
 'border border-white/10 hover:border-white/25 transition-colors',
 'focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40',
 open ? 'border-white/25 bg-white/[0.10]' : '',
 ].join(' ')}
 >
 <TokenIcon symbol={symbol} size={26} />
 <span className="text-sm font-semibold tracking-tight text-white">{symbol}</span>
 <motion.svg
 viewBox="0 0 24 24"
 className="h-3 w-3 text-white/55"
 fill="none"
 stroke="currentColor"
 strokeWidth="2.5"
 strokeLinecap="round"
 strokeLinejoin="round"
 animate={{ rotate: open ? 180 : 0 }}
 transition={{ duration: 0.18 }}
 aria-hidden="true"
 >
 <path d="M6 9l6 6 6-6" />
 </motion.svg>
 </button>

 <AnimatePresence>
 {open && (
 <motion.div
 key="menu"
 initial={{ opacity: 0, y: -6, scale: 0.98 }}
 animate={{ opacity: 1, y: 0, scale: 1 }}
 exit={{ opacity: 0, y: -6, scale: 0.98 }}
 transition={{ duration: 0.16, ease: 'easeOut' }}
 id={listboxId}
 role="listbox"
 aria-label={`${label} token`}
 className={[
 'absolute left-0 top-full z-30 mt-2 w-[280px]',
 'rounded-2xl border border-white/10 bg-ink-850/95 backdrop-blur-xl',
 'shadow-[0_24px_60px_-20px_rgba(0,0,0,0.7)]',
 'p-2',
 ].join(' ')}
 >
 {/* Search input */}
 <div className="px-1 pb-1.5">
 <div className="flex items-center gap-2 rounded-xl bg-white/5 border border-white/10 px-2.5 py-1.5 focus-within:border-white/25">
 <svg
 viewBox="0 0 24 24"
 className="h-3.5 w-3.5 text-white/40"
 fill="none"
 stroke="currentColor"
 strokeWidth="2"
 strokeLinecap="round"
 strokeLinejoin="round"
 aria-hidden="true"
 >
 <circle cx="11" cy="11" r="7" />
 <path d="M21 21l-4.3-4.3" />
 </svg>
 <input
 ref={searchRef}
 type="text"
 value={query}
 onChange={(e) => setQuery(e.target.value)}
 placeholder="Search token…"
 autoComplete="off"
 spellCheck={false}
 className="w-full bg-transparent text-sm text-white outline-none placeholder:text-white/35"
 aria-label="Search token"
 />
 {query && (
 <button
 type="button"
 onClick={() => {
 setQuery('');
 searchRef.current?.focus();
 }}
 className="text-white/40 hover:text-white/80"
 aria-label="Clear search"
 >
 ×
 </button>
 )}
 </div>
 </div>

 {/* Options */}
 <ul
 className="nice-scroll max-h-[260px] overflow-y-auto"
 role="presentation"
 >
 {filtered.length === 0 && (
 <li className="px-3 py-4 text-center text-xs text-white/40">
 No matches for "{query}"
 </li>
 )}
 {filtered.map((s, i) => {
 const active = i === highlighted;
 const selected = s === symbol;
 const price = priceMap.get(s)?.price;
 return (
 <li
 key={s}
 role="option"
 aria-selected={selected}
 onMouseEnter={() => setHighlighted(i)}
 onMouseDown={(e) => {
 // mousedown so the chip's blur doesn't close us first
 e.preventDefault();
 pick(s);
 }}
 className={[
 'flex cursor-pointer items-center gap-2.5 rounded-xl px-2.5 py-2 text-sm',
 active ? 'bg-white/[0.08]' : 'hover:bg-white/[0.05]',
 selected ? 'ring-1 ring-white/15' : '',
 ].join(' ')}
 >
 <TokenIcon symbol={s} size={22} />
 <span className="font-medium text-white">{s}</span>
 <span className="ml-auto tabular text-xs text-white/50">
 {price != null ? formatUsd(price) : ''}
 </span>
 </li>
 );
 })}
 </ul>
 </motion.div>
 )}
 </AnimatePresence>
 </div>
 );
}
