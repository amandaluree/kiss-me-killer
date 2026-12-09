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
        f: 'Seraphine\'s wings snapped open, blotting out the candles. "Do that again," she said softly, "and learn what heaven taught me about wrath."',
        m: 'Azrael flinched back as something old and terrible flickered behind his eyes. "Don\'t. You won\'t like what I become when I\'m grabbed."',
        nb: 'Ash went utterly still, but the air around them hummed and shimmered ominously. "You don\'t want my answer to that question," they murmured.',
      },
      2: {
        f: 'Every candle around Seraphine guttered and died. Her eyes were pure white light. "I will not warn you again, mortal."',
        m: 'Azrael\'s wings flared, black feathers raining down. His voice came from everywhere at once. "Stop. Please, don\'t make me do this."',
        nb: 'Every candle in the room bent toward Ash. Their voice was dangerously soft. "Ask me one more time. I dare you."',
      },
    },
    kill: {
      f: 'Seraphine\'s wings unfolded as the light behind her eyes flared, consuming your entire world. "All you had to do was stop," she hissed. "Heaven gave mortals poor warnings for the wrath of angels." She stalked forward, closing the distance between you. For a moment, Seraphine was before you in all her terrible glory, then there was only white.',
      m: 'Azrael caught your wrist this time in a grip that crackled and burned. "I begged you," he growled. His black wings closed around you both, making it feel as though the room you were standing in had completely disappeared. In the dark, his grip trembled. "Why does everyone make me do this?" Light broke through the seams of his folded wings, and the last thing you felt was feathers.',
      nb: 'Ash tilted their head, but the charming curiosity had fled from their expression entirely. In its place was a cold, sinister certainty. "Oh," they said softly. "I see." Their wings opened without a sound. You lifted a hand to shield your eyes as brightness overtook the dark space. The light shone through your fingers, and the delicious, shining power that poured over you was the last thing you ever felt.',
    },
  },
  rebel: {
    warn: {
      1: {
        f: 'Rox\'s smile dropped like a kickstand. "Sweet-talk me again, princess, and you\'ll be picking yourself up off the dance floor."',
        m: 'Ryker\'s gentle hands went very still. "Don\'t," he rumbled. "I\'ve been handled before, by men who wanted something. Don\'t."',
        nb: 'Rook laughed, but it was all teeth. "Cute. Real cute. You do that to everyone, or am I special?"',
      },
      2: {
        f: 'Rox cracked her neck, slow. Somewhere outside, a dozen engines rumbled awake at once. "Last warning. The Dogs don\'t do three."',
        m: 'Ryker stood, and kept standing, and you realized how big he really was. "I\'m asking nice," he said quietly. "I won\'t ask again."',
        nb: 'Rook flicked open a knife, cleaned a nail with it, and didn\'t look up. "Here\'s a joke for you. Guess what happens next time."',
      },
    },
    kill: {
      f: 'Rox sighed like you\'d disappointed her personally. "I told you. I always keep my word." The chain came off her shoulder in one smooth swing, and the last thing you heard was forty engines roaring a farewell.',
      m: 'Ryker didn\'t ask again. He just looked sad, the way a mountain might look sad before an avalanche. "Should\'ve listened, darlin\'," he murmured, and his gentle hands were not gentle at all.',
      nb: 'Rook finally looked up. "Punchline," they said. It was quick, and so was everything after. Somewhere a bike engine started, and the masquerade went on without you.',
    },
  },
  clown: {
    warn: {
      1: {
        f: 'Juniper\'s grin stayed exactly where it was while her eyes went flat and black. "Ooh. Cornering the clown. Bold choice, babe."',
        m: 'Jasper\'s smile froze like a stopped clock. "Careful. I\'ve got a whole act for people who back me into corners. You won\'t like the ending."',
        nb: 'Jinx stopped talking. Their gentle hands slipped into the oversized coat and stayed there. "Please step back," they said, very calmly.',
      },
      2: {
        f: 'The music stopped. Juniper was holding a balloon you hadn\'t seen her inflate, and it was red. "Strike two," she sang. "Wanna see what happens next?"',
        m: 'Jasper produced a deck of cards from nowhere and fanned them out. Every single one was the Death card. "Pick a card," he said pleasantly. "Any card."',
        nb: 'Jinx was smiling now: the stage smile, the one that made grown men leave the tent in tears. "I asked nicely," they said. "The next act isn\'t nice."',
      },
    },
    kill: {
      f: 'Juniper popped the balloon. Every light in the ballroom went out at once, and in the dark she was giggling right behind your ear. "Everyone suspects the clown," she whispered. "Nobody ever runs from her." The giggling was the last thing you heard.',
      m: 'Jasper took a bow so deep and so slow that by the time he straightened, the room was empty except for the two of you. "Ladies, gentlemen, and everyone else," he announced, "for my final trick—" The curtain fell. You didn\'t get up.',
      nb: 'The lights flickered. When they came back, Jinx was much closer than they had been, greasepaint smile stretched wide. "Showtime," they whispered. The applause you heard as you fell was coming from nowhere at all.',
    },
  },
  vampire: {
    warn: {
      1: {
        m: 'Lucien\'s smile didn\'t move, but his eyes went red. "I\'ve fed on men for less," he said lightly. "Mind your tongue."',
        f: 'Lucienne snapped her fan shut with a crack like a bone. "Vulgarity bores me, darling. And I eat what bores me."',
        nb: 'Lux\'s grin went thin and glittering. "Babe. I\'ve been hungry since 1820. Don\'t make me grumpy too."',
      },
      2: {
        m: 'Lucien was suddenly right beside you without having crossed the room. "You think I\'m a boy," he murmured. "Say one more vulgar thing and learn otherwise."',
        f: 'Lucienne\'s fangs were fully out now, and she didn\'t bother to hide them. "One more word in that tone," she said, "and you\'ll be the evening\'s second tragedy."',
        nb: 'Lux\'s pupils swallowed their eyes whole, and every candle near them guttered. "Okay. That one wasn\'t cute," they said, very softly. "Try me once more."',
      },
    },
    kill: {
      m: 'Lucien sighed, nineteen and four hundred at once. "I gave you chances. I gave Rome fewer." His hand was cold on your jaw, almost tender, as he tilted your head aside. The sonnet he murmured as you faded was, in fact, terrible.',
      f: 'Lucienne rose in a whisper of scarlet silk and took your face in her cool hands. "Such a waste," she sighed. "You were so pretty when you were quiet." The kiss at your throat was the last thing you felt, and it lasted a very long time.',
      nb: 'Lux draped an arm around your shoulders, warm as a grave. "You know the worst part?" they said, fangs grazing your ear. "I actually liked you." The glitter on their cheek was the last thing you saw.',
    },
  },
  fae: {
    warn: {
      1: {
        f: 'Elowen\'s smile did not change. The moths around her crown went still in the air. "Sweetness," she said, "is how mortals ask to be eaten."',
        m: 'Caelan raised one perfect brow. "Do you flatter all princes like puppies? In my court we drown people for less."',
        nb: 'Wren\'s eyes went very old. "Careful. Honeyed words are a kind of bargain, and you do not want to owe me."',
      },
      2: {
        f: 'Every rose in the room had turned toward you, thorns first. Elowen still hadn\'t raised her voice. "Again, and I\'ll take it as an invitation."',
        m: 'The candlelight turned green around Caelan. "I am not a pet," he said, each word cut glass. "Pet me again and see what I am."',
        nb: 'The floor beneath you was suddenly moss, the walls suddenly trees. Wren hadn\'t moved. "Once more," they said pleasantly, "and you are mine to keep."',
      },
    },
    kill: {
      f: 'Elowen sighed, a sound like leaves falling. "You were warned. That is the rule, and even I obey the rule." The thorns moved faster than you could, and the roses drank deep. She never raised her voice, not once.',
      m: 'Caelan lifted a hand, idly, the way a prince might dismiss a servant. The hedge maze leaned in through the window glass. "You bore me," he said, and the vines carried you into a garden no one had ever walked out of.',
      nb: 'Wren smiled, delighted, as if you\'d given them a gift. "Mine, then." The ballroom faded to green twilight, and you followed them into the hedge maze because you could not not follow. No one at the masquerade ever saw you again.',
    },
  },
  wolf: {
    warn: {
      1: {
        f: 'Sloane\'s jaw clenched until you heard her teeth. Her eyes flashed gold. "Don\'t joke about that. Not tonight. Not under that moon."',
        m: 'Silas flinched like you\'d struck him. His eyes flashed gold. "Please," he said hoarsely. "Don\'t be cruel. Not tonight."',
        nb: 'Sage shrank back, and their eyes caught the light like an animal\'s. "That\'s cruel," they whispered. "Why would you say that?"',
      },
      2: {
        f: 'Sloane was breathing hard, knuckles white on the back of a chair that had started to splinter. "Get away from me," she growled. "I mean it. I can\'t hold it."',
        m: 'Silas was shaking, his big hands fisted, a growl rising under every word. "Run," he whispered. "I\'m asking you. Run."',
        nb: 'Sage\'s fingernails were longer than they had been a moment ago. They pressed themselves against the wall. "Please stop. The moon\'s so loud. Please."',
      },
    },
    kill: {
      f: 'The chair broke. So did Sloane, the woman folding away into something huge and gold-eyed and grieving. The last thing you saw was her trying, desperately, to stop. The last thing you heard was her howl when she couldn\'t.',
      m: 'You didn\'t run. Silas made a sound that was half sob and half something else, and then the gentlest man at the masquerade was gone and only the wolf was left. Later they found him in the garden, weeping. He remembered. He always did.',
      nb: 'Sage didn\'t attack you so much as stop holding back. The moon poured through the window, the wildness poured through them, and the last thing you saw was their eyes, still sorry, as the wolf took the rest.',
    },
  },
};
