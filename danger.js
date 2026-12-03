/* Kiss Me, Killer: danger.
   Flirting in the style a suspect hates raises their temper. Innocents snap on the 3rd strike,
   the killer on the 2nd (and their first warning is already the final one, which is itself a clue).
   A flirt they love calms them one step. warn[1] = first warning, warn[2] = final warning, kill = you die.
   Keys are the suspect's gender: m / f / nb. Violence stays offscreen and non-graphic. */
window.KMK = window.KMK || {};

KMK.FUSE = { innocent: 3, killer: 2 };

KMK.DANGER = {
  angel: {
    warn: {
      1: {
        f: 'Seraphine\'s wings snap open, blotting out the candles. "Do that again," she says softly, "and learn what heaven taught me about wrath."',
        m: 'Azrael flinches back, and something old and terrible flickers behind his eyes. "Please don\'t. I don\'t trust what I become when I\'m grabbed."',
        nb: 'Ash goes utterly quiet. The air around them hums like a struck bell. "That was a question," they murmur. "You don\'t want my answer."',
      },
      2: {
        f: 'Every candle around Seraphine gutters and dies. Her eyes are pure white light. "There will not be another time, mortal."',
        m: 'Azrael\'s wings flare, black feathers raining down. His voice comes from everywhere at once. "Stop. I am begging you to stop."',
        nb: 'Every candle in the room bends toward Ash. Their voice is very soft. "Ask me one more time. I dare you to."',
      },
    },
    kill: {
      f: 'Seraphine does not shout. She simply unfolds her wings, and the light behind her eyes becomes the only light in the world. "I warned you," she says, almost gently. "Heaven never warned anyone at all." Then there is only white.',
      m: 'Azrael catches your wrist this time, and his grip is not a man\'s. "I begged you," he whispers, weeping, as the black wings close around you both. "Why does everyone make me do this?" The last thing you feel is feathers.',
      nb: 'Ash tilts their head, curious, as if you were a question they have finally solved. "Oh," they say softly. "I see." The light that pours out of them is the last thing you ever see, and it is beautiful.',
    },
  },
  rebel: {
    warn: {
      1: {
        f: 'Rox\'s smile drops like a kickstand. "Sweet-talk me again, princess, and you\'ll be picking yourself up off the dance floor."',
        m: 'Ryker\'s gentle hands go very still. "Don\'t," he rumbles. "I\'ve been handled before, by men who wanted something. Don\'t."',
        nb: 'Rook laughs, but it\'s all teeth. "Cute. Real cute. You do that to everyone, or am I special?"',
      },
      2: {
        f: 'Rox cracks her neck, slow. Somewhere outside, a dozen engines rumble awake at once. "Last warning. The Dogs don\'t do three."',
        m: 'Ryker stands, and keeps standing, and you realize how big he really is. "I\'m asking nice," he says quietly. "I won\'t ask again."',
        nb: 'Rook flicks open a knife, cleans a nail with it, and doesn\'t look up. "Here\'s a joke for you. Guess what happens next time."',
      },
    },
    kill: {
      f: 'Rox sighs like you\'ve disappointed her personally. "I told you. I always keep my word." The chain comes off her shoulder in one smooth swing, and the last thing you hear is forty engines roaring a farewell.',
      m: 'Ryker doesn\'t ask again. He just looks sad, the way a mountain looks sad before an avalanche. "Should\'ve listened, darlin\'," he murmurs, and his gentle hands are not gentle at all.',
      nb: 'Rook finally looks up. "Punchline," they say. It\'s quick, and so is everything after. Somewhere a bike engine starts, and the masquerade goes on without you.',
    },
  },
  clown: {
    warn: {
      1: {
        f: 'Juniper\'s grin stays exactly where it is while her eyes go flat and black. "Ooh. Cornering the clown. Bold choice, babe."',
        m: 'Jasper\'s smile freezes like a stopped clock. "Careful. I\'ve got a whole act for people who back me into corners. You won\'t like the ending."',
        nb: 'Jinx stops talking. Their gentle hands slip into the oversized coat and stay there. "Please step back," they say, very calmly.',
      },
      2: {
        f: 'The music stops. Juniper is holding a balloon you didn\'t see her inflate, and it is red. "Strike two," she sings. "Wanna see what happens next?"',
        m: 'Jasper produces a deck of cards from nowhere and fans them out. Every single one is the Death card. "Pick a card," he says pleasantly. "Any card."',
        nb: 'Jinx is smiling now: the stage smile, the one that makes grown men leave the tent in tears. "I asked nicely," they say. "The next act isn\'t nice."',
      },
    },
    kill: {
      f: 'Juniper pops the balloon. Every light in the ballroom goes out at once, and in the dark she\'s giggling right behind your ear. "Everyone suspects the clown," she whispers. "Nobody ever runs from her." The giggling is the last thing you hear.',
      m: 'Jasper takes a bow so deep and so slow that by the time he straightens, the room is empty except for the two of you. "Ladies, gentlemen and everyone else," he announces, "for my final trick—" The curtain falls. You don\'t get up.',
      nb: 'The lights flicker. When they come back, Jinx is much closer than they were, greasepaint smile stretched wide. "Showtime," they whisper. The applause you hear as you fall is coming from nowhere at all.',
    },
  },
  vampire: {
    warn: {
      1: {
        m: 'Lucien\'s smile doesn\'t move, but his eyes go red. "I\'ve fed on men for less," he says lightly. "Mind your tongue."',
        f: 'Lucienne snaps her fan shut with a crack like a bone. "Vulgarity bores me, darling. And I eat what bores me."',
        nb: 'Lux\'s grin goes thin and glittering. "Babe. I\'ve been hungry since 1820. Don\'t make me grumpy too."',
      },
      2: {
        m: 'Lucien is suddenly right beside you without having crossed the room. "You think I\'m a boy," he murmurs. "Say one more vulgar thing and learn otherwise."',
        f: 'Lucienne\'s fangs are fully out now, and she doesn\'t bother to hide them. "One more word in that tone," she says, "and you\'ll be the evening\'s second tragedy."',
        nb: 'Lux\'s pupils swallow their eyes whole, and every candle near them gutters. "Okay. That one wasn\'t cute," they say, very softly. "Try me once more."',
      },
    },
    kill: {
      m: 'Lucien sighs, nineteen and four hundred at once. "I gave you chances. I gave Rome fewer." His hand is cold on your jaw, almost tender, as he tilts your head aside. The sonnet he murmurs as you fade is, in fact, terrible.',
      f: 'Lucienne rises in a whisper of scarlet silk and takes your face in her cool hands. "Such a waste," she sighs. "You were so pretty when you were quiet." The kiss at your throat is the last thing you feel, and it lasts a very long time.',
      nb: 'Lux drapes an arm around your shoulders, warm as a grave. "You know the worst part?" they say, fangs grazing your ear. "I actually liked you." The glitter on their cheek is the last thing you see.',
    },
  },
  fae: {
    warn: {
      1: {
        f: 'Elowen\'s smile does not change. The moths around her crown go still in the air. "Sweetness," she says, "is how mortals ask to be eaten."',
        m: 'Caelan raises one perfect brow. "Do you flatter all princes like puppies? In my court we drown people for less."',
        nb: 'Wren\'s eyes go very old. "Careful. Honeyed words are a kind of bargain, and you do not want to owe me."',
      },
      2: {
        f: 'Every rose in the room has turned toward you, thorns first. Elowen still hasn\'t raised her voice. "Again, and I\'ll take it as an invitation."',
        m: 'The candlelight turns green around Caelan. "I am not a pet," he says, each word cut glass. "Pet me again and see what I am."',
        nb: 'The floor beneath you is suddenly moss, the walls suddenly trees. Wren hasn\'t moved. "Once more," they say pleasantly, "and you are mine to keep."',
      },
    },
    kill: {
      f: 'Elowen sighs, a sound like leaves falling. "You were warned. That is the rule, and even I obey the rule." The thorns move faster than you can, and the roses drink deep. She never raises her voice, not once.',
      m: 'Caelan lifts a hand, idly, the way a prince dismisses a servant. The hedge maze leans in through the window glass. "You bore me," he says, and the vines carry you into a garden no one has ever walked out of.',
      nb: 'Wren smiles, delighted, as if you\'d given them a gift. "Mine, then." The ballroom fades to green twilight, and you follow them into the hedge maze because you cannot not follow. No one at the masquerade ever sees you again.',
    },
  },
  wolf: {
    warn: {
      1: {
        f: 'Sloane\'s jaw clenches until you hear her teeth. Her eyes flash gold. "Don\'t joke about that. Not tonight. Not under that moon."',
        m: 'Silas flinches like you struck him. His eyes flash gold. "Please," he says hoarsely. "Don\'t be cruel. Not tonight."',
        nb: 'Sage shrinks back, and their eyes catch the light like an animal\'s. "That\'s cruel," they whisper. "Why would you say that?"',
      },
      2: {
        f: 'Sloane is breathing hard, knuckles white on the back of a chair that has started to splinter. "Get away from me," she growls. "I mean it. I can\'t hold it."',
        m: 'Silas is shaking, his big hands fisted, a growl rising under every word. "Run," he whispers. "I\'m asking you. Run."',
        nb: 'Sage\'s fingernails are longer than they were a moment ago. They press themselves against the wall. "Please stop. The moon\'s so loud. Please."',
      },
    },
    kill: {
      f: 'The chair breaks. So does Sloane, the woman folding away into something huge and gold-eyed and grieving. The last thing you see is her trying, desperately, to stop. The last thing you hear is her howl when she can\'t.',
      m: 'You don\'t run. Silas makes a sound that is half sob and half something else, and then the gentlest man at the masquerade is gone and only the wolf is left. Later they find him in the garden, weeping. He remembers. He always does.',
      nb: 'Sage doesn\'t attack you so much as stop holding back. The moon pours through the window, the wildness pours through them, and the last thing you see is their eyes, still sorry, as the wolf takes the rest.',
    },
  },
};
