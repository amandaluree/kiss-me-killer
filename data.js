/* Kiss Me, Killer: cast, weapons, rooms and story text.
   Pronoun tokens in any suspect text are filled per the gender the player picks:
   {they} {They} {them} {their} {Their} {self} {is} {was} {has} {s} {es} {name} {short}
   e.g. "{They} smile{s}" -> "She smiles" / "He smiles" / "They smile". */
window.KMK = window.KMK || {};

KMK.PRONOUNS = {
  m:  { label: 'Male',       they: 'he',   them: 'him',  their: 'his',   self: 'himself',  is: 'is',  was: 'was',  has: 'has',  s: 's', es: 'es' },
  f:  { label: 'Female',     they: 'she',  them: 'her',  their: 'her',   self: 'herself',  is: 'is',  was: 'was',  has: 'has',  s: 's', es: 'es' },
  nb: { label: 'Non-binary', they: 'they', them: 'them', their: 'their', self: 'themself', is: 'are', was: 'were', has: 'have', s: '',  es: ''  },
};

KMK.VICTIM = {
  name: 'Count Valentin Hollowheart',
  short: 'the Count',
};

KMK.CANDLES = 20; // actions before dawn

KMK.FLIRTS = {
  sweet:  { label: 'Sweet',  icon: '🤍', hint: 'tender, sincere' },
  bold:   { label: 'Bold',   icon: '🔥', hint: 'daring, direct' },
  wicked: { label: 'Wicked', icon: '🖤', hint: 'dark, teasing' },
};

KMK.SUSPECTS = [
  {
    /* THE FALLEN ANGEL. Full pairing-aware writing.
       Seraphine: the femme. Fell for pride: she refused to kneel. Regal, testing, never begs.
       Azrael: devoted, guilty romantic. Fell for love of a mortal who died; still carries the guilt.
       Ash: ethereal, soft-spoken. Fell for asking one question too many.
       Shared: sent to stop the Count, who bought and sold souls, and failed; cast out for it, or for their sin.
       Tie: the Werewolf has quietly loved them for years; the angel knows and pretends not to.
       Secret (not murder): they can't go home even if they wanted to, and they've stopped wanting to. */
    id: 'angel', role: 'The Fallen Angel', sigil: '🪶', color: '#ece6d6', colorName: 'Ivory',
    keepsake: 'a single black feather',
    variants: {
      m:  { name: 'Azrael Albright',    short: 'Azrael' },
      f:  { name: 'Seraphine Albright', short: 'Seraphine' },
      nb: { name: 'Ash Albright',       short: 'Ash' },
    },
    likes: 'sweet', hates: 'bold',
    bio: {
      m: 'Azrael fell for love: a mortal girl in a plague year, a vow he broke to stay with her, a grave he still visits. The wings came back black. He has been apologizing to someone ever since. Melts for tenderness; flinches when grabbed.',
      f: 'Seraphine fell because she would not kneel, and she has not knelt since. Silver hair, an ivory gown, black wings folded like a cloak of office. She was a throne once; she carries herself like one still. Melts for tenderness; strikes back when grabbed.',
      nb: 'Ash fell for asking one question too many, and still asks them, softly, of everyone. Ash-grey hair, a voice you lean in to hear, wings that drift feathers like snow. Melts for tenderness; goes very quiet when grabbed.',
    },
    greet: {
      m: [
        'Azrael watches you over the rim of a glass he never drinks from. "Forgive me. I was staring. I do that with people who look like they might be kind."',
        'Ash drifts from Azrael\'s wings like snow. "Ask your questions, detective. I have eternity, and you have until dawn. That seems unfair to you."',
        '"Heaven had better music," Azrael murmurs, "but no one there ever looked at me the way you\'re looking at me now. Suspiciously. It\'s refreshing."',
      ],
      f: [
        'Seraphine does not turn when you approach. "You may stand there," she says. "Most mortals need permission to speak to me. I\'m deciding whether you do."',
        'Black feathers lie around Seraphine\'s hem like a dropped crown. "Ask, detective. I answered to the Throne itself. I can manage you."',
        '"Heaven had better music," Seraphine says, "and far worse company. You, at least, look like you\'d argue with me."',
      ],
      nb: [
        'Ash is sitting on the windowsill, feathers drifting into the dark. "Oh. Hello. Do you ever wonder why the moon goes red? I asked once. That was the problem."',
        '"You\'re the detective," Ash says softly. "I\'m the one who asks questions too. We should be careful. Two of us in one room."',
        'Ash offers you a feather, absently, like a flower. "They fall all the time now. I don\'t mind. It\'s nice to have something to give people."',
      ],
    },
    question: {
      m: '"Truth is the only thing they let me keep when I fell," Azrael says quietly. "I\'ve been very careful with it."',
      f: 'Seraphine finally faces you, and the candles lean toward her. "I do not lie. Lying is a kind of kneeling."',
      nb: '"I\'ll tell you the truth," Ash says. "I always do. It\'s the only thing I\'m good at, and it\'s what got me thrown out."',
    },
    flirt: {
      sweet: {
        'm>f': 'You smooth a ruffled feather back into place. Azrael goes utterly still. "No one has touched my wings gently in six hundred years," he says, voice rough. "The last woman who did, I gave up heaven for." He doesn\'t move away. "I\'m starting to understand myself."',
        'm>m': 'You tell him he doesn\'t have to apologize for existing. Azrael laughs, startled, and it cracks something open. "Six hundred years of men telling me what I owed them," he says. "You\'re the first who said I owed nothing." His wing curls around your shoulders, almost shy.',
        'm>nb': 'You brush ash from his shoulder, gently. Azrael closes his eyes. "You\'re kind to me without wanting me to be anything in return," he says. "Do you know how rare that is? Even in heaven it was rare."',
        'f>f': 'You don\'t bow. You just tell her that her wings are beautiful, and that you\'re not afraid of her. Seraphine studies you for a long moment. "Women have knelt to me, and women have feared me," she says. "You\'re doing neither." The corner of her mouth moves. "Continue."',
        'f>m': 'You tell Seraphine she doesn\'t have to hold herself so straight around you. Her chin lifts, then lowers, just slightly. "Men offer me thrones, or try to pull me down from them," she says. "You\'re offering me a chair." A pause. "I may sit."',
        'f>nb': 'You straighten a feather on her shoulder, careful as a prayer. Seraphine allows it, which is its own astonishment. "You touch me like I\'m a person and not a monument," she says quietly. "Do it again. That is not an order. It\'s a request. I am out of practice."',
        'nb>f': 'You sit beside Ash on the windowsill and say nothing at all. After a while, Ash leans their head on your shoulder. "Most people want me to explain myself," they whisper. "You just stayed." A feather drifts into your lap. "Keep that."',
        'nb>m': 'You ask Ash what question got them thrown out of heaven. They blink, then smile like sunrise. "No one\'s ever asked me that," they say. "I asked why we were never allowed to choose." Their wing brushes yours. "You\'re choosing to be here. I noticed."',
        'nb>nb': 'You hold out your hand and let Ash decide. They take it, slowly, lacing their fingers through yours. "Oh," they say, wondering. "You understand. You don\'t need me to be a he or a she or a lesson." Ash smiles. "I could get used to being just understood."',
      },
      bold: {
        m: 'You catch his wrist. Azrael\'s eyes flash silver and the candles gutter. "Please don\'t," he says, very carefully, as if he\'s holding something back. "The last person who grabbed me was struck by lightning. I didn\'t mean it then either."',
        f: 'You catch her wrist. Seraphine looks at your hand until you let go. "The last mortal who grabbed me was struck by lightning," she says pleasantly. "I did mean it."',
        nb: 'You grab Ash\'s hand without asking. They go very quiet and very still, like a bird deciding whether to fly. "Please ask," they say softly. "I was never allowed to say no. I\'d like to be asked."',
      },
      wicked: {
        m: '"I\'ve seen real wickedness," Azrael sighs. "I was sent here to stop it." But his wings shiver. "You\'re almost adorable."',
        f: 'Seraphine regards your dark joke the way a queen regards a court jester. "I have watched cities burn," she says. "Try harder, or try kinder."',
        nb: 'Ash tilts their head. "Why would you say that to be liked?" they ask, genuinely curious. "You\'d be liked anyway. Probably."',
      },
    },
    arc: {
      1: {
        m: 'Azrael, softly: "Her name was Agnes. Plague year, 1348. I was sent to carry her up. I couldn\'t. I stayed instead, and she died anyway, and the wings went black."',
        f: 'Seraphine, not looking at you: "They told me to kneel before something I didn\'t believe in. I declined. They called it pride. I call it posture."',
        nb: 'Ash, tracing patterns in the frost: "I asked why we were never allowed to choose. That was the whole question. It turned out to be the wrong one to ask out loud."',
      },
      3: {
        m: '"I was sent here to stop Valentin," Azrael says. "He bought souls cheap and sold them dear. I failed. I\'ve been his guest for eleven years, watching. That\'s a punishment heaven didn\'t even have to design." He looks toward the grounds. "The groundskeeper leaves wildflowers on my windowsill. Every week. I pretend I don\'t know who."',
        f: '"Heaven sent me to end the Count\'s trade in souls," Seraphine says. "I failed, and I have never failed at anything. So I stayed, as his guest, to make sure he felt me watching every day." She glances toward the grounds. "The groundskeeper leaves wildflowers on my windowsill. Every week, for years. I have never once said thank you."',
        nb: '"I was sent to stop him," Ash says. "The Count. He sold souls like secondhand coats. I asked him why. He laughed." They look at their hands. "I stayed to keep asking. He stopped laughing eventually." A pause. "Someone leaves wildflowers on my windowsill. The groundskeeper, I think. I\'ve never asked. I\'m afraid of the answer being yes."',
      },
      5: {
        'm>f': 'Azrael kneels in front of you, wings spread on the marble, and for once it isn\'t penance. "Confession. I could never go home. Heaven doesn\'t take back what it threw away." He takes your hand. "And tonight, for the first time, I\'ve stopped wanting to. I think that\'s your fault."',
        'm>m': 'Azrael leans his forehead against yours. "Confession. I can\'t go home. I\'ve told everyone I\'m waiting to be forgiven. I\'m not waiting anymore." A shaky laugh. "Six hundred years of loving the wrong people at the wrong time. You don\'t feel wrong."',
        'm>nb': 'Azrael folds his wings around you both, a room made of feathers. "Confession. There\'s no going back for me, and I stopped wanting it. I kept that quiet because it felt like the last sin." He breathes out. "It doesn\'t feel like a sin with you."',
        'f>f': 'Seraphine takes your face in both hands, which is the closest she has come to kneeling in six hundred years. "Confession. I cannot go home. I tell them I\'m in exile. I\'ve stopped wanting to return." Her thumb brushes your lip. "Heaven had no women like you. I looked."',
        'f>m': 'Seraphine lets you take her hand in front of the whole ballroom. "Confession. I cannot go home, and I have stopped wanting to. I have never let a man see me want anything." Her grip tightens. "Look carefully. You won\'t see it twice."',
        'f>nb': 'Seraphine sits beside you, finally, crown or no crown. "Confession. I am not in exile. Exile implies a return. I have no return, and I don\'t want one." She rests her head against yours. "I wanted someone to know who wouldn\'t pity me. You won\'t."',
        'nb>f': 'Ash wraps a wing around your shoulders. "Confession. I can\'t go back. I tell people I\'m waiting for an answer, but I stopped waiting." They smile at you, small and sure. "I found a better question. It\'s you."',
        'nb>m': 'Ash rests their head in your lap, feathers spilling everywhere. "Confession. Heaven isn\'t taking me back. I\'m glad. I never had to choose before, and now I get to." They look up at you. "I choose you. Is that allowed? It\'s allowed now."',
        'nb>nb': 'Ash presses a feather into your palm and closes your fingers around it. "Confession. I\'m never going home. I asked why we couldn\'t choose, and now I get to." Their forehead touches yours. "I keep choosing you. Over and over. It\'s the best question I\'ve ever asked."',
      },
    },
    confide: {
      m: 'Azrael folds his wings around you both, a cathedral of shadow and feathers. "I\'ll tell you what I saw. Only you. I don\'t trust anyone else with the truth."',
      f: 'Seraphine draws you into the shadow of her wings with a single gesture. "You have earned one truth from me. Spend it wisely."',
      nb: 'Ash pulls you onto the windowsill beside them, wings closing like a curtain. "Here. It\'s quieter in here. I\'ll tell you a true thing."',
    },
    romance: {
      'm>f': 'The bell tolls dawn and Azrael doesn\'t flinch. For the first time in six hundred years he lets the light touch his wings, because you are standing in it. "I gave up heaven for love once and lost her anyway," he whispers into your hair. "Let me get it right this time. Let me stay."',
      'm>m': 'Dawn finds you both on the chapel steps, his wings around your shoulders like a coat. "I spent centuries thinking loving a man was one more way I\'d fallen," Azrael says. He laughs, and it sounds like a bell. "I had it backward. This is the first time I\'ve felt like I\'m rising."',
      'm>nb': 'Sunrise, and Azrael\'s black wings catch the light and turn, for a moment, almost gold. "I don\'t have a heaven anymore," he says, holding your hand like a relic. "I don\'t need one. I just need somewhere to stand next to you."',
      'f>f': 'At dawn Seraphine unfolds her wings across the chapel and pulls you inside them, deliberately, so the whole manor can see. "I refused to kneel for heaven," she says. "I won\'t kneel for you either." She kisses you, slow and certain. "But I will stay. That is the greater vow."',
      'f>m': 'Dawn in the bell tower. Seraphine stands at the edge of the drop, wings spread, and holds out her hand to you like an offer of a throne. "I will not belong to you," she says. "But I choose to be beside you. Every dawn. I have never said that to a man. Do not make me regret it."',
      'f>nb': 'The sun rises and Seraphine, who has not bowed her head in six hundred years, rests it on your shoulder. "You never once asked me to be smaller," she says. "So I\'ll be something new instead. Yours. If you\'ll be mine."',
      'nb>f': 'Ash takes you up onto the roof at dawn and spreads their wings to keep the wind off you. "I used to ask why we couldn\'t choose," they say. "Now I know the answer was just: wait for the right person." Their hand finds yours. "I choose you. Every morning."',
      'nb>m': 'Sunrise. Ash wraps their wings around the two of you and the world goes quiet and feathered. "I fell for asking a question," they murmur. "I\'d fall again if it led here." A soft laugh. "Ask me to stay. I want to be asked."',
      'nb>nb': 'At dawn you and Ash sit on the windowsill, legs dangling over the drop, feathers drifting down into the morning. "No one ever let me be just me," they say. "You did. You are just you, too." They lean into you. "Let\'s be just us. For a very long time."',
    },
    reveal: {
      m: '"He sold souls by the dozen and called it hospitality," Azrael says, wings flaring black against the candlelight. "Heaven wouldn\'t judge him, so I did." His voice breaks. "Agnes would have hated what I did. I did it anyway." He holds out his wrists for the irons.',
      f: '"He sold souls by the dozen and called it hospitality," Seraphine says, wings flaring like a judgment. "Heaven sent me to stop him, then lost its nerve. I did not lose mine." She holds out her wrists for the irons as if granting an audience.',
      nb: '"He sold souls like secondhand coats," Ash says softly. "I asked him why, every day, for eleven years. Tonight he finally answered." They offer their wrists. "I didn\'t like the answer."',
    },
    doom: {
      m: 'Azrael finds you on the tower stairs as the sky pales. "You looked everywhere but at me," he says, almost tenderly, and his wings close around you like the last page of a book. "I\'m sorry. I\'m always sorry."',
      f: 'Seraphine is waiting at the top of the tower stairs. "You never once suspected the angel," she says. "Mortals never do." Her wings close around you like a sentence handed down.',
      nb: 'Ash is sitting on the bell tower ledge when you arrive, feathers falling into the dawn. "I hoped you\'d ask the right question," they say, sad and gentle. "You were so close." The wings fold, and the morning goes dark.',
    },
  },
  {
    /* THE OUTLAW. Full pairing-aware writing.
       Rox: butch. Born into the Grave Dogs MC, every member's big sister, the club's best negotiator. Leather and swagger.
       Ryker: bear. Joined after prison; big, bearded, gentle hands that can rebuild an engine or braid a kid's hair.
       Rook: masc-of-center, wry. Drifted in at nineteen with nowhere to go, stayed for the family.
       Shared: VP of the Grave Dogs. Valentin was selling the club out to people who bury bikers in concrete.
       Tie: as a kid, ran away to the Carnival of Ruin with the Clown. First kiss, maybe.
       Secret (not murder): they've been feeding the police just enough to keep the younger members out of prison. */
    id: 'rebel', role: 'The Outlaw', sigil: '🏍️', color: '#f07a1f', colorName: 'Ember',
    keepsake: 'a Grave Dogs MC patch',
    variants: {
      m:  { name: 'Ryker Brannigan',    short: 'Ryker' },
      f:  { name: 'Roxanne Brannigan',  short: 'Rox' },
      nb: { name: 'Rook Brannigan',     short: 'Rook' },
    },
    likes: 'bold', hates: 'sweet',
    bio: {
      m: 'Vice president of the Grave Dogs MC: six and a half feet of beard, leather and scar tissue, with hands so gentle the club kids call him for splinters. Joined after a stretch inside and never looked back. Respects nerve; can\'t stand being sweet-talked.',
      f: 'Vice president of the Grave Dogs MC, born in the clubhouse and raised by forty bikers. Short crop, scarred knuckles, the swagger of someone who has never lost a negotiation. Every member\'s big sister. Respects nerve; can\'t stand being sweet-talked.',
      nb: 'Vice president of the Grave Dogs MC. Drifted in at nineteen with a busted bike and nowhere to go, and stayed for the family. Wry, watchful, binder under the leather, a joke ready for every threat. Respects nerve; can\'t stand being sweet-talked.',
    },
    greet: {
      m: [
        'Ryker fills a doorway the way weather fills a sky. "Detective." His voice is a low rumble. "Relax. I only bite people who deserve it."',
        '"Masquerades," Ryker grunts, tugging at a bowtie that will never fit his neck. "Everybody hiding their face. I never saw the point."',
        'Ryker is carefully fixing the clasp on some stranger\'s fallen necklace, the tiny chain lost in his huge fingers. "Count\'s dead and this thing\'s still broken. Priorities."',
      ],
      f: [
        'Rox leans against a marble pillar in a leather jacket that cost more than the pillar. "Masquerades. Every face a lie. Except mine."',
        '"You\'re the one asking questions," Rox says, cracking her knuckles. "Brave. Or stupid. I like both."',
        'Engine grease under her nails, a split lip, a grin. "Buy me a drink, detective. The Count\'s paying. Posthumously."',
      ],
      nb: [
        'Rook is sitting on the grand staircase with their boots on a velvet step, peeling the label off a bottle. "Detective. Pull up a stair. They\'re very expensive."',
        '"Somebody dies at a party full of monsters," Rook says, "and everybody looks at the biker. Classic."',
        'Rook tips a crooked salute off the brow of a borrowed mask. "Before you ask: I was outside having a smoke. Yes, I know. Terrible habit. So is murder."',
      ],
    },
    question: {
      m: 'Ryker sits down, slow, so he isn\'t looming. "The Dogs have a code. We don\'t rat." He rubs his beard. "But this isn\'t ratting. This is justice."',
      f: 'Rox lights a cigarette off a candelabra. "The Dogs don\'t rat. But I\'ve negotiated with worse than you, detective, so let\'s deal."',
      nb: 'Rook flicks the bottle cap into a vase. "Straight talk? Sure. First time for everything at this party."',
    },
    flirt: {
      sweet: {
        m: 'You tell him he has kind eyes. Ryker laughs, a deep rumble. "Kind? I\'ve put men through walls, sweetheart. Try again."',
        f: 'You tell her she has kind eyes. Rox actually laughs. "Kind? I\'ve broken men for less. Try harder, cupcake."',
        nb: 'You tell Rook they seem gentle underneath it all. "Underneath it all," Rook repeats. "Wow. Bold of you to assume there\'s an underneath."',
      },
      bold: {
        'f>f': 'You steal the cigarette from Rox\'s lips and take a drag without breaking eye contact. She stares, then grins slow. "Most girls at these parties look at me like I\'m the help or the danger." She tucks a loose curl behind your ear with one scarred knuckle. "You\'re looking at me like I\'m the dessert. Careful, pretty. I open doors and pull out chairs, and I always wait for a yes."',
        'f>m': 'You steal the cigarette from Rox\'s lips and take a drag. She stares, then laughs. "Look at you, trying to out-tough me." She plucks it back. "Most guys either want to fix me or fight me. You just want to keep up." A lazy grin. "You won\'t. But I\'ll let you try."',
        'f>nb': 'You steal Rox\'s cigarette and blow smoke right back at her. "Oh, I like you," Rox says, delighted. "No act. No pretty little speech." She knocks her shoulder into yours. "Ride with me sometime. You can hold on however you like."',
        'm>f': 'You grab a fistful of Ryker\'s leather vest and pull. He lets you, which is the only reason he moves an inch. "Huh," he rumbles, looking down at you with something like wonder. "Most folks are scared of the size of me. You\'re climbing it." He covers your hand with one enormous, gentle palm. "Keep going."',
        'm>m': 'You grab Ryker by the vest and haul him down to your level. He comes, startled, then delighted. "Well, look at you." His beard brushes your jaw. "Most fellas see a bear like me and expect me to do all the leading. You took the wheel." His voice drops. "I like a man who takes the wheel."',
        'm>nb': 'You plant a hand on Ryker\'s chest and push him against the wall. He goes, laughing low. "You know you couldn\'t actually move me, right?" His big hand settles over yours. "Lucky for you, I don\'t want to be anywhere else."',
        'nb>f': 'You steal the bottle out of Rook\'s hand and finish it. Rook stares at you, then laughs. "Okay, that was hot." They lean back on their elbows. "Most women here want me to be the bad boy or the girlfriend. You don\'t seem to care which. That\'s the hottest thing yet."',
        'nb>m': 'You sit down a step below Rook and take their hand, turning it over to see the scars. Rook raises a brow. "Bold. Usually guys wait to see if I\'m their type." They lace their fingers through yours. "Turns out you are mine. Weird night."',
        'nb>nb': 'You knock Rook\'s boot off the step with your own and sit down hip to hip. "Rude," Rook says, grinning. "Do it again." They tilt their head. "Two people nobody knows how to file, sitting on a stair. Feels like a start."',
      },
      wicked: {
        m: '"Dark," Ryker says, rubbing his beard. "Not bad. Bit rehearsed."',
        f: '"Dark," Rox says, considering you. "Not bad. Bit rehearsed."',
        nb: '"Ooh, edgy," Rook says. "Seven out of ten. Lose a point for trying."',
      },
    },
    arc: {
      1: {
        m: 'Ryker, quietly: "I did four years in Folsom. Came out with nothing. The Dogs met me at the gate with a bike and a sandwich. Never forgot that sandwich."',
        f: 'Rox, flicking ash: "I was born in the clubhouse. On the pool table, if you can believe my mother. Forty bikers for uncles. I learned to negotiate before I learned to read."',
        nb: 'Rook, picking at a label: "I showed up at nineteen with a bike that ran on hope and a name nobody had heard yet. Old Mae gave me a cot and didn\'t ask. That\'s family."',
      },
      3: {
        m: '"Valentin was selling the club out," Ryker says, low. "To people who pour concrete over men like me. I found out last week." His gentle hands curl into fists. "I\'ve got kids in that club. Not mine. Still mine." He glances across the room. "And the clown\'s here. We ran off to the same carnival as kids. They\'d remember me smaller."',
        f: '"Valentin was selling us out," Rox says flatly. "To people who bury bikers in concrete. I tried to negotiate. First time in my life I couldn\'t close a deal." She snorts. "And the clown\'s here. We ran off to the same carnival when we were kids. Kissed behind the Ferris wheel once. Don\'t tell anyone."',
        nb: '"Valentin was selling the club to the kind of people who use concrete instead of lawyers," Rook says. "And you know who I ran into on my way out tonight? The clown. We ran off to the same carnival when we were kids." A crooked smile. "Small world. Small, terrible world."',
      },
      5: {
        'f>f': 'Rox walks you out to the bikes where it\'s quiet. "Confession. I\'ve been feeding the cops just enough to keep our young ones out of prison. If the club finds out, I\'m done." She takes your hand and holds it like it\'s breakable. "Never told a soul. Never had a girl I wanted to tell."',
        'f>m': 'Rox sits on the bike and pulls you close by your belt loops. "Confession. I\'ve been feeding the cops just enough to keep our young ones out of prison. If the club finds out, I\'m done." She meets your eyes. "I don\'t trust men. But I\'m trusting you. Don\'t make me regret it."',
        'f>nb': 'Rox hands you her jacket against the cold. "Confession. I\'ve been feeding the cops enough to keep the kids out of prison. Club finds out, I\'m done." She zips it up to your chin. "You\'re the only person I know who wouldn\'t pick a side. Not even mine."',
        'm>f': 'Ryker sits on the steps so his eyes are level with yours. "Confession. I\'ve been talking to the cops. Just enough to keep the young ones out of Folsom." His hand is so careful around yours. "If the club finds out, I lose everything. Thought you should know who you\'re holding hands with."',
        'm>m': 'Ryker pulls you into the shadow of the stables, his huge arms wrapped around you. "Confession. I\'ve been talking to the cops, keeping the kids out of prison." His beard is soft against your temple. "Inside, men like us kept our heads down. I\'ve kept mine down long enough. You\'re worth lifting it for."',
        'm>nb': 'Ryker rests his forehead against yours. "Confession. I\'ve been feeding the cops enough to keep our kids out of Folsom. If the club finds out, I\'m finished." A rumbling laugh. "Hell of a thing to tell somebody on a first date."',
        'nb>f': 'Rook sits on the fountain edge and pulls you down beside them. "Confession. I\'ve been feeding the cops enough to keep our kids out of prison. If the club finds out, I\'m done." They look at you sideways. "And you\'re not running. Huh."',
        'nb>m': 'Rook tosses you a spare helmet. "Confession. I\'ve been talking to the cops. Just enough to keep the kids out of prison." They shrug, too casual. "Every guy I\'ve dated wanted to fix me. You\'re the first one I wanted to tell."',
        'nb>nb': 'Rook lies back on the hood of their bike and pulls you down beside them. "Confession. I\'m the club\'s rat. Feeding the cops just enough to keep the kids out of prison." They stare at the stars. "You get it, right? Being two things at once and both of them true."',
      },
    },
    confide: {
      m: 'Ryker leads you under the staircase and sits so he isn\'t towering. "Off the record," he rumbles. "Club rules be damned."',
      f: 'Rox pulls you into the shadow of a staircase. Her voice drops to gravel. "Off the record. Club rules be damned."',
      nb: 'Rook steers you out onto the balcony, away from everyone. "Off the record," they say. "Which, for the record, I never say."',
    },
    romance: {
      'f>f': 'The sun comes up over the manor gates and Rox is already astride the bike, holding out a spare helmet. "Road\'s long, the night\'s over, and I don\'t do goodbyes." She pats the seat behind her. "Arms round my waist, pretty. Hold on tight. I\'ve been waiting my whole life to take a girl like you home to the club."',
      'f>m': 'Dawn over the gates, and Rox is on the bike with the engine running. She holds out the helmet. "Back seat\'s yours," she says, "and before you ask, no, you\'re not driving." A slow grin. "Maybe in a year. If you\'re very, very good."',
      'f>nb': 'Rox kicks the stand up as the sun rises and tosses you her spare jacket, patch and all. "Club\'s gonna lose its mind," she says. "Wear it anyway." She revs the engine. "Get on. We\'ve got a whole country to ride through."',
      'm>f': 'Dawn, and Ryker lifts you onto the bike like you weigh nothing, then hesitates, big hands careful at your waist. "Nobody\'s ever ridden with me," he says. "Seat\'s always been empty." He climbs on in front of you. "Not anymore."',
      'm>m': 'Sun over the gates. Ryker swings onto the bike and pats the seat behind him. "Club\'s gonna give me hell," he says. "Big old bear like me bringing home a man." He grins through the beard. "Let \'em. Arms round me. I\'ll take the long way."',
      'm>nb': 'Ryker hands you a helmet he clearly bought for someone who never came. "Been carrying this for years," he admits, rubbing his neck. "Guess I was saving it." He nods at the open road. "Wherever you want. I\'ll drive slow."',
      'nb>f': 'Dawn over the gates. Rook leans against the bike, helmet dangling from one finger. "So," they say, "I can offer you a cot at the clubhouse, forty overprotective uncles and a very loud morning." A crooked smile. "Interested?"',
      'nb>m': 'Rook is waiting at the gate with two bikes. "I got you your own," they say, tossing you the keys. "Figured you\'d want to keep up." A grin. "You won\'t. But I\'ll wait at every red light."',
      'nb>nb': 'Sunrise. Rook sits on the bike and holds out a hand. "Two misfits, one road, no map," they say. "Worst plan I\'ve ever had." They pull you on behind them. "Best one too."',
    },
    reveal: {
      m: '"He was going to sell the club to people who bury bikers in concrete," Ryker says, shoulders sagging. "I\'ve got kids in that club. I protect my own." He holds out his huge hands for the irons. "Always have. Always will."',
      f: '"He was going to sell the club out to people who bury bikers in concrete," Rox says, flat and unashamed. "I tried to negotiate. He laughed." She stubs out the cigarette and walks to the irons like she\'s walking to her bike.',
      nb: '"He was selling the club to people who use concrete instead of lawyers," Rook says. "So I made a decision." They shrug, too calm. "Somebody had to protect the family. I just didn\'t think it\'d be me."',
    },
    doom: {
      m: 'A motorcycle roars in the courtyard at dawn. Ryker pauses beside you, helmet under one massive arm. "You were good, detective," he says softly. "Just not fast enough." The engine swallows the rest.',
      f: 'A motorcycle roars in the courtyard at dawn. Rox pauses beside you, helmet under one arm. "You were good, detective. Just not fast enough." The engine swallows whatever she says next.',
      nb: 'Rook\'s bike idles at the gate as the sun comes up. "Hey," they say. "For what it\'s worth? You almost had me." They pull down the visor. "Almost."',
    },
  },
  {
    /* THE KILLER CLOWN. Full pairing-aware writing.
       Juniper: the femme. Chaotic glam, lipstick on her teeth on purpose, glitter in the greasepaint.
       Jasper: lean trickster, the theatre kid who never stopped performing.
       Jinx: soft-spoken offstage, terrifying on.
       Shared: headliner of the Carnival of Ruin. The Count bought the carnival and burned the big top for
       insurance with the family asleep inside. Grew up at the same carnival as the Brannigan kid (the Outlaw);
       maybe a first kiss behind the Ferris wheel. Secret (not murder): terrified of the dark; the makeup is so no one sees them scared. */
    id: 'clown', role: 'The Killer Clown', sigil: '🎈', color: '#9b5cff', colorName: 'Violet',
    keepsake: 'a red rubber nose',
    variants: {
      m:  { name: 'Jasper Motley',   short: 'Jasper' },
      f:  { name: 'Juniper Motley',  short: 'Juniper' },
      nb: { name: 'Jinx Motley',     short: 'Jinx' },
    },
    likes: 'wicked', hates: 'bold',
    bio: {
      m: 'Headliner of the Carnival of Ruin: all elbows and greasepaint, a theatre kid who never once stepped off the stage. Everyone assumes it was him, and he finds that hilarious. Adores a dark joke; bristles when cornered.',
      f: 'Headliner of the Carnival of Ruin. Violet curls, glitter in the greasepaint, lipstick on her teeth on purpose, and a laugh you can hear three rooms away. Everyone assumes it was her, and she finds that hilarious. Adores a dark joke; bristles when cornered.',
      nb: 'Headliner of the Carnival of Ruin. Offstage, Jinx is quiet, gentle, hands tucked into an oversized coat. Onstage, grown men leave the tent in tears. Everyone assumes it was them, and they find that hilarious. Adores a dark joke; bristles when cornered.',
    },
    greet: {
      m: [
        'Jasper pops up from behind a curtain. "Boo! No? Tough crowd. Someone\'s already dead, I suppose that steals my thunder."',
        'Jasper bows so low his nose nearly touches the floor. "Detective! Ask me if I did it. Go on. Everybody else has, and I\'ve rehearsed a monologue."',
        'Jasper juggles three glass skulls without looking. "I\'m the obvious suspect. Which, statistically, makes me the least likely. Isn\'t that delicious?"',
      ],
      f: [
        'Juniper drapes herself across the banister and grins, violet lipstick smeared on one tooth. "Detective! You came to the circus. Everybody always comes to the circus eventually."',
        '"Ask me if I did it," Juniper says, twirling a dagger-shaped hairpin. "Go on. I\'ve been dying to say no in a really suspicious voice."',
        'Juniper blows a bubble of violet gum until it pops. "Everyone\'s staring at the clown. Honestly? Flattering. I did my lashes for it."',
      ],
      nb: [
        'Jinx is sitting alone on the stairs, makeup half done, humming. They look up, and their smile is shy. "Oh. Hi. Sorry. I\'m not on yet."',
        'Jinx tilts their head, painted grin perfectly still while their real eyes study you. "You\'re the detective. You\'re looking at me like I\'m the answer. Most people do."',
        'Jinx offers you a balloon the color of a bruise. "It\'s for you. No, it\'s not a trick." A pause. "Probably not a trick."',
      ],
    },
    question: {
      m: 'Jasper drops the act for exactly one breath. "Fine. Serious face." He puts on a mask with a serious face painted on it.',
      f: 'Juniper sighs, pulls the gum from her mouth and sticks it under the banister. "Okay. Serious Juniper. She doesn\'t come out often, so listen fast."',
      nb: 'Jinx folds their hands in their lap like a child in church. "I\'ll tell you the truth. Offstage, I always do. It\'s onstage you have to worry about."',
    },
    flirt: {
      sweet: {
        m: 'You tell him he\'d be handsome without the paint. "Without the paint," Jasper says, "I\'d be a stranger. But thank you. I think. Let me get back to you on that."',
        f: 'You tell her she has a lovely laugh. Juniper blinks, caught off guard, then laughs, louder. "Careful. Say nice things to a clown and she follows you home like a stray."',
        nb: 'You tell Jinx their balloon is the nicest thing anyone\'s given you all night. Jinx goes pink under the greasepaint. "Oh. Okay. Good. That\'s... good."',
      },
      bold: {
        m: 'You back him against the wall. The grin slips. "Don\'t corner the clown, darling," Jasper says, very quietly. "We bite when we\'re cornered."',
        f: 'You grab Juniper\'s wrist. The laugh stops like a switch. "Hands off the merchandise," she says, sweet as poison. "Ask nicely next time, or don\'t ask at all."',
        nb: 'You step into Jinx\'s space. Their whole body goes still, and the smile stays painted on while their eyes go dark. "Please don\'t do that," they say softly. "I can\'t promise what happens if you do that."',
      },
      wicked: {
        'm>f': 'You whisper that the Count\'s corpse is the life of the party. Jasper wheezes, delighted, and has to grab your waist to stay upright. "Oh, she\'s funny," he tells the room. "Marry me. Or at least dance with me until somebody else drops dead."',
        'm>m': 'You murmur that the Count finally found a role he could commit to: dead. Jasper laughs so hard he snorts, then points at you, delighted. "Oh, you\'re trouble. I knew a boy like you in the chorus once. Best summer of my life." He offers his arm. "Dance?"',
        'm>nb': 'You tell Jasper the Count always did want a standing ovation, and now he\'s lying down for it. Jasper clutches his heart. "Finally. A critic with taste." He tips his hat to you. "Come backstage sometime. I\'ll show you where the bodies aren\'t buried."',
        'f>f': 'You lean in and whisper that the Count really knew how to make an exit. Juniper shrieks with laughter and grabs your hand like she\'s known you for years. "Oh, you\'re one of us," she breathes. "Girls who laugh at funerals. We have to stick together." She doesn\'t let go of your hand.',
        'f>m': 'You suggest the Count died of embarrassment from his own party. Juniper throws her head back laughing, then plants a kiss on your cheek and leaves a violet lipstick print. "Now you\'re marked," she says. "Everyone will know a clown got to you first."',
        'f>nb': 'You say the Count\'s final act was easily his best performance. Juniper gasps with delight and boops your nose with one gloved finger. "Oh, I like you. You\'ve got that look, like you\'re in on a joke nobody else gets." A wink. "Tell me the joke later. In private."',
        'nb>f': 'You whisper that the Count is finally the quietest person in the room. Jinx giggles behind their glove, then catches your sleeve. "You\'re mean," they say, thrilled. "Most girls are scared of me. You\'re just mean. I love that."',
        'nb>m': 'You joke that someone should check the Count for a pulse, then a punchline. Jinx laughs, soft and surprised, then leans their painted cheek against your shoulder. "Most men want to fight the clown or run from the clown," they murmur. "You want to make the clown laugh. Bold choice."',
        'nb>nb': 'You murmur that the Count was always dying for attention. Jinx bursts out laughing, then covers their mouth, eyes shining. "Oh, you\'re weird. I\'m weird too." They hook their pinky around yours. "Let\'s be weird together somewhere quieter."',
      },
    },
    arc: {
      1: {
        m: 'Jasper, wiping a smear of paint: "I was born in a trailer behind the big top. First word was \'ta-da.\' True story. Mostly true. True enough to sell tickets."',
        f: 'Juniper, picking glitter off her glove: "Ma used to say the greasepaint is armor. Put it on and nothing can touch you." A shrug. "She wasn\'t wearing any that night."',
        nb: 'Jinx, quietly: "I grew up in the carnival. The Brannigan kid and I used to sneak onto the Ferris wheel after closing. They were the only one who never asked what I was. Just who."',
      },
      3: {
        m: '"The Count bought the Carnival of Ruin for a song," Jasper says, no punchline. "Then the big top burned down for the insurance money. My whole family was asleep inside. I was out back, practicing my bow."',
        f: '"He bought us cheap and burned us for profit," Juniper says, very quietly for once. "The big top went up like paper. My family was asleep inside. I only lived because I snuck out to kiss the Brannigan kid behind the Ferris wheel."',
        nb: '"The night the big top burned, I was out back with the Brannigan kid," Jinx says. "Everyone else was asleep inside. The Count collected the insurance a week later." They smile, and it doesn\'t reach their eyes. "He sent flowers."',
      },
      5: {
        'm>f': 'Jasper takes his makeup off in front of you, slowly, until there\'s just a pale, nervous face. "Confession. I\'m terrified of the dark. Have been since the fire. The paint means no one sees me scared." He swallows. "You\'re the first girl I\'ve ever let see me scared."',
        'm>m': 'Jasper sits beside you on the stage edge, legs swinging. "Confession. I\'m terrified of the dark. The paint is so nobody sees it." He bumps his knee against yours. "In the chorus, boys like us learned to hide everything behind a smile. I don\'t want to hide behind one with you."',
        'm>nb': 'Jasper hands you his makeup sponge. "Confession. I\'m terrified of the dark. The greasepaint is so no one ever sees it." His voice cracks. "Would you take it off for me? I\'ve never let anyone."',
        'f>f': 'Juniper presses her forehead to yours, mascara running. "Confession. I\'m scared of the dark. Since the fire. The paint means no one sees me scared." A wet laugh. "I spent my whole life being the loudest girl in the room so nobody would notice I sleep with the light on. You noticed. You stayed."',
        'f>m': 'Juniper hands you a cold-cream jar. "Confession. I\'m terrified of the dark. The paint is so nobody sees me scared." She tilts her face up. "Take it off. Slowly. If you laugh at what\'s underneath, I\'ll kill you, and you know I\'m good for it."',
        'f>nb': 'Juniper curls up beside you, quiet for once. "Confession. I\'m scared of the dark. The paint is so no one sees it." She traces your hand. "Everybody wants the show. You\'re the first one who asked if I was okay afterwards."',
        'nb>f': 'Jinx holds your hand tight in the dim corridor. "Confession. I\'m terrified of the dark. The paint is so nobody ever sees." Their voice is barely a whisper. "Will you hold the candle? Just for a minute. Just you."',
        'nb>m': 'Jinx leans against you, makeup smudged. "Confession. I\'m scared of the dark. Have been since the fire. The scary clown is a costume for the scared one." A small laugh. "You make the dark less loud."',
        'nb>nb': 'Jinx wipes half their face clean and leaves the other half painted. "Confession. I\'m terrified of the dark. This is both of me, the scared one and the scary one." They look at you. "You\'re the first person who likes both halves."',
      },
    },
    confide: {
      m: 'Jasper pulls you under the stage, where it\'s dark and smells of sawdust. He\'s holding your sleeve too tightly. "No jokes. Here\'s something real."',
      f: 'Juniper wipes the painted tear from one cheek with her thumb. Underneath, the skin is wet. "No jokes, babe. Here\'s something real."',
      nb: 'Jinx takes your hand and leads you somewhere quiet, a candle cupped carefully in their other palm. "No jokes. I promise. Here."',
    },
    romance: {
      'm>f': 'At dawn Jasper scrubs off the greasepaint in the chapel font and turns to you with a face you\'ve never seen: freckles, a crooked nose, a nervous smile. "This one\'s just for you," he says. "No audience. No encore." Then, because he can\'t help himself, he pulls a paper rose from behind your ear.',
      'm>m': 'At sunrise Jasper drags you up onto the empty ballroom stage. No paint, no audience, just a lanky boy with freckles and a grin. "In every show I ever did," he says, "I had to kiss the girl in the last scene." He takes your face in his hands. "Rewrite."',
      'm>nb': 'At dawn Jasper sits on the chapel steps, face scrubbed clean, a paper crown in his hands. "Every act needs a finale," he says, and sets the crown on your head. "Turns out mine is just... staying. With you. If that\'s all right."',
      'f>f': 'At dawn Juniper scrubs off the greasepaint and turns to you, bare-faced and shy for the first time all night. "Ma always said find a girl who laughs at your worst jokes," she says. Then she grins, lipstick on her teeth again. "Joke\'s on her. I found one who tells worse ones." She kisses you, long and smudgy and violet.',
      'f>m': 'At dawn Juniper hops up onto a carousel horse in the empty garden, face scrubbed pink. "Here\'s the deal," she says. "I\'m loud, I\'m chaotic, I sleep with the light on." She holds out a hand. "And I\'m yours, if you can keep up. Ready?"',
      'f>nb': 'At sunrise Juniper paints a tiny violet heart on your cheekbone with her last bit of greasepaint. "There," she says. "Now we match." She doesn\'t put any back on her own face. "I don\'t need it today. I\'ve got you."',
      'nb>f': 'At dawn Jinx sits with you on the bell tower stairs, face washed clean, sunlight finally coming through. "First sunrise I\'ve watched in years," they say. "I usually hide from it." They lace their fingers through yours. "I don\'t want to hide anymore."',
      'nb>m': 'At sunrise Jinx scrubs off the paint and turns to you, freckled and small and smiling. "Scary clown\'s gone for the day," they say. "Just me." A pause. "Is just me okay?" You kiss them. It is.',
      'nb>nb': 'At dawn Jinx paints one half of your face to match one half of theirs, then grins. "There. Now we\'re a matched set." They lean their painted side against your painted side. "Everyone will think we\'re very strange. Good."',
    },
    reveal: {
      m: '"The Count bought the carnival and burned the big top for insurance," Jasper says, suddenly very calm. "My family was asleep inside." He bows, low and perfect. "Every great act needs a finale."',
      f: '"He burned the big top with my whole family asleep inside, for an insurance check," Juniper says, voice flat, lipstick perfect. Then the old grin flickers back. "So I gave him the best show of his life. Short run. Critics loved it."',
      nb: '"He burned the big top with everyone asleep inside," Jinx says softly, folding their gloved hands. "For money. And then he sent flowers." They look up, painted grin wide, real eyes wet. "I brought him some back."',
    },
    doom: {
      m: 'A calliope starts playing somewhere in the empty manor. Jasper offers you a balloon the color of a bruise. "Everyone always suspects the clown," he giggles. "That\'s what makes it work."',
      f: 'Juniper\'s laugh echoes down the corridor as the candles gutter out. "Aw, babe," she calls, sweet as poison. "You were looking at the wrong clown." Then the dark swallows the giggle whole.',
      nb: 'Jinx is waiting at the top of the stairs as the candles go out, painted grin glowing in the dark. "You thought the quiet one was the safe one," they say gently. "Everyone does."',
    },
  },
  {
    /* THE VAMPIRE HEIR. Full pairing-aware writing (the template for the other five).
       Keys: 'm' / 'f' / 'nb' = the suspect's gender; 'f>m' = suspect female, player male; etc.
       Lucien: the twink. Turned at 19 in 1625, looks it forever, four centuries behind the eyes.
       Lucienne: the femme. Bought immortality at Versailles in 1720 to escape a husband; beauty as armor and blade.
       Lux: born a Vesper, not made one; refused to be the family's son or its daughter. Glam, unbothered.
       Shared: the Vespers and Hollowhearts kept a 300-year pact (Hollowhearts guarded the coffins by day).
       Valentin meant to break it. Secret (not murder): the fortune has been gone since 1929. Old rivals of the Gloaming fae. */
    id: 'vampire', role: 'The Vampire Heir', sigil: '🦇', color: '#e0213f', colorName: 'Scarlet',
    keepsake: 'a ruby signet ring',
    variants: {
      m:  { name: 'Lucien Vesper',   short: 'Lucien' },
      f:  { name: 'Lucienne Vesper', short: 'Lucienne' },
      nb: { name: 'Lux Vesper',      short: 'Lux' },
    },
    likes: 'bold', hates: 'wicked',
    bio: {
      m: 'Turned at nineteen in 1625, and nineteen ever since: dark curls, a choirboy\'s face, four centuries behind the eyes. Everyone takes him for someone\'s pretty young plus-one. They only make that mistake once. Admires daring; finds crude talk beneath him.',
      f: 'Bought her immortality at Versailles in 1720 to escape a husband, and has been the most dangerous woman in every ballroom since. Silk, rubies, a red mouth, a fan she uses like a blade. Admires daring; finds crude talk beneath her.',
      nb: 'Born a Vesper, not made one, and told for two centuries to be the family\'s son or its daughter. Lux declined both, took a name that means light (a joke, for someone who can\'t see the sun), and inherited anyway. Admires daring; finds crude talk beneath them.',
    },
    greet: {
      m: [
        'Lucien is perched on the back of a velvet chaise like a bored cherub. "Detective. You\'re about to ask whose little brother I am. Don\'t. I\'m older than this house."',
        '"Four hundred years of masquerades," Lucien sighs, "and this is the first one with a decent murder."',
        'Lucien offers you a glass of something dark. "Wine. Probably. I\'d drink it before it gets ideas."',
      ],
      f: [
        'Lucienne reclines on a velvet chaise and snaps her fan shut. "Detective. You smell of rain and nerves. Come closer. I\'ll pretend not to notice either."',
        '"Three centuries of masquerades," Lucienne says, "and they still let men choose the music."',
        'Lucienne offers you a glass of something dark, red nails against the crystal. "Wine. Probably. Drink or don\'t, I won\'t be offended. Much."',
      ],
      nb: [
        'Lux lounges sideways across a throne-sized chair, one boot over the armrest. "Detective. Love the coat. Hate the frown. Sit."',
        '"My family spent two hundred years asking what I was supposed to be," Lux says. "I\'m hoping you ask better questions."',
        'Lux holds out a glass of something dark, rings on every finger. "Wine. Probably. It\'s the Count\'s, so drink it out of spite."',
      ],
    },
    question: {
      m: 'Lucien stops swinging his feet. Something very old looks out of his young face. "I have no need to lie. Lies are for people with short lives."',
      f: 'Lucienne folds her fan. "I have lied to kings, darling. I won\'t waste the skill on you."',
      nb: 'Lux sits up properly for once. "A straight answer? I\'m bad at straight, but I\'m very good at answers."',
    },
    flirt: {
      sweet: {
        m: 'You ask if he\'s all right. Lucien blinks, startled. "People don\'t ask me that. They pat my head." A small, real smile. "I\'m fine. Thank you."',
        f: 'You ask how she\'s holding up. Lucienne smiles, fangs barely showing. "Holding up? I have buried empires. But it\'s sweet that you asked."',
        nb: 'You tell Lux the glitter suits them. "I know," Lux says, delighted. "But thank you for noticing. Most people only notice the fangs."',
      },
      bold: {
        'm>f': 'You tilt your head and bare your throat. Lucien goes still as a statue, then takes your hand and kisses your knuckles, slow. "Most women look at this face and see a boy," he murmurs. "You\'re looking at the monster. Good."',
        'm>m': 'You hold his gaze a beat too long. Lucien\'s smile turns sharp. "Four hundred years ago I\'d have challenged you to a duel for that look. Now I\'m curious what else you\'re brave about." He tilts his head. "Men always assume they\'ll be the one in charge of me. Adorable."',
        'm>nb': 'You bare your throat, just slightly. Lucien\'s pupils swallow his eyes. "You\'re not afraid of me," he says, wondering. "And you\'re not playing a part for me either. I can\'t tell you how rare that is."',
        'f>f': 'You hold Lucienne\'s gaze over the fan a beat too long. She lowers it, slowly. "You\'ve looked at me twice tonight. I always notice the ones who look twice." The fan grazes your wrist. "In my day this was called a particular friendship. I\'m done being particular."',
        'f>m': 'You bare your throat, just slightly. Lucienne doesn\'t move, but the air does. "You may kiss my hand," she says. "Don\'t get ideas." A pause, a red smile. "Well. Get one."',
        'f>nb': 'You tilt your head and offer your throat. Lucienne traces the line of it with her closed fan, not quite touching. "Bold, and beautiful, and not trying to be anyone\'s anything," she murmurs. "Do you know how long I\'ve waited for a guest like you?"',
        'nb>f': 'You lean in and steal Lux\'s glass mid-sip. Lux laughs, low. "Most women at these things want me as their dangerous little secret. You just want me." They take the glass back by the stem, fingers sliding over yours. "Correct answer."',
        'nb>m': 'You hold Lux\'s stare and don\'t look away. Lux grins, all fang and glitter. "Men usually need to decide what I am before they flirt with me. You skipped that step." They tap your chin. "Efficient. Hot."',
        'nb>nb': 'You bare your throat, glitter and all. Lux laughs in surprise. "Look at us. Two people who refused the menu and ordered off it." They lean in. "Dance with me. I\'ll lead, you\'ll argue, it\'ll be perfect."',
      },
      wicked: {
        m: 'Your crude joke lands in silence. "I\'ve heard that one," Lucien says. "In 1640. It wasn\'t funny then either."',
        f: '"How very... common," Lucienne says, and turns her attention to the window.',
        nb: 'Lux winces. "Oh, babe, no. You\'re much prettier when you\'re not trying to shock me."',
      },
    },
    arc: {
      1: {
        m: 'Lucien, almost to himself: "I was nineteen when it happened. I\'d just written my first sonnet. It was terrible. I still know it by heart."',
        f: 'Lucienne, fanning herself: "Do you know why I chose this? My husband liked to say I would grow old and grateful. I declined both."',
        nb: 'Lux, twisting a ring: "My mother asked the family priest to make me a proper son. Then a proper daughter. He said I was a proper Vesper. She never forgave him."',
      },
      3: {
        m: '"The Hollowhearts guarded our coffins by day for three hundred years," Lucien says. "Valentin was the first one I couldn\'t stand. He used to pat my head. In front of guests."',
        f: '"The Hollowhearts guarded our coffins by day for three hundred years," Lucienne says. "Valentin wanted to renegotiate. Men always do, once they think a woman needs them."',
        nb: '"Three hundred years our families kept a pact," Lux says lightly. "Valentin still introduced me as \'the heir, or whatever it is.\' He couldn\'t manage three syllables."',
      },
      5: {
        'm>f': 'Lucien rests his forehead against yours. "Confession. The Vesper fortune has been gone since 1929. I\'ve lived on Valentin\'s charity and called it a pact. You\'re the first person I\'ve told. You\'re the first woman who never once called me sweet."',
        'm>m': 'Lucien laces his fingers through yours like it\'s a dare. "Confession. The fortune\'s been gone since 1929. I\'ve lived on Valentin\'s charity and called it a pact." He huffs a laugh. "In my century, men like us hid everything. I\'m tired of hiding things from you."',
        'm>nb': 'Lucien rests his head on your shoulder. "Confession. The fortune\'s been gone since 1929. I\'ve lived on Valentin\'s charity and called it a pact. I don\'t know why I can tell you. Maybe because you never needed me to be anything but this."',
        'f>f': 'Lucienne takes your hand and doesn\'t let go, right there in front of everyone. "Confession. The fortune has been gone since 1929. I live on a dead man\'s charity." She looks at your joined hands. "And for three hundred years I hid the women I loved. I am not hiding you."',
        'f>m': 'Lucienne lets you take her hand and, for once, doesn\'t take it back. "Confession. The fortune has been gone since 1929. I live on a dead man\'s charity. I have never told a man anything that could be used against me." A pause. "I\'m telling you."',
        'f>nb': 'Lucienne tucks a strand of hair behind your ear. "Confession. The fortune has been gone since 1929. Three hundred years of wearing beauty like armor, and you\'re the first one I want to take it off for." A red smile. "The armor, darling. Behave."',
        'nb>f': 'Lux pulls you behind a pillar, suddenly serious. "Confession. The fortune\'s been gone since 1929. Heir to nothing, that\'s me." They laugh softly. "You don\'t look disappointed. Why don\'t you look disappointed?"',
        'nb>m': 'Lux bumps their shoulder against yours. "Confession. The fortune\'s gone. Since 1929. I\'m the glamorous heir to one very nice coffin." A sideways glance. "And you\'re still here. Huh. You\'re still here."',
        'nb>nb': 'Lux rests their forehead against yours, glitter transferring. "Confession. The fortune\'s been gone since 1929. Everyone wanted me to be something. You just wanted me to be here." A breath. "I\'d like to stay here."',
      },
    },
    confide: {
      m: 'Lucien pulls you behind a tapestry, cool fingers on your pulse. "A secret for a heartbeat. Fair trade."',
      f: 'Lucienne draws you behind a tapestry and rests two cool fingers on your pulse. "A secret for a heartbeat, darling. Fair trade."',
      nb: 'Lux drags you behind a tapestry, giggling, then goes serious, fingers at your pulse. "Okay. A secret for a heartbeat."',
    },
    romance: {
      'm>f': 'Dawn is a death sentence for Lucien, so you draw the heavy drapes together and the room becomes an endless midnight. He sits on the edge of the bed, looking exactly nineteen and nothing like it. "Stay," he says, and it isn\'t a command. "I wrote you a sonnet. It\'s terrible. I\'d like to read it to you every night for a very long time."',
      'm>m': 'You pull the drapes shut against the dawn together. Lucien kicks off his shoes and sprawls across the bed like it\'s 1625 and he\'s just been kissed for the first time. "Four hundred years," he says, "and I\'ve never once been allowed to love a man out loud." He grins up at you. "Stay. Let\'s be very loud about it."',
      'm>nb': 'Drapes drawn, midnight forever. Lucien curls against you and says nothing for a long time. "I\'ve been looked at as a boy, a monster, an ornament," he says finally. "You look at me like I\'m just me. Stay. I have forever, and I\'d like to spend some of it being seen."',
      'f>f': 'You draw the drapes against the dawn and Lucienne laughs, low and astonished. "Three hundred years," she says, "and I have never once woken beside a woman without someone pounding on the door." She pulls you down into the velvet. "Let them pound. Stay."',
      'f>m': 'Drapes drawn, endless midnight. Lucienne lets you unclasp the rubies at her throat, which no one has been allowed to do since Versailles. "I swore I would never belong to a man," she says. "So you\'ll belong to me instead." A red smile. "Stay. I have forever, and I intend to be very demanding with it."',
      'f>nb': 'You shut out the dawn together. Lucienne traces your face like she\'s memorizing it for the next three centuries. "Everyone wanted me as a prize," she murmurs. "You wanted me as a person. Stay. I\'ll teach you which fork is for oysters, and you\'ll teach me how to be happy."',
      'nb>f': 'Drapes drawn. Lux flops back onto the bed, glitter everywhere, and holds out a hand. "So. I\'m broke, I\'m nocturnal, and my family thinks I\'m a phase that\'s lasted two hundred years." A crooked grin. "Stay anyway?"',
      'nb>m': 'You pull the drapes shut. Lux grins up at you from the pillows. "Broke, nocturnal, two centuries of being called a phase. Honestly, what a catch." Their hand finds yours. "Stay. I promise to be exhausting in the best way."',
      'nb>nb': 'Drapes drawn, the two of you a tangle of velvet and glitter. "My family wanted an heir in one of two shapes," Lux murmurs. "Look at us. Neither. Both. Ours." They kiss your knuckles. "Stay. I have forever, and I want to spend it with someone who gets it."',
    },
    reveal: {
      m: '"He was going to sell my coffin to a museum," Lucien says, swinging his feet. "With a little placard. \'Boy, seventeenth century.\' Boy." He smiles, all fang. "I regret nothing but the stain on the carpet."',
      f: '"Three hundred years of pact, and he meant to sell my coffin to a museum and my secrets to the papers," Lucienne says, smoothing her gloves. "Men always think a woman alone is a woman for sale." A red smile. "I regret nothing but the stain on the carpet."',
      nb: '"He was going to sell the family coffins to a museum," Lux says. "Mine was labeled \'Unknown.\' Two hundred years and he still couldn\'t be bothered." They hold out their wrists, rings glittering. "Worth it. Mostly."',
    },
    doom: {
      m: 'The drapes are drawn when you wake, and Lucien is sitting at the foot of the bed, swinging his feet like a bored child. "You thought I was harmless," he says gently. "Everyone does. That\'s the trick."',
      f: 'The drapes are drawn when you wake, and Lucienne is at the foot of the bed, patient as a portrait. "You were so close, darling," she says. "I\'ll make sure no one ever forgets you."',
      nb: 'The drapes are drawn when you wake. Lux is perched on the windowsill, the sunrise held back by one velvet curtain. "I liked you," they say, and sound like they mean it. "That\'s the worst part, isn\'t it?"',
    },
  },
  {
    /* THE UNSEELIE ROYAL. Full pairing-aware writing.
       Elowen: the femme. Ethereal menace; never raises her voice, never needs to.
       Caelan: pretty, imperious prince, used to obedience and baffled by anyone who won't give it.
       Wren: neither prince nor princess; their court called them Sovereign, because no other word fit.
       Shared: they cannot lie, but they can mislead. The Count swore a bargain on his name and broke it.
       Secret (not murder): exiled from their own court. The crown is a memory. Old rivals of the Vesper vampires. */
    id: 'fae', role: 'The Unseelie Royal', sigil: '🌙', color: '#2fbf6a', colorName: 'Emerald',
    keepsake: 'a petal from a crown of thorns',
    variants: {
      m:  { name: 'Prince Caelan Gloaming',   short: 'Caelan' },
      f:  { name: 'Princess Elowen Gloaming', short: 'Elowen' },
      nb: { name: 'Sovereign Wren Gloaming',  short: 'Wren' },
    },
    likes: 'wicked', hates: 'sweet',
    bio: {
      m: 'A prince of the Unseelie Court who has never once been told no, and finds the experience fascinating. Beautiful the way a knife is beautiful. He cannot lie, or so he says. Delights in dark mischief; finds sweetness cloying.',
      f: 'A princess of the Unseelie Court who speaks softly, smiles slowly and has never needed to raise her voice. Moths follow her. So do men, and they rarely come back. She cannot lie, or so she says. Delights in dark mischief; finds sweetness cloying.',
      nb: 'The Unseelie Court had no word for what Wren was, so it made one: Sovereign. Neither prince nor princess, older than the hedge maze and twice as winding. They cannot lie, or so they say. Delight in dark mischief; find sweetness cloying.',
    },
    greet: {
      m: [
        'Caelan is eating a pomegranate seed by seed, as though the masquerade were arranged for him. "Ah. The mortal with questions. You may approach."',
        '"In my court, guests kneel," Caelan says, studying you. "You haven\'t. I can\'t decide if that\'s rude or interesting."',
        'Caelan offers you a seed on his fingertip, then takes it back. "No. That would be cheating. I want you to stay because you choose to."',
      ],
      f: [
        'Elowen doesn\'t look up from the roses. "You walk loudly, detective. I like that. It means you\'re not afraid of me yet."',
        'Moths circle Elowen\'s thorned crown. "A mortal investigating a murder in a house full of monsters," she says softly. "How brave. How brief."',
        '"Ask me anything," Elowen murmurs, "but phrase it carefully. My kind answer exactly what is asked."',
      ],
      nb: [
        'Wren is sitting in the fountain\'s edge with bare feet in the water. "Detective. Sit. The water\'s cold and honest, which is more than I can say for the guests."',
        '"Everyone here wants something," Wren says, tilting their head. "You want the truth. That\'s the most dangerous wish in the house."',
        'Wren turns a pomegranate in long fingers. "I won\'t offer you a seed. I like you too much to keep you."',
      ],
    },
    question: {
      m: 'Caelan sets down the pomegranate. "I cannot lie. Remember that, mortal. It will matter more than you think."',
      f: 'Elowen\'s eyes go too bright. "I cannot lie, sweet thing. But listen to exactly what I say. Not what you hope I said."',
      nb: 'Wren\'s smile thins. "I cannot lie. I can only choose what\'s true enough. Listen closely."',
    },
    flirt: {
      sweet: {
        m: 'You tell Caelan he\'s beautiful. He sighs. "Everyone tells me that. Honey and compliments. Mortals think that\'s how you catch us. It\'s how you catch flies."',
        f: 'You offer Elowen a gentle compliment. She wrinkles her nose. "Sugar. How quaint. In my court we feed sugar to the horses."',
        nb: 'You tell Wren they look lovely in the moonlight. "I know," Wren says, bored. "The moon is very flattering. Try saying something it couldn\'t."',
      },
      wicked: {
        'm>f': 'You lean close and suggest the Count got exactly the ending he deserved. Caelan laughs like breaking glass and catches your chin in two fingers. "Oh, I like you. Women usually beg me for mercy. You\'re asking me for an accomplice."',
        'm>m': 'You murmur that you\'d have let the Count bleed slower. Caelan goes perfectly still, then smiles like a cat finding a door left open. "A man with teeth. In my court I\'d have you as a rival." His eyes drop to your mouth. "Here I\'ll settle for something else."',
        'm>nb': 'You tell Caelan the corpse improved the decor. He tilts his head, delighted. "You\'re not afraid, and you\'re not trying to be anyone\'s anything. In Faerie we\'d call you a wild thing." He steps closer. "I collect wild things."',
        'f>f': 'You whisper that the Count looked better as a centerpiece. Elowen\'s laugh is soft as moth wings against your ear. "Oh, you\'re wicked. I knew it when you looked at me across the ballroom." Her fingertip traces your wrist. "Women like us always recognize each other."',
        'f>m': 'You suggest the Count got exactly the ending he deserved. Elowen laughs like breaking glass. "How delicious. Most men try to rescue me." Her voice drops to a whisper. "You\'d rather help me bury the body. I could keep you."',
        'f>nb': 'You murmur a dark joke about the Count\'s last waltz. Elowen smiles slowly. "You don\'t flatter, and you don\'t flinch. Neither man nor maiden, just a delightful little menace." She brushes a thorn petal across your cheek. "My favorite kind."',
        'nb>f': 'You tell Wren the Count died the way he lived: a disappointment. Wren laughs, startled and real. "Most women want me to be their fairy tale. You want to be my villain." They take your hand. "Yes. Let\'s."',
        'nb>m': 'You lean in and say the Count\'s scream was the best music of the night. Wren grins, sharp as a hedge thorn. "Men usually try to decide what I am before they flirt with me. You just matched my mischief." Their fingers hook into your collar. "Clever."',
        'nb>nb': 'You whisper a wicked joke about the Count\'s soul. Wren laughs into your shoulder. "Look at us. Two creatures nobody had a word for." Their forehead tips against yours. "We\'ll make our own words. Starting with mine."',
      },
      bold: {
        m: 'You take Caelan\'s hand without asking. He raises a brow. "In my court, those who take without asking lose fingers." He doesn\'t pull away. "Luckily, I\'m merciful tonight."',
        f: 'You take Elowen\'s hand. She looks at your fingers as if they were an interesting insect. "Bold. Bold is close to wicked. Not quite there."',
        nb: 'You step close to Wren. They don\'t step back. "Brave," Wren says. "Brave is nice. I prefer brave with a little poison in it."',
      },
    },
    arc: {
      1: {
        m: 'Caelan, toying with a moth: "In my court, nobody ever told me no. I didn\'t know how much I wanted someone to."',
        f: 'Elowen, softly: "I have never raised my voice. Not once in nine hundred years. My mother said a princess who shouts has already lost."',
        nb: 'Wren, watching the water: "They argued for a century over whether to call me prince or princess. I settled it by refusing to answer to either."',
      },
      3: {
        m: '"Valentin swore a bargain on his name," Caelan says. "A year of his children\'s laughter for a year of my court\'s luck. He broke it. A Hollowheart, breaking a fae bargain." He smiles thinly. "I\'d nearly admire it."',
        f: '"Valentin swore on his name," Elowen says, very quietly. "He broke it. In my court that carries a price." She smooths her gown. "And the Vespers have owed my family a debt since 1611. This house is full of unpaid things."',
        nb: '"Valentin made me a promise on his name," Wren says, "then laughed about it with a Vesper. Our families have hated each other since 1611." They shrug. "Old grudges are the only ones worth keeping."',
      },
      5: {
        'm>f': 'Caelan lets the crown slip off his head into your hands. "Confession. I am no prince anymore. My court cast me out a year ago. This crown is a memory I wear so no one asks." He looks at you. "You\'re the first woman I\'ve told. I find I want you to know who I really am."',
        'm>m': 'Caelan takes your hand and sets the thorned crown on your head instead, laughing at your face. "Confession. I was exiled a year ago. That crown is a memory." His smile softens. "In my court, a prince could have any man he wanted, as long as no one knew. I\'d like everyone to know."',
        'm>nb': 'Caelan sits beside you in the grass, crown in his lap. "Confession. I\'m exiled. Have been for a year. The crown is a memory." He turns it over. "You never wanted a prince. You wanted whatever I am under this. I\'d like to find out too."',
        'f>f': 'Elowen sets her crown on the grass between you. "Confession. My court exiled me. The crown is only a memory." Her voice is barely a breath. "They exiled me for loving a mortal woman. I swore never again." Her fingers find yours. "I am, apparently, a liar after all."',
        'f>m': 'Elowen lifts the crown from her hair and lets you hold it. "Confession. I was exiled from my court a year ago. This is a memory, nothing more." She meets your eyes. "I have never let a man see me without it. Don\'t make me regret it."',
        'f>nb': 'Elowen rests her crown on your head and studies the effect. "Confession. My court cast me out. The crown is a memory." A slow, rare smile. "It suits you better. Everyone else wanted my title. You only ever wanted my company."',
        'nb>f': 'Wren tosses the crown into the fountain and watches it sink. "Confession. I\'ve been exiled for a year. Sovereign of nothing." They look at you. "You don\'t look disappointed. Most women wanted the fairy tale. You only wanted me."',
        'nb>m': 'Wren spins the crown on one finger. "Confession. Exiled. A year now. Sovereign of exactly one fountain." They smirk. "You\'re still here. Most men leave when the crown comes off. You leaned in."',
        'nb>nb': 'Wren sets the crown between you like a dare. "Confession. I\'m exiled. Sovereign of nothing." They laugh softly. "My court never had a word for me. I think you might be the word."',
      },
    },
    confide: {
      m: 'Caelan pricks his thumb on a thorn and presses the drop to your lips before you can stop him. "A small bargain. Now I owe you a truth."',
      f: 'Elowen draws you into the shadow of the roses and touches a thorn to your lip, gentle as a kiss. "A bargain, sweet thing. Now I owe you a truth."',
      nb: 'Wren pricks their finger and paints a single red dot on your wrist. "There. A bargain. I owe you a truth now, and I always pay."',
    },
    romance: {
      'm>f': 'At sunrise Caelan leads you to the rose garden, where the hedge parts onto a road no map has ever shown. "Come with me," he says. "A year and a day. Or forever. You name the terms." He kneels, which a prince of the Unseelie Court has never done. "That is the most generous thing I have ever said."',
      'm>m': 'At sunrise Caelan finds you at the maze\'s heart and offers his hand like a challenge. "There\'s a road behind the roses that leads home. Not my old home. A new one." He laces his fingers through yours. "My court made me hide what I wanted. Walk it beside me, in daylight."',
      'm>nb': 'The hedge parts at dawn onto a silver road. Caelan doesn\'t command; he asks. "Come with me. No titles, no court, no words anyone chose for us." He brushes your knuckles with his lips. "Just you, and a prince with nothing left but you."',
      'f>f': 'At dawn Elowen takes your hand and the hedge maze opens like a held breath. "Last time I loved a woman, my court made me choose," she whispers. "I chose wrong." She steps onto the hidden road and pulls you with her. "Not this time. A year and a day. Or forever. You choose."',
      'f>m': 'At sunrise Elowen leads you to the rose garden, where the hedge parts onto a road that isn\'t on any map. "Come with me," she says softly. "A year and a day. Or forever. I\'ll let you name the terms." She smiles. "Be warned. I always collect."',
      'f>nb': 'The roses open as Elowen takes your face in cool hands. "Everyone wanted the princess," she murmurs. "You wanted the creature underneath." The hidden road shimmers behind her. "Walk with me. I promise to be beautiful and dreadful and entirely yours."',
      'nb>f': 'At dawn Wren kicks off their boots and steps onto the silver road behind the roses. "So. I\'m exiled, ancient and very bad at being anyone\'s fairy tale." They hold out a hand. "Come anyway? I\'ll show you the parts of Faerie no one survives. Mostly."',
      'nb>m': 'The hedge parts onto a road made of moonlight. Wren grins over their shoulder. "Exiled. Penniless. Terrible at rules. Honestly, what a catch." They hold out a hand. "Coming? I promise to be trouble in all the ways you like."',
      'nb>nb': 'At dawn Wren leads you to the silver road and stops at its edge. "My court spent a century deciding what I was. You never asked." They slip their hand into yours. "Let\'s go somewhere with no words for us at all, and invent better ones."',
    },
    reveal: {
      m: '"He swore on his name and broke his word," Caelan says, as if explaining the weather. "In my court that carries a price. I collected it." He tilts his head. "I told you I couldn\'t lie. I never said I couldn\'t mislead."',
      f: '"He swore on his name," Elowen says softly, never raising her voice. "He broke it. I collected." She folds her hands. "I told you I cannot lie, sweet thing. You simply never asked the right question."',
      nb: '"He swore on his name and laughed while he broke it," Wren says. "So I took the name back. With interest." They hold out their wrists. "I never lied to you once. Isn\'t that the cruelest part?"',
    },
    doom: {
      m: 'The roses close their petals as Caelan draws you into the hedge maze. "You should have phrased your questions more carefully," he murmurs. The path behind you is already gone.',
      f: 'Elowen leads you into the maze without a word. When you finally turn, she is gone, and so is the way out. Far off, softly, you hear her laugh.',
      nb: 'Wren walks you to the fountain at dawn and presses a pomegranate seed into your palm. "I liked you," they say. "Truly. That\'s why I\'m keeping you." The maze closes behind you both.',
    },
  },
  {
    /* THE WEREWOLF. Full pairing-aware writing.
       Sloane: butch. Work boots, forearms, carries lost lambs home in the snow.
       Silas: bear. Broad, bearded, soft-hearted, frightened of his own strength.
       Sage: scruffy, earthy, shy. Speaks more easily to dogs than people.
       Shared: the Count's groundskeeper. He kept them caged on full moons and called it charity.
       Tie: has loved the Fallen Angel from a distance for years.
       Secret (not murder): they remember everything from the full moons. They always have. */
    id: 'wolf', role: 'The Werewolf', sigil: '🐺', color: '#e3b53a', colorName: 'Gold',
    keepsake: 'a wolf-tooth cord',
    variants: {
      m:  { name: 'Silas Wolfe',  short: 'Silas' },
      f:  { name: 'Sloane Wolfe', short: 'Sloane' },
      nb: { name: 'Sage Wolfe',   short: 'Sage' },
    },
    likes: 'sweet', hates: 'wicked',
    bio: {
      m: 'The Count\'s groundskeeper: built like a barn door, all beard, flannel and apology. Silas once carried a fallen stag a mile so it could die somewhere warm. Tonight is a blood moon, and he can\'t account for the last hour. Softens for gentleness; flinches at cruelty.',
      f: 'The Count\'s groundskeeper. Work boots, rolled sleeves, forearms like fence posts, and a habit of carrying lost lambs home through the snow. Sloane doesn\'t do parties. Tonight is a blood moon, and she can\'t account for the last hour. Softens for gentleness; has no patience for cruelty.',
      nb: 'The Count\'s groundskeeper, with burrs in their hair and dirt under their nails, more at ease with the hounds than the guests. Sage talks to the garden when they think no one\'s listening. Tonight is a blood moon, and they can\'t account for the last hour. Softens for gentleness; shrinks from cruelty.',
    },
    greet: {
      m: [
        'Silas is wedged into a ballroom chair two sizes too small, holding a teacup like it might shatter if he breathes. "Sorry. I don\'t... I\'m not usually allowed in the house."',
        'Silas\'s eyes catch the candlelight like an animal\'s. He looks away fast. "Moon\'s loud tonight. If I\'m short with you, it\'s not you. Promise."',
        '"I found the Count first," Silas says quietly, turning his cap in his huge hands. "I keep smelling it. Iron and roses."',
      ],
      f: [
        'Sloane leans in the doorway, arms folded, boots muddy on the marble. "You\'re the detective. Good. Somebody in this house should be doing actual work."',
        'Sloane\'s eyes flash gold for half a second. She rolls her shoulders like she\'s shrugging off a coat. "Blood moon. Ignore the eyes. Everyone else does."',
        '"I found him," Sloane says flatly. "Iron and roses. I can still smell it. So no, I\'m not dancing."',
      ],
      nb: [
        'Sage is half-hidden behind a potted fern, feeding canapés to a wolfhound. "Oh. Hi. He\'s not supposed to be in here either. Don\'t tell."',
        'Sage\'s eyes shine gold in the dark of the alcove. "Sorry. The moon. It makes everything... loud. You\'re quiet, though. That\'s nice."',
        '"I found him first," Sage whispers. "I keep smelling it. Iron and roses. I don\'t think I\'ll ever stop."',
      ],
    },
    question: {
      m: 'Silas sets the teacup down very carefully. "I don\'t remember everything," he says. "But what I remember, I\'ll tell you straight. I\'m not good at lying. Never had the face for it."',
      f: 'Sloane cracks her knuckles. "Ask. I don\'t do riddles and I don\'t do flattery. You\'ll get the truth, and you won\'t like how it\'s phrased."',
      nb: 'Sage pulls at a loose thread on their sleeve. "Okay. Ask slow, please. I\'ll tell you true. I just... need a second sometimes."',
    },
    flirt: {
      sweet: {
        'f>f': 'You tell Sloane there\'s nothing to be afraid of, not with you. She laughs once, surprised. "Afraid? Sweetheart, I\'m the one who opens the jar." But she uncrosses her arms, and when you take her calloused hand she lets you, and her thumb starts tracing your knuckles like she doesn\'t notice she\'s doing it.',
        'f>m': 'You tell Sloane she doesn\'t have to be tough all the time. She snorts. "Says the man in a borrowed waistcoat." Then, quieter, looking at your hand on her sleeve: "Nobody ever says that to me. They just hand me the heavy end."',
        'f>nb': 'You brush a bit of straw from Sloane\'s collar and tell her she\'s doing fine. She goes very still, then laughs under her breath. "You\'re dangerous. You know that? Gentle\'s my weak spot." She doesn\'t move away.',
        'm>f': 'You take Silas\'s enormous hand in both of yours and tell him he doesn\'t have to be afraid of himself. His breath shakes out of him. "Everyone\'s always scared I\'ll break something," he says. "You\'re holding on like I\'m the thing that might break."',
        'm>m': 'You straighten Silas\'s crooked collar and let your hand rest on his chest a second longer than you need to. He goes pink to the tips of his ears. "Most men look at me like I\'m a wall to climb or a fight to win," he mumbles. "You\'re just... being nice. I don\'t know what to do with nice."',
        'm>nb': 'You tell Silas he\'s the gentlest person at the party. He blinks at you, eyes going gold and soft. "I\'m the biggest thing in every room," he says. "Nobody ever says gentle. Can you... say it again?"',
        'nb>f': 'You crouch beside Sage and scratch the wolfhound\'s ears without a word. After a long moment Sage leans their shoulder against yours. "Most people talk at me," they whisper. "You just sat down. That\'s the nicest thing anyone\'s done all night."',
        'nb>m': 'You tell Sage they have kind eyes, even gold ones. They duck their head, smiling into their collar. "You\'re not supposed to say that to the werewolf," they murmur. "Now I\'m going to think about it all night."',
        'nb>nb': 'You pick a burr out of Sage\'s hair and tuck the strand behind their ear. They go still, then lean into your hand like a cat finding sunlight. "Oh," Sage says. "Oh, that\'s... yeah. Do that again."',
      },
      bold: {
        m: 'You step right into Silas\'s space. He doesn\'t step back, but he doesn\'t breathe either. "You\'re not scared of me," he says, wondering. "Huh. That\'s new."',
        f: 'You plant yourself in front of Sloane and hold her stare. Her mouth twitches. "Bold. I like bold." A beat. "I\'d like it better if you meant it gently."',
        nb: 'You lean in close. Sage\'s eyes go wide and gold. "That\'s... a lot of you all at once," they whisper. "Not bad. Just a lot. Maybe slower?"',
      },
      wicked: {
        m: 'You joke that he probably ate the Count. Silas flinches like you struck him. "That\'s not funny," he says, very quietly. "Not tonight. Not to me."',
        f: 'You make a crack about dog collars. Sloane\'s jaw tightens. "Careful. I\'ve put down things that bit for less."',
        nb: 'Your dark joke lands wrong. Sage curls in on themself, eyes on the floor. "Oh. You\'re one of those," they whisper, and the wolfhound growls at you.',
      },
    },
    arc: {
      1: {
        m: 'Silas, rubbing the back of his neck: "When I was a kid I broke my brother\'s arm without meaning to. Just grabbed him too hard. I\'ve been holding everything like eggshells ever since."',
        f: 'Sloane, staring at her boots: "First time I turned, I was fifteen. Woke up in a sheep pen. Every sheep alive, curled up around me like I was one of them. Nobody believes that part."',
        nb: 'Sage, very quietly: "When I was little I thought the moon was talking to me. Turns out it was. It just never says anything kind."',
      },
      3: {
        m: '"The Count kept a cage in the cellar," Silas says. "For full moons. Called it charity. I thanked him every month for eleven years." His hands curl. "I\'d lock myself in. He\'d check the bolt. Every time."',
        f: '"He kept a cage in the cellar for me," Sloane says. "Full moons. Told the guests I was \'a project.\' I fixed his roof, his fences, his drains. And every month he watched me walk into that cage and called it kindness."',
        nb: '"There\'s a cage in the cellar," Sage murmurs. "Mine. For the full moon. He used to bring guests down to look. Like a menagerie." They swallow. "I\'d hide my face in the straw."',
      },
      5: {
        'f>f': 'Sloane pulls you out onto the frozen terrace and doesn\'t let go of your hand. "Two things. One: I remember everything from the full moons. Always have. Told everyone I didn\'t, because remembering\'s worse." Her thumb moves over your wrist. "Two: I\'ve been carrying a torch for that angel for years. Watched from the garden like a fool. But it\'s your hand I\'m holding." A crooked, rare smile. "Figured I\'d better say it before I lose my nerve."',
        'f>m': 'Sloane walks you out under the moon and finally looks at you straight. "Confession. I remember every full moon. Every one. Told everyone I didn\'t." She exhales. "And I spent years mooning over that angel from the potting shed. Then you showed up and treated me like I wasn\'t the heavy end of everything. Don\'t make me say it twice."',
        'f>nb': 'Sloane sits beside you on the cold steps, shoulder to shoulder. "Truth? I remember every full moon. All of it. Always have." She bumps your knee with hers. "And I used to watch the angel from across the garden like a lovesick dog. Haven\'t thought about them once since you sat down." A low laugh. "Funny how that works."',
        'm>f': 'Silas sits down on the steps so he\'s finally eye-level with you. "I lied," he says. "I remember all of it. Every full moon. I always have." His big hand covers yours, careful as a bird. "And I spent years watching the angel from the garden, too scared to say hello. I\'m not scared of you. That\'s the strangest thing that\'s ever happened to me."',
        'm>m': 'Silas leans his forehead against yours, beard rough, voice shaking. "I remember the moons. All of them. I told everyone I didn\'t." He laughs, wet. "And I\'ve been in love with the angel for years without saying a word, because men like me in places like this don\'t get to say a word. But I\'m saying it to you. I don\'t want to be quiet anymore."',
        'm>nb': 'Silas pulls his coat around both of you against the cold. "Confession," he rumbles. "I remember every full moon. Always have." He hesitates. "And I loved the angel from the potting shed for years. Never said hello. With you I keep saying everything. I can\'t seem to stop."',
        'nb>f': 'Sage leads you to the rose garden and kneels in the frost, picking at the dirt. "I lied. I remember the full moons. Every one." They look up at you, eyes gold. "I used to watch the angel from behind the hedges. Wrote them letters I burned. I don\'t want to burn anything I write to you."',
        'nb>m': 'Sage sits with you in the doghouse doorway, the wolfhound snoring between you. "I remember the moons," they whisper. "All of them. I always have." They twist the wolf-tooth cord in their fingers. "I loved the angel from a distance for years. I don\'t want to love you from a distance. Is that... okay?"',
        'nb>nb': 'Sage curls up next to you on the cold garden bench, knees tucked up, head on your shoulder. "I remember the full moons. Every single one. I lied to everyone." A long breath. "I used to watch the angel and think nobody would ever look at me like that. You do. You look at me like that."',
      },
    },
    confide: {
      m: 'Silas walks you out into the cold where the moon can see you both, and stands so his shadow covers you from the wind. "I remember more than I said," he murmurs. "I\'ll tell you. Just you."',
      f: 'Sloane jerks her head toward the garden door. Outside, the frost crunches under her boots. "Off the record," she says. "Because you\'ve been decent to me. That\'s rarer than you\'d think."',
      nb: 'Sage takes your hand and tugs you behind the kennels, where the hounds sleep in a warm pile. "I remember more," they whisper. "I\'ll tell you. But only here. Only you."',
    },
    romance: {
      'f>f': 'The blood moon sets and Sloane goes still in your arms as the wild drains out of her. When she finally looks up her eyes are just brown again, and she laughs, rough and astonished. "Every month," she says. "It happens every month." You tell her you\'ll be there every month. Sloane swings you up into her arms like you weigh nothing, boots crunching on the frost, and carries you home the way she carries lost lambs: like she\'ll fight the whole winter for you.',
      'f>m': 'Dawn comes up pink over the frozen grounds. Sloane leans against the stable door, arms crossed, trying to look like she isn\'t waiting for you. "There\'s a cottage at the edge of the woods," she says. "Leaky roof. Too many dogs. Full moons are rough." She holds out a calloused hand. "I\'ll fix the roof. You stay. Deal?"',
      'f>nb': 'The moon sets and Sloane sits beside you in the dewy grass, shoulders finally loose. "Every month," she says. "It\'s going to happen every month." You tell her you know, and you\'ll stay anyway. She looks at you for a long moment, then pulls you into her lap and tucks her chin over your head. "Then you\'re stuck with me," she says gruffly. "And the dogs. Mostly the dogs."',
      'm>f': 'The blood moon sets and Silas shakes in your arms as the wildness leaves him. When he finally looks up his eyes are just eyes again, wet and astonished. "Every month," he whispers. "It happens every month." You tell him you\'ll be there every month. Silas laughs, a big helpless sound, and wraps himself around you so carefully it\'s like being held by a mountain that\'s learned to be gentle.',
      'm>m': 'Sunrise finds the two of you on the stable roof, Silas\'s coat around your shoulders, his beard scratchy against your temple. "The Count told me nobody would ever want a man like me," he says. "Too big. Too much. Too dangerous." You turn and kiss him, slow, and feel him melt like snow. "Every month," he murmurs against your mouth. "You\'ll stay every month?" Every month, you tell him. He holds on like he finally believes it.',
      'm>nb': 'The moon sets and Silas sinks onto the garden bench, exhausted, leaning into you like a tired bear into a sunny hillside. "Every month," he says. "It happens every month." You tell him you\'ll be there. He takes your hand in both of his, so careful, and just holds it while the sun comes up. "I\'m going to build us a house," he says. "With a very strong door. And a very big bed. For the dogs. And us."',
      'nb>f': 'At dawn Sage leads you to the walled garden where nothing grows but the things they\'ve planted. "I grew these for the angel," they admit, touching a white rose. "Years of them." Then they pick one, cut the thorns away with their teeth, and tuck it behind your ear. "Every month the moon takes me," they whisper. "Every other day, I\'m yours. If you want."',
      'nb>m': 'The moon sets and Sage curls against your side in the hay of the empty stable, the hounds piled around you both. "Every month," they mumble sleepily. "It happens every month." You tell them you\'ll be there. Sage smiles without opening their eyes and burrows closer. "Good," they whisper. "You\'re warm. You\'re the warmest thing I\'ve ever found."',
      'nb>nb': 'Sunrise. Sage leads you down to the cellar and, together, the two of you drag the cage out into the light and leave it rusting in the roses. "Every month," Sage says. "It still happens every month." You tell them you know. You\'ll be there. Sage laughs, bright and sudden, and kisses you with dirt on their hands and sun in their hair. "No more cages," they whisper. "Just us."',
    },
    reveal: {
      m: '"He kept me in a cage on full moons and called it charity," Silas says, his voice breaking. "Eleven years. Tonight he forgot to lock it." He looks down at his enormous hands. "I didn\'t forget. I remember everything. That\'s the worst part."',
      f: '"Charity," Sloane spits. "He kept me in a cage every full moon and charged guests to watch. Tonight he left it open to make a point." She doesn\'t fight the irons. "I made one too. And I remember every second of it."',
      nb: '"He kept me in a cage on full moons and called it charity," Sage whispers. "He used to bring people down to look at me." They hold out their dirty, shaking hands. "Tonight he forgot the lock. I didn\'t forget anything. I never do."',
    },
    doom: {
      m: 'A howl rises from the grounds as the moon sets. Silas is waiting by the gate, shaking, enormous and gentle and utterly lost. "I\'m sorry," he whispers. "I\'m so sorry. You were kind to me."',
      f: 'Sloane is waiting by the gate when the moon goes down, arms crossed, eyes still gold. "You were good to me," she says roughly. "Wish you\'d been faster." She doesn\'t look back as she walks into the trees.',
      nb: 'The hounds start howling as the moon sets. Sage is waiting by the kennels, tears on their dirty cheeks. "I\'m sorry," they whisper. "You sat with me. Nobody ever sits with me."',
    },
  },
];

KMK.WEAPONS = [
  { id: 'dagger',     name: 'Silver Dagger',     icon: '🗡️' },
  { id: 'rose',       name: 'Nightshade Rose',   icon: '🥀' },
  { id: 'garrote',    name: 'Velvet Garrote',    icon: '🎀' },
  { id: 'chain',      name: 'Iron Chain',        icon: '⛓️' },
  { id: 'candelabra', name: 'Cursed Candelabra', icon: '🕯️' },
  { id: 'chalice',    name: 'Poisoned Chalice',  icon: '🍷' },
];

KMK.ROOMS = [
  { id: 'ballroom', name: 'Ballroom',    icon: '🎭', desc: 'Masked dancers frozen mid-waltz, a string quartet that hasn\'t stopped playing.' },
  { id: 'crypt',    name: 'Crypt',       icon: '⚰️', desc: 'Hollowheart ancestors in stone, and one coffin lid not quite closed.' },
  { id: 'garden',   name: 'Rose Garden', icon: '🌹', desc: 'Black roses under a blood moon, a hedge maze that shifts when you blink.' },
  { id: 'library',  name: 'Library',     icon: '📚', desc: 'Ladders into darkness, a fire burning low, one book still warm from a hand.' },
  { id: 'chapel',   name: 'Chapel',      icon: '⛪', desc: 'Stained glass saints with their eyes scratched out. The font is dry.' },
  { id: 'tower',    name: 'Bell Tower',  icon: '🔔', desc: 'The bell that rang midnight, a long drop, a cold wind that whispers names.' },
];

/* The player's look: nine head-and-shoulders portraits (art/player/<id>.jpg), three per gender.
   Any player can pick any look; the ones matching their pronouns are shown first. */
KMK.LOOKS = [
  { id: 'f1', g: 'f', label: 'Femme' },     { id: 'f2', g: 'f', label: 'Butch' },      { id: 'f3', g: 'f', label: 'Curvy' },
  { id: 'm1', g: 'm', label: 'Bear' },      { id: 'm2', g: 'm', label: 'Pretty boy' }, { id: 'm3', g: 'm', label: 'Silver fox' },
  { id: 'nb1', g: 'nb', label: 'Sharp' },   { id: 'nb2', g: 'nb', label: 'Soft' },     { id: 'nb3', g: 'nb', label: 'Striking' },
];

/* Floor plan of Hollowheart Manor (a 3-column grid; the Grand Hall in the middle opens onto every room).
   Guests wander only through DOORS, one room at a time. */
KMK.MANOR = {
  grid: { tower: '1 / 1', chapel: '1 / 2', library: '1 / 3', crypt: '2 / 1', ballroom: '2 / 3', garden: '3 / 1 / 4 / 4' },
  doors: { tower: ['chapel', 'crypt'], chapel: ['tower', 'library'], library: ['chapel', 'ballroom'],
           crypt: ['tower', 'garden'], ballroom: ['library', 'garden'], garden: ['crypt', 'ballroom'] },
};

/* Clue text. Room evidence is always true. Testimony from innocents is true;
   the killer's testimony is a lie dressed up the same way. */
KMK.CLUES = {
  roomSuspect: 'Tucked in the shadows of the {room} you find {keepsake}, {other}\'s, dropped at the very stroke of midnight, far from the Count. {Other_they} couldn\'t have done it.',
  roomWeapon:  'In the {room} you find the {weapon}, clean and cold, dust undisturbed. It wasn\'t used tonight.',
  roomRoom:    'The butler\'s key ledger, hidden in the {room}, shows the {room2} was locked from eleven until dawn. Nobody died there.',
  saySuspect:  '"{other} was with me when the bell rang midnight. Whatever else {other_they} {other_is}, {other_they} {other_is} not the killer."',
  sayWeapon:   '"The {weapon}? It was locked in the trophy case all night. I saw it there myself."',
  sayRoom:     '"I was in the {room2} when the bell rang. Nobody died there, trust me."',
};

KMK.PROLOGUE = [
  'The invitation came sealed in black wax: <em>The Blood Moon Masquerade. Hollowheart Manor. Midnight. Come as your darkest self.</em>',
  'At the twelfth chime of the tower bell, the music stopped. Count Valentin Hollowheart lay dead, and the doors would not open until dawn.',
  'Six guests. Six secrets. Every one of them is looking at you like you\'re dessert. And one of them is a murderer.',
  'Find the killer, the weapon and the room before the candles burn out. Fall for whoever you like. Just try not to fall for the wrong one.',
];
