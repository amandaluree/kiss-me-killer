# Kiss Me, Killer

*Every suspect wants you. One of them wants you dead.*

A dark romance murder mystery for iPhone, from Corvid Hill Press. A count lies dead at the Blood Moon Masquerade and the doors are locked until dawn. Six dangerous, beautiful guests remain, and one of them did it.

**[Get it on the App Store](https://apps.apple.com/us/app/kiss-me-killer/id6842602862)** · [Website](https://amandaluree.github.io/kiss-me-killer-site/) · version 1.0.3 · 18+

<p align="center">
  <img src="art/title.jpg" width="620" alt="Kiss Me, Killer title art">
</p>
<p align="center">
  <img src="art/suspects/angel-f.jpg" width="130" alt="Seraphine, the Fallen Angel">
  <img src="art/suspects/rebel-m.jpg" width="130" alt="Ryker, the Outlaw">
  <img src="art/suspects/clown-nb.jpg" width="130" alt="Jinx, the Killer Clown">
  <img src="art/suspects/vampire-f.jpg" width="130" alt="Lucienne, the Vampire Heir">
  <img src="art/suspects/fae-m.jpg" width="130" alt="Caelan, the Unseelie Royal">
  <img src="art/suspects/wolf-nb.jpg" width="130" alt="Sage, the Werewolf">
</p>

## The game

- **A new mystery every night.** The killer, the weapon and the room are different every game. Twenty candles burn until dawn, and every action costs one.
- **Investigate.** Search the manor's rooms for evidence, which never lies. Question the suspects: the innocent tell the truth, and the killer lies, and lies well. Your notebook catches contradictions, so you can catch the liar.
- **They question you back.** After you question a suspect, they ask you something in return. The right answer wins a heart. The wrong one raises their temper.
- **Seduce.** Flirt sweet, bold or wicked. Every suspect loves one style and hates another. At 3♥ they confide a second secret.
- **Survive.** Push a suspect too far and they'll kill you. The killer's fuse is shorter: their first warning is already the last, which is a clue in itself.
- **Slip away.** At 5♥ you can slip away with a suspect somewhere private. Each one has a favourite place and their own chapter, written for every pairing. The scenes are passionate and fade to black, with nothing explicit. Afterwards they whisper a clue, and the killer's clue is a lie.
- **Love at dawn.** If more than one suspect loves you, you choose who to leave with. If you fell for the killer, you choose whether to turn them in or run away together.
- **Fall for who you like.** Every suspect can be a woman, a man or non-binary, and their name, pronouns and portrait change to match. That's eighteen illustrated character variants:

  | Suspect | Woman | Man | Non-binary |
  |---|---|---|---|
  | Fallen Angel | Seraphine | Azrael | Ash |
  | Outlaw | Rox | Ryker | Rook |
  | Killer Clown | Juniper | Jasper | Jinx |
  | Vampire Heir | Lucienne | Lucien | Lux |
  | Unseelie Royal | Elowen | Caelan | Wren |
  | Werewolf | Sloane | Silas | Sage |

- **The Black Book.** It collects 72 chapters across every game: stolen nights, happy endings, runaways and deaths.
- **No ads, no accounts and no tracking.** Saves stay on your phone.

## How it's built

It's a plain HTML, CSS and JavaScript web game, with no framework and no bundler. Capacitor 9 wraps it as an iPhone app, and Codemagic builds it in the cloud, so no Mac is needed. The music is synthesized live with Web Audio.

| File | What's in it |
|---|---|
| `data.js` | The cast and its gender variants, dialogue, clues, the manor map and the prologue. `KMK.CANDLES` sets the length of a night. |
| `game.js` | The engine and screens, including how clues are dealt (`newGame()`) and the Black Book. |
| `tests.js` | The questions suspects ask you back. |
| `danger.js`, `death/` | Tempers, warnings and each suspect's death scene. |
| `flirt/` | The flirting lines, two suspects to a file. |
| `tryst.js`, `tryst/` | The private places, invitations, afterglows and each suspect's chapter. |
| `ending/`, `runaway.js` | Each suspect's endings, and the scenes for running away with the killer. |
| `style.css` | The look. |
| `music.js` | The Web Audio score. |
| `native.js` | The phone bridge (haptics, status bar). |
| `art/` | The title art, suspects, faces, rooms, the private places (`spaces/`), the player, the UI and the icons. |
| `CAST.md`, `ART_PROMPTS.md` | The cast bible, and the prompts used for every image. |
| `APP_STORE.md` | The App Store listing, what's new in each version, and the build checklist. |
| `codemagic.yaml` | The cloud build: iOS to TestFlight and the App Store. |

### Run it locally

```
npm install
npx serve .
```

Then open the address it prints, at phone size. Any static server will do. `npm run sync` copies the game into the iOS project for a build.

© 2026 Corvid Hill Press. All rights reserved. The art and writing belong to the author, and the code isn't licensed for reuse.
