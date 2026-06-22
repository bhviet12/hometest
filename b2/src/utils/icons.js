const TOKEN_ICON_BASE =
 'https://raw.githubusercontent.com/Switcheo/token-icons/main/tokens';

export function tokenIconURL(symbol) {
 if (!symbol) return FALLBACK_ICON;
 return `${TOKEN_ICON_BASE}/${encodeURIComponent(symbol)}.svg`;
}

/**
 * Tiny inline SVG used when a token icon can't be loaded.
 * Recolored for the dark glass UI.
 */
export const FALLBACK_ICON =
 'data:image/svg+xml;utf8,' +
 encodeURIComponent(
 `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">
 <defs>
 <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
 <stop offset="0%" stop-color="#6366f1"/>
 <stop offset="100%" stop-color="#8b5cf6"/>
 </linearGradient>
 </defs>
 <circle cx="16" cy="16" r="15" fill="url(#g)"/>
 <text x="16" y="21" text-anchor="middle" font-size="14"
 fill="#ffffff" font-family="Inter, sans-serif" font-weight="600">?</text>
 </svg>`,
 );
