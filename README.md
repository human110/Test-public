# Animal Feeding Routine

A responsive weekly feeding planner with separate morning and afternoon plans, with weekdays displayed Saturday through Friday, plus English, Arabic, Bangla, and Hindi interfaces. English is the default; each device remembers its own language. Feeding plans are shared live through Firebase Realtime Database, and only the configured admin can change them.

## Firebase setup

1. Create a Firebase project, add a Web app, and create a Realtime Database.
2. Enable **Authentication → Email/Password** and create the admin user in **Authentication → Users**.
3. In `app.js`, fill in `apiKey`, `authDomain`, `databaseURL`, `projectId`, and `appId` from the Firebase Web app settings. Set `adminEmail` to the exact email address of the admin account.
4. In Firebase Realtime Database **Rules**, publish the contents of `database.rules.json` after replacing `jamesmr283@gmail.com` with the same admin email configured in `app.js`. Public users can read schedules and project names. The main admin can edit only the main project, create new projects, and grant sub-admin access; a sub-admin can edit only their assigned project.
5. Run `npm ci && npm run build` to generate the bundled browser app and the Vercel `dist` output directory. The included `vercel.json` configures this build and output directory for deployment. Deploy over HTTPS on a platform that supports the included serverless functions (for example, Vercel). GitHub Pages alone cannot run these endpoints. Keep the site and `/api/translate` and `/api/delete-project` endpoints on the same origin. Firebase's browser SDK is bundled locally so the app does not depend on loading it from Google's CDN. All devices opening the site will receive database changes in real time. Use the language selector to change the language on each device. Admin sign-in can be kept on the current device using Firebase Auth persistence; the app never stores the password.
6. To enable sub-admin project deletion, deploy with Node.js 22 or later and add these Vercel environment variables: `FIREBASE_SERVICE_ACCOUNT` (the complete Firebase service-account JSON, stored as a secret), `FIREBASE_DATABASE_URL` (the exact Realtime Database URL), and `FIREBASE_ADMIN_EMAIL` (the main admin email). The service account needs permission to read/write the Realtime Database and delete Firebase Authentication users. Never commit the service-account JSON or private key.

The first admin edit creates the shared `feedingSchedule` data from an empty weekly plan. Existing weekly schedule data is shown in both the morning and afternoon plans when the app is upgraded; subsequent edits are saved independently for each feeding time. The app saves the latest shared plan on each device for offline viewing. Open the app online at least once on each device to cache the plan; offline changes cannot be synchronized. Do not put service-account keys or other private credentials in the client; Firebase web-app configuration is public, and database rules enforce write access.

The project selector is public and remembers the chosen project on each device, including across sign-out and sign-in. The existing top-level schedule remains the **Main project**. Sign in as the main admin while viewing Main project and choose **+ Sub-admin** to create another project and its separate Firebase Authentication email/password account. A sub-admin selects their public project, signs in with that account, and can edit only that project; the main admin cannot edit sub-admin projects. A signed-in sub-admin can delete their own project from its project selector; deletion permanently removes its schedule, project membership, and Firebase Authentication account after a confirmation prompt. The selected project and its sub-admin schedule are stored under `projects/{projectId}`; membership is stored separately under `projectMembers/{uid}`. Firebase Authentication must have Email/Password enabled. Apply the included Realtime Database rules before using project accounts.

The app supports light and dark themes. It follows the device theme until the user chooses a mode, then remembers that choice on the device.

When the admin adds, edits, or deletes an animal routine, the schedule and a notification event are saved together in Realtime Database. Open web sessions receive the change in real time; the bell shows recent events and unread counts on that device. The app keeps the latest 50 events. These are in-app notifications and do not send push notifications when the site is closed.

## Install on a phone

Deploy the app over HTTPS to enable its PWA install button and offline app shell. Tap **Install app** and choose Android or iPhone. Android opens the browser's install prompt when available; otherwise, use the browser menu to install the app or add it to the home screen. On iPhone or iPad, follow the **Share → Add to Home Screen** instructions; iOS does not allow websites to trigger installation directly. The supplied 1254 × 1254 Kuwait Zoo artwork appears in the responsive home banner, brand mark, and photo-based app icons from 180 to 2048 pixels; Android also has a dedicated maskable icon to fill launcher shapes cleanly.

## Local preview

After running `npm ci && npm run build`, open `index.html` through a local web server to preview the weekly plan. For Firebase authentication and database access, use HTTPS or localhost.

Known animal and food names are translated locally for English, Arabic, Bangla, and Hindi. When an admin saves a new or changed name, missing translations are generated through the free MyMemory service and saved with the item and, when permitted, in Firebase's shared `nameTranslations` cache. The cache is keyed by name and category, so deleting an item does not delete its translations; adding that name again reuses them. Changing the display language uses saved translations first and calls the live endpoint only for names without a saved translation. If the service is unavailable or rate-limited, the original name is still saved and shown where a translation is missing; the app does not block saving feeding data. Only animal and food names are sent for translation.

Consult the responsible veterinarian before changing animal-specific portions.
