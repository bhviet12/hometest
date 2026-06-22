import Background from './components/Background.jsx';
import LoadingState from './components/LoadingState.jsx';
import ErrorState from './components/ErrorState.jsx';
import SwapCard from './components/SwapCard.jsx';
import { usePrices } from './hooks/usePrices.js';

export default function App() {
 const { status, priceMap, error, retry } = usePrices();

 return (
 <div className="relative min-h-screen w-full">
 <Background />
 <main className="relative mx-auto flex min-h-screen w-full max-w-[520px] flex-col items-center justify-center px-4 py-10">
 <div className="w-full">
 {status === 'loading' && <LoadingState />}
 {status === 'error' && (
 <ErrorState
 message={error?.message}
 onRetry={retry}
 />
 )}
 {status === 'ready' && priceMap && <SwapCard priceMap={priceMap} />}
 </div>

 <footer className="mt-8 text-center text-[10px] uppercase tracking-[0.18em] text-white/30">
 Powered by Switcheo prices · Token icons by Switcheo/token-icons
 </footer>
 </main>
 </div>
 );
}
