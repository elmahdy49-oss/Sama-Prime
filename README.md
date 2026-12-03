# SAMA PRIME Marketplace — Preview

Independent multi-vendor marketplace frontend prototype built with React, Vite and TypeScript.

## Included in this preview

- Arabic RTL / English LTR interface with responsive desktop, tablet and mobile layouts
- AED display formatting
- Storefront category filters and live product search
- Local, in-memory preview cart and wishlist
- About page and current contact details
- Seller and administrator interface navigation, clearly marked as preview-only

## Important limitations

This repository is a frontend preview, not an operating marketplace. Product cards, prices, ratings, seller names and dashboard examples are illustrative and are not actual offers, stock, sellers, orders or sales. The cart and wishlist exist only in the current browser session. Authentication, role-based access, database persistence, seller onboarding, product uploads, inventory, orders, commissions, shipping, returns and payment processing are not connected. Seller and administrator controls that would change data are disabled or informational. Checkout is intentionally unavailable.

Do not accept orders or payments based on this preview. Do not put payment or backend secrets in frontend files or environment variables exposed to Vite.

## Install and run

```sh
npm ci
npm run dev
```

## Verify the production build

```sh
npm run typecheck
npm run build
```

Dependencies are pinned and `package-lock.json` is committed for repeatable installs.

## Deploy to Netlify

Connect this existing repository to Netlify and use the build command `npm run build` and publish directory `dist`. Deployment is not performed by this repository review. Do not add payment or backend secrets to frontend environment variables.

## Next implementation phase

Provision an owner-approved backend and database, then implement server-side authentication and role-based authorization, seller approval, product moderation, inventory, order lifecycle, audit logging and a secure payment provider integration in sandbox first. Add shipping, tax and return rules only from approved business data.
