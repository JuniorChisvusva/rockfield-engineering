# Next.js multi-page migration TODO

## Step 1 — Routing skeleton (no design changes)
- Create `app/about/page.tsx`, `app/products/page.tsx`, `app/services/page.tsx`, `app/industries/page.tsx`, `app/brands/page.tsx`, `app/testimonials/page.tsx`, `app/contact/page.tsx`.
- Create `app/(home)/page.tsx` or keep `app/page.tsx` as Home.
- Keep existing section components in their new pages (except Home which will be condensed via new preview components).

## Step 2 — Shared layout
- Move `Navbar`, `Footer`, `FloatingButtons` out of `app/page.tsx` and into `app/layout.tsx` so they persist across routes.
- Ensure footer/navbar continue to render once, and page content remains under `<main>`.

## Step 3 — Navbar routing + active highlight
- Update `components/Navbar.tsx`:
  - Replace `href="#..."` with `next/link` routes (`/`, `/about`, `/products`, `/services`, plus dropdown to `/industries`, `/brands`, `/testimonials`, `/contact`).
  - Use `usePathname` to highlight the active page.
  - Preserve sticky/transparent-on-scroll, mobile hamburger, dropdown hover animations.

## Step 4 — Convert remaining anchor links
- Update any `href="#contact"` and `href="#products"` occurrences in components to route-based links:
  - `Hero` primary CTA => `/contact#quote`
  - `Products` Request Quote => `/contact#quote`
- Update `Footer` quick links to route-based paths (remove `#` anchors).

## Step 5 — Home condensed previews
- Implement `components/HomeAboutPreview.tsx` and `components/HomeProductsPreview.tsx`:
  - Must preserve existing card styling, borders, glassmorphism, and framer-motion behavior.
  - Home should include Hero + About preview + Products preview + CTA(s).

## Step 6 — SEO metadata
- Add `export const metadata: Metadata` to every new `page.tsx` with unique title/description.

## Step 7 — Testing
- Run `npm run dev` and manually verify:
  - Navbar links navigate to correct routes.
  - Active navbar highlight updates on route change.
  - All animations/hover effects behave as before.
  - Mobile layout remains responsive.
  - Quote landing goes to `/contact#quote`.

