# MERCADO — Product Build Brief
**Owner:** RUSCO Technologies  
**Product:** MERCADO / MercadoShop  
**Market:** Uganda first; architecture should support East Africa later  
**Launch:** Website-first, mobile-first, Android Chrome priority  
**Core promise:** Discover products, connect directly, bargain, agree and trade with greater confidence.

## 1. Product direction
MERCADO is a multi-vendor marketplace, not a single online shop. Buyers discover products from independent sellers. Sellers operate storefronts and manage listings and order enquiries. The first release should prioritise reliability, trust, low-data use, easy WhatsApp communication and seller acquisition over decorative complexity.

The launch transaction model remains:
- Buyer submits an order request through MERCADO.
- MERCADO notifies the relevant seller(s).
- Buyer and seller communicate directly and agree final price, payment, delivery or collection.
- MERCADO does not hold or distribute purchase money in the initial release.
- Seller subscription payments are a separate future revenue feature and must use a compliant payment provider.

## 2. Preserve existing decisions
- Keep the existing Firebase project `mercado-45f27` unless a technical audit proves it cannot meet requirements.
- Firebase Authentication, Firestore, Cloud Functions and Firebase Cloud Messaging are the selected backend direction.
- Keep Cloudinary for product images, subject to security hardening.
- Keep Netlify as the current website host until the developer recommends a clear, costed reason to migrate.
- No demo/sample products in the live catalogue.
- Initial launch: buyers and sellers use the platform free while RUSCO builds marketplace liquidity.
- Do not introduce a new backend or rewrite the project without written approval from RUSCO.

## 3. Buyer experience — required
1. Browse public marketplace without forced registration.
2. Search products and shops; filter by category, location, price range, condition and availability.
3. Product detail page with multiple images, price, stock, condition, description, seller/store, district, last-updated date and WhatsApp contact.
4. Buyer account with secure sign-in, password reset, profile and saved delivery/collection details.
5. Cart that survives refresh and sign-in, with clear quantity and stock validation.
6. Checkout/order request with delivery or collection location, phone and buyer note.
7. Orders split by seller where needed; a buyer must know which seller handles each part.
8. Buyer order history with real-time status updates from Firestore.
9. Clear WhatsApp contact buttons with correct item, quantity and order reference.
10. Buyer can confirm receipt; this action updates the shared order record.
11. Saved products/favourites and followed stores.
12. Clear empty, loading, success, offline and error states.
13. Scam warnings: never share PIN/OTP; verify seller identity and payment recipient; do not pay to a different number without confirming with the seller.

## 4. Seller experience — required
1. Secure seller registration and store profile.
2. Seller dashboard: listings, available stock, order requests, store details and notification status.
3. Add, edit, pause, delete and mark out-of-stock listings.
4. Product photos: upload, preview, reorder, replace and remove; multiple photos per listing.
5. Required listing details: name, category, price in UGX, stock, condition, clear description, location, WhatsApp number.
6. Seller order inbox with buyer contact, item breakdown, order reference, notes and timestamps.
7. Status flow: Request submitted → Processing → Ready/completed → Received by buyer; cancellation/dispute states to be designed.
8. New-order push notification and in-app order inbox; notifications must not be the only way to discover an order.
9. Seller store page with verified/unverified status and reviews once moderation is ready.
10. Seller listing limits and paid plans are disabled during free launch unless RUSCO formally activates the commercial phase.

## 5. Trust, safety and administration — launch blockers
Build a protected admin console, not a public hidden URL with no security:
- Admin roles assigned only by RUSCO; never allow users to promote themselves to admin.
- Review/approve, reject, pause and remove products and seller accounts.
- Verify seller identity/business information with a clear verification status and audit trail.
- Buyer and seller reports, complaint/dispute tickets and admin notes.
- Prohibited/restricted items policy and reporting workflow.
- Audit log for admin actions and sensitive order/product changes.
- Rate limits and abuse controls for registration, listings, images, chat links and order submissions.
- Data export and backup/restore procedure.
- Admin access protected by MFA where available.

## 6. Uganda-specific product requirements
- UGX as the default display currency; thousands separators; no confusing decimals for ordinary prices.
- Phone number validation and WhatsApp links normalised to +256.
- District, town, parish/area and landmark fields; do not assume every address has a street name.
- Low-bandwidth mobile experience: compress images, lazy-load media, avoid autoplay, minimise JavaScript and provide useful text when media fails.
- Mobile-first layouts that work on low-cost Android phones.
- Seller and buyer help content in clear, simple English; consider Luganda and other language support after launch data justifies it.
- Delivery/collection is agreed with sellers at first; do not promise a MERCADO delivery fleet or nationwide delivery until partners and service levels exist.
- Support MTN MoMo/Airtel Money only through a suitable provider if MERCADO later processes seller subscriptions. Never request or store a user's Mobile Money PIN.
- Review Uganda Data Protection and Privacy Act obligations and PDPO registration/requirements with qualified local counsel before public scale.

## 7. Features to stage after the reliable first release
- Product short videos (opt-in, compressed, muted preview, tap-to-play; no autoplay on mobile data).
- Seller ratings and verified-purchase reviews with moderation and anti-fraud controls.
- Saved searches, price-drop alerts and personalised recommendations.
- Featured/promoted listings with clear “Sponsored” labels.
- Store follows and seller announcements.
- Delivery partner directory/quotes and optional delivery status integration.
- Subscription plans and paid promotion only after pricing, payment provider, tax/accounting and renewal rules are approved.
- Native Android app only after the website has active repeat buyers and sellers.

## 8. Technical and security requirements
- Firestore Security Rules must be tested with Firebase Emulator Suite for buyer, seller, admin and anonymous users.
- Cloud Functions validate all order input server-side; client-calculated prices are never trusted.
- Product price, seller ID, seller phone and availability are re-read from Firestore at order creation.
- Avoid trusting browser localStorage for identity, order state or product source of truth.
- Firestore indexes, pagination and query limits must be committed to source control.
- Cloud Functions must use supported Node.js runtime and least-privilege service access.
- Protect Cloudinary uploads: restrict preset formats/size/folder and abuse; move to signed uploads when public traffic grows. Never expose Cloudinary API secret.
- No Firebase service-account JSON, payment secrets or private credentials in frontend code.
- Add monitoring, structured logs, crash/error reporting, budget alerts and backup schedules.
- Add SEO title/description, Open Graph share cards, sitemap, robots.txt, canonical URL and product structured data.
- Accessibility: keyboard support, labels, contrast, meaningful alt text and responsive zoom.
- Performance target: fast first content on 3G/low-end Android; lazy load below-fold images.
- Add a staging environment separate from production before risky deployments.

## 9. Payment and legal boundaries
The initial product-payment flow is direct buyer-to-seller. If MERCADO later collects, holds, escrows or distributes third-party money, stop and obtain specialist Ugandan regulatory/legal advice and use an appropriately licensed payment provider. Seller subscription payments must be separately designed with server-side verification and webhook reconciliation. Never activate a paid subscription solely because a user clicks a button or uploads a screenshot.

## 10. Delivery milestones and acceptance tests
### Milestone A — Audit and foundations
- Review this handoff, existing Firebase project, Netlify deployment, Cloudinary settings and source history.
- Confirm ownership/access, data model, Firestore rules, function region/runtime and current costs.
- Deliver architecture diagram, risk register, environment setup and backup before changing production.

### Milestone B — Core marketplace
- Public browse, search, categories, product details, seller registration, listing management, cart, order creation and seller inbox.
- Test buyer and seller on separate devices; listing created by seller A appears for buyer B without refresh or local cache.
- Order submitted by buyer B appears in seller A's inbox with correct items, prices and seller phone.
- Buyer sees seller status updates on a separate device after reload/re-login.

### Milestone C — Trust and operations
- Admin console, seller verification, product moderation, reporting, complaints, audit logs and policy pages.
- Demonstrate that unauthorised users cannot access admin or another user's data.

### Milestone D — Launch readiness
- Load, security, accessibility, mobile, offline and recovery testing.
- Backups and restore drill.
- SEO/share previews and analytics.
- Written handover and staff training.

### Mandatory acceptance demonstration
The developer must demonstrate all of the following live on RUSCO-owned accounts:
1. Register buyer and seller on different phones.
2. Seller creates a listing with at least two photos.
3. Buyer finds the listing using search and category filter.
4. Buyer places an order request.
5. Seller receives an in-app order and push notification.
6. Seller changes status; buyer sees the update on another device.
7. Buyer contacts the correct seller and confirms receipt.
8. Seller edits and deletes only their own listing.
9. Buyer cannot edit another seller's listing or another buyer's order.
10. Admin can moderate/report and all admin actions are logged.
11. Site works on Android Chrome with slow mobile data.

## 11. Commercial and ownership terms for developers
- Fixed-price milestones with written deliverables, dates and acceptance criteria.
- RUSCO owns the domain, hosting, Firebase, Cloudinary, source repository, design files and all custom code paid for.
- Code must be committed continuously to a RUSCO-controlled GitHub/GitLab repository.
- No developer-only accounts as the sole owner of production services.
- No full payment upfront; pay per accepted milestone.
- Include a defect warranty period, maintenance/support rate and response times.
- Developer must document all environment variables, deployment steps, data schema, backups and third-party charges.
- Require a handover meeting and revoke unnecessary developer access at completion.

## 12. Not a promise of instant success
No feature guarantees MERCADO will become the world's best marketplace. The build must be judged by reliable transactions, repeat buyers, active sellers, low fraud, fast support, low operating costs and retention—not by the number of features or visual effects.
