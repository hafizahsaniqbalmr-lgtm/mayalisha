# MAYALISHA — Fashion & Beauty Store

Responsive React + Vite storefront for women's wear, men's wear and cosmetics.

## Run locally
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
```

## Implemented frontend
- Editorial homepage, responsive navigation and category collections
- Product search across names, brands, descriptions and colours; price, rating, discount and stock filters
- Direct category and product URLs with browser back/forward support
- Product detail views with image gallery, descriptions, variants, stock indication and product structured data
- Dedicated wishlist page and shopping bag persisted in browser local storage
- Variant selection with separate cart lines for each size or option
- Quantity controls and stock-aware add-to-bag behaviour
- Customer checkout form (name, validated phone, city, address and notes)
- Customer FAQ section and WhatsApp support handoff
- WhatsApp order handoff with product lines, quantities and customer details
- Local admin preview: create, edit and delete products
- Local orders view with order status updates and CSV export
- Dedicated stock-control screen with live low-stock and out-of-stock states
- About, Contact, Shipping, Returns & Exchanges, Privacy and Terms pages
- Responsive admin, product detail and checkout layouts
- Dynamic page titles, meta descriptions, canonical URLs, social metadata and noindex admin routes
- robots.txt, custom favicon, web manifest and production sitemap generation
- Product, category and information route HTML pre-rendering with unique titles, descriptions, canonical URLs, Open Graph tags, product/page schemas and breadcrumbs
- Private wishlist/admin routes pre-rendered with noindex metadata and a branded real 404 page
- Sitemap, robots and canonical-route validation in GitHub Actions on every push

## Important production requirements
The eight starter catalogue entries are demo content only. Replace their names, images, prices, availability, and stock with approved real store data before launch. Customer ratings are intentionally not prefilled.

The admin preview, product catalogue and orders currently use the current browser's local storage. They are not shared across devices and are not protected by authentication. Do not use this as a live multi-user commerce backend.

Before public launch, connect:
1. Firebase Authentication with a verified owner/admin role.
2. Firestore with strict security rules for products, inventory and orders.
3. Cloudinary (or another managed image host) for product image uploads.
4. Server-side order validation, stock reservation and order status permissions.
5. Confirmed delivery charges, delivery policy, returns policy and customer support details.
6. Verified brand email, social URLs, WhatsApp business number and real product content.
7. Final accessibility, SEO, mobile and production build checks.

Firebase has intentionally not been configured because the Firebase project has not yet been created.

## Deployment
- Build command: `npm run build` (generates sitemap and pre-rendered route metadata)
- Validate generated production files: `npm run validate:build`
- Output directory: `dist`
- Set `SITE_URL` to the final HTTPS custom domain in the deployment environment. Cloudflare Pages can use `CF_PAGES_URL` for previews, but the production custom domain should be configured explicitly.
- The shipping and returns pages describe the current WhatsApp confirmation flow. Confirm final delivery coverage, charges, payment options and return eligibility with the store owner before launch.
