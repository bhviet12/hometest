/**
 * Fetch token prices from the Switcheo interview endpoint.
 * Returns a Map<symbol, { price, currency, date }> sorted alphabetically.
 *
 * Some tokens have multiple contract entries; we keep the entry with the
 * highest price so the dropdown doesn't show duplicates.
 */
const PRICE_URL = 'https://interview.switcheo.com/prices.json';

export async function loadPrices({ signal } = {}) {
 const res = await fetch(PRICE_URL, { signal });
 if (!res.ok) throw new Error(`HTTP ${res.status} fetching prices`);
 const raw = await res.json();

 const bySymbol = new Map();
 for (const entry of Object.values(raw)) {
 if (!entry || typeof entry.price !== 'number' || !Number.isFinite(entry.price)) {
 continue;
 }
 const sym = entry.currency;
 if (!sym) continue;
 const existing = bySymbol.get(sym);
 if (!existing || entry.price > existing.price) {
 bySymbol.set(sym, {
 price: entry.price,
 currency: sym,
 date: entry.date ?? null,
 });
 }
 }

 if (bySymbol.size === 0) {
 throw new Error('No priced tokens returned from API.');
 }

 return new Map(
 [...bySymbol.entries()].sort(([a], [b]) => a.localeCompare(b)),
 );
}
