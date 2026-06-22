import { useState } from 'react';
import { FALLBACK_ICON, tokenIconURL } from '../utils/icons.js';

/**
 * <img> wrapper that swaps to FALLBACK_ICON on load error.
 */
export default function TokenIcon({ symbol, size = 28, className = '' }) {
 const [src, setSrc] = useState(() => tokenIconURL(symbol));
 const dim = `${size}px`;
 return (
 <span
 className={[
 'inline-block shrink-0 overflow-hidden rounded-full bg-white/10 ring-1 ring-white/15',
 className,
 ].join(' ')}
 style={{ width: dim, height: dim }}
 aria-hidden="true"
 >
 <img
 src={src}
 alt=""
 width={size}
 height={size}
 className="block h-full w-full object-cover"
 onError={() => setSrc(FALLBACK_ICON)}
 loading="lazy"
 decoding="async"
 />
 </span>
 );
}
