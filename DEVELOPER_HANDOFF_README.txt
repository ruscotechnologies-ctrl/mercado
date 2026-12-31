MERCADO — RUSCO TECHNOLOGIES
DEVELOPER HANDOFF / FIREBASE BUILD

PROJECT STATUS
This folder is a development handoff build based on the MERCADO Firestore Notifications package supplied in the project history. It is not a claim that the live Netlify site, Firebase rules, Cloud Functions, Cloudinary uploads, or push notifications have been deployed and tested end-to-end.

STACK PRESERVED
- Existing Firebase project: mercado-45f27
- Firebase Authentication (email/password)
- Cloud Firestore shared product and order data
- Firebase Cloud Functions for trusted order creation and FCM notifications
- Cloud Messaging browser notifications
- Cloudinary product image uploads (unsigned preset: mercado_products; cloud: hrwjml7c)
- Netlify hosting
- Buyer and seller agree product price/payment/delivery directly; MERCADO does not hold buyer purchase money in this launch model.

WHAT WAS IMPROVED IN THIS HANDOFF
- Public marketplace landing page; visitors can browse before registering.
- Shared buyer order-history listener so status updates can refresh from Firestore.
- Correct WhatsApp contact mapping from order items returned by the Cloud Function.
- Buyer receipt confirmation updates the shared Firestore order.
- Seller product edit/delete actions using the existing owner-only Firestore rules.
- Profile edits sync to the signed-in user's Firestore profile.
- Password reset and sign-out controls.
- Cart blocks ordering your own listing and blocks out-of-stock products.
- Cloud Function validates stock and seller account before creating an order.
- Product and order pages retain the existing Firebase / Cloudinary approach.

FILES
- index.html: website
- firebase-messaging-sw.js: browser push service worker; must sit beside index.html at the website root
- firestore.rules: Firestore access rules
- firebase.json: Firebase CLI deployment configuration
- functions/index.js: trusted order creation and notification Cloud Functions
- functions/package.json: Cloud Functions dependencies

REQUIRED DEPLOYMENT AND QA — DO NOT SKIP
1. Confirm RUSCO owns and controls the Firebase, Cloudinary and Netlify accounts.
2. Verify Firebase Authentication Email/Password is enabled.
3. Confirm Firestore database exists in the intended region.
4. Confirm the Firebase Web App config and VAPID public key in index.html match the Firebase project.
5. Confirm Cloudinary cloud name and unsigned upload preset; test uploads on the actual live domain.
6. Deploy Firestore rules and Cloud Functions from this folder using Firebase CLI. Cloud Functions generally require Firebase Blaze billing; review expected costs and set budget alerts first.
7. Deploy index.html and firebase-messaging-sw.js together to Netlify's publish root.
8. Configure authorized domains in Firebase Authentication to include the live Netlify/custom domain.
9. Test buyer and seller accounts on separate Android phones and separate browsers.
10. Test cross-device product visibility, image loading, search/category filtering, add-to-cart, order creation, seller order inbox, WhatsApp links, status changes, buyer order tracking, buyer receipt confirmation, push notifications in foreground/background, password reset, and sign-out.
11. Test permission-denied paths: buyer cannot edit/delete products; seller cannot update another seller's products; buyer cannot update another buyer's order.
12. Test low-stock, zero-stock, invalid image, bad WhatsApp number, duplicate account, poor network and interrupted upload cases.
13. Back up Firestore data and write an incident/support process before public launch.

KNOWN ITEMS THAT STILL REQUIRE A PROPER DEVELOPMENT / QA PASS
- Product reviews, seller ratings, seller verification and admin moderation console.
- Search indexing, pagination, advanced filters, saved products and followed stores.
- Seller subscription plans, billing, expiry, renewal reminders and payment webhook.
- Uganda payment gateway selection and secure integration (only seller subscription payments when approved).
- Delivery partner workflow, delivery fee estimates and dispute/returns handling.
- Abuse reporting, prohibited goods moderation, audit logs and customer support dashboard.
- SEO metadata, social share cards, analytics, performance monitoring, accessibility and load testing.
- Terms of use, privacy notice, seller agreement, returns/dispute rules and PDPO compliance review.
- Video uploads/short product clips should be added only after storage limits, moderation and mobile data costs are designed.

SECURITY / OWNERSHIP RULES
- Do not place Firebase service-account JSON, Cloudinary API secret, payment API secret or other private credentials in the website.
- The Firebase browser config and VAPID public key are public identifiers, not service-account secrets.
- RUSCO must own all domains, source repositories, Firebase, Cloudinary and hosting accounts.
- Developers must commit source code to a RUSCO-controlled Git repository and hand over all code, deployment access, documentation and backups.
- Do not pay the full project fee before milestones are demonstrated on RUSCO-controlled accounts.
