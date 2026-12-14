# Getting Kiss Me, Killer onto your iPhone (TestFlight)

Same setup as Swoonfolk. The `ios/` folder is the native project (Capacitor 9, Swift Package Manager) and **Codemagic** builds it in the cloud, so no Mac is needed. Your Apple Developer account, App Store Connect API key (named `Codemagic`) and Codemagic account are the ones Swoonfolk already uses.

After changing any game file, push to GitHub. The next Codemagic build picks it up (it runs `npm run sync`).

## Checklist

- [x] iOS project generated: bundle ID `com.kissmekiller.app`, iPhone only, portrait only, version 1.0.0
- [x] `codemagic.yaml` with an **iOS → TestFlight** workflow
- [x] **1. Register the bundle ID.** developer.apple.com → Certificates, IDs & Profiles → Identifiers → **+** → App IDs → App. Description "Kiss Me Killer", explicit Bundle ID `com.kissmekiller.app`. No capabilities needed yet.
- [x] **2. Create the app in App Store Connect.** Apps → **+** → New App: iOS, name **Kiss Me, Killer**, language English, bundle ID `com.kissmekiller.app`, SKU `kissmekiller`, full access.
  - App names are unique across the whole App Store. If it's taken, try **Kiss Me, Killer: Masquerade** or **Kiss Me Killer: Murder Mystery**. Only the store name changes; the name on the home screen stays "Kiss Me, Killer".
  - Then open App Information and copy the **Apple ID** (a 10-digit number) into `APP_STORE_APPLE_ID` in `codemagic.yaml` (or send it to Claude).
- [ ] **3. Add the repo in Codemagic.** Sign in with GitHub. If `kiss-me-killer` isn't listed, give the Codemagic GitHub app access to it (GitHub → Settings → Applications → Codemagic → Configure → Repository access). Then **Add application** → `kiss-me-killer` → it finds `codemagic.yaml` on its own.
- [ ] **4. Code signing.** Codemagic → Team settings → Code signing identities → **iOS provisioning profiles** → Fetch profiles (or generate one) for `com.kissmekiller.app`, type **App Store**. The distribution certificate Swoonfolk uses works for this app too.
- [ ] **5. Build.** Codemagic → kiss-me-killer → **Start new build** → `ios-release`. It lands in TestFlight in about 15–20 minutes.
- [ ] **6. Install.** App Store Connect → TestFlight → Internal Testing → add yourself, then install through the TestFlight app on your iPhone.

## Before the App Store (not needed for TestFlight)

- [x] App icon: `resources/icon.png` (the kissed mask), generated with `npm run icons` on a dark splash.
- [x] Portraits, room art and title art in `art/`.
- [ ] Store listing, screenshots, privacy answers (**Data not collected**: the game has no accounts, ads or tracking), and age rating.
  - Expect **17+** / Mature: murder themes (non-graphic) and suggestive romance with no nudity.

## Store listing (copy and paste)

| Field | Value |
|---|---|
| Name | Kiss Me, Killer |
| Apple ID | `6842602862` |
| Bundle ID | `com.kissmekiller.app` |
| SKU | `com.kissmekiller.app` |
| Subtitle (30 max) | A Dark Romance Murder Mystery |
| Category | Games → Adventure (secondary: Games → Role Playing) |
| Support URL | https://amandaluree.github.io/kiss-me-killer-site/support/ |
| Privacy Policy URL | https://amandaluree.github.io/kiss-me-killer-site/privacy/ |
| Marketing URL (optional) | https://amandaluree.github.io/kiss-me-killer-site/ |
| Copyright | 2026 Corvid Hill Press |
| Keywords (100 max) | `otome,romance,dating,sim,vampire,fae,werewolf,angel,gothic,detective,whodunit,deduction,LGBTQ,story` (from 1.0.3; the subtitle already covers dark, murder and mystery) |

**Promotional text** (170 max)

> New: fall for the killer, then choose at dawn. Turn them in, or run away together. Six irresistible suspects, one murderer, and a night you won't forget.

During the launch sale (until 2026-12-28), end it with "Launch sale: $2.99." instead of the last clause:

> New: fall for the killer, then choose at dawn. Turn them in, or run away together. Six irresistible suspects, one murderer. Launch sale: $2.99.

Promotional text can be changed any time without review.

**Description**

> Every suspect wants you. One of them wants you dead.
>
> Count Valentin Hollowheart lies dead at the Blood Moon Masquerade, and the doors are locked until dawn. Six dangerous, beautiful guests remain: a fallen angel, an outlaw biker, a killer clown, a vampire heir, an Unseelie royal and a werewolf. One of them did it.
>
> INVESTIGATE
> Search the manor's rooms for evidence that never lies. Question the suspects, but remember the killer lies too, and lies well. Your notebook catches contradictions, so you can catch the liar.
>
> SEDUCE
> Flirt sweet, bold or wicked. Every suspect loves one style and hates another. Win their heart and they'll confide their secrets, or slip away with you somewhere private for a night they'll never forget.
>
> SURVIVE
> Push the wrong suspect too far and they'll kill you. The killer's temper is even shorter.
>
> LOVE AT DAWN
> Fall for more than one suspect and you'll choose who to leave with at dawn. Fall for the killer, and you'll face a harder choice: turn them in, or run away together.
>
> FALL FOR WHO YOU LIKE
> Every suspect can be a woman, a man or non-binary, with their name, pronouns and portrait changing to match. Choose your own pronouns and who catches your eye. Every suspect is romanceable, and the writing changes for every pairing.
>
> A NEW MYSTERY EVERY NIGHT
> The killer, the weapon and the room are different every game. Twenty candles burn until dawn. Spend them wisely.
>
> • Six suspects with deep, dark backstories
> • Illustrated portraits for all eighteen character variants
> • Romance with real heat that fades to black, nothing explicit
> • 72 chapters to collect in the Black Book: stolen nights, happy endings, runaways and deaths
> • No ads, no accounts, no tracking
>
> Kiss Me, Killer contains non-graphic violence and suggestive romantic themes.

**What's New in 1.0.3**

> Fall for the killer? Now you choose.
>
> If you've fallen for the one who did it, dawn brings a choice: turn them in, or run away together. Every suspect has their own runaway scene, written for each version of them.
>
> More than one heart in your hand? When several suspects love you by dawn, you choose who to leave with.
>
> New in the Black Book: Runaway Hearts. There are now 72 chapters to collect.

**Screenshots** (from 1.0.3): the captioned set in `screenshots/captioned/`, 6.9-inch required, 6.3-inch if asked. Header: `screenshots/otome page/header-3840x1646.png`.

## App Review Information

- **Sign-in required:** No (leave unchecked). The game has no accounts.
- **Contact information:** your name, phone and email. Only Apple sees these.
- **Notes** (copy and paste):

> Kiss Me, Killer is a single-player murder mystery with romance. There are no accounts, purchases, ads, or network connections; all progress is saved on the device.
>
> How to play: tap New mystery, choose your pronouns, look, and who you're interested in, then Enter the masquerade. Tap rooms on the manor map to move, search hiding spots for clues, and talk to the suspects. Accuse a suspect, weapon, and room at any time from Accuse.
>
> Things that might look like bugs but are intended:
> • Flirting with a suspect has a 5-minute real-time cooldown per suspect. The Flirt button shows a countdown ("Again in 4:59") and you can flirt with other suspects meanwhile.
> • Music is off by default. Tap Play music (top right) to hear it.
> • Each action except flirting burns a candle. At 0 candles the night ends and you must accuse.
>
> Content: non-graphic murder themes and suggestive romance that fades to black, with no nudity or explicit content. Rated 18+.

Avoid putting "Clue" or "Cluedo" in the name, keywords or description: they're trademarks, and App Review rejects listings that use them.
