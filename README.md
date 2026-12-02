# SAMA PRIME Marketplace — Preview

Independent multi-vendor marketplace frontend prototype built with React, Vite and TypeScript.

## Included in this preview
- Arabic RTL / English LTR interface
- AED currency formatting
- Storefront, categories, search and demo product cards
- Local preview cart and wishlist
- Seller portal and admin dashboard mockups
- Netlify static build configuration
- Updated business contact details

## Important limitations
This is a frontend preview only. Authentication, database persistence, seller onboarding, product uploads, inventory, order processing, commissions, shipping integrations and payment processing are not connected. Demo figures and products are illustrative and are not actual offers, inventory or sellers. Checkout is intentionally disabled.

## Run locally
```bash
npm install
npm run dev
```

## Build
```bash
npm run build
```

## Deploy to Netlify
Connect this repository to Netlify and use the build command `npm run build` and publish directory `dist`. Do not add payment or backend secrets to frontend environment variables.

## Next implementation phase
Provision a managed backend (recommended: PostgreSQL with Supabase or a dedicated API), then implement role-based authentication, database schema, seller approval, product moderation, inventory, order lifecycle, commission ledger, audit logging and secure payment provider integration in sandbox first.
