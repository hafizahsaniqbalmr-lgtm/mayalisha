# MAYALISHA STORE

Responsive React + Vite storefront for fashion, beauty and everyday products in Pakistan.

## Local development

Requirements: Node.js 22 (use a current Node 22 LTS release) and npm.

```bash
npm install
npm run dev
```

## Production checks

```bash
npm run build
SITE_URL=https://mayalisha.pages.dev npm run validate:build
npm test
```

The production build is written to `dist/`. The sitemap generator uses `SITE_URL`; set it to the canonical production origin when building for production.

## Current application architecture

- **Authentication:** Firebase Authentication (Email/Password). Admin access is additionally checked against the `admins/{uid}` Firestore document with `role: "admin"`.
- **Products and banners:** read from Firestore in real time; admin changes are written to Firestore.
- **Orders and order tracking:** checkout creates an `orders` document and a public, privacy-limited `orderTracking` document in a Firestore batch. Admin order status changes update both records.
- **Reviews:** customer reviews are created in Firestore as Pending; approved reviews are shown publicly and moderation is admin-only.
- **Footer and information-page overrides:** stored in Firestore under `siteSettings`.
- **Images:** product and banner uploads use Cloudinary. Firebase Storage is initialized by the client but is not the upload path used by the current product/banner editors.
- **Browser persistence:** the cart and wishlist use browser local storage. Some catalogue/order state is initialized with local persistence but live Firestore listeners supply the shared product, banner and admin-order data when Firebase is configured.
- **Checkout:** customer details are validated in the browser and bounded again in Firestore Security Rules. Order item snapshots are normalized in `src/lib/store.js`.

## Firebase configuration

Create a Firebase Web App and configure these Vite environment variables locally and in Cloudflare Pages:

- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_FIREBASE_APP_ID`

Enable Email/Password in Firebase Authentication and create the owner account. Copy that account's UID and create `admins/{uid}` in Firestore with a string field `role = "admin"`. Never put a service-account private key in the frontend.

Deploy `firestore.rules` from the Firebase Console or Firebase CLI. See [FIREBASE_SETUP.md](FIREBASE_SETUP.md) for the exact collections and deployment steps.

## Cloudflare Pages

- Framework preset: Vite
- Build command: `npm run build`
- Build output directory: `dist`
- Configure the six `VITE_FIREBASE_*` values as build environment variables.
- Set `SITE_URL` to the canonical HTTPS site origin used for sitemap and metadata generation.
- The optional custom-domain redirect is disabled by default. Set `ENABLE_CUSTOM_DOMAIN_REDIRECT=true` only after the custom domain is connected and `SITE_URL` points to it. See `functions/_middleware.js`.

## GitHub Actions

The workflow at `.github/workflows/build.yml` runs the production build, `validate:build`, and the Node test suite on pushes to `main` and pull requests targeting `main`.

## Before launch

Replace demo catalogue content with approved live products, verify prices and stock, configure Firebase and Cloudinary, deploy the Firestore rules, connect the custom domain only when ready, and test a complete checkout and admin workflow on the deployed site. Firestore Security Rules validate each order item, enforce numeric bounds, and independently calculate the submitted total from the item quantities and prices. They cannot establish that a submitted item price matches the current trusted catalogue price or reserve stock atomically. For authoritative catalogue-price and stock validation, route checkout through a trusted server endpoint or Cloud Function before treating orders as fully protected against tampering.
