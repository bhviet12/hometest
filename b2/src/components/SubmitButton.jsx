import { AnimatePresence, motion } from 'framer-motion';

function Spinner() {
 return (
 <motion.svg
 key="spinner"
 initial={{ opacity: 0, scale: 0.7 }}
 animate={{ opacity: 1, scale: 1, rotate: 360 }}
 exit={{ opacity: 0, scale: 0.7 }}
 transition={{
 rotate: { repeat: Infinity, duration: 0.8, ease: 'linear' },
 opacity: { duration: 0.15 },
 scale: { duration: 0.15 },
 }}
 viewBox="0 0 24 24"
 className="h-4 w-4"
 fill="none"
 stroke="currentColor"
 strokeWidth="3"
 strokeLinecap="round"
 aria-hidden="true"
 >
 <path d="M21 12a9 9 0 1 1-6.2-8.55" />
 </motion.svg>
 );
}

/**
 * Gradient pill button with:
 * - 'primary' tone (default): indigo→violet gradient for the main CTA
 * - 'ghost' tone: subtle outline for Retry buttons
 * - 'loading' swaps the label for a spinner via AnimatePresence
 */
export default function SubmitButton({
 children,
 onClick,
 disabled = false,
 loading = false,
 type = 'button',
 tone = 'primary',
 className = '',
}) {
 const isPrimary = tone === 'primary';

 const base = [
 'relative w-full select-none rounded-2xl px-5 py-4',
 'text-sm font-semibold tracking-wide',
 'inline-flex items-center justify-center gap-2',
 'transition-[transform,box-shadow,filter] duration-150',
 'focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40',
 ].join(' ');

 const styles = isPrimary
 ? [
 base,
 'text-white',
 'bg-gradient-to-br from-neon-indigo via-neon-violet to-neon-pink',
 'shadow-glow',
 'hover:shadow-glow-strong hover:-translate-y-[1px]',
 'active:translate-y-[1px]',
 disabled ? 'opacity-50 cursor-not-allowed saturate-50' : 'cursor-pointer',
 ].join(' ')
 : [
 base,
 'text-white/90 bg-white/10 hover:bg-white/15 ring-1 ring-white/15',
 disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer',
 ].join(' ');

 return (
 <motion.button
 type={type}
 onClick={onClick}
 disabled={disabled || loading}
 whileHover={!disabled && !loading ? { y: -1 } : undefined}
 whileTap={!disabled && !loading ? { scale: 0.985 } : undefined}
 aria-disabled={disabled || loading}
 className={[styles, className].join(' ')}
 >
 <AnimatePresence mode="wait" initial={false}>
 {loading ? (
 <motion.span
 key="loading"
 initial={{ opacity: 0 }}
 animate={{ opacity: 1 }}
 exit={{ opacity: 0 }}
 transition={{ duration: 0.12 }}
 className="inline-flex items-center gap-2"
 >
 <Spinner />
 <span>Swapping…</span>
 </motion.span>
 ) : (
 <motion.span
 key="label"
 initial={{ opacity: 0 }}
 animate={{ opacity: 1 }}
 exit={{ opacity: 0 }}
 transition={{ duration: 0.12 }}
 >
 {children}
 </motion.span>
 )}
 </AnimatePresence>
 </motion.button>
 );
}
