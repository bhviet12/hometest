# Fancy Form — Currency Swap

A polished React + Vite + Tailwind + Framer Motion currency swap form.

## Stack

- **React 18** + **Vite 5** (bonus)
- **Tailwind CSS 3** for styling
- **Framer Motion** for micro-interactions
- Token icons from [Switcheo/token-icons](https://github.com/Switcheo/token-icons)
- Live prices from `https://interview.switcheo.com/prices.json`

## Run

```bash
npm install
npm run dev # http://localhost:5173
npm run build # production bundle in dist/
npm run preview # serve the production bundle locally
```

## What it does

- Fetches live token USD prices (deduplicates multi-contract symbols by highest price).
- Lets you pick a "from" and "to" token, type an amount, and see the converted amount update instantly via USD pivot cross-rate.
- Searchable token dropdowns with keyboard navigation.
- Click the ⇅ divider to flip the swap direction.
- Inline validation (same tokens, non-positive amounts, non-finite numbers).
- Mock submit with a 1300ms loading state, then a slide-up toast confirmation.
- Graceful loading + error states (with Retry) for the price fetch.

## Design notes

- Glassmorphism card with backdrop-blur on a deep indigo gradient background with drifting blurred blobs.
- All animations use Framer Motion `AnimatePresence` for enter/exit transitions.
- Subtle micro-interactions on hover (lift + glow) and press (scale-down).
