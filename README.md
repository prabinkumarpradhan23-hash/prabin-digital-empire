# PRA_BIN DIGITAL EMPIRE — V1.0

A mobile-first static PWA starter for the four portal sections. It includes English/Hindi switching, official external government links, installable PWA files, and Firebase Authentication + Firestore admin access.

## Important
- This is an independent private website, **not** a government website.
- The EARN area is educational; it does not process payments or promise income.
- Do not collect Aadhaar, OTPs, bank details, passwords, or other sensitive visitor data.
- Keep Firebase security rules enabled. Never put a service-account key or admin password in frontend code.
- Ask a parent/guardian to help with hosting and account setup if you are under 18.

## A. Publish free using GitHub Pages (phone-only)
1. On your Samsung phone, open https://github.com/ in Chrome and sign in/create an account with appropriate adult guidance.
2. Create a new **public** repository named `prabin-digital-empire`.
3. Upload all files from this folder (`index.html`, `style.css`, `app.js`, `manifest.webmanifest`, `sw.js`).
4. Open repository **Settings → Pages**.
5. Under Build and deployment, choose **Deploy from a branch**, branch `main`, folder `/ (root)`, then Save.
6. Wait for the Pages URL shown in Settings → Pages. It will look like `https://YOUR-USERNAME.github.io/prabin-digital-empire/`.
7. Open that URL in Chrome. Use Chrome menu → **Add to Home screen** or **Install app** if available.

## B. Configure Firebase admin login
1. With parent/guardian assistance where required, open https://console.firebase.google.com/ and create a project.
2. Add a **Web app** to the project. Copy its Firebase web config.
3. In GitHub, open `app.js` → Edit and replace the four `PASTE_...` values in `firebaseConfig` with your real `apiKey`, `authDomain`, `projectId`, and `appId`. Commit the change.
4. Firebase Console → **Authentication → Get started → Sign-in method** → enable **Email/Password**.
5. Authentication → Users → **Add user**. Create the administrator email/password. Use a strong unique password and do not share it.
6. Firebase Console → **Firestore Database → Create database**.
7. Firestore → **Rules**. Replace the rules with the contents of `firestore.rules`, then Publish.
8. In Authentication → Users, copy the admin user's **UID**.
9. In Firestore **Data**, create collection `admins`, then document ID equal to that exact UID. Add field `enabled` (boolean) = `true`.
10. Open your GitHub Pages URL, tap Admin, and sign in. Only the UID manually approved in `admins` can access the admin panel.

## C. Phone-only editing
- GitHub repository → tap a file → pencil/Edit → make changes → Commit changes.
- Edit portal wording in `index.html`.
- Edit colours in `style.css` (orange/gold variables and hex values).
- Edit Hindi/English wording in the `translations` object in `app.js`.

## D. Current V1 limits
- Admin can save a homepage announcement in Firestore. The public homepage does not yet display that announcement.
- The four portal cards and government links are starter content; update social URLs to your real public profiles.
- No visitor accounts, payments, wallet, cash-out, job placement, or personal-data collection are implemented.
- PWA offline caching is basic; first install and Firebase login require internet.
- Firebase web config is intended to be public in a browser app. Security comes from Authentication and Firestore Rules, not hiding the config.

## Troubleshooting
- `auth/invalid-credential`: check email/password and ensure Email/Password sign-in is enabled.
- `auth/unauthorized-domain`: Firebase Authentication → Settings → Authorized domains; add your exact `YOUR-USERNAME.github.io` hostname.
- Admin not approved: confirm the Firestore `admins` document ID exactly matches the user's Firebase UID and `enabled` is boolean `true`.
- Blank page after editing: check that filenames and capitalization match exactly; open the GitHub Pages URL in Chrome again.
