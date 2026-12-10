# Reputix Android first

This folder packages the existing Reputix experience as an Android app first, using Capacitor. iPhone support is deliberately excluded from the initial build; the current target is this Android phone.

## Safety and scope

- All mobile work is isolated on `mobile/capacitor-foundation-20261210` and reviewed in draft PR #48.
- The production website, `main`, Supabase data, authentication, reviews, Stripe, domain, and DNS are not changed by this scaffold.
- The app reuses the public Supabase client configuration already present in the website. Never place a Supabase service-role key, OpenAI key, or other server secret in the mobile app.
- Preserve Reputix's black / electric-blue identity and existing product functionality.
- No store release, production deployment, or paid service has been started.

## Stack

Capacitor 9.1.1 packages the current Reputix web experience into an Android application. The web bundle includes the main app, business map, styles, checkout client, assets, and business profile files.

## Build the web bundle locally

From this folder:

```sh
npm install
npm run build:web
```

The script writes the bundle to `mobile/www`, which is generated and not committed.

## Build an Android debug APK in GitHub Actions

The workflow `.github/workflows/android-debug.yml` builds an unsigned debug APK when relevant files change in the pull request, or when manually dispatched from GitHub Actions. It installs the pinned Capacitor packages, assembles the current web app, generates the Android project, and runs `assembleDebug`.

When the workflow succeeds:

1. Open the Android workflow run in GitHub Actions.
2. Download the `reputix-android-debug` artifact.
3. Extract `app-debug.apk`.
4. Transfer it to the Android phone and open it to install. Android may ask you to allow installation from that source; only install APKs from this repository's own successful workflow.

A debug APK is for testing only. It is not the signed Play Store release.

## Android device QA before release

Test on a real Android phone:
1. App opens, branding and layouts fit the screen.
2. Sign-in, sign-out, and session persistence.
3. Business search, business profiles, and map.
4. Read and submit reviews with the existing approval rules.
5. Business-owner access and dashboard.
6. Reputix AI and messaging flows.
7. Checkout and payment hand-off; do not use live payment details during QA.
8. Android back navigation, keyboard, safe areas, links, and network-loss recovery.

## Later release gates

After Android QA, prepare app icon and splash screen, privacy disclosures, permissions, Play Console metadata, signing key and signed AAB. Do not commit signing credentials to GitHub. iOS is explicitly deferred to a later phase and will require macOS/Xcode.
