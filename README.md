# LUMA Café & Co.

Premium multi-page café website built with Next.js App Router, TypeScript, Tailwind CSS, Framer Motion, GSAP, Lenis, React Three Fiber and React Icons.

## Run locally

```bash
pnpm dev
pnpm build
```

## Content is centralised

- `src/lib/site.ts` — address, phone numbers, hours, Instagram, Google Maps and Zomato order link.
- `src/lib/menu.ts` — compact, tabbed menu categories, prices and food-photo mappings.
- `src/lib/gallery.ts` — gallery images and captions.
- `src/lib/reviews.ts` — guest-note cards. Replace these with verified Google review data once a Google Place ID / API connection is available.

## Before publishing

1. Update `siteConfig.siteUrl` to the production domain.
2. Confirm the email address in `src/lib/site.ts` (`hello@lumacafe.co` is a launch placeholder), opening hours and prices.
3. Replace the local form handler in `src/components/ContactForm.tsx` with a real email or CRM endpoint.
4. Add an official Google Places review integration or paste verified review records into `src/lib/reviews.ts`.
5. Add final Open Graph artwork if a dedicated horizontal campaign image is available.

All supplied photography lives in `public/images/luma/`, grouped into `gallery/` and `menu/` wherever practical.
