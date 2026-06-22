import { useMemo, useReducer, useState } from 'react';
import { motion } from 'framer-motion';
import TokenSelect from './TokenSelect.jsx';
import AmountInput from './AmountInput.jsx';
import SwapDividerButton from './SwapDividerButton.jsx';
import RateDisplay from './RateDisplay.jsx';
import PriceChange from './PriceChange.jsx';
import ErrorMessage from './ErrorMessage.jsx';
import SubmitButton from './SubmitButton.jsx';
import { FieldShell, FieldHeader, FieldFooter } from './Field.jsx';
import { useToast } from '../context/ToastContext.jsx';
import {
 computeRate,
 computeToAmount,
 formatAmount,
 parseAmount,
} from '../utils/price.js';
import { validate } from '../utils/validation.js';

const MOCK_SUBMIT_MS = 1300;

function reducer(state, action) {
 switch (action.type) {
 case 'SET_FROM':
 return state.fromSymbol === action.symbol
 ? state
 : { ...state, fromSymbol: action.symbol };
 case 'SET_TO':
 return state.toSymbol === action.symbol
 ? state
 : { ...state, toSymbol: action.symbol };
 case 'SET_AMOUNT':
 return { ...state, fromAmount: action.value };
 case 'SWAP_DIR':
 return {
 ...state,
 fromSymbol: state.toSymbol,
 toSymbol: state.fromSymbol,
 fromAmount: 0,
 };
 case 'SUBMIT_START':
 return { ...state, submitting: true };
 case 'SUBMIT_DONE':
 return { ...state, submitting: false, fromAmount: 0 };
 default:
 return state;
 }
}

export default function SwapCard({ priceMap }) {
 const symbols = useMemo(() => [...priceMap.keys()], [priceMap]);

 const initial = useMemo(
 () => ({
 fromSymbol: symbols[0] ?? '',
 toSymbol: symbols[1] ?? symbols[0] ?? '',
 fromAmount: 0,
 submitting: false,
 }),
 [symbols],
 );

 const [state, dispatch] = useReducer(reducer, initial);
 // Mirror raw text so the user can type "0." without losing the trailing dot.
 const [amountText, setAmountText] = useState('');

 const toast = useToast();

 const fromPrice = priceMap.get(state.fromSymbol)?.price ?? 0;
 const toPrice = priceMap.get(state.toSymbol)?.price ?? 0;
 const toAmount = computeToAmount(state.fromAmount, fromPrice, toPrice);
 const rate = computeRate(fromPrice, toPrice);
 const error = validate(state);
 const canSubmit = !error && !state.submitting;

 const onAmountChange = (raw) => {
 setAmountText(raw);
 const parsed = parseAmount(raw);
 dispatch({ type: 'SET_AMOUNT', value: Number.isFinite(parsed) ? parsed : NaN });
 };

 const onSubmit = async () => {
 if (!canSubmit) return;
 dispatch({ type: 'SUBMIT_START' });
 await new Promise((r) => setTimeout(r, MOCK_SUBMIT_MS));
 toast.show(
 `Swapped ${formatAmount(state.fromAmount)} ${state.fromSymbol} → ${formatAmount(
 toAmount,
 )} ${state.toSymbol}`,
 { tone: 'success' },
 );
 setAmountText('');
 dispatch({ type: 'SUBMIT_DONE' });
 };

 // Swap-direction flips tokens; the From amount resets because the "from"
 // token is now a different one, so the previous amount no longer applies.
 const onSwapDir = () => {
 setAmountText('');
 dispatch({ type: 'SWAP_DIR' });
 };

 const sameToken = state.fromSymbol === state.toSymbol;

 return (
 <motion.div
 initial={{ opacity: 0, y: 14, scale: 0.98 }}
 animate={{ opacity: 1, y: 0, scale: 1 }}
 transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
 className="glass w-full max-w-[460px] p-6 sm:p-7"
 >
 <header className="mb-5 flex items-start justify-between gap-3">
 <div>
 <h1 className="text-2xl font-semibold tracking-tight">
 <span className="gradient-text">Swap</span>
 </h1>
 <p className="mt-1 text-xs text-white/55">
 Exchange one currency for another at the best rate.
 </p>
 </div>
 <span className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-white/5 px-2.5 py-1 text-[10px] font-medium uppercase tracking-wider text-white/55 ring-1 ring-white/10">
 <span className="h-1.5 w-1.5 rounded-full bg-neon-emerald shadow-[0_0_8px_currentColor]" />
 Live
 </span>
 </header>

 {/* FROM field */}
 <FieldShell hasError={Boolean(error)}>
 <FieldHeader
 label="From"
 meta={
 state.fromSymbol ? (
 <PriceChange symbol={state.fromSymbol} price={fromPrice} />
 ) : null
 }
 />
 <div className="mt-2 flex items-center gap-3">
 <TokenSelect
 symbol={state.fromSymbol}
 symbols={symbols}
 priceMap={priceMap}
 onChange={(s) => dispatch({ type: 'SET_FROM', symbol: s })}
 label="From"
 exclude={sameToken ? undefined : state.toSymbol}
 />
 <AmountInput
 value={amountText}
 onChange={onAmountChange}
 hasError={Boolean(error)}
 ariaLabel="From amount"
 />
 </div>
 <FieldFooter price={fromPrice} symbol={state.fromSymbol} />
 </FieldShell>

 <SwapDividerButton
 onClick={onSwapDir}
 disabled={!state.fromSymbol || !state.toSymbol}
 />

 {/* TO field (read-only amount) */}
 <FieldShell readOnly>
 <FieldHeader
 label="To"
 meta={
 state.toSymbol ? (
 <PriceChange symbol={state.toSymbol} price={toPrice} />
 ) : null
 }
 />
 <div className="mt-2 flex items-center gap-3">
 <TokenSelect
 symbol={state.toSymbol}
 symbols={symbols}
 priceMap={priceMap}
 onChange={(s) => dispatch({ type: 'SET_TO', symbol: s })}
 label="To"
 exclude={sameToken ? undefined : state.fromSymbol}
 />
 <AmountInput
 value={toAmount > 0 ? formatAmount(toAmount) : ''}
 readOnly
 ariaLabel="To amount (estimated)"
 />
 </div>
 <FieldFooter price={toPrice} symbol={state.toSymbol} muted />
 </FieldShell>

 <RateDisplay
 fromSymbol={state.fromSymbol}
 toSymbol={state.toSymbol}
 rate={rate}
 fromPrice={fromPrice}
 toPrice={toPrice}
 />

 <ErrorMessage message={error} />

 <SubmitButton
 onClick={onSubmit}
 disabled={!canSubmit}
 loading={state.submitting}
 className="mt-3"
 >
 Confirm Swap
 </SubmitButton>

 <p className="mt-4 text-center text-[11px] text-white/35">
 Estimates only · Mock settlement · 1.3s simulated confirmation
 </p>
 </motion.div>
 );
}
