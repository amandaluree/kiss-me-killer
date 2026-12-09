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
    desc: 'Furs, forgotten cloaks, and a door that tended to stick.',
    scene: 'You tumbled into the hall closet together, laughing under your breath, and the door stuck shut behind you. It was pitch dark and smelled of old furs and cedar. {Short} found your face by touch. "Is this a yes?" {they} whispered. Your only answer was a smirk as you pulled {them} closer. Coats fell from their hangers, but neither of you noticed.' },
  { id: 'bedroom', name: 'The Upstairs Bedroom', icon: '🛏️',
    desc: 'A canopy bed, a dying fire, a key still in the lock.',
    scene: 'The upstairs bedroom was all velvet and firelight, the canopy drawn halfway like a curtain on a stage. {Short} turned the key in the lock, then turned back to you and waited. You nodded, taking a half step forward. That was all the invitation needed, and {they} crossed the room in three steps. The fire sank to embers, and the masquerade below went on without you.' },
  { id: 'balcony', name: 'The Moonlit Balcony', icon: '🌕',
    desc: 'High above the gardens, under the blood moon.',
    scene: 'Out on the balcony the blood moon hung so close you could have touched it, and the music from the ballroom drifted up thin and sweet. {Short} leaned on the stone rail beside you, slowly inching closer… closer. "Tell me to stop," {they} murmured. You held {their} gaze and shook your head. Somewhere below, a waltz ended and another began.' },
  { id: 'cellar', name: 'The Wine Cellar', icon: '🍷',
    desc: 'Cool stone, dusty bottles, one candle.',
    scene: 'The wine cellar was cool and close, one candle throwing your shadows huge across the racks. {Short} pulled a bottle at random, laughed at the year, and set it down unopened. "I didn\'t come down here for wine," {they} admitted, lifting a brow and holding your gaze. "Did you?" You smirked and shook your head. A bottle rolled, unbroken, somewhere in the dark.' },
  { id: 'glasshouse', name: 'The Glasshouse', icon: '🪴',
    desc: 'Night-blooming flowers under fogged glass.',
    scene: 'The glasshouse was warm and green and dripping, the panes fogged so thick the moon was only a red smudge above you. Night-blooming jasmine opened as you passed. {Short} backed you gently against a potting bench, then stopped, close enough to share a breath. "Yes?" {they} murmured. "Yes," you replied breathlessly. The glass fogged over completely.' },
  { id: 'carriage', name: 'The Carriage House', icon: '🐎',
    desc: 'Straw, leather, and an old black coach.',
    scene: 'The carriage house smelled of hay and leather and rain. The old black coach stood with its door open, cushions faded to the colour of dried roses. {Short} offered you a hand up like it was a royal procession, then climbed in after you and pulled the door shut. "Nobody\'s used this in years," {they} said. You both made sure that changed.' },
];

KMK.TRYST = {
  angel: {
    fav: 'balcony',
    invite: {
      f: 'Seraphine\'s wings shifted, restless. "Not in here. I want the sky above us." She held out a hand. "Come with me to the balcony."',
      m: 'Azrael glanced upward, almost shy. "There\'s a balcony on the east wing." His voice dropped as he turned and held out his hand. "I\'d like to go with you."',
      nb: 'Ash tilted their head toward the stairs. "The balcony. I want to see what the moon looks like with you under it." They gave you a small, curious smile and held out their hand. "Will you show me?"',
    },
    scene: {
      f: 'On the balcony Seraphine unfolded her wings to their full, terrible width, and the blood moon went dark behind them. Her silver hair fell around you both as her hand slid steadily up to rest against your jaw. "I don\'t make a habit of asking for permission, but I\'m asking you now," she whispered intently. You gave it eagerly. She released a triumphant breath and leaded forward to capture your mouth with her own as her wings closed around you.',
      m: 'Azrael stood at the balcony rail, gazing up at the stars as the wind ruffled his black feathers. "The last time I wanted someone this much," he said, "I fell." When he turned to look at you, his eyes were bright and certain. "Ask me to stay," he begged. When you did, he pulled you against his chest and kissed you, his breath unsteady against your lips. His wings folded around you both, warm and soft.',
      nb: 'Ash stood at the balcony rail under the blood moon and watched you with hungry eyes. "Everything burns when I touch it," they said. "Everything but you." They reached for your hand, brushing your fingertips with theirs, and lifted a brow as they smirked. "Yes?" they asked. You nodded eagerly, and the light behind their eyes warmed to a soft gold as the rest of the masquerade fell away note by enchanting note.',
    },
    elsewhere: '{Short} looked around the {space} and laughed, startled. "This is not the sky." Then {they} smirked at you. "It will do."',
    after: {
      f: 'Later, propped up on one elbow, Seraphine traced a slow circle on your shoulder. "You asked who I saw tonight," she murmured. "I keep no secrets from those I choose as mine. Here is what I know."',
      m: 'Later, Azrael lay with his head in your lap, fingers twining and lacing idly with yours as he gazed up at the sky overhead. "I owe you the truth," he said quietly. "Here is all I know."',
      nb: 'After, Ash stroked their fingers lazily through your hair. "You were honest with me," they said. "Allow me to return the favor. Here is what I know."',
    },
    afterKiller: {
      f: 'When you woke, Seraphine was already dressed and leaning against the rail. "You talk in your sleep," she said, not turning. "Who were you hoping to accuse?" Before you could answer, she offered something, smoothly, as if she had rehearsed it.',
      m: 'Afterwards Azrael wouldn\'t meet your eyes. He kept glancing at the door. "You won\'t tell anyone I was with you?" he asked, too quickly. "Not tonight. Promise me." Then, as if to pay for the promise, he offered you a secret.',
      nb: 'After, Ash watched you dress with an expression you couldn\'t read. "You\'re still looking for who did it," they said. It wasn\'t a question. Then, lightly, too lightly, they handed you a piece of the puzzle.',
    },
  },

  rebel: {
    fav: 'carriage',
    invite: {
      f: 'Rox jerked her chin at the side door. "Carriage house. Bike\'s parked out there, and nobody fancy goes near the straw." A crooked grin. "You coming, or am I riding alone tonight?"',
      'f>f': 'Rox leaned in close enough that you smelled leather and smoke. "Carriage house. My bike\'s out there." Her grin went slow. "C\'mon, beautiful. I\'ll show you what a real girl\'s night looks like."',
      m: 'Ryker rubbed the back of his neck, suddenly very interested in the floor. "There\'s a carriage house out back. Quiet. My bike\'s there." He looked up, shy as a schoolboy in a bear\'s body. "If you wanted. No pressure, darlin\'."',
      nb: 'Rook spun a key ring around one finger. "Carriage house. Bike, straw, zero chandeliers." They winked. "Romance, outlaw edition. Interested?"',
    },
    scene: {
      f: 'The carriage house smelled of gasoline and hay, and Rox\'s bike gleamed in the dark like a promise. She backed you up against the old black coach, one hand braced on the door, and stopped. Rox always stopped. "Say it," she growled. You said yes, and she grinned like she\'d won a bar fight. She kissed you rough and laughing, her jacket hit the straw, and somewhere out in the night every engine in the Dogs seemed to rev in celebration.',
      m: 'Ryker led you into the carriage house and lit a single lantern with careful, enormous hands. He was nervous. It was the most endearing thing you\'d ever seen. "Been a long time since anybody wanted me gentle," he rumbled. "Tell me if I\'m too much." You told him he wasn\'t. He lifted you onto the bike\'s seat like you were something precious, kissed you slow as a Sunday, and the lantern burned down while the rain started on the roof.',
      nb: 'Rook kicked the carriage house door shut, tossed their jacket over the bike, and turned, eyes bright and suddenly serious. "Okay. No jokes for a minute." They touched your cheek with the back of a scarred knuckle. "You sure?" You were sure. They kissed you like a dare they\'d been waiting their whole life to take, and the straw was scratchy and the coach creaked and none of it mattered at all.',
    },
    elsewhere: '{Short} snorted at the {space}. "Fancy. Not my style." Then {they} pulled you in by your collar. "Guess I can be flexible."',
    after: {
      f: 'Afterwards Rox lit a cigarette she didn\'t smoke, just to have something to do with her hands. "Since you didn\'t run," she said, "I\'ll level with you."',
      m: 'Later Ryker held you against his chest, rumbling like an idling engine. "You deserve to know what I saw," he said into your hair.',
      nb: 'After, Rook lay in the straw with their arms behind their head. "All right, detective. Pillow talk, outlaw edition," they said. "Here\'s a freebie."',
    },
    afterKiller: {
      f: 'When you came to, Rox was already on her bike, engine idling, one boot on the ground. "Gonna need a head start on the sunrise," she said, and didn\'t explain. "Here, something for your notebook." She said it like she\'d practised it.',
      m: 'Afterwards Ryker sat at the edge of the straw with his back to you, very still. "If someone asks," he said, "I was out here all night. With you." He turned, too fast. "And here\'s what I heard."',
      nb: 'After, Rook flipped their knife open and closed, open and closed. "So. What\'ve you got so far?" they asked, casual. Too casual. "Here, I\'ll trade you."',
    },
  },

  clown: {
    fav: 'closet',
    invite: {
      f: 'Juniper grabbed your hand and giggled. "Hall closet. Dark, tiny, full of coats. Best hiding spot in the whole manor." She wiggled her eyebrows. "Wanna play hide-and-seek? You can find me."',
      m: 'Jasper produced a key from behind your ear. "The hall closet. Every great magician needs a cabinet." He bowed. "Care to be my lovely assistant? I promise you\'ll reappear."',
      nb: 'Jinx tugged your sleeve, almost shy. "There\'s a closet in the hall. It\'s dark and quiet and nobody\'s looking." A small smile. "I\'d like to not be looked at. With you."',
    },
    scene: {
      f: 'The closet door stuck and Juniper shouldered it shut, both of you shaking with laughter in the pitch black among a hundred musty cloaks. "Shhh," she said, which only made it worse. Then, very quietly, the laughter stopped. Her painted hands found your face. "Hey. This okay?" It was so okay. She kissed you, smudgy and violet and sweet, and a fur stole fell on both your heads, and you laughed into each other\'s mouths, and the dark swallowed the rest.',
      m: 'Jasper ushered you into the closet with a flourish, stepped in after you, and pulled the door to. "And now, for my greatest trick," he whispered in the dark, "I make us disappear." His voice dropped, the showman gone. "Unless you\'d rather I didn\'t." You\'d rather he did. He kissed you like the curtain was finally down and no one was watching, his clever hands careful, a paper rose crushed forgotten between you, and the darkness took its bow.',
      nb: 'In the closet\'s velvet dark, Jinx let out a long breath, like they\'d been holding it since childhood. "Nobody can see my face in here," they whispered. "Not the paint. Just me." You touched their cheek and greasepaint came off on your thumb. "Can I?" they asked. You pulled them close for an answer. The kiss was soft, then not soft, and the coats swayed on their hangers, and the world shrank to the size of a held breath.',
    },
    elsewhere: '{Short} looked around the {space} and pouted theatrically. "No coats to hide behind?" Then {their} grin sharpened. "Fine. I\'ll improvise."',
    after: {
      f: 'Afterwards Juniper lay with her head on your stomach, peeling the last of her paint off with a fingernail. "Okay, real talk," she said. "No bits. Here\'s what I saw."',
      m: 'Later, Jasper shuffled his deck one-handed in the dark, a nervous habit. "You were honest with me," he said. "No tricks. Here\'s the truth."',
      nb: 'After, Jinx curled against your shoulder, smiling a small, real smile. "I\'ll tell you a secret," they said. "A true one."',
    },
    afterKiller: {
      f: 'When the door opened, Juniper was already out in the hall with fresh paint on, every smile in place. "Didn\'t happen, babe," she sang, then leaned back in. "But here, a little something for the detective." She winked. It didn\'t reach her eyes.',
      m: 'Afterwards Jasper was very quiet. He fanned his cards, and the Death card was on top. He slid it back into the deck without comment. "You want a clue?" he asked pleasantly. "Pick a card. Any card."',
      nb: 'After, Jinx sat very still in the dark. "You\'re going to accuse someone at dawn," they said. "Aren\'t you." Then, too gently: "Here. This might help."',
    },
  },

  vampire: {
    fav: 'bedroom',
    invite: {
      f: 'Lucienne snapped her fan shut. "There is a bedroom upstairs with a canopy older than your entire bloodline, darling." She offered her arm. "Shall we be scandalous properly?"',
      m: 'Lucien glanced toward the stairs and back, nineteen and nervous and four centuries old. "There\'s a room upstairs. A proper bed, drapes, a lock." He swallowed. "I\'ve wanted to ask you all night."',
      nb: 'Lux hooked a finger in your collar, glitter catching the light. "Upstairs bedroom. Canopy, velvet, absolutely tragic amounts of lace." They grinned, fangs and all. "Coming?"',
    },
    scene: {
      f: 'Lucienne locked the bedroom door and let the key fall into her bodice. "Now," she said, "we are not to be disturbed." She drew you down onto velvet older than nations, then paused with her cool mouth an inch from yours. "You may say no. Nobody ever has. I should like to be the first who asks." You said yes. She laughed, low and astonished, and kissed you like the last scarlet drop in the glass, and the canopy fell closed around you both.',
      'f>f': 'Lucienne locked the door, turned, and looked at you with three hundred years of hunger, carefully leashed. "Every century they told me what women were for," she said, unpinning her hair. "Every century, I was thinking of a girl." She stopped an inch from you. "Yes?" "Yes." She kissed you like the last scarlet drop in the glass, slow and greedy, and the canopy fell closed around you both.',
      m: 'Lucien shut the drapes and the room became candlelight and red velvet. He sat on the edge of the bed and looked up at you, a choirboy\'s face with four hundred years behind the eyes. "I won\'t bite," he said. "Unless you ask nicely. I will ask first, though. Every time." He did ask. You said yes. He kissed you with all the reckless joy of a boy who had waited four centuries, and the candles guttered, one by one, into the dark.',
      'm>m': 'Lucien kicked the door shut, laughing, and pulled you down onto the bed so fast the canopy shuddered. "Four hundred years," he said against your mouth, "and every man I wanted, I had to pretend I didn\'t." He pulled back, suddenly serious. "I\'m done pretending. Yes?" "Yes." He kissed you like 1625 had never ended, and the candles guttered, one by one, into the dark.',
      nb: 'Lux threw themself backward onto the bed, scattering glitter across the velvet. "Come here, gorgeous." Then softer, propped on their elbows: "Actually, wait. Tell me you want this. Out loud. I like hearing it." You told them. They pulled you down by the collar and kissed you, fangs grazing but never breaking skin, and the canopy swayed, and the last candle went out with a sigh.',
    },
    elsewhere: '{Short} sniffed at the {space}. "Darling, I have slept in coffins with better ambience." A slow, fanged smile. "Very well. I adapt."',
    after: {
      f: 'Afterwards Lucienne fanned herself idly, utterly content. "Pillow talk is a lost art," she sighed. "Allow me to revive it."',
      m: 'Later, Lucien read you a sonnet that was truly, spectacularly terrible, then set it aside. "I also have something useful to tell you," he admitted.',
      nb: 'After, Lux traced glitter shapes on your skin. "Okay, I owe you one," they said. "Two hundred years of gossip and here\'s the juiciest bit."',
    },
    afterKiller: {
      f: 'You woke to find Lucienne by the window, watching the sky lighten, a faint flush of fresh colour in her cheeks that hadn\'t been there before. "Someone was on the stairs," she said. "I sent them away." Then, smoothly: "Here, darling. Something for your little investigation."',
      m: 'Afterwards Lucien sat at the writing desk, scribbling, then crumpled the page and threw it in the fire before you could see. "Nothing," he said, too quickly. "Just a poem." He turned, bright and boyish. "Here, I heard something you\'ll want."',
      nb: 'After, Lux was unusually quiet, staring at the canopy. "You ever done something you couldn\'t take back?" they asked. Before you could answer, they laughed it off. "Ignore me. Here. A clue, on the house."',
    },
  },

  fae: {
    fav: 'glasshouse',
    invite: {
      f: 'Elowen\'s moths drifted toward the far doors. "The glasshouse," she said. "Things bloom there that bloom nowhere else." Her smile was slow. "Come and see, sweet thing. No bargains tonight. I promise."',
      m: 'Caelan inclined his perfect head toward the garden doors. "The glasshouse is the only room in this manor fit for a prince." A beat. "And for whoever the prince chooses."',
      nb: 'Wren looked at you with eyes older than the house. "There is a glasshouse," they said, "where the night flowers open. I would like you to see them open." The faintest smile. "Freely given. No debt."',
    },
    scene: {
      f: 'In the glasshouse the night-blooming flowers turned to watch you both. Elowen walked you backward through the jasmine, petals catching in your hair, until the fogged glass was cold at your back. "In my court we never ask," she said. "I am asking. Do you want this?" You did. She kissed you, sweet and wild and tasting of honey and frost, and every flower in the glasshouse opened at once, and the glass fogged over until there was nothing in the world but green.',
      m: 'Caelan stopped beneath a vine heavy with moonflowers and, for the first time all night, looked uncertain. "My mother would call this beneath me," he said. "I find I don\'t care." He touched your face as if it might shatter. "Tell me plainly. Yes or no." You told him yes. He kissed you like a prince surrendering a kingdom, and the moonflowers bloomed around you, and the glass wept silver with the heat of it.',
      nb: 'Wren led you to the heart of the glasshouse, where the moss was soft as velvet and the flowers glowed faintly blue. "In my world, a kiss is a contract," they murmured. "Here, I want it to be only a kiss." They waited. "Will you give it freely?" You did. The flowers opened, one after another, like slow applause, and Wren pulled you down into the moss, and the night outside the glass disappeared entirely.',
    },
    elsewhere: '{Short} wrinkled {their} nose at the {space}. "Not one living thing in here." Then {their} eyes glinted. "Except us. That will do."',
    after: {
      f: 'Afterwards Elowen wove a crown from jasmine and set it on your head. "A gift," she said. "No price. And a truth, freely given, which is rarer."',
      m: 'Later Caelan lay in the petals, his circlet discarded. "Royal courtesy demands I give you something," he said. "Here is a secret."',
      nb: 'After, Wren hummed an old song in a language you almost understood. "I find I owe you," they said, amused. "How strange. Let me pay."',
    },
    afterKiller: {
      f: 'When you opened your eyes, every flower in the glasshouse had closed again, and Elowen was watching you with an unreadable smile. "You will want a truth, I suppose," she said. "Here is one." Fae could not lie. But they could choose their words very, very carefully.',
      m: 'Afterwards Caelan dressed swiftly, his back to you. "The dawn is a poor time for princes to be found in glasshouses," he said. "I have a reputation." He turned, gracious. "Accept a gift for your silence."',
      nb: 'After, Wren was already standing, brushing moss from their sleeves. "You will ask me something," they said. "Before you do, let me offer something instead." Their smile was very gentle. Their eyes were not.',
    },
  },

  wolf: {
    fav: 'cellar',
    invite: {
      f: 'Sloane glanced at the window and the blood moon, jaw tight. "Wine cellar. Stone walls. No windows." She met your eyes, gold flickering. "I want you somewhere the moon can\'t get between us."',
      m: 'Silas hunched, big and gentle and miserable under the moonlight. "The cellar," he said. "It\'s cool down there, and dark. I\'m... calmer away from the moon." He swallowed. "I\'d like to be calm with you."',
      nb: 'Sage tugged your hand toward the cellar stairs, almost pleading. "Underground. Please. The moon\'s so loud up here." A shy smile. "I want to be able to hear you instead."',
    },
    scene: {
      f: 'In the cellar Sloane set the candle on a wine rack and leaned back against the stone, chest heaving, eyes gone gold. "I\'m holding it back," she said. "Barely. You make it hard." She reached for you, then stopped, fist clenched. "Tell me you want this. I need to hear it." You told her. She pulled you in hard, kissed you like a promise she\'d been afraid to make, the cool stone and the heat of her, and the candle shook, and the dark came down.',
      m: 'Silas had to duck under the cellar arch, and once inside he just stood there, huge in the candlelight, hands open at his sides. "I\'m twice your size and scared to death of you," he admitted. "Tell me what you want." You told him. He lifted you onto a barrel like you were made of glass and kissed you so gently it ached, then not gently at all, and somewhere far above the moon howled on alone.',
      nb: 'In the cellar\'s cool dark, Sage finally breathed. "Better," they whispered. "So much better." Their eyes caught the candlelight like an animal\'s, wide and wanting. "Is this okay? Is this... can I?" You pulled them close. They kissed you clumsy and hungry and sweet, their fingers tangled in your hair, and the candle burned down to nothing, and neither of you reached for another.',
    },
    elsewhere: '{Short} glanced at the windows of the {space} and shivered. "Too much moon." Then {they} reached for you anyway. "Hold on to me. I\'ll be fine if you hold on."',
    after: {
      f: 'Afterwards Sloane lay with her head on your chest, finally still, gold fading from her eyes. "I owe you the truth," she said. "Here\'s what I know."',
      m: 'Later Silas wrapped you both in his enormous coat and talked quietly into your hair. "I smelled something tonight," he said. "I should\'ve told you sooner."',
      nb: 'After, Sage curled up against you, calmer than you\'d seen them all night. "I noticed something," they whispered. "I didn\'t know who to trust. I trust you."',
    },
    afterKiller: {
      f: 'When you woke, Sloane was scrubbing at her hands with a wine-soaked cloth, back to you. "Spilled something," she said, too fast. She didn\'t turn around. "Here, you\'ll want this for your notes."',
      m: 'Afterwards Silas sat with his head in his hands. "If I hurt someone tonight," he said, muffled, "would you still..." He stopped. Lifted his head. Smiled too wide. "Never mind. Here, I heard something."',
      nb: 'After, Sage kept glancing at the stairs, sniffing the air. "Someone\'s been down here," they whispered. "Before us." Then, quickly: "Doesn\'t matter. Here. Here\'s something for you."',
    },
  },
};
