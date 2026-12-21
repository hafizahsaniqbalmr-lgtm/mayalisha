# MAYALISHA Firebase setup

The current storefront uses Firebase Authentication and Cloud Firestore for shared store data. Product and banner images are uploaded to Cloudinary by the current admin UI.

## 1. Configure the Firebase web app

In Firebase Console, open the `mayalisha-store` project and add/select its Web App. Copy the web-app configuration into local environment variables (for example, a local `.env.local`, which must never be committed):

```dotenv
VITE_FIREBASE_API_KEY=...
VITE_FIREBASE_AUTH_DOMAIN=...
VITE_FIREBASE_PROJECT_ID=mayalisha-store
VITE_FIREBASE_STORAGE_BUCKET=...
VITE_FIREBASE_MESSAGING_SENDER_ID=...
VITE_FIREBASE_APP_ID=...
```

The same six `VITE_FIREBASE_*` variables must be configured in Cloudflare Pages under **Settings → Environment variables** for the relevant Production and Preview environments. These are public Firebase web-app configuration values, not service-account credentials. Never add a service-account private key to Vite variables or frontend code.

## 2. Enable authentication and create the admin

1. In Firebase Console, open **Authentication → Sign-in method**.
2. Enable **Email/Password**.
3. Create the owner account under **Authentication → Users**.
4. Copy the user's UID.
5. In **Firestore Database → Data**, create collection `admins`, with document ID exactly equal to that UID.
6. Add field `role` with type **string** and value `admin`.

The app signs in through Firebase Authentication and checks `admins/{uid}.role` before granting admin access. Do not make the admins collection public.

## 3. Firestore collections used by the app

| Collection | Purpose | Access |
|---|---|---|
| `admins` | Admin UID and role | User can read their own record; writes are blocked from the client |
| `products` | Product catalogue and stock | Public read; admin writes |
| `banners` | Homepage banners | Public read; admin writes |
| `orders` | Customer details and order snapshots | Public create subject to rules; admin read/update/delete |
| `orderTracking` | Tracking data without customer contact/address fields | Public get by tracking ID; no list; admin updates |
| `reviews` | Customer reviews and moderation status | Pending create; approved public read; admin moderation |
| `siteSettings` | Footer and information-page overrides | Public read; admin writes |

The storefront writes an order and its privacy-limited tracking document together in a Firestore batch. The order item snapshot contains `name`, `qty`, `price`, `image`, and `variant`.

## 4. Deploy Firestore Security Rules from a phone

1. Open [Firebase Console](https://console.firebase.google.com/) in Chrome and sign in.
2. Select **mayalisha-store**.
3. Open **Build → Firestore Database → Rules**.
4. Open the repository's `firestore.rules` file on GitHub and copy the entire file.
5. Return to the Firebase Rules editor, select all existing rules, and paste the copied rules.
6. Tap **Publish** and wait for the successful publish confirmation.
7. Test a customer checkout and admin login on the live site.

Do not paste these rules into **Authentication**, **Storage**, or Realtime Database. They belong specifically in **Firestore Database → Rules**.

## 5. Cloudflare Pages variables

In Cloudflare Dashboard:

1. Open **Workers & Pages → mayalisha → Settings → Environment variables**.
2. Add all six `VITE_FIREBASE_*` variables for Production (and Preview if preview deployments need Firebase).
3. Add `SITE_URL` with the canonical origin. While using the Pages hostname, use `https://mayalisha.pages.dev`.
4. Keep `ENABLE_CUSTOM_DOMAIN_REDIRECT` unset or set it to `false` until the custom domain is connected.
5. Save and trigger a new deployment because Vite variables are read at build time.

After the custom domain is connected and verified, change `SITE_URL` to its full HTTPS origin (for example, `https://your-domain.example`) and set `ENABLE_CUSTOM_DOMAIN_REDIRECT=true` if you want the Pages hostname to redirect there. Redeploy after changing variables.

## Important security limitation

The current Firestore rules bound customer-field lengths, item count, item quantity/price types and ranges, and the order total range. The browser code also recalculates the displayed order total from normalized items. However, Firestore Security Rules cannot securely sum every item in a variable-length list or compare client-supplied prices against an authoritative catalogue for up to 30 items. A malicious client can bypass browser code. For authoritative total, product-price, and stock verification, checkout must be moved to a trusted server endpoint or Cloud Function before considering the order flow fully tamper-resistant.

## Image hosting

The current product and banner editors upload images through Cloudinary. Configure the Cloudinary upload settings used by `src/lib/cloudinary.js`. Firebase Storage is initialized by the app but is not the current product/banner upload destination.
