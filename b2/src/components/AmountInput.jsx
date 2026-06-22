import { forwardRef } from 'react';

/**
 * Right-aligned decimal input. Controlled. No number-input spinners.
 * Tabular numerals so digits line up as the user types.
 */
const AmountInput = forwardRef(function AmountInput(
 { value, onChange, readOnly = false, hasError = false, inputMode = 'decimal', placeholder = '0.0', ariaLabel = 'Amount' },
 ref,
) {
 return (
 <input
 ref={ref}
 type="text"
 inputMode={inputMode}
 autoComplete="off"
 spellCheck={false}
 value={value}
 onChange={(e) => onChange?.(e.target.value)}
 readOnly={readOnly}
 aria-label={ariaLabel}
 placeholder={placeholder}
 className={[
 'w-full bg-transparent text-right text-3xl font-medium tabular leading-none tracking-tight outline-none',
 'placeholder:text-white/25',
 readOnly ? 'text-white/55 cursor-default' : 'text-white',
 hasError ? 'text-neon-rose' : '',
 ].join(' ')}
 />
 );
});

export default AmountInput;
