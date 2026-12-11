# MAYALISHA Firebase setup

## Firebase services required
1. Create a Firebase project.
2. Add a Web App and copy its Firebase configuration into a local `.env` file using the keys in `.env.example`.
3. Enable **Authentication > Email/Password**.
4. Create the owner account in Firebase Authentication.
5. Enable **Cloud Firestore** in production mode.
6. Enable **Storage** and deploy `firestore.rules` and `storage.rules`.

## Admin authorization
After the owner account is created, copy its Authentication UID. In Firestore create a document:
- Collection: `admins`
- Document ID: the owner's exact Authentication UID
- Field: `role` (string) = `admin`

Do not make the `admins` collection public and do not place service-account keys in the frontend.

## Data model
- `products`: product name, department, subcategory, prices, stock, sizes, images, brand and SEO fields.
- `banners`: homepage slider content and image URL.
- `orders`: customer details, item snapshots, total, status and timestamps.
- `admins`: owner authorization records.

Product and banner images belong in Firebase Storage, not base64 strings inside Firestore documents.

## Deployment
Set the same `VITE_FIREBASE_*` variables in the Cloudflare Pages project environment settings. Deploy Firestore and Storage rules with the Firebase CLI from the project root.

**Important:** The repository currently contains the Firebase foundation and security rules. The existing storefront/admin UI still uses browser-local state until the Firebase data/auth integration is completed and tested. Do not accept live orders until that integration and the deployed rules have been verified.
