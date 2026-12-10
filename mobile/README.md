# Reputix Mobile

This folder packages the existing Reputix experience for Android and iOS with Capacitor. It is an incremental native wrapper around the current product, not a replacement or rewrite.

## Guardrails

- The work is isolated on the `mobile/capacitor-foundation-20261210` branch.
- The existing website, `main`, production Supabase project, authentication, business data, reviews, Stripe, domain, and DNS are not changed by this scaffold.
- The app uses the existing Supabase client configuration already present in the public web app. Never place a Supabase service-role key, OpenAI key, or other server secret in this folder or in a mobile binary.
- Keep the black / electric-blue Reputix identity and preserve existing product features.
- Any future native feature or production data change must be reviewed and tested separately.

## Stack

Capacitor 9.1.1 packages one shared web bundle into native Android and iOS projects. The mobile bundle is assembled from the existing website files so that business discovery, reviews, maps, owner access, statistics, and Reputix AI keep using the current application and backend.

## Build the web bundle

From this folder:

```sh
npm install
npm run build:web
```

The build script copies the approved public entry points and their assets into `mobile/www`. The generated `www` directory is not committed.

## Generate native projects

After installing the platform prerequisites:

```sh
npx cap add android
npx cap add ios
npm run cap:sync
```

Android requires Android Studio and an Android SDK. iOS requires macOS, Xcode, and Xcode Command Line Tools. App Store signing, store metadata, privacy declarations, screenshots, and release credentials are separate release gates; none are configured or changed by this scaffold.

## Next implementation gates

1. Verify all routes and relative assets in the bundled app.
2. Add and test native navigation/back behavior, safe-area handling, keyboard behavior, and external-link handling.
3. Add platform-specific permissions only when a feature needs them, with user-facing explanations.
4. Run device QA for sign-in, business search, review submission, owner dashboard, map, and checkout.
5. Prepare signed Android and iOS release builds only after QA and explicit release approval.
