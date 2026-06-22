/**
 * Decorative animated gradient blobs that drift behind the app.
 * Pure visual; pointer-events disabled so it never blocks input.
 */
export default function Background() {
 return (
 <div
 aria-hidden="true"
 className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
 >
 <div className="absolute -top-32 -left-24 h-[480px] w-[480px] rounded-full bg-neon-indigo/35 blur-3xl animate-blob" />
 <div className="absolute top-1/3 -right-32 h-[520px] w-[520px] rounded-full bg-neon-violet/30 blur-3xl animate-blob-slow" />
 <div className="absolute -bottom-40 left-1/3 h-[420px] w-[420px] rounded-full bg-neon-cyan/20 blur-3xl animate-blob" />
 {/* Subtle noise / grid overlay */}
 <div
 className="absolute inset-0 opacity-[0.05] mix-blend-overlay"
 style={{
 backgroundImage:
 'linear-gradient(rgba(255,255,255,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.4) 1px, transparent 1px)',
 backgroundSize: '64px 64px',
 maskImage:
 'radial-gradient(ellipse at center, black 0%, transparent 70%)',
 WebkitMaskImage:
 'radial-gradient(ellipse at center, black 0%, transparent 70%)',
 }}
 />
 </div>
 );
}
