import { useCallback, useEffect, useRef, useState } from 'react';
import { loadPrices } from '../api/prices.js';

/**
 * Loads token prices once on mount; exposes retry() for the ErrorState.
 * status: 'loading' | 'ready' | 'error'
 *
 * If the component unmounts mid-fetch, we silently discard the result.
 */
export function usePrices() {
 const [status, setStatus] = useState('loading');
 const [priceMap, setPriceMap] = useState(null);
 const [error, setError] = useState(null);
 const aliveRef = useRef(true);

 const run = useCallback(async () => {
 setStatus('loading');
 setError(null);
 try {
 const map = await loadPrices();
 if (aliveRef.current) {
 setPriceMap(map);
 setStatus('ready');
 }
 } catch (err) {
 if (aliveRef.current) {
 setError(err instanceof Error ? err : new Error(String(err)));
 setStatus('error');
 }
 }
 }, []);

 useEffect(() => {
 run();
 return () => {
 aliveRef.current = false;
 };
 }, [run]);

 return { status, priceMap, error, retry: run };
}
