import { motion } from 'framer-motion';

/**
 * Glass-card skeleton shown while prices load. Pure presentational.
 */
export default function LoadingState() {
 return (
 <motion.div
 initial={{ opacity: 0, y: 12, scale: 0.98 }}
 animate={{ opacity: 1, y: 0, scale: 1 }}
 transition={{ duration: 0.35, ease: 'easeOut' }}
 className="glass w-full max-w-[460px] p-7"
 role="status"
 aria-live="polite"
 aria-label="Loading token prices"
 >
 <div className="shimmer mb-2 h-6 w-24" />
 <div className="shimmer mb-6 h-3 w-64" />

 {/* From field */}
 <div className="field-shell p-4 mb-2">
 <div className="shimmer mb-3 h-3 w-10" />
 <div className="flex items-center gap-3">
 <div className="shimmer h-9 w-32 rounded-full" />
 <div className="shimmer ml-auto h-7 w-24" />
 </div>
 </div>

 {/* Divider */}
 <div className="flex justify-center my-[-10px] relative z-[1]">
 <div className="shimmer h-10 w-10 rounded-full" />
 </div>

 {/* To field */}
 <div className="field-shell p-4">
 <div className="shimmer mb-3 h-3 w-8" />
 <div className="flex items-center gap-3">
 <div className="shimmer h-9 w-32 rounded-full" />
 <div className="shimmer ml-auto h-7 w-24" />
 </div>
 </div>

 {/* Rate + button */}
 <div className="shimmer mt-4 h-3 w-48" />
 <div className="shimmer mt-5 h-12 w-full rounded-xl" />

 <p className="mt-5 text-center text-xs text-white/50">
 Fetching live prices…
 </p>
 </motion.div>
 );
}
