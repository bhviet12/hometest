import { AnimatePresence, motion } from 'framer-motion';

export default function ErrorMessage({ message }) {
 const hasError = Boolean(message);
 return (
 <div className="min-h-[18px] mt-2">
 <AnimatePresence initial={false}>
 {hasError && (
 <motion.div
 key="err"
 initial={{ opacity: 0, y: -4, height: 0 }}
 animate={{ opacity: 1, y: 0, height: 'auto' }}
 exit={{ opacity: 0, y: -4, height: 0 }}
 transition={{ duration: 0.18, ease: 'easeOut' }}
 className="flex items-center gap-2 text-xs text-neon-rose"
 role="alert"
 >
 <span className="inline-block h-1.5 w-1.5 rounded-full bg-neon-rose shadow-[0_0_8px_currentColor]" />
 <span>{message}</span>
 </motion.div>
 )}
 </AnimatePresence>
 </div>
 );
}
