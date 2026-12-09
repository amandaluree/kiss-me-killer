/* Kiss Me, Killer: turning the tables. After you question a suspect or ask for a secret,
   they ask you something back. fx: 'love' wins a heart and cools their temper,
   'ok' changes nothing, 'hurt' raises their temper (and can get you killed).
   Text uses the suspect's {tokens}; the player is never gendered. */
window.KMK = window.KMK || {};

KMK.TESTS = {
  angel: [
    {
      ask: '{Short} folded {their} wings close. "My turn. Why did you come tonight? And be honest. I\'ll know if you\'re lying."',
      answers: [
        { say: '"If I\'m being honest, I was lonely."', fx: 'love', react: '{Short}\'s expression softened into a wry smile. "Thank you. Nobody admits that here. They all pretend they came for the wine."' },
        { say: '"The invitation said black tie and free champagne."', fx: 'ok', react: '{Short} smirked at you knowingly. "That is a true statement. It isn\'t the one I asked for, but I\'ll allow it."' },
        { say: '"Does it matter? Just tell me what you saw."', fx: 'hurt', react: 'The candles nearest {short} flickered as though agitated. "Demands," {they} said softly. "Heaven spoke to me like that, once."' },
      ],
    },
    {
      ask: '"You already know I fell from grace," {short} murmured. "Do you think I deserved it?"',
      answers: [
        { say: '"No. I think Heaven can be wrong. I\'d like to hear your side of it."', fx: 'love', react: '{Short} breathed out slowly, tension easing, wings relaxing. "I\'d almost forgotten I had a side."' },
        { say: '"I couldn\'t say. I wasn\'t there."', fx: 'ok', react: '"Fair enough." {Short} tilted {their} head. "Though I\'ve heard very sure opinions from people who weren\'t."' },
        { say: '"Heaven must have had a good reason."', fx: 'hurt', react: '{Short}\'s eyes went white for half a heartbeat, and thunder growled in the distance. "Heaven would agree with you," {they} murmured darkly.' },
      ],
    },
    {
      ask: '{Short} touched the edge of your mask, not quite lifting it. "What are you hiding under there?"',
      answers: [
        { say: 'You gently take {their} hand and lift the mask yourself.', fx: 'love', react: '{Short} looked at you for a long, quiet moment. "There you are," {they} whispered. "I wondered."' },
        { say: '"Same as everyone. A bad night and a good face."', fx: 'ok', react: '"Hm." {Short} let the mask fall back. "Surely you could have done better than that."' },
        { say: 'You catch {their} wrist, hard. "Hands off."', fx: 'hurt', react: '{Short} went utterly still in your grip. Feathers lifted on {their} back, one by one. "Let go of me," {they} said, very gently. "Now."' },
      ],
    },
  ],

  rebel: [
    {
      ask: '{Short} leaned back against the banister. "Alright, detective. You ever ridden on the back of a bike?"',
      answers: [
        { say: '"No. Teach me. Fast."', fx: 'love', react: 'A real grin, wide and wolfish. "Fast. Yeah. You and me are gonna get along fine."' },
        { say: '"Once. I screamed the whole way."', fx: 'ok', react: '{Short} snorted. "Honest, at least. Most folks lie about the screaming."' },
        { say: '"Aren\'t those things terribly dangerous, darling?"', fx: 'hurt', react: '{Short}\'s grin died. "Darling," {they} repeated, flat. "Don\'t pet me. I\'m not a stray."' },
      ],
    },
    {
      ask: '"The club\'s my family," {short} said. "Best one I ever had. What about yours, they want you?"',
      answers: [
        { say: '"I made my own, too. Took longer than it should have."', fx: 'love', react: '{Short} knocked {their} knuckles against yours. "Took me a while to find mine, too. Welcome to the club, kid."' },
        { say: '"They\'re fine. We do holidays."', fx: 'ok', react: '"Holidays." {Short} shook {their} head, almost fond. "Must be nice."' },
        { say: '"Oh, you poor thing. That must have been so hard for you."', fx: 'hurt', react: 'Something closed behind {short}\'s eyes like a garage door. "Save the violins," {they} said. "I didn\'t ask for a hug."' },
      ],
    },
    {
      ask: '{Short} flicked a lighter open and shut. "Somebody swings at you tonight. What do you do?"',
      answers: [
        { say: '"Swing back. Harder."', fx: 'love', react: 'The lighter snapped shut. {Short} looked at you like {they} had just found a twenty in an old jacket. "Good answer."' },
        { say: '"Run, then come back with you."', fx: 'ok', react: '"Smart. Cowardly, but smart." {Short} shrugged. "I\'ve ridden with worse."' },
        { say: '"I\'d hope someone big and strong would protect me."', fx: 'hurt', react: '{Short} stared at you, then laughed, ugly. "Then you came to the wrong party, sweetheart. Nobody here protects anybody."' },
      ],
    },
  ],

  clown: [
    {
      ask: '{Short} produced a playing card from behind your ear. "Quick! What\'s the funniest way to die?"',
      answers: [
        { say: '"Laughing at your own funeral."', fx: 'love', react: '{Short} clapped {their} hands over {their} mouth, delighted. "Oh, that\'s mine now. I\'m stealing it. You can visit it in the act."' },
        { say: '"Tripping over a rake?"', fx: 'ok', react: '"Classic. Overdone. Sturdy." {Short} patted your hand. "We\'ll workshop you."' },
        { say: '"Death isn\'t funny. A man was murdered tonight."', fx: 'hurt', react: 'The paint on {short}\'s face didn\'t move. Everything under it did. "Oh," {they} said. "You\'re one of those."' },
      ],
    },
    {
      ask: '"Everyone thinks it was me," {short} said, swinging {their} feet. "Do you?"',
      answers: [
        { say: '"I think you\'d have done it funnier."', fx: 'love', react: 'A peal of laughter, bright as a calliope. "Finally! Someone who understands craft."' },
        { say: '"I haven\'t decided yet."', fx: 'ok', react: '"Ooh. Suspense." {Short} wiggled {their} fingers. "Keep me posted."' },
        { say: 'You grab {their} collar. "Did you? Tell me. Now."', fx: 'hurt', react: '{Short} went very small and very still in your hands, like an animal in a trap. Then {they} smiled, and it was not a nice smile. "Let go," {they} whispered. "Let go, let go."' },
      ],
    },
    {
      ask: '{Short} held out a closed fist. "Pick a hand. One has a sweet. One has a secret. One has a spider."',
      answers: [
        { say: '"There are only two hands."', fx: 'love', react: '{Short} beamed and opened both. They were empty. "Clever thing. The spider\'s in your pocket."' },
        { say: '"Left."', fx: 'ok', react: 'A peppermint, slightly fluffy. "Lucky," {short} said. "Boring, but lucky."' },
        { say: '"I don\'t have time for games. Just answer my questions."', fx: 'hurt', react: '{Short}\'s hand dropped. "Everyone always has time for the game," {they} said quietly. "They just don\'t like how it ends."' },
      ],
    },
  ],

  vampire: [
    {
      ask: '{Short} trailed a gloved finger down your sleeve. "Tell me, would you take eternity, if I offered it?"',
      answers: [
        { say: '"Only if you promise it\'s never boring."', fx: 'love', react: '{Short} laughed, low and pleased. "Oh, I can promise that. I\'ve had a very long time to practise."' },
        { say: '"I\'d have to think about it."', fx: 'ok', react: '"Sensible. Dreary, but sensible." {Short} withdrew {their} hand. "Do think quickly. Dawn waits for no one."' },
        { say: '"Only if I get to drink the help. Do they come with salt?"', fx: 'hurt', react: '{Short}\'s lip curled. "How very... peasant," {they} said. "We are not wolves at a trough."' },
      ],
    },
    {
      ask: '"Everyone here sees a pretty face," {short} said. "What do you see?"',
      answers: [
        { say: '"Teeth. Very beautiful teeth."', fx: 'love', react: 'A slow, delighted smile, showing every one of them. "At last. Someone with eyes."' },
        { say: '"Someone who\'s tired of being looked at."', fx: 'ok', react: '{Short} went quiet, then looked away. "Perceptive. I\'m not sure I like it."' },
        { say: '"A corpse in good lipstick."', fx: 'hurt', react: 'The temperature around {short} dropped. "Crude," {they} murmured. "Crude is so much worse than rude."' },
      ],
    },
    {
      ask: '{Short} held out {their} hand, palm up, an invitation. "Dance with me. Or don\'t, if you\'re frightened."',
      answers: [
        { say: 'You take it, and you lead.', fx: 'love', react: '{Short} let you, which seemed to surprise {them} more than you. "Well," {they} breathed. "Look who\'s been practising."' },
        { say: '"I don\'t really dance."', fx: 'ok', react: '"Pity." {Short} folded {their} hands away. "Everyone dances eventually. Usually at their own funeral."' },
        { say: '"I\'d rather dance on the Count\'s grave. Literally. Want to help dig?"', fx: 'hurt', react: '{Short}\'s face went flat as a painted portrait. "Graverobbing jokes," {they} said. "In this house. How quaint."' },
      ],
    },
  ],

  fae: [
    {
      ask: '{Short} circled you once, slowly. "Every guest owes the house a gift. What will you give me?"',
      answers: [
        { say: '"A secret about the Count. A nasty one."', fx: 'love', react: '{Short}\'s eyes went bright as dew. "Oh, yes. Whisper it. I\'ll keep it in a jar."' },
        { say: '"A dance?"', fx: 'ok', react: '"A dance is a loan, not a gift." {Short} smiled. "But I\'ll write it in my book."' },
        { say: '"My heart, of course. You\'re just so lovely."', fx: 'hurt', react: '{Short}\'s smile cracked like frost on a pond. "Your heart," {they} repeated. "Do you know what my court does with hearts? Never offer one so cheaply."' },
      ],
    },
    {
      ask: '"I cannot lie," {short} said. "Can you? Tell me a lie, right now. A good one."',
      answers: [
        { say: '"I came here to save the Count."', fx: 'love', react: '{Short} laughed like breaking glass. "Delicious. Do it again on Thursday."' },
        { say: '"I\'m not wearing a mask."', fx: 'ok', react: '"Weak, but technically a lie." {Short} tapped your mask. "Adequate."' },
        { say: '"I would never lie to you. You can trust me."', fx: 'hurt', react: 'The roses in the vase beside {short} curled brown at the edges. "You just did," {they} said, very softly. "And so badly."' },
      ],
    },
    {
      ask: '{Short} offered you a single red berry on {their} palm. "Eat it, and you\'ll never be hungry again. Or so they say."',
      answers: [
        { say: '"Nice try. You first."', fx: 'love', react: 'A peal of wild, delighted laughter. "Oh, you\'ve read the old stories. I could keep you."' },
        { say: '"Maybe later."', fx: 'ok', react: '"Later is a long time where I come from." The berry vanished. "I\'ll save it for you."' },
        { say: '"That\'s so sweet of you to share. Thank you, really."', fx: 'hurt', react: '{Short}\'s lip curled. "You thank a fae," {they} said, "as if we were friends. Now you owe me. And I collect."' },
      ],
    },
  ],

  wolf: [
    {
      ask: '{Short} scuffed a boot on the floor. "Do you like dogs? The hounds, I mean. They like you. I can tell."',
      answers: [
        { say: '"I love them. Will you introduce me?"', fx: 'love', react: '{Short}\'s whole face lit up. "Yeah. Yeah, tomorrow. The old one\'s named Biscuit. Don\'t tell anyone I named her."' },
        { say: '"I\'m more of a cat person."', fx: 'ok', react: '"Oh." {Short} considered this, seriously. "That\'s okay. Cats are just dogs that don\'t trust you yet."' },
        { say: '"Only if they\'re well trained. And muzzled."', fx: 'hurt', react: '{Short} flinched as if you had raised a hand. "Muzzled," {they} said. "Right. That\'s what he said, too."' },
      ],
    },
    {
      ask: '"Is it bad," {short} asked, very quietly, "if you can\'t remember part of a night?"',
      answers: [
        { say: '"No. It just means you need someone to remember it with you."', fx: 'love', react: '{Short}\'s shoulders dropped an inch. "You\'d do that?" {they} asked, and {their} voice cracked. "Okay. Okay."' },
        { say: '"Depends what happened in it."', fx: 'ok', react: '"Yeah," {short} said, looking at {their} hands. "That\'s what scares me."' },
        { say: '"It\'s bad if there\'s blood under your nails. Is there?"', fx: 'hurt', react: '{Short} shoved {their} hands in {their} pockets and backed away, breathing hard. Something gold flickered in {their} eyes. "Don\'t," {they} said. "Don\'t joke about that. Please."' },
      ],
    },
    {
      ask: '{Short} held out a crushed flower from the garden. "I picked this. Before. Is it stupid?"',
      answers: [
        { say: 'You tuck it behind your ear.', fx: 'love', react: '{Short} made a small, helpless sound, and smiled so wide {they} had to look at the floor. "Oh. It suits you."' },
        { say: '"It\'s a bit squashed, but it\'s nice."', fx: 'ok', react: '"Yeah. My hands are big." {Short} shrugged, shy. "Sorry."' },
        { say: '"Did you pick it before or after the Count died? Asking for the coroner."', fx: 'hurt', react: 'The flower fell from {short}\'s hand. {Their} jaw worked, and for a moment you heard a growl under {their} breath, low and not quite human.' },
      ],
    },
  ],
};
