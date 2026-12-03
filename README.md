# Kiss Me, Killer

*Every suspect wants you. One of them wants you dead.*

A dark romantasy murder mystery for iPhone (and Android), by Corvid Hill Press. Built the same way as Swoonfolk: a plain web game wrapped with Capacitor 9 and built in the cloud by Codemagic, so no Mac is needed.

## The game

- Count Valentin Hollowheart is murdered at the Blood Moon Masquerade. The **killer, weapon and room are randomized** every game.
- **Six suspects**, each playable as **female, male or non-binary**. Names, pronouns and portraits all swap:
  Fallen Angel (Seraphine / Azrael / Ash), Outlaw (Rox / Ryker / Rook), Killer Clown (Juniper / Jasper / Jinx),
  Vampire Heir (Lucienne / Lucien / Lux), Unseelie Royal (Elowen / Caelan / Wren), Werewolf (Sloane / Silas / Sage).
- **The manor map** is a floor plan of six rooms around the Grand Hall (`KMK.MANOR` in `data.js`). It shows where every guest is. Every 2 candles each guest may slip through a door into a neighbouring room, and you're told when one walks into yours.
- **Search** rooms for evidence (always true). **Question** suspects: innocents tell the truth, and the killer lies convincingly.
- **Flirt** (Sweet / Bold / Wicked). Each suspect loves one style and hates another. At 3♥ they confide a second secret.
- 20 **candles** (actions) until dawn. The **notebook** tracks evidence vs. testimony and flags it when testimony makes the case impossible, which exposes the liar.
- **Danger:** flirt in the style a suspect hates and their temper rises. Two warnings, then they kill you and the game ends. A style they love calms them. The killer has a shorter fuse: one final warning, then death (`danger.js`, `KMK.FUSE`).
- **Slipping away:** at 5♥ (and no temper) you can slip away with a suspect for 2 candles, once each. You pick one of six intimacy spaces, which are not the murder rooms (`KMK.SPACES` in `tryst.js`). Each suspect has a favourite space, and choosing it plays their mini chapter (`tryst/<id>.js`), written for every gender pairing. Every scene is passionate, makes consent clear and fades to black, with nothing explicit. Afterwards they whisper a clue. The killer's afterglow is subtly off, and their clue is a lie.
- **Endings:** a romance with the innocent you won (4♥+), "justice, alone" if you loved the killer, or the killer's own dark ending if you guess wrong.

## Files

| File | What's in it |
|---|---|
| `tryst.js`, `tryst/` | Intimacy spaces, invitations, afterglows, and each suspect's mini chapter. |
| `danger.js` | Temper warnings and death scenes for every suspect. |
| `data.js` | All writing: cast, gender variants, dialogue, clues, prologue. Edit text here. |
| `game.js` | Game engine and screens. |
| `style.css` | Look and feel. |
| `native.js` | Phone bridge (haptics, status bar). Purchases can be added like Swoonfolk's. |
| `ART_PROMPTS.md` | Prompts, sizes and filenames for every image. |
| `art/` | Drop finished art here; it appears automatically. |

Tuning knobs live at the top of `data.js` (`KMK.CANDLES`) and in `game.js` → `newGame()` (how clues are dealt).

## Getting it onto the App Store

1. `npm install`, then `npx cap add ios` (and `npx cap add android`) to create the native projects.
2. Put the icon at `resources/icon.png`, then run `npm run icons`.
3. In App Store Connect, create a new app with bundle id `com.kissmekiller.app`, and paste its Apple ID into `codemagic.yaml`.
4. Push to a Git repo, connect it in Codemagic (same account and API key as Swoonfolk), and run **iOS → TestFlight**.

The age rating will likely be **12+ or 17+**: the murder is non-graphic and the romance is suggestive, not explicit.
