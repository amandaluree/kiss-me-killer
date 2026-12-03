# Kiss Me, Killer: art prompts for ChatGPT

Each prompt is complete on its own. Copy it, paste it into ChatGPT and save the image with the filename shown.
Put the finished files in the `art/` folder and the game uses them automatically.

## Tips

- **Use one chat per character.** Make the first version, then use the short follow-up lines ("Same character…"). ChatGPT keeps the outfit and face consistent that way.
- If ChatGPT gives you a square image, reply: **"Make it tall, 2:3 portrait."**
- If it adds text or a border, reply: **"Remove the text and border."**

## Sizes

Save whatever ChatGPT gives you (PNG is fine). To shrink new art for the app, run:`powershell -ExecutionPolicy Bypass -File scripts\compress-art.ps1 -From <folder of PNGs> -To art\rooms`. It turns each PNG into a much smaller JPG at the same size.


| What | Shape | Save as |
|---|---|---|
| Portraits (18) ✅ done | Tall 2:3 (1024 × 1536) | PNG is fine; it gets converted to JPG in `art/suspects/` |
| Rooms (6) and title (1) | Tall 2:3 (1024 × 1536) is fine; the game crops it | JPG in `art/rooms/`, `art/title.jpg` |
| Intimacy spaces (6) | Tall 2:3 (1024 × 1536) | JPG in `art/spaces/` |
| Your look (9) ✅ done | Square (1024 × 1024) | JPG in `art/player/` |
| Weapon and room icons (12) | Square (512 × 512 or bigger) | PNG; converted into `art/icons/` |
| UI icons (18) | Square (512 × 512 or bigger), transparent | PNG; converted into `art/ui/` |
| App icon (1) | Square (1024 × 1024) | PNG at `resources/icon.png` |

---

## Portraits

Every suspect has a **signature color**, like the pieces in a board game. Their outfit uses it, so you can tell them apart at a glance.

**Style:** bold flat illustration, black ink linework, a limited palette of black, cream and the suspect's color, on a black background. Full body in a dynamic, characterful pose (lounging, perched, mid-bow). Use one chat for all 18 so the style stays consistent.

| Suspect | Color |
|---|---|
| Fallen Angel | Ivory |
| Outlaw | Ember orange |
| Killer Clown | Violet |
| Vampire Heir | Scarlet |
| Unseelie Royal | Emerald |
| Werewolf | Gold |

The cast includes butch and femme women and bear and twink men (see CAST.md), so keep those body types when ChatGPT drifts. Reply: **"Keep them a bear: bigger, bearded, broader."**

The look is **flirty and alluring, never explicit**: confident poses, teasing smiles, bare shoulders at most, always fully clothed. If ChatGPT refuses a prompt, swap "flirty" for "romantic" and try again.

### Fallen Angel (Ivory)
**`angel-f.png`**
> Flirty dark fantasy romance full-body illustration of a fallen angel woman with silver hair, big black wings and a cracked gold halo, in an off-shoulder ivory gown, teasing half-smile. Bold flat illustration, black ink linework, limited palette of black, cream and ivory, black background. Fully clothed, tasteful. Tall vertical image, no text.

**`angel-m.png`**
> Same character, now as a man with dark shoulder-length hair in an ivory shirt open at the collar.

**`angel-nb.png`**
> Same character, now androgynous with short ash-grey hair in a fitted ivory suit.

### Outlaw (Ember orange)
**`rebel-f.png`**
> Flirty dark fantasy romance full-body illustration of a butch biker woman with a short dark undercut, strong arms and tattoos, black leather jacket over a burnt-orange tank top, cocky smirk. Bold flat illustration, black ink linework, limited palette of black, cream and burnt orange, black background. Fully clothed, tasteful. Tall vertical image, no text.

**`rebel-m.png`**
> Same character, now as a big bearded bear of a man, broad and hairy-chested, leather vest over a burnt-orange shirt, warm grin.

**`rebel-nb.png`**
> Same character, now androgynous with a shaved head and nose ring.

### Killer Clown (Violet)
**`clown-f.png`**
> Flirty dark fantasy romance full-body illustration of a sinister, playful clown woman with white face paint and a painted black tear, in a violet-and-black corseted harlequin costume, winking. Bold flat illustration, black ink linework, limited palette of black, cream and violet, black background. Fully clothed, tasteful. Tall vertical image, no text.

**`clown-m.png`**
> Same character, now as a lean man with slicked-back black hair in a violet harlequin suit.

**`clown-nb.png`**
> Same character, now androgynous with a lavender bob.

### Vampire Heir (Scarlet)
**`vampire-f.png`**
> Flirty dark fantasy romance full-body illustration of a glamorous femme vampire woman with pale skin, red eyes, red lips and black pinned-up curls, in an off-shoulder scarlet 18th-century gown with rubies, holding a lace fan, sultry gaze. Bold flat illustration, black ink linework, limited palette of black, cream and scarlet, black background. Fully clothed, tasteful. Tall vertical image, no text.

**`vampire-m.png`**
> Same character, now as a slender, pretty young man who looks nineteen, with soft dark curls and a choirboy face, in a scarlet 17th-century coat with a loosened lace collar, knowing smile. He is an adult.

**`vampire-nb.png`**
> Same character, now androgynous and glamorous with long platinum hair, glitter on the cheekbones and rings on every finger, in a high-collared scarlet velvet coat.

### Unseelie Royal (Emerald)
**`fae-f.png`**
> Flirty dark fantasy romance full-body illustration of a fae princess with pointed ears, long dark hair and a crown of black thorns, in an emerald gown of leaves, mischievous smile. Bold flat illustration, black ink linework, limited palette of black, cream and emerald green, black background. Fully clothed, tasteful. Tall vertical image, no text.

**`fae-m.png`**
> Same character, now as a fae prince with long black hair in a fitted emerald velvet coat.

**`fae-nb.png`**
> Same character, now androgynous with short silver hair.

### Werewolf (Gold)
**`wolf-f.png`**
> Flirty dark fantasy romance full-body illustration of a butch werewolf woman with a short messy auburn crop, muscular arms and glowing gold eyes, in work boots, a rolled-sleeve shirt and a mustard-gold waistcoat, shy smile. Bold flat illustration, black ink linework, limited palette of black, cream and mustard gold, big blood-red moon behind her, black background. Fully clothed, tasteful. Tall vertical image, no text.

**`wolf-m.png`**
> Same character, now as a big, soft-hearted bear of a man with a full beard and a hairy chest, shirt unbuttoned at the collar.

**`wolf-nb.png`**
> Same character, now androgynous with a shaggy grey-brown mullet.

---
## Rooms

Use one new chat for all six so they match.

**`ballroom.jpg`**
> Empty gothic ballroom at midnight, chandeliers, masks on the floor, a blood-red moon through tall windows. Dark fantasy painting. Tall vertical image, no people, no text.

**`crypt.jpg`**
> Same style: an empty candlelit crypt with stone coffins and mist.

**`garden.jpg`**
> Same style: a black rose garden and hedge maze under a huge blood-red moon.

**`library.jpg`**
> Same style: a towering gothic library with a low fire.

**`chapel.jpg`**
> Same style: a ruined chapel with stained glass windows.

**`tower.jpg`**
> Same style: inside a stone bell tower with a huge bronze bell.

## Your look (the player)

Nine head-and-shoulders portraits the player chooses from, three for each gender. Any player can pick any of them. They're square and close up, so they read well as small icons too.

The player's colour is **detective blue** (`#5a9cff`): no suspect uses it, so you always stand out on the map. Every option gets the same blue background and a blue detail, like the suspects' coloured icons. Use one new chat for all nine, starting with the first prompt. If ChatGPT drifts to navy or teal, reply: **"Brighter blue background, like a police light at night."**

**`f1.png`**
> Flirty dark fantasy romance portrait, head and shoulders, of a femme woman detective with deep brown skin and long braids, gold hoop earrings, a blue lace masquerade mask pushed up into her hair, knowing smile. Bold flat illustration, black ink linework, solid bright detective-blue background (#5a9cff), blue accents. Fully clothed. Square image, no text.

**`f2.png`**
> Same style and blue background: a butch woman with pale freckled skin and a short undercut, leather vest over a blue shirt, silver chain, one eyebrow raised.

**`f3.png`**
> Same style and blue background: a plus-size East Asian woman with a sleek black bob, off-shoulder midnight-blue velvet gown, black lace mask, confident red-lipped smile.

**`m1.png`**
> Same style and blue background: a big bearded Black man, broad and soft, a bear, in a blue tweed waistcoat with rolled sleeves, warm grin.

**`m2.png`**
> Same style and blue background: a slender Latino man, a pretty boy, with dark curls and smudged eyeliner, blue silk shirt open at the collar, playful smirk. He is an adult.

**`m3.png`**
> Same style and blue background: a white man in his fifties, a silver fox, with a short grey beard and a scar through one eyebrow, high-collared blue military coat, slow smile.

**`nb1.png`**
> Same style and blue background: an androgynous South Asian person with shaved sides and dark lipstick, sharp high-collared blue coat, cool stare.

**`nb2.png`**
> Same style and blue background: a soft, round-faced non-binary person with brown skin and shoulder-length waves, blue embroidered jacket, gentle shy smile.

**`nb3.png`**
> Same style and blue background: a tall, pale non-binary person with a shaved head and a septum ring, black tailored suit with a blue tie, half-smile.

To add them: `powershell -ExecutionPolicy Bypass -File scripts\compress-art.ps1 -From <folder of PNGs> -To art\player -MaxWidth 640`

## Intimacy spaces

These show where you slip away with a suspect. Each shows the room just after two people left it: empty, romantic, a little messy. No people, so one image works for every suspect and pairing. Use the same chat as the rooms so the style matches, or start the first one with the ballroom prompt's style words.

**`closet.jpg`**
> Same style: inside a dark hall closet, fur coats and cloaks fallen from their hangers, a masquerade mask dropped among them, a sliver of candlelight under the door. No people.

**`bedroom.jpg`**
> Same style: a gothic bedroom, canopy bed with velvet curtains half drawn, rumpled sheets, two goblets by a dying fire. No people.

**`balcony.jpg`**
> Same style: a stone balcony high above a garden under a huge blood-red moon, a single black feather and a silk ribbon on the rail. No people.

**`cellar.jpg`**
> Same style: a vaulted wine cellar, dusty bottle racks, one guttered candle, a coat thrown over a barrel. No people.

**`glasshouse.jpg`**
> Same style: a Victorian glasshouse at night, fogged glass, night-blooming jasmine and moonflowers, a flower crown left on a potting bench. No people.

**`carriage.jpg`**
> Same style: a carriage house at night, an old black coach with its door open and a lantern glowing inside, straw on the floor, a leather jacket on a motorcycle. No people.

## Title screen

**`title.jpg`**
> Gothic manor on a cliff under a giant blood-red moon, a white masquerade mask on black velvet in the foreground. Dark fantasy painting. Tall vertical image, empty dark sky at the top, no text.

## Suspect icons

Square close-ups for the map and lists. These are already done (`art/faces/`). To redo one:

> Same style as the portrait, square, head and shoulders only, the face filling most of the frame, on a solid flat {color} background. No text.

Save as `<suspect>-<f|m|nb>.png` at 256 × 256 or bigger, then: `powershell -ExecutionPolicy Bypass -File scriptscompress-art.ps1 -From <folder> -To artaces -MaxWidth 256`

## Weapon and room icons

Twelve small icons for the accusation sheet, the notebook and room labels, in place of emoji. Same flat ink style as the suspects so everything matches. Objects and places get **no people**.

- Weapons go on **solid blood red** (#a3121f) with cream and black ink.
- Rooms go on **solid parchment** (#e8dcc4) with black ink and one accent color.

Start a new chat with the first prompt, then send the rest one at a time.

**`weapon-dagger.png`**
> Square icon in bold flat illustration style, black ink linework, cream and black on a solid blood-red background (#a3121f): an ornate silver dagger, point down, a single drop of blood on the tip. Centered, simple, readable at small sizes. No text.

**`weapon-rose.png`**
> Same style and background: a wilting nightshade rose with dark purple petals and thorny stem.

**`weapon-garrote.png`**
> Same style and background: a coiled velvet ribbon garrote with two small wooden handles.

**`weapon-chain.png`**
> Same style and background: a heavy iron chain in a loose coil, one broken link.

**`weapon-candelabra.png`**
> Same style and background: a three-armed gothic candelabra with dripping candles and an eerie flame.

**`weapon-chalice.png`**
> Same style and background: a jeweled golden chalice, dark wine spilling over the rim.

**`room-ballroom.png`**
> Square icon in bold flat illustration style, black ink linework on a solid parchment background (#e8dcc4), with blood-red accents: a pair of masquerade masks, one smiling, one weeping, crossed with a ribbon. Centered, simple, readable at small sizes. No people, no text.

**`room-crypt.png`**
> Same style and background, with stone-grey accents: a stone coffin with its lid slightly open.

**`room-garden.png`**
> Same style and background, with blood-red and green accents: a black rose on a thorny stem curling through a hedge arch.

**`room-library.png`**
> Same style and background, with deep green accents: a stack of old leather books with a candle on top.

**`room-chapel.png`**
> Same style and background, with blood-red accents: a gothic arched stained-glass window.

**`room-tower.png`**
> Same style and background, with gold accents: a large bronze bell hanging from a wooden beam.

To add them, save the PNGs in one folder and send them to Claude. They go into `art/icons/`.

## UI icons

Eighteen small icons for the buttons and status bar, in place of the remaining emoji. They show **tiny** (18–32px), so each is one bold object with thick lines and no fine detail.

- **Transparent background**, so they sit on any button. If ChatGPT gives you a checkerboard or white instead, reply: **"Put it on a solid pure black background instead."** Claude can cut black out.
- Cream ink (#f3e6cf) with **one accent color** per icon, as listed.
- Every icon the same size in the frame, centered, with a little empty margin.

Start a new chat with the first prompt, then send the rest one at a time.

**`ui-manor.png`** (top nav: Manor)
> Square UI icon in bold flat ink style, thick cream (#f3e6cf) linework with blood-red (#a3121f) accents, transparent background: a small gothic manor house with two pointed towers and one lit window. One bold simple shape, readable at 20 pixels. Centered, no text.

**`ui-notes.png`** (top nav: Notes)
> Same style: a closed leather notebook with a ribbon bookmark hanging out, a small red wax seal on the cover.

**`ui-accuse.png`** (top nav: Accuse)
> Same style: a dagger stabbed point-down through a playing card, blood-red drop on the blade.

**`ui-candle.png`** (the countdown to dawn, and every action's cost)
> Same style, with a gold flame: a single dripping candle with a bright flame. Tall, slim, very readable.

**`ui-heart.png`** (a heart earned)
> Same style, filled solid blood red: a heart shape with a small thorn curling from the top.

**`ui-heart-empty.png`** (a heart not earned yet)
> Same style: the same heart, outline only, cream lines, no fill.

**`ui-knife.png`** (temper and warnings)
> Same style: a small curved knife, blade glinting red.

**`ui-sweet.png`** (flirt: Sweet)
> Same style, with soft pink (#f2a7bb) accents: a single pink rose bud, petals just opening.

**`ui-bold.png`** (flirt: Bold)
> Same style, with ember orange (#ff7a2f) accents: a tall flame licking upward.

**`ui-wicked.png`** (flirt: Wicked)
> Same style, with violet (#8b5cf6) accents: a pair of lips with a small fang, smirking.

**`ui-question.png`** (Question)
> Same style: a quill pen with a drop of ink forming a question mark.

**`ui-lock.png`** (locked actions)
> Same style: an old iron padlock with a heart-shaped keyhole.

**`ui-key.png`** (Ask for a secret)
> Same style, with gold accents: an ornate skeleton key with a heart-shaped bow.

**`ui-moon.png`** (Slip away together)
> Same style, with blood-red accents: a crescent moon with a single star.

**`ui-search.png`** (search a room)
> Same style: a brass magnifying glass with a red glint on the lens.

**`ui-dawn.png`** (dawn, time's up)
> Same style, with gold accents: half a sun rising over a flat horizon line, short rays.

**`ui-warning.png`** (a contradiction in your notes)
> Same style: a red wax seal cracked down the middle.

**`ui-mask.png`** (you, on the map)
> Same style, with blue (#5a9cff) accents: a masquerade mask on a stick.

Optional: the suspects' small map badges (🪶 🏍️ 🎈 🦇 🌙 🐺) could get the same treatment later. Their faces already show on the map, so these matter least.

## App icon

**`resources/icon.png`**
> App icon: a white masquerade mask with a dark red lipstick kiss, centered on a deep blue background. Simple, bold, square, no text.

Apple rejects icons with transparent or rounded corners, so save it as a flat square.
