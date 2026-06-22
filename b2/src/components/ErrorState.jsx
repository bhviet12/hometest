import { motion } from 'framer-motion';
import SubmitButton from './SubmitButton.jsx';

export default function ErrorState({ message, onRetry }) {
 return (
 <motion.div
 initial={{ opacity: 0, y: 12, scale: 0.98 }}
 animate={{ opacity: 1, y: 0, scale: 1 }}
 transition={{ duration: 0.35, ease: 'easeOut' }}
 className="glass w-full max-w-[460px] p-7"
 role="alert"
 >
 <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-neon-rose/15 ring-1 ring-neon-rose/30">
 <svg
 viewBox="0 0 24 24"
 className="h-5 w-5 text-neon-rose"
 fill="none"
 stroke="currentColor"
 strokeWidth="2"
 strokeLinecap="round"
 strokeLinejoin="round"
 >
 <path d="M12 9v4" />
 <path d="M12 17h.01" />
 <path d="M10.29 3.86 1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
 </svg>
 </div>

 <h1 className="text-xl font-semibold tracking-tight">Couldn't load prices</h1>
 <p className="mt-1 text-sm text-white/60">
 {message || 'Something went wrong while fetching token prices.'}
 </p>

 <SubmitButton onClick={onRetry} className="mt-5" tone="ghost">
 Retry
 </SubmitButton>
 </motion.div>
 );
}
