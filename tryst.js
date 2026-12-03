/* Kiss Me, Killer: trysts.
   At five hearts (and no temper) you can slip away with a suspect to one of the manor's
   intimacy spaces. These are not the murder rooms, and they are not on the map.
   Every scene is passionate, asks and gets a yes, and fades to black. Nothing explicit.
   Each suspect has a favourite space: choose it and you get their full scene; anywhere else
   you get the space's own scene and their reaction to it.
   Afterwards they whisper about the murder. The killer's afterglow is subtly wrong.
   Keys work like data.js: suspect gender f / m / nb, or a pairing like 'f>f' (suspect>player).
   Tokens: {short} {name} {they} {They} {them} {their} {is} {s} {es}. */
window.KMK = window.KMK || {};

KMK.TRYST_COST = 2;

KMK.SPACES = [
  { id: 'closet', name: 'The Hall Closet', icon: '🧥',
    desc: 'Furs, forgotten cloaks, and a door that sticks.',
    scene: 'You tumble into the hall closet together, laughing under your breath, and the door sticks shut behind you. It is pitch dark and smells of old furs and cedar. {Short} finds your face by touch. "Is this a yes?" {they} whisper{s}, and you answer by pulling {them} closer. Coats fall from their hangers. Neither of you notices.' },
  { id: 'bedroom', name: 'The Upstairs Bedroom', icon: '🛏️',
    desc: 'A canopy bed, a dying fire, a key in the lock.',
    scene: 'The upstairs bedroom is all velvet and firelight, the canopy drawn halfway like a curtain on a stage. {Short} turns the key in the lock, then turns back to you and waits. When you nod, {they} cross{es} the room in three steps. The fire sinks to embers. The masquerade below goes on without you.' },
  { id: 'balcony', name: 'The Moonlit Balcony', icon: '🌕',
    desc: 'High above the gardens, under the blood moon.',
    scene: 'Out on the balcony the blood moon hangs so close you could touch it, and the music from the ballroom drifts up thin and sweet. {Short} leans on the stone rail beside you, then not beside you at all. "Tell me to stop," {they} murmur{s}. You don\'t. Somewhere below, a waltz ends and another begins.' },
  { id: 'cellar', name: 'The Wine Cellar', icon: '🍷',
    desc: 'Cool stone, dusty bottles, one candle.',
    scene: 'The wine cellar is cool and close, one candle throwing your shadows huge across the racks. {Short} pulls a bottle at random, laughs at the year, and sets it down unopened. "I didn\'t come down here for wine," {they} admit{s}. "Did you?" You didn\'t. A bottle rolls, unbroken, somewhere in the dark.' },
  { id: 'glasshouse', name: 'The Glasshouse', icon: '🪴',
    desc: 'Night-blooming flowers under fogged glass.',
    scene: 'The glasshouse is warm and green and dripping, the panes fogged so thick the moon is only a red smudge above you. Night-blooming jasmine opens as you pass. {Short} backs you gently against a potting bench, then stops, close enough to share a breath. "Yes?" "Yes." The glass fogs over completely.' },
  { id: 'carriage', name: 'The Carriage House', icon: '🐎',
    desc: 'Straw, leather, and an old black coach.',
    scene: 'The carriage house smells of hay and leather and rain. The old black coach stands with its door open, cushions faded to the colour of dried roses. {Short} offers you a hand up like it\'s a royal procession, then climbs in after you and pulls the door shut. "Nobody\'s used this in years," {they} say{s}. You both make sure that changes.' },
];

KMK.TRYST = {
  angel: {
    fav: 'balcony',
    invite: {
      f: 'Seraphine\'s wings shift, restless. "Not in here. I want the sky above us. The balcony." She holds out a hand like a decree. "Come."',
      m: 'Azrael glances upward, almost shy. "There\'s a balcony on the east wing. I haven\'t been that close to the sky in a long time." His voice drops. "I\'d like to go with you."',
      nb: 'Ash tilts their head toward the stairs. "The balcony. I want to see what the moon looks like with you under it." A small, curious smile. "Will you show me?"',
    },
    scene: {
      f: 'On the balcony Seraphine unfolds her wings to their full, terrible width, and the blood moon goes dark behind them. Inside that feathered night there is only her: silver hair falling around you both, her hand at your jaw, steady as a verdict. "I have never once asked permission for anything," she says. "I am asking now." You give it. She kisses you like a fallen star finally landing. The wings close. The moon does not get to watch.',
      m: 'Azrael stands at the balcony rail with the wind in his black feathers and doesn\'t look at you, not at first. "The last time I wanted someone this much," he says, "I fell." Then he does look, and his eyes are wet and certain. "Ask me to stay." You do. He kisses you as if it were the first rule of a brand new heaven, and his wings fold around you both, warm as a held breath, and the night closes in soft.',
      nb: 'Ash stands at the balcony rail and lets the blood moon light them up from the inside, faintly, like a lantern. "Everything burns when I touch it," they say. "Almost everything." Their fingers find yours and nothing burns at all. "Yes?" they ask. "Yes," you say, and the light behind their eyes goes gold and then goes soft, and the rest of the masquerade falls very far away.',
    },
    elsewhere: '{Short} looks around the {space} and laughs, startled. "This is not the sky." Then {they} look{s} at you. "It will do."',
    after: {
      f: 'Later, wrapped in black feathers, Seraphine traces a slow circle on your shoulder. "You asked who I saw tonight," she murmurs. "I keep no secrets from those I choose."',
      m: 'Afterwards Azrael lies with his head in your lap, wings spread across the stone like spilled ink. "I owe you the truth," he says quietly. "Here is all I know."',
      nb: 'After, Ash glows faintly in the dark, like the last coal in a grate. "You were honest with me," they say. "So here is something honest back."',
    },
    afterKiller: {
      f: 'When you wake, Seraphine is standing at the rail, already dressed, wings folded tight. "You talk in your sleep," she says, not turning. "Who were you hoping to accuse?" Before you can answer, she offers something, smoothly, as if she had rehearsed it.',
      m: 'Afterwards Azrael won\'t meet your eyes. He keeps glancing at the door. "You won\'t tell anyone I was with you?" he asks, too quickly. "Not tonight. Promise me." Then, as if to pay for the promise, he offers you a secret.',
      nb: 'After, Ash watches you dress with an expression you can\'t read. "You\'re still looking for who did it," they say. It isn\'t a question. Then, lightly, too lightly, they hand you a piece of the puzzle.',
    },
  },

  rebel: {
    fav: 'carriage',
    invite: {
      f: 'Rox jerks her chin at the side door. "Carriage house. Bike\'s parked out there, and nobody fancy goes near the straw." A crooked grin. "You coming, or am I riding alone tonight?"',
      'f>f': 'Rox leans in close enough that you smell leather and smoke. "Carriage house. My bike\'s out there." Her grin goes slow. "C\'mon, pretty. I\'ll show you what a real girl\'s night looks like."',
      m: 'Ryker rubs the back of his neck, suddenly very interested in the floor. "There\'s a carriage house out back. Quiet. My bike\'s there." He looks up, shy as a schoolboy in a bear\'s body. "If you wanted. No pressure, darlin\'."',
      nb: 'Rook spins a key ring around one finger. "Carriage house. Bike, straw, zero chandeliers." They wink. "Romance, outlaw edition. Interested?"',
    },
    scene: {
      f: 'The carriage house smells of gasoline and hay, and Rox\'s bike gleams in the dark like a promise. She backs you up against the old black coach, one hand braced on the door, and stops. Rox always stops. "Say it," she growls. You say yes, and she grins like she\'s won a bar fight. She kisses you rough and laughing, her jacket hits the straw, and somewhere out in the night every engine in the Dogs seems to rev in celebration.',
      m: 'Ryker leads you into the carriage house and lights a single lantern with careful, enormous hands. He\'s nervous. It\'s the most endearing thing you\'ve ever seen. "Been a long time since anybody wanted me gentle," he rumbles. "Tell me if I\'m too much." You tell him he isn\'t. He lifts you onto the bike\'s seat like you\'re something precious, kisses you slow as a Sunday, and the lantern burns down while the rain starts on the roof.',
      nb: 'Rook kicks the carriage house door shut, tosses their jacket over the bike and turns, eyes bright and suddenly serious. "Okay. No jokes for a minute." They touch your cheek with the back of a scarred knuckle. "You sure?" You\'re sure. They kiss you like a dare they\'ve been waiting their whole life to take, and the straw is scratchy and the coach creaks and none of it matters at all.',
    },
    elsewhere: '{Short} snorts at the {space}. "Fancy. Not my style." Then {they} pull{s} you in by your collar. "Guess I can be flexible."',
    after: {
      f: 'Afterwards Rox lights a cigarette she doesn\'t smoke, just to have something to do with her hands. "Since you didn\'t run," she says, "I\'ll level with you."',
      m: 'Later Ryker holds you against his chest, rumbling like an idling engine. "You deserve to know what I saw," he says into your hair.',
      nb: 'After, Rook lies in the straw with their arms behind their head. "All right, detective. Pillow talk, outlaw edition," they say. "Here\'s a freebie."',
    },
    afterKiller: {
      f: 'When you come to, Rox is already on her bike, engine idling, one boot on the ground. "Gonna need a head start on the sunrise," she says, and doesn\'t explain. "Here, something for your notebook." She says it like she\'s practised it.',
      m: 'Afterwards Ryker sits at the edge of the straw with his back to you, very still. "If someone asks," he says, "I was out here all night. With you." He turns, too fast. "And here\'s what I heard."',
      nb: 'After, Rook flips their knife open and closed, open and closed. "So. What\'ve you got so far?" they ask, casual. Too casual. "Here, I\'ll trade you."',
    },
  },

  clown: {
    fav: 'closet',
    invite: {
      f: 'Juniper grabs your hand and giggles. "Hall closet. Dark, tiny, full of coats. Best hiding spot in the whole manor." She wiggles her eyebrows. "Wanna play hide-and-seek? You can find me."',
      m: 'Jasper produces a key from behind your ear. "The hall closet. Every great magician needs a cabinet." He bows. "Care to be my lovely assistant? I promise you\'ll reappear."',
      nb: 'Jinx tugs your sleeve, almost shy. "There\'s a closet in the hall. It\'s dark and quiet and nobody\'s looking." A small smile. "I\'d like to not be looked at. With you."',
    },
    scene: {
      f: 'The closet door sticks and Juniper shoulders it shut, both of you shaking with laughter in the pitch black among a hundred musty cloaks. "Shhh," she says, which only makes it worse. Then, very quietly, the laughter stops. Her painted hands find your face. "Hey. This okay?" It is so okay. She kisses you, smudgy and violet and sweet, and a fur stole falls on both your heads, and you laugh into each other\'s mouths, and the dark swallows the rest.',
      m: 'Jasper ushers you into the closet with a flourish, steps in after you and pulls the door to. "And now, for my greatest trick," he whispers in the dark, "I make us disappear." His voice drops, the showman gone. "Unless you\'d rather I didn\'t." You\'d rather he did. He kisses you like the curtain\'s finally down and no one is watching, his clever hands careful, a paper rose crushed forgotten between you, and the darkness takes its bow.',
      nb: 'In the closet\'s velvet dark, Jinx lets out a long breath, like they\'ve been holding it since childhood. "Nobody can see my face in here," they whisper. "Not the paint. Just me." You touch their cheek and greasepaint comes off on your thumb. "Can I?" they ask. You pull them close for an answer. The kiss is soft, then not soft, and the coats sway on their hangers, and the world shrinks to the size of a held breath.',
    },
    elsewhere: '{Short} looks around the {space} and pouts theatrically. "No coats to hide behind?" Then {their} grin sharpens. "Fine. I\'ll improvise."',
    after: {
      f: 'Afterwards Juniper lies with her head on your stomach, peeling the last of her paint off with a fingernail. "Okay, real talk," she says. "No bits. Here\'s what I saw."',
      m: 'Later, Jasper shuffles his deck one-handed in the dark, a nervous habit. "You were honest with me," he says. "No tricks. Here\'s the truth."',
      nb: 'After, Jinx curls against your shoulder, smiling a small, real smile. "I\'ll tell you a secret," they say. "A true one."',
    },
    afterKiller: {
      f: 'When the door opens, Juniper is already out in the hall with fresh paint on, every smile in place. "Didn\'t happen, babe," she sings, then leans back in. "But here, a little something for the detective." She winks. It doesn\'t reach her eyes.',
      m: 'Afterwards Jasper is very quiet. He fans his cards, and the Death card is on top. He slides it back into the deck without comment. "You want a clue?" he asks pleasantly. "Pick a card. Any card."',
      nb: 'After, Jinx sits very still in the dark. "You\'re going to accuse someone at dawn," they say. "Aren\'t you." Then, too gently: "Here. This might help."',
    },
  },

  vampire: {
    fav: 'bedroom',
    invite: {
      f: 'Lucienne snaps her fan shut. "There is a bedroom upstairs with a canopy older than your entire bloodline, darling." She offers her arm. "Shall we be scandalous properly?"',
      m: 'Lucien glances toward the stairs and back, nineteen and nervous and four centuries old. "There\'s a room upstairs. A proper bed, drapes, a lock." He swallows. "I\'ve wanted to ask you all night."',
      nb: 'Lux hooks a finger in your collar, glitter catching the light. "Upstairs bedroom. Canopy, velvet, absolutely tragic amounts of lace." They grin, fangs and all. "Coming?"',
    },
    scene: {
      f: 'Lucienne locks the bedroom door and lets the key fall into her bodice. "Now," she says, "we are not to be disturbed." She draws you down onto velvet older than nations, then pauses with her cool mouth an inch from yours. "You may say no. Nobody ever has. I should like to be the first who asks." You say yes. She laughs, low and astonished, and kisses you like the last scarlet drop in the glass, and the canopy falls closed around you both.',
      'f>f': 'Lucienne locks the door, turns, and looks at you with three hundred years of hunger, carefully leashed. "Every century they told me what women were for," she says, unpinning her hair. "Every century, I was thinking of a girl." She stops an inch from you. "Yes?" "Yes." She kisses you like the last scarlet drop in the glass, slow and greedy, and the canopy falls closed around you both.',
      m: 'Lucien shuts the drapes and the room becomes candlelight and red velvet. He sits on the edge of the bed and looks up at you, a choirboy\'s face with four hundred years behind the eyes. "I won\'t bite," he says. "Unless you ask nicely. I will ask first, though. Every time." He does ask. You say yes. He kisses you with all the reckless joy of a boy who has waited four centuries, and the candles gutter, one by one, into the dark.',
      'm>m': 'Lucien kicks the door shut, laughing, and pulls you down onto the bed so fast the canopy shudders. "Four hundred years," he says against your mouth, "and every man I wanted, I had to pretend I didn\'t." He pulls back, suddenly serious. "I\'m done pretending. Yes?" "Yes." He kisses you like 1625 never ended, and the candles gutter, one by one, into the dark.',
      nb: 'Lux throws themself backward onto the bed, scattering glitter across the velvet. "Come here, gorgeous." Then softer, propped on their elbows: "Actually, wait. Tell me you want this. Out loud. I like hearing it." You tell them. They pull you down by the collar and kiss you, fangs grazing but never breaking skin, and the canopy sways, and the last candle goes out with a sigh.',
    },
    elsewhere: '{Short} sniffs at the {space}. "Darling, I have slept in coffins with better ambience." A slow, fanged smile. "Very well. I adapt."',
    after: {
      f: 'Afterwards Lucienne fans herself idly, utterly content. "Pillow talk is a lost art," she sighs. "Allow me to revive it."',
      m: 'Later, Lucien reads you a sonnet that is truly, spectacularly terrible, then sets it aside. "I also have something useful to tell you," he admits.',
      nb: 'After, Lux traces glitter shapes on your skin. "Okay, I owe you one," they say. "Two hundred years of gossip and here\'s the juiciest bit."',
    },
    afterKiller: {
      f: 'You wake to find Lucienne by the window, watching the sky lighten, a faint flush of fresh colour in her cheeks that wasn\'t there before. "Someone was on the stairs," she says. "I sent them away." Then, smoothly: "Here, darling. Something for your little investigation."',
      m: 'Afterwards Lucien sits at the writing desk, scribbling, then crumples it and throws it in the fire before you can see. "Nothing," he says, too quickly. "Just a poem." He turns, bright and boyish. "Here, I heard something you\'ll want."',
      nb: 'After, Lux is unusually quiet, staring at the canopy. "You ever done something you couldn\'t take back?" they ask. Before you answer, they laugh it off. "Ignore me. Here. A clue, on the house."',
    },
  },

  fae: {
    fav: 'glasshouse',
    invite: {
      f: 'Elowen\'s moths drift toward the far doors. "The glasshouse," she says. "Things bloom there that bloom nowhere else." Her smile is slow. "Come and see, sweet thing. No bargains tonight. I promise."',
      m: 'Caelan inclines his perfect head toward the garden doors. "The glasshouse is the only room in this manor fit for a prince." A beat. "And for whoever the prince chooses."',
      nb: 'Wren looks at you with eyes older than the house. "There is a glasshouse," they say, "where the night flowers open. I would like you to see them open." The faintest smile. "Freely given. No debt."',
    },
    scene: {
      f: 'In the glasshouse the night-blooming flowers turn to watch you both. Elowen walks you backward through the jasmine, petals catching in your hair, until the fogged glass is cold at your back. "In my court we never ask," she says. "I am asking. Do you want this?" You do. She kisses you, sweet and wild and tasting of honey and frost, and every flower in the glasshouse opens at once, and the glass fogs over until there is nothing in the world but green.',
      m: 'Caelan stops beneath a vine heavy with moonflowers and, for the first time all night, looks uncertain. "My mother would call this beneath me," he says. "I find I don\'t care." He touches your face as if it might shatter. "Tell me plainly. Yes or no." You tell him yes. He kisses you like a prince surrendering a kingdom, and the moonflowers bloom around you, and the glass weeps silver with the heat of it.',
      nb: 'Wren leads you to the heart of the glasshouse, where the moss is soft as velvet and the flowers glow faintly blue. "In my world, a kiss is a contract," they murmur. "Here, I want it to be only a kiss." They wait. "Will you give it freely?" You do. The flowers open, one after another, like slow applause, and Wren pulls you down into the moss, and the night outside the glass disappears entirely.',
    },
    elsewhere: '{Short} wrinkles {their} nose at the {space}. "Not one living thing in here." Then {their} eyes glint. "Except us. That will do."',
    after: {
      f: 'Afterwards Elowen weaves a crown from jasmine and sets it on your head. "A gift," she says. "No price. And a truth, freely given, which is rarer."',
      m: 'Later Caelan lies in the petals, his circlet discarded. "Royal courtesy demands I give you something," he says. "Here is a secret."',
      nb: 'After, Wren hums an old song in a language you almost understand. "I find I owe you," they say, amused. "How strange. Let me pay."',
    },
    afterKiller: {
      f: 'When you open your eyes, every flower in the glasshouse has closed again, and Elowen is watching you with an unreadable smile. "You will want a truth, I suppose," she says. "Here is one." Fae cannot lie. But they can choose their words very, very carefully.',
      m: 'Afterwards Caelan dresses swiftly, his back to you. "The dawn is a poor time for princes to be found in glasshouses," he says. "I have a reputation." He turns, gracious. "Accept a gift for your silence."',
      nb: 'After, Wren is already standing, brushing moss from their sleeves. "You will ask me something," they say. "Before you do, let me offer something instead." Their smile is very gentle. Their eyes are not.',
    },
  },

  wolf: {
    fav: 'cellar',
    invite: {
      f: 'Sloane glances at the window and the blood moon, jaw tight. "Wine cellar. Stone walls. No windows." She meets your eyes, gold flickering. "I want you somewhere the moon can\'t get between us."',
      m: 'Silas hunches, big and gentle and miserable under the moonlight. "The cellar," he says. "It\'s cool down there, and dark. I\'m... calmer away from the moon." He swallows. "I\'d like to be calm with you."',
      nb: 'Sage tugs your hand toward the cellar stairs, almost pleading. "Underground. Please. The moon\'s so loud up here." A shy smile. "I want to be able to hear you instead."',
    },
    scene: {
      f: 'In the cellar Sloane sets the candle on a wine rack and leans back against the stone, chest heaving, eyes gone gold. "I\'m holding it back," she says. "Barely. You make it hard." She reaches for you, then stops, fist clenched. "Tell me you want this. I need to hear it." You tell her. She pulls you in hard, kisses you like a promise she\'s been afraid to make, the cool stone and the heat of her, and the candle shakes, and the dark comes down.',
      m: 'Silas has to duck under the cellar arch, and once inside he just stands there, huge in the candlelight, hands open at his sides. "I\'m twice your size and scared to death of you," he admits. "Tell me what you want." You tell him. He lifts you onto a barrel like you\'re made of glass and kisses you so gently it aches, then not gently at all, and somewhere far above the moon howls on alone.',
      nb: 'In the cellar\'s cool dark, Sage finally breathes. "Better," they whisper. "So much better." Their eyes catch the candlelight like an animal\'s, wide and wanting. "Is this okay? Is this... can I?" You pull them close. They kiss you clumsy and hungry and sweet, their fingers tangled in your hair, and the candle burns down to nothing, and neither of you reaches for another.',
    },
    elsewhere: '{Short} glances at the windows of the {space} and shivers. "Too much moon." Then {they} reach{es} for you anyway. "Hold on to me. I\'ll be fine if you hold on."',
    after: {
      f: 'Afterwards Sloane lies with her head on your chest, finally still, gold fading from her eyes. "I owe you the truth," she says. "Here\'s what I know."',
      m: 'Later Silas wraps you both in his enormous coat and talks quietly into your hair. "I smelled something tonight," he says. "I should\'ve told you sooner."',
      nb: 'After, Sage curls up against you, calmer than you\'ve seen them all night. "I noticed something," they whisper. "I didn\'t know who to trust. I trust you."',
    },
    afterKiller: {
      f: 'When you wake, Sloane is scrubbing at her hands with a wine-soaked cloth, back to you. "Spilled something," she says, too fast. She doesn\'t turn around. "Here, you\'ll want this for your notes."',
      m: 'Afterwards Silas sits with his head in his hands. "If I hurt someone tonight," he says, muffled, "would you still..." He stops. Lifts his head. Smiles too wide. "Never mind. Here, I heard something."',
      nb: 'After, Sage keeps glancing at the stairs, sniffing the air. "Someone\'s been down here," they whisper. "Before us." Then, quickly: "Doesn\'t matter. Here. Here\'s something for you."',
    },
  },
};
