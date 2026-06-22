/**
 * Pure validator for the swap form state. Returns '' for valid.
 */
export function validate(state) {
 const { fromSymbol, toSymbol, fromAmount } = state;

 if (!fromSymbol || !toSymbol) return 'Pick both currencies.';
 if (fromSymbol === toSymbol) {
 return 'From and To currencies must be different.';
 }
 if (!Number.isFinite(fromAmount)) {
 return 'Amount is not a valid number.';
 }
 if (fromAmount <= 0) {
 return 'Enter an amount greater than 0.';
 }
 return '';
}
