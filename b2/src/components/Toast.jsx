import { AnimatePresence, motion } from 'framer-motion';

const TONE_STYLES = {
 default:
 'bg-ink-850/95 text-white ring-1 ring-white/10 shadow-[0_20px_60px_-20px_rgba(0,0,0,0.7)]',
 success:
 'bg-gradient-to-br from-neon-emerald/95 to-neon-cyan/90 text-ink-900 ring-1 ring-white/20 shadow-[0_20px_60px_-20px_rgba(16,185,129,0.5)]',
 error:
 'bg-gradient-to-br from-neon-rose/95 to-neon-pink/90 text-white ring-1 ring-white/20 shadow-[0_20px_60px_-20px_rgba(244,114,182,0.5)]',
};

export default function Toast({ toasts, onDismiss }) {
 return (
 <div
 aria-live="polite"
 aria-atomic="true"
 className="pointer-events-none fixed inset-x-0 bottom-6 z-50 flex flex-col items-center gap-2 px-4"
 >
 <AnimatePresence initial={false}>
 {toasts.map((t) => {
 const tone = TONE_STYLES[t.tone] ?? TONE_STYLES.default;
 return (
 <motion.div
 key={t.id}
 layout
 initial={{ opacity: 0, y: 24, scale: 0.96 }}
 animate={{ opacity: 1, y: 0, scale: 1 }}
 exit={{ opacity: 0, y: 16, scale: 0.96 }}
 transition={{ type: 'spring', stiffness: 380, damping: 30 }}
 className={[
 'pointer-events-auto flex max-w-[90vw] items-center gap-2 rounded-full px-4 py-2.5 text-sm font-medium backdrop-blur-xl',
 tone,
 ].join(' ')}
 onClick={() => onDismiss(t.id)}
 role="status"
 >
 <span className="leading-snug">{t.message}</span>
 </motion.div>
 );
 })}
 </AnimatePresence>
 </div>
 );
}
