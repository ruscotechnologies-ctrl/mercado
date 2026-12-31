# MERCADO Android app — source project

Owner: RUSCO Technologies  
Application ID: `cc.ruscotech.mercado`  
Version: `1.0.0`  
Minimum Android: 7.0 (API 24)  

## What this project is

This is the first Android application shell for MERCADO. It opens the current MERCADO Netlify deployment inside an Android app, supports the existing Firebase-backed web experience, allows product-photo selection from Android, preserves browser-style back navigation, and sends external WhatsApp/contact links to the appropriate installed app or browser.

The app uses the live site at:

`https://glowing-bavarois-d5ec44.netlify.app/`

The app and website share the same hosted code. Updating the live website updates the content shown in the app without rebuilding the APK.

## Important release status

This is an Android Studio source project, **not a signed APK and not a Google Play release**. Building an APK requires Android Studio/Android SDK and a release signing key. A Play Store release also requires RUSCO's Play Console account, privacy policy URL, store listing assets, and completion of Google Play's current testing and policy requirements.

The existing web app's Firebase Authentication, Firestore, Cloudinary uploads and order workflows are loaded from the hosted website. The current website handoff itself says production Firebase rules/functions, Cloudinary and push notifications still require end-to-end deployment and QA. This wrapper does not claim those backend tasks are completed.

## Build in Android Studio

1. Install Android Studio with Android SDK Platform 35 and JDK 17.
2. Open this folder (`MERCADO_Android_Studio_Project`) as an existing project.
3. Allow Gradle sync and install any prompted Android SDK components.
4. Connect an Android phone with USB debugging enabled, or use an emulator.
5. Select **Build > Build Bundle(s) / APK(s) > Build APK(s)** for a test APK.
6. Android Studio will show the exact APK output location after the build.

For a Play Store release, use **Build > Generate Signed Bundle / APK** and create a private upload key. Keep the keystore and passwords private and backed up; never send them in chat or commit them to source control.

## Configuration and backend requirements

- Confirm the Netlify URL above is still the intended production MERCADO website.
- Confirm that exact host is listed under Firebase Authentication > Authorized domains.
- Confirm Firebase project `mercado-45f27`, Firestore, Cloud Functions and Cloudinary are configured and deployed as documented in the developer handoff.
- Test photo selection/upload, registration, login, cross-device product visibility, order creation, seller order status, WhatsApp links, and error states on real Android devices.
- The current website's Web Push implementation is browser-based. Native Android push delivery inside this wrapper is **not included yet**; it requires adding the correct Android Firebase app registration and `google-services.json`, plus a native FCM-to-authenticated-user token registration flow. In-app order updates still depend on the existing website/Firestore functionality.

## Security

The wrapper does not store payment credentials or Firebase service-account secrets. Buyer-to-seller product payment remains direct between buyer and seller, matching MERCADO's current launch model. Do not add private Firebase, Cloudinary or payment secrets to the Android app.

## Source layout

- `app/src/main/java/cc/ruscotech/mercado/MainActivity.kt` — Android WebView host, navigation and photo picker.
- `app/src/main/AndroidManifest.xml` — app identity and required permissions.
- `app/src/main/res/` — app theme and launcher artwork.
