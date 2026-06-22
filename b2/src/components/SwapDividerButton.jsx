import { motion } from 'framer-motion';

/**
 * The ⇅ button between From and To fields.
 * - Hover: slight scale-up
 * - Tap: brief scale-down + 180° rotate of the arrows via Framer Motion.
 */
export default function SwapDividerButton({ onClick, disabled = false }) {
 return (
 <div className="relative z-[1] -my-3 flex justify-center">
 <motion.button
 type="button"
 onClick={onClick}
 disabled={disabled}
 aria-label="Swap direction"
 whileHover={!disabled ? { scale: 1.06 } : undefined}
 whileTap={!disabled ? { scale: 0.92 } : undefined}
 className={[
 'relative grid h-11 w-11 place-items-center rounded-full',
 'bg-white text-neon-indigo',
 'border-4 border-ink-900/60',
 'shadow-[0_8px_24px_-6px_rgba(99,102,241,0.55)]',
 'transition-[box-shadow,color,background] duration-200',
 'hover:bg-gradient-to-br hover:from-neon-indigo hover:to-neon-violet hover:text-white',
 'focus:outline-none focus-visible:ring-2 focus-visible:ring-white/40',
 disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer',
 ].join(' ')}
 >
 <motion.svg
 viewBox="0 0 24 24"
 className="h-4 w-4"
 fill="none"
 stroke="currentColor"
 strokeWidth="2.5"
 strokeLinecap="round"
 strokeLinejoin="round"
 // Spins 180° on press.
 whileTap={{ rotate: 180 }}
 transition={{ type: 'spring', stiffness: 320, damping: 18 }}
 >
 <path d="M7 4v16" />
 <path d="M3 8l4-4 4 4" />
 <path d="M17 20V4" />
 <path d="M21 16l-4 4-4-4" />
 </motion.svg>
 </motion.button>
 </div>
 );
}
