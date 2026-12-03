# Getting Kiss Me, Killer onto your iPhone (TestFlight)

Same setup as Swoonfolk. The `ios/` folder is the native project (Capacitor 9, Swift Package Manager) and **Codemagic** builds it in the cloud, so no Mac is needed. Your Apple Developer account, App Store Connect API key (named `Codemagic`) and Codemagic account are the ones Swoonfolk already uses.

After changing any game file, push to GitHub. The next Codemagic build picks it up (it runs `npm run sync`).

## Checklist

- [x] iOS project generated: bundle ID `com.kissmekiller.app`, iPhone only, portrait only, version 1.0.0
- [x] `codemagic.yaml` with an **iOS → TestFlight** workflow
- [ ] **1. Register the bundle ID.** developer.apple.com → Certificates, IDs & Profiles → Identifiers → **+** → App IDs → App. Description "Kiss Me Killer", explicit Bundle ID `com.kissmekiller.app`. No capabilities needed yet.
- [ ] **2. Create the app in App Store Connect.** Apps → **+** → New App: iOS, name **Kiss Me, Killer**, language English, bundle ID `com.kissmekiller.app`, SKU `kissmekiller`, full access.
  - App names are unique across the whole App Store. If it's taken, try **Kiss Me, Killer: Masquerade** or **Kiss Me Killer: Murder Mystery**. Only the store name changes; the name on the home screen stays "Kiss Me, Killer".
  - Then open App Information and copy the **Apple ID** (a 10-digit number) into `APP_STORE_APPLE_ID` in `codemagic.yaml` (or send it to Claude).
- [ ] **3. Add the repo in Codemagic.** Sign in with GitHub. If `kiss-me-killer` isn't listed, give the Codemagic GitHub app access to it (GitHub → Settings → Applications → Codemagic → Configure → Repository access). Then **Add application** → `kiss-me-killer` → it finds `codemagic.yaml` on its own.
- [ ] **4. Code signing.** Codemagic → Team settings → Code signing identities → **iOS provisioning profiles** → Fetch profiles (or generate one) for `com.kissmekiller.app`, type **App Store**. The distribution certificate Swoonfolk uses works for this app too.
- [ ] **5. Build.** Codemagic → kiss-me-killer → **Start new build** → `ios-release`. It lands in TestFlight in about 15–20 minutes.
- [ ] **6. Install.** App Store Connect → TestFlight → Internal Testing → add yourself, then install through the TestFlight app on your iPhone.

## Before the App Store (not needed for TestFlight)

- [ ] App icon: make `resources/icon.png` from ART_PROMPTS.md, then run `npm run icons`. The app currently has Capacitor's placeholder icon.
- [ ] Portraits and room art in `art/`.
- [ ] Store listing, screenshots, privacy answers (**Data not collected**: the game has no accounts, ads or tracking), and age rating.
  - Expect **17+** / Mature: murder themes (non-graphic) and suggestive romance with no nudity.
