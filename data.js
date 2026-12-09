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
      m: 'Azrael fell for love. A mortal girl in a plague year stole his heart, and he broke several vows to stay with her. He still visits her grave from time to time, these many years later. The pristine white feathers of his wings turned raven black with his grief, and he\'s been apologizing to someone ever since. Melts for tenderness; flinches when grabbed.',
      f: 'Seraphine fell because she would not kneel, and she has not knelt since. Silver hair, an ivory gown, black wings folded like a cloak of office. Long ago, she occupied a throne, and she carries herself like she holds one still. Melts for tenderness; strikes back when grabbed.',
      nb: 'Ash fell for asking one question too many, and still asks them, softly, of everyone. Ash-grey hair, softspoken, wings that drift feathers like snow. Melts for tenderness; goes very quiet when grabbed.',
    },
    greet: {
      m: [
        'Azrael watched you over the rim of a glass he never drank from. "Forgive me, I was staring. I do that with people who look like they might be kind."',
        'Ash drifted from Azrael\'s wings like snow. "Ask your questions, detective. I have eternity, and you only have until dawn. That seems unfair to you."',
        '"Heaven had better music," Azrael murmured, "but no one there ever looked at me the way you\'re looking at me now. Suspiciously. It\'s refreshing."',
      ],
      f: [
        'Seraphine did not turn when you approached. "You may stand there," she said. "Most mortals wait for permission to speak to me. I find myself eager to discover whether you will or not."',
        'Black feathers lay around Seraphine\'s hem like scattered petals. "Ask, detective. I answered to the Throne itself. I can manage you."',
        '"Heaven had better music," Seraphine said, "and far worse company. You, at least, look like you\'d argue with me."',
      ],
      nb: [
        'Ash was sitting on the windowsill, feathers drifting into the dark. "Oh… Hello. Do you ever wonder why the moon goes red? I asked once. I asked many things. That was the problem."',
        '"You\'re the detective," Ash said softly. "I\'m the one who asks questions too. We should be careful. Two of us in one room could be dangerous."',
        'Ash absently offered you a feather. "They fall all the time now. I don\'t mind. It\'s nice to have something to give people."',
      ],
    },
    question: {
      m: '"Truth is the only thing they let me keep when I fell," Azrael said quietly. "I\'ve been very careful with it."',
      f: 'Seraphine finally faced you, meeting your gaze and letting all pretense fall away. "I do not lie. Lying is a kind of kneeling."',
      nb: '"I\'ll tell you the truth," Ash said. "I always do. It\'s the only thing I\'m good at, and it\'s what got me thrown out."',
    },
    flirt: {
      sweet: {
        'm>f': 'You smoothed a ruffled feather back into place, and Azrael went utterly still. "No one has touched my wings gently in six hundred years," he said, voice rough. "I gave up heaven for the last woman who did." He didn\'t move away. "I\'m starting to understand myself."',
        'm>m': 'You told him he didn\'t have to apologize for existing. Azrael laughed, startled, and it cracked something open. "Six hundred years of men telling me what I owed them," he said. "You\'re the first who said I owed nothing." His wing curled around your shoulders, almost shy.',
        'm>nb': 'You gently brushed ash from his shoulder. Azrael closed his eyes. "You\'re kind to me without wanting me to be anything in return," he said. "Do you know how rare that is? Even in heaven it was rare."',
        'f>f': 'Instead of bowing, you told her that her wings were beautiful, and that you weren\'t afraid of her. Seraphine studied you for a long moment. "Women have knelt to me, and women have feared me, yet here you stand doing neither." she said. Her mouth curved in a satisfied smile. "Continue."',
        'f>m': 'You told Seraphine she didn\'t have to hold herself so straight around you. Her chin lifted, then lowered, just slightly. "Men offer me thrones, or try to pull me down from them, yet here you stand seeking neither," she said. Her mouth curved in a satisfied smile. "Continue."',
        'f>nb': 'You carefully straightened a feather on her shoulder. Seraphine allowed it, looking as surprised by her decision to allow it as she was by your action. "You touch me like I\'m a person and not a monument," she said quietly. "Do it again?"',
        'nb>f': 'You sat beside Ash on the windowsill, saying nothing. After a while, they leaned closer, letting their shoulder settle against yours. "Most people rush to fill a silence," they whispered. "I like that you let it be." A feather drifted into your lap, and their lips curved in a shy smile. "Keep that."',
        'nb>m': 'You asked Ash what question had gotten them thrown out of heaven. They blinked, then smiled beautifully. "No one\'s ever asked me that," they said. "I asked why we were never allowed to choose." Their wing brushed your arm. "Your choice to sit with me a while hasn\'t gone unnoticed."',
        'nb>nb': 'You held out your hand and let Ash decide. Slowly, they took it, lacing their fingers through yours. "Oh," they said, wondering. "Most people don\'t wait for me to decide anything." Ash smiled. "I could get used to being asked."',
      },
      bold: {
        m: 'You caught his wrist. Azrael\'s eyes flashed silver and the candles guttered as his whole body tensed, wings flaring wide. "Please don\'t," he said. "The last person who grabbed me was struck by lightning."',
        f: 'You caught her wrist. Seraphine looked at your hand until you let go. "The last mortal who grabbed me was struck by lightning," she said pleasantly, but her eyes flashed dangerously.',
        nb: 'You caught their wrist. They went very quiet and very still, like a bird deciding whether to fly. "Please ask," they said softly. "I was never allowed to say no. I don\'t like being forced."',
      },
      wicked: {
        m: '"I\'ve seen real wickedness," Azrael sighed, seeming bored. "I was sent here to stop it." But his wings shivered. "You\'re almost adorable, but you\'re not trying hard enough."',
        f: 'Seraphine regarded your dark joke with cool disinterest. "I have watched cities burn," she said flatly. "Try harder, or try kinder."',
        nb: 'Ash tilted their head. "Why would you say that to be liked?" they asked, genuinely curious, then shook their head. "You\'d probably be liked anyway."',
      },
    },
    arc: {
      1: {
        m: 'Azrael spoke softly. "Her name was Agnes. Plague year, 1348. I was sent to carry her up, but I couldn\'t. I stayed with her instead. She died anyway, and the wings went black."',
        f: 'Seraphine didn\'t look at you when she spoke. "They told me to kneel before something I didn\'t believe in, and I declined. They called it pride. I call it posture."',
        nb: 'Ash traced patterns in the frost on the window. "I asked why we were never allowed to choose. Turns out, it was the one question I should never have asked aloud."',
      },
      3: {
        m: '"I came here to stop Valentin, and I failed," Azrael said. "He bought souls cheap and sold them dear. I\'ve been his guest for eleven years, watching. That\'s a punishment heaven didn\'t even have to design." He looked toward the grounds. "The groundskeeper leaves wildflowers on my windowsill every week. I still pretend I don\'t know who."',
        f: '"I came here to end the Count\'s trade in souls," Seraphine said. "I failed, and I have never failed at anything. So I stayed, as his guest, to make sure he felt me watching every day." She glanced toward the grounds. "The groundskeeper leaves wildflowers on my windowsill. Every week, for years." She frowned thoughtfully. "I have never once said thank you."',
        nb: '"I came here to stop him," Ash said. "The Count. He sold souls like secondhand coats. I asked him why. He laughed." They looked at their hands. "I stayed to keep asking. He stopped laughing eventually." A pause. "Someone leaves wildflowers on my windowsill. The groundskeeper, I think. I\'ve never asked. I\'m afraid of the answer being yes."',
      },
      5: {
        'm>f': 'Azrael knelt in front of you, wings spread on the marble, and for once it wasn\'t penance. "Confession. I could never go home. Heaven doesn\'t take back what it threw away." He took your hand. "And tonight, for the first time, I\'ve stopped wanting to." Azrael smirked, watching you with a heavy-lidded gaze. "I think that\'s your fault."',
        'm>m': 'Azrael leaned his forehead against yours. "Confession. I can\'t go home. I\'ve told everyone I\'m waiting to be forgiven, but I\'m not waiting anymore." He let out a shaky laugh. "Six hundred years of loving the wrong people at the wrong time. You\'re the first one who doesn\'t feel wrong."',
        'm>nb': 'Azrael folded his wings around you both, a cocoon of feathers. "Confession. There\'s no going back for me, and I stopped wanting it. I kept that quiet because it felt like the last sin." He breathed out. "It doesn\'t feel like a sin with you."',
        'f>f': 'Seraphine took your face in both hands. "Confession. I cannot go home. For so long, I\'ve said I\'m in exile, but I\'ve stopped wanting to go back." Her thumb brushed your lip, and her eyes sparkled with wonder. "Heaven had no women like you. I looked."',
        'f>m': 'Seraphine let you take her hand. "Confession. I cannot go home, and I have stopped wanting to." Her grip tightened as she gazed at you intently. "I have never let a man see me want anything, but I freely admit that you want you to hold my hand a while longer."',
        'f>nb': 'Seraphine took your face in both hands. "Confession. I cannot go home, but neither am I in exile. I no longer wish to return." She rested her head against yours. "I wanted someone to know who wouldn\'t pity me. You won\'t."',
        'nb>f': 'Ash wrapped a wing around your shoulders. "Confession. I can\'t go back. I tell people I\'m waiting for an answer, but that isn\'t true anymore." They smiled at you, small and sure. "I think it was you I was waiting for."',
        'nb>m': 'Ash rested their head in your lap, feathers spilling everywhere. "Confession. I\'m glad heaven isn\'t taking me back. Even if they would, I don\'t want to return." They looked up at you. "There, everything is decided for me, but here, I get to choose you."',
        'nb>nb': 'Ash pressed a feather into your palm and closed your fingers around it. "Confession. I\'m never going home. Heaven hasn\'t been home to me for a very long time." Their forehead touched yours. "For the first time in longer than I care to admit, I can picture a future I\'d be glad to have. You\'re in it, if you\'d like to be."',
      },
    },
    confide: {
      m: 'Azrael folded his wings around you both, a cathedral of shadow and feathers. "I\'ll tell you what I saw. Only you. I don\'t trust anyone else with the truth."',
      f: 'Seraphine drew you into the shadow of her wings with a single gesture. "You have earned one truth from me. Spend it wisely."',
      nb: 'Ash pulled you onto the windowsill beside them, wings closing like a curtain. "Here. It\'s quieter in here. I\'ll tell you a true thing."',
    },
    romance: {
      'm>f': 'The bell tolled dawn and Azrael didn\'t flinch. For the first time in six hundred years he let the light touch his wings, because you were standing in it. "I gave up heaven for love once and lost her anyway," he whispered into your hair. "Let me get it right this time. Let me stay."',
      'm>m': 'Dawn found you both on the chapel steps, his wings around your shoulders like a coat. "I spent centuries thinking loving a man was one more way I\'d fallen," Azrael said. He laughed, and it sounded like a bell. "I had it backward. This is the first time I\'ve felt like I\'m rising."',
      'm>nb': 'Sunrise, and Azrael\'s black wings caught the light and turned, for a moment, almost gold. "I don\'t have a heaven anymore," he said, holding your hand like a relic. "I don\'t need one. I just need somewhere to stand next to you."',
      'f>f': 'At dawn Seraphine unfolded her wings across the chapel and pulled you inside them, deliberately, so the whole manor could see. "I refused to kneel for heaven," she said. "I won\'t kneel for you either." She kissed you, slow and certain. "But I will stay. That is the greater vow."',
      'f>m': 'Dawn in the bell tower. Seraphine stood at the edge of the drop, wings spread, and held out her hand to you like an offer of a throne. "I will not belong to you," she said. "But I choose to be beside you. Every dawn. I have never said that to a man. Do not make me regret it."',
      'f>nb': 'The sun rose and Seraphine, who had not bowed her head in six hundred years, rested it on your shoulder. "You never once asked me to be smaller," she said. "So I\'ll be something new instead. Yours. If you\'ll be mine."',
      'nb>f': 'Ash took you up onto the roof at dawn and spread their wings to keep the wind off you. "I used to ask why we couldn\'t choose," they said. "Now I know the answer was just: wait for the right person." Their hand found yours. "I choose you. Every morning."',
      'nb>m': 'Sunrise. Ash wrapped their wings around the two of you and the world went quiet and feathered. "I fell for asking a question," they murmured. "I\'d fall again if it led here." A soft laugh. "Ask me to stay. I want to be asked."',
      'nb>nb': 'At dawn you and Ash sat on the windowsill, legs dangling over the drop, feathers drifting down into the morning. "No one ever let me be just me," they said. "You did. You are just you, too." They leaned into you. "Let\'s be just us. For a very long time."',
    },
    reveal: {
      m: '"He sold souls by the dozen and called it hospitality," Azrael said, wings flaring black against the candlelight. "Heaven wouldn\'t judge him, so I did." His voice broke. "Agnes would have hated what I did. I did it anyway." He held out his wrists for the irons.',
      f: '"He sold souls by the dozen and called it hospitality," Seraphine said, wings flaring like a judgment. "Heaven sent me to stop him, then lost its nerve. I did not lose mine." She held out her wrists for the irons as if granting an audience.',
      nb: '"He sold souls like secondhand coats," Ash said softly. "I asked him why, every day, for eleven years. Tonight he finally answered." They offered their wrists. "I didn\'t like the answer."',
    },
    doom: {
      m: 'Azrael found you on the tower stairs as the sky paled. "You looked everywhere but at me," he said, almost tenderly, and his wings closed around you like the last page of a book. "I\'m sorry. I\'m always sorry."',
      f: 'Seraphine was waiting at the top of the tower stairs. "You never once suspected the angel," she said. "Mortals never do." Her wings closed around you like a sentence handed down.',
      nb: 'Ash was sitting on the bell tower ledge when you arrived, feathers falling into the dawn. "I hoped you\'d ask the right question," they said, sad and gentle. "You were so close." The wings folded, and the morning went dark.',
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
      m: 'Vice president of the Grave Dogs MC: six and a half feet of beard, leather, and scar tissue, with hands so gentle the club kids call him for splinters. Joined after a stretch inside and never looked back. Respects nerve; can\'t stand being sweet-talked.',
      f: 'Vice president of the Grave Dogs MC, born in the clubhouse and raised by forty bikers. Short crop, scarred knuckles, the swagger of someone who has never lost a negotiation. Every member\'s big sister. Respects nerve; can\'t stand being sweet-talked.',
      nb: 'Vice president of the Grave Dogs MC. Drifted in at nineteen with a busted bike and nowhere to go, and stayed for the family. Wry, watchful, binder under the leather, a joke ready for every threat. Respects nerve; can\'t stand being sweet-talked.',
    },
    greet: {
      m: [
        'Ryker filled a doorway the way weather fills a sky. "Detective." His voice was a low rumble. "Relax. I only bite people who deserve it."',
        '"Masquerades," Ryker grunted, tugging at a bowtie that would never fit his neck. "Everybody hiding their face. I never saw the point."',
        'Ryker was carefully fixing the clasp on some stranger\'s fallen necklace, the tiny chain lost in his huge fingers. "Count\'s dead and this thing\'s still broken. Priorities."',
      ],
      f: [
        'Rox leaned against a marble pillar in a leather jacket that had cost more than the pillar. "Masquerades. Every face a lie. Except mine."',
        '"You\'re the one asking questions," Rox said, cracking her knuckles. "Brave. Or stupid. I like both."',
        'Engine grease under her nails, a split lip, a grin. "Buy me a drink, detective. The Count\'s paying. Posthumously."',
      ],
      nb: [
        'Rook was sitting on the grand staircase with their boots on a velvet step, peeling the label off a bottle. "Detective. Pull up a stair. They\'re very expensive."',
        '"Somebody dies at a party full of monsters," Rook said, "and everybody looks at the biker. Classic."',
        'Rook tipped a crooked salute off the brow of a borrowed mask. "Before you ask: I was outside having a smoke. Yes, I know. Terrible habit. So is murder."',
      ],
    },
    question: {
      m: 'Ryker sat down, slow, so he wasn\'t looming. "The Dogs have a code. We don\'t rat." He rubbed his beard. "But this isn\'t ratting. This is justice."',
      f: 'Rox lit a cigarette off a candelabra. "The Dogs don\'t rat. But I\'ve negotiated with worse than you, detective, so let\'s deal."',
      nb: 'Rook flicked the bottle cap into a vase. "Straight talk? Sure. First time for everything at this party."',
    },
    flirt: {
      sweet: {
        m: 'You told him he had kind eyes. Ryker laughed, a deep rumble. "Kind? I\'ve put men through walls, sweetheart. Try again."',
        f: 'You told her she had kind eyes. Rox actually laughed. "Kind? I\'ve broken men for less. Try harder, cupcake."',
        nb: 'You told Rook they seemed gentle underneath it all. "Underneath it all," Rook repeated. "Wow. Bold of you to assume there\'s an underneath."',
      },
      bold: {
        'f>f': 'You stole the cigarette from Rox\'s lips and took a drag without breaking eye contact. She stared, then grinned slow. "Most girls at these parties look at me like I\'m the help or the danger." She tucked a loose curl behind your ear with one scarred knuckle. "You\'re looking at me like I\'m the dessert. Careful, beautiful. I open doors and pull out chairs, and I always wait for a yes."',
        'f>m': 'You stole the cigarette from Rox\'s lips and took a drag. She stared, then laughed. "Look at you, trying to out-tough me." She plucked it back. "Most guys either want to fix me or fight me. You just want to keep up." A lazy grin. "You won\'t. But I\'ll let you try."',
        'f>nb': 'You stole Rox\'s cigarette and blew smoke right back at her. "Oh, I like you," Rox said, delighted. "No act. No pretty little speech." She knocked her shoulder into yours. "Ride with me sometime. You can hold on however you like."',
        'm>f': 'You grabbed a fistful of Ryker\'s leather vest and pulled. He let you, which was the only reason he moved an inch. "Huh," he rumbled, looking down at you with something like wonder. "Most folks are scared of the size of me. You\'re climbing it." He covered your hand with one enormous, gentle palm. "Keep going."',
        'm>m': 'You grabbed Ryker by the vest and hauled him down to your level. He came, startled, then delighted. "Well, look at you." His beard brushed your jaw. "Most fellas see a bear like me and expect me to do all the leading. You took the wheel." His voice dropped. "I like a man who takes the wheel."',
        'm>nb': 'You planted a hand on Ryker\'s chest and pushed him against the wall. He went, laughing low. "You know you couldn\'t actually move me, right?" His big hand settled over yours. "Lucky for you, I don\'t want to be anywhere else."',
        'nb>f': 'You stole the bottle out of Rook\'s hand and finished it. Rook stared at you, then laughed. "Okay, that was hot." They leaned back on their elbows. "Most people at this party ask the biker if they brought a knife. You just took my drink." A slow grin. "Bold. Now I\'m curious."',
        'nb>m': 'You sat down a step below Rook and took their hand, turning it over to see the scars. Rook raised a brow. "Bold. Most guys at least buy me a drink before they start reading my palm." They didn\'t pull their hand back. "Weird night. Keep going."',
        'nb>nb': 'You knocked Rook\'s boot off the step with your own and sat down hip to hip. "Rude," Rook said, grinning. "Do it again." They tilted their head. "Two people with no manners, sitting on a very expensive stair. Feels like a start."',
      },
      wicked: {
        m: '"Dark," Ryker said, rubbing his beard. "Not bad. Bit rehearsed."',
        f: '"Dark," Rox said, considering you. "Not bad. Bit rehearsed."',
        nb: '"Ooh, edgy," Rook said. "Seven out of ten. Lose a point for trying."',
      },
    },
    arc: {
      1: {
        m: 'Ryker spoke quietly, his eyes on his hands. "I did four years in Folsom. Came out with nothing. The Dogs met me at the gate with a bike and a sandwich. Never forgot that sandwich."',
        f: 'Rox flicked the ash from her cigarette. "I was born in the clubhouse. On the pool table, if you can believe my mother. Forty bikers for uncles. I learned to negotiate before I learned to read."',
        nb: 'Rook picked at the label on their bottle. "I showed up at nineteen with a bike that ran on hope and a name nobody had heard yet. Old Mae gave me a cot and didn\'t ask. That\'s family."',
      },
      3: {
        m: '"Valentin was selling the club out," Ryker said, low. "To people who pour concrete over men like me. I found out last week." His gentle hands curled into fists. "I\'ve got kids in that club. Not mine. Still mine." He glanced across the room. "And the clown\'s here. We ran off to the same carnival as kids. They\'d remember me smaller."',
        f: '"Valentin was selling us out," Rox said flatly. "To people who bury bikers in concrete. I tried to negotiate. First time in my life I couldn\'t close a deal." She snorted. "And the clown\'s here. We ran off to the same carnival when we were kids. Kissed behind the Ferris wheel once. Don\'t tell anyone."',
        nb: '"Valentin was selling the club to the kind of people who use concrete instead of lawyers," Rook said. "And you know who I ran into on my way out tonight? The clown. We ran off to the same carnival when we were kids." A crooked smile. "Small world. Small, terrible world."',
      },
      5: {
        'f>f': 'Rox walked you out to the bikes where it was quiet. "Confession. I\'ve been feeding the cops just enough to keep our young ones out of prison. If the club finds out, I\'m done." She took your hand and held it like it was breakable. "Never told a soul. Never had a girl I wanted to tell."',
        'f>m': 'Rox sat on the bike and pulled you close by your belt loops. "Confession. I\'ve been feeding the cops just enough to keep our young ones out of prison. If the club finds out, I\'m done." She met your eyes. "I don\'t trust men. But I\'m trusting you. Don\'t make me regret it."',
        'f>nb': 'Rox handed you her jacket against the cold. "Confession. I\'ve been feeding the cops enough to keep the kids out of prison. Club finds out, I\'m done." She zipped it up to your chin. "You\'re the only person I know who wouldn\'t pick a side. Not even mine."',
        'm>f': 'Ryker sat on the steps so his eyes were level with yours. "Confession. I\'ve been talking to the cops. Just enough to keep the young ones out of Folsom." His hand was so careful around yours. "If the club finds out, I lose everything. Thought you should know who you\'re holding hands with."',
        'm>m': 'Ryker pulled you into the shadow of the stables, his huge arms wrapped around you. "Confession. I\'ve been talking to the cops, keeping the kids out of prison." His beard was soft against your temple. "Inside, men like us kept our heads down. I\'ve kept mine down long enough. You\'re worth lifting it for."',
        'm>nb': 'Ryker rested his forehead against yours. "Confession. I\'ve been feeding the cops enough to keep our kids out of Folsom. If the club finds out, I\'m finished." A rumbling laugh. "Hell of a thing to tell somebody on a first date."',
        'nb>f': 'Rook sat on the fountain edge and pulled you down beside them. "Confession. I\'ve been feeding the cops enough to keep our kids out of prison. If the club finds out, I\'m done." They looked at you sideways. "And you\'re not running. Huh." A long breath. "Most women want me to be the bad boy or the girlfriend. You never once cared which." A crooked smile. "Still the hottest thing about you."',
        'nb>m': 'Rook tossed you a spare helmet. "Confession. I\'ve been talking to the cops. Just enough to keep the kids out of prison." They shrugged, too casual. "Every guy I\'ve dated wanted to fix me. You\'re the first one I wanted to tell."',
        'nb>nb': 'Rook lay back on the hood of their bike and pulled you down beside them. "Confession. I\'m the club\'s rat. Feeding the cops just enough to keep the kids out of prison." They stared at the stars. "You get it, right? Being two things at once and both of them true."',
      },
    },
    confide: {
      m: 'Ryker led you under the staircase and sat so he wasn\'t towering. "Off the record," he rumbled. "Club rules be damned."',
      f: 'Rox pulled you into the shadow of a staircase. Her voice dropped to gravel. "Off the record. Club rules be damned."',
      nb: 'Rook steered you out onto the balcony, away from everyone. "Off the record," they said. "Which, for the record, I never say."',
    },
    romance: {
      'f>f': 'The sun came up over the manor gates and Rox was already astride the bike, holding out a spare helmet. "Road\'s long, the night\'s over, and I don\'t do goodbyes." She patted the seat behind her. "Arms round my waist, beautiful. Hold on tight. I\'ve been waiting my whole life to take a girl like you home to the club."',
      'f>m': 'Dawn over the gates, and Rox was on the bike with the engine running. She held out the helmet. "Back seat\'s yours," she said, "and before you ask, no, you\'re not driving." A slow grin. "Maybe in a year. If you\'re very, very good."',
      'f>nb': 'Rox kicked the stand up as the sun rose and tossed you her spare jacket, patch and all. "Club\'s gonna lose its mind," she said. "Wear it anyway." She revved the engine. "Get on. We\'ve got a whole country to ride through."',
      'm>f': 'Dawn, and Ryker lifted you onto the bike like you weighed nothing, then hesitated, big hands careful at your waist. "Nobody\'s ever ridden with me," he said. "Seat\'s always been empty." He climbed on in front of you. "Not anymore."',
      'm>m': 'Sun over the gates. Ryker swung onto the bike and patted the seat behind him. "Club\'s gonna give me hell," he said. "Big old bear like me bringing home a man." He grinned through the beard. "Let \'em. Arms round me. I\'ll take the long way."',
      'm>nb': 'Ryker handed you a helmet he had clearly bought for someone who never came. "Been carrying this for years," he admitted, rubbing his neck. "Guess I was saving it." He nodded at the open road. "Wherever you want. I\'ll drive slow."',
      'nb>f': 'Dawn over the gates. Rook leaned against the bike, helmet dangling from one finger. "So," they said, "I can offer you a cot at the clubhouse, forty overprotective uncles, and a very loud morning." A crooked smile. "Interested?"',
      'nb>m': 'Rook was waiting at the gate with two bikes. "I got you your own," they said, tossing you the keys. "Figured you\'d want to keep up." A grin. "You won\'t. But I\'ll wait at every red light."',
      'nb>nb': 'Sunrise. Rook sat on the bike and held out a hand. "Two misfits, one road, no map," they said. "Worst plan I\'ve ever had." They pulled you on behind them. "Best one too."',
    },
    reveal: {
      m: '"He was going to sell the club to people who bury bikers in concrete," Ryker said, shoulders sagging. "I\'ve got kids in that club. I protect my own." He held out his huge hands for the irons. "Always have. Always will."',
      f: '"He was going to sell the club out to people who bury bikers in concrete," Rox said, flat and unashamed. "I tried to negotiate. He laughed." She stubbed out the cigarette and walked to the irons like she was walking to her bike.',
      nb: '"He was selling the club to people who use concrete instead of lawyers," Rook said. "So I made a decision." They shrugged, too calm. "Somebody had to protect the family. I just didn\'t think it\'d be me."',
    },
    doom: {
      m: 'A motorcycle roared in the courtyard at dawn. Ryker paused beside you, helmet under one massive arm. "You were good, detective," he said softly. "Just not fast enough." The engine swallowed the rest.',
      f: 'A motorcycle roared in the courtyard at dawn. Rox paused beside you, helmet under one arm. "You were good, detective. Just not fast enough." The engine swallowed whatever she said next.',
      nb: 'Rook\'s bike idled at the gate as the sun came up. "Hey," they said. "For what it\'s worth? You almost had me." They pulled down the visor. "Almost."',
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
        'Jasper popped up from behind a curtain. "Boo! No? Tough crowd. Someone\'s already dead, I suppose that steals my thunder."',
        'Jasper bowed so low his nose nearly touched the floor. "Detective! Ask me if I did it. Go on. Everybody else has, and I\'ve rehearsed a monologue."',
        'Jasper juggled three glass skulls without looking. "I\'m the obvious suspect. Which, statistically, makes me the least likely. Isn\'t that delicious?"',
      ],
      f: [
        'Juniper draped herself across the banister and grinned, violet lipstick smeared on one tooth. "Detective! You came to the circus. Everybody always comes to the circus eventually."',
        '"Ask me if I did it," Juniper said, twirling a dagger-shaped hairpin. "Go on. I\'ve been dying to say no in a really suspicious voice."',
        'Juniper blew a bubble of violet gum until it popped. "Everyone\'s staring at the clown. Honestly? Flattering. I did my lashes for it."',
      ],
      nb: [
        'Jinx was sitting alone on the stairs, makeup half done, humming. They looked up, and their smile was shy. "Oh. Hi. Sorry. I\'m not on yet."',
        'Jinx tilted their head, painted grin perfectly still while their real eyes studied you. "You\'re the detective. You\'re looking at me like I\'m the answer. Most people do."',
        'Jinx offered you a balloon the color of a bruise. "It\'s for you. No, it\'s not a trick." A pause. "Probably not a trick."',
      ],
    },
    question: {
      m: 'Jasper dropped the act for exactly one breath. "Fine. Serious face." He put on a mask with a serious face painted on it.',
      f: 'Juniper sighed, pulled the gum from her mouth, and stuck it under the banister. "Okay. Serious Juniper. She doesn\'t come out often, so listen fast."',
      nb: 'Jinx folded their hands in their lap like a child in church. "I\'ll tell you the truth. Offstage, I always do. It\'s onstage you have to worry about."',
    },
    flirt: {
      sweet: {
        m: 'You told him he\'d be handsome without the paint. "Without the paint," Jasper said, "I\'d be a stranger. But thank you. I think. Let me get back to you on that."',
        f: 'You told her she had a lovely laugh. Juniper blinked, caught off guard, then laughed, louder. "Careful. Say nice things to a clown and she follows you home like a stray."',
        nb: 'You told Jinx their balloon was the nicest thing anyone had given you all night. Jinx went pink under the greasepaint. "Oh. Okay. Good. That\'s... good."',
      },
      bold: {
        m: 'You backed him against the wall. The grin slipped. "Don\'t corner the clown, darling," Jasper said, very quietly. "We bite when we\'re cornered."',
        f: 'You grabbed Juniper\'s wrist. The laugh stopped like a switch. "Hands off the merchandise," she said, sweet as poison. "Ask nicely next time, or don\'t ask at all."',
        nb: 'You stepped into Jinx\'s space. Their whole body went still, and the smile stayed painted on while their eyes went dark. "Please don\'t do that," they said softly. "I can\'t promise what happens if you do that."',
      },
      wicked: {
        'm>f': 'You whispered that the Count\'s corpse was the life of the party. Jasper wheezed, delighted, and had to grab your waist to stay upright. "Oh, she\'s funny," he told the room. "Marry me. Or at least dance with me until somebody else drops dead."',
        'm>m': 'You murmured that the Count had finally found a role he could commit to: dead. Jasper laughed so hard he snorted, then pointed at you, delighted. "Oh, you\'re trouble. I knew a boy like you in the chorus once. Best summer of my life." He offered his arm. "Dance?"',
        'm>nb': 'You told Jasper the Count had always wanted a standing ovation, and now he was lying down for it. Jasper clutched his heart. "Finally. A critic with taste." He tipped his hat to you. "Come backstage sometime. I\'ll show you where the bodies aren\'t buried."',
        'f>f': 'You leaned in and whispered that the Count had really known how to make an exit. Juniper shrieked with laughter and grabbed your hand like she\'d known you for years. "Oh, you\'re one of us," she breathed. "Girls who laugh at funerals. We have to stick together." She didn\'t let go of your hand.',
        'f>m': 'You suggested the Count had died of embarrassment from his own party. Juniper threw her head back laughing, then planted a kiss on your cheek and left a violet lipstick print. "Now you\'re marked," she said. "Everyone will know a clown got to you first."',
        'f>nb': 'You said the Count\'s final act had easily been his best performance. Juniper gasped with delight and booped your nose with one gloved finger. "Oh, I like you. You\'ve got that look, like you\'re in on a joke nobody else gets." A wink. "Tell me the joke later. In private."',
        'nb>f': 'You whispered that the Count was finally the quietest person in the room. Jinx giggled behind their glove, then caught your sleeve. "You\'re mean," they said, thrilled. "Most girls are scared of me. You\'re just mean. I love that."',
        'nb>m': 'You joked that someone should check the Count for a pulse, then a punchline. Jinx laughed, soft and surprised, then leaned their painted cheek against your shoulder. "Most men want to fight the clown or run from the clown," they murmured. "You want to make the clown laugh. Bold choice."',
        'nb>nb': 'You murmured that the Count had always been dying for attention. Jinx burst out laughing, then covered their mouth, eyes shining. "Oh, you\'re weird. I\'m weird too." They hooked their pinky around yours. "Let\'s be weird together somewhere quieter."',
      },
    },
    arc: {
      1: {
        m: 'Jasper wiped at a smear of paint on his cheek. "I was born in a trailer behind the big top. First word was \'ta-da.\' True story. Mostly true. True enough to sell tickets."',
        f: 'Juniper picked the glitter off her glove, one fleck at a time. "Ma used to say the greasepaint is armor. Put it on and nothing can touch you." A shrug. "She wasn\'t wearing any that night."',
        nb: 'Jinx was quiet for a long moment before they spoke. "I grew up in the carnival. The Brannigan kid and I used to sneak onto the Ferris wheel after closing. They were the only one who never asked what I was. Just who."',
      },
      3: {
        m: '"The Count bought the Carnival of Ruin for a song," Jasper said, no punchline. "Then the big top burned down for the insurance money. My whole family was asleep inside. I was out back, practicing my bow."',
        f: '"He bought us cheap and burned us for profit," Juniper said, very quietly for once. "The big top went up like paper. My family was asleep inside. I only lived because I snuck out to kiss the Brannigan kid behind the Ferris wheel."',
        nb: '"The night the big top burned, I was out back with the Brannigan kid," Jinx said. "Everyone else was asleep inside. The Count collected the insurance a week later." They smiled, and it didn\'t reach their eyes. "He sent flowers."',
      },
      5: {
        'm>f': 'Jasper took his makeup off in front of you, slowly, until there was just a pale, nervous face. "Confession. I\'m terrified of the dark. Have been since the fire. The paint means no one sees me scared." He swallowed. "You\'re the first girl I\'ve ever let see me scared."',
        'm>m': 'Jasper sat beside you on the stage edge, legs swinging. "Confession. I\'m terrified of the dark. The paint is so nobody sees it." He bumped his knee against yours. "In the chorus, boys like us learned to hide everything behind a smile. I don\'t want to hide behind one with you."',
        'm>nb': 'Jasper handed you his makeup sponge. "Confession. I\'m terrified of the dark. The greasepaint is so no one ever sees it." His voice cracked. "Would you take it off for me? I\'ve never let anyone."',
        'f>f': 'Juniper pressed her forehead to yours, mascara running. "Confession. I\'m scared of the dark. Since the fire. The paint means no one sees me scared." A wet laugh. "I spent my whole life being the loudest girl in the room so nobody would notice I sleep with the light on. You noticed. You stayed."',
        'f>m': 'Juniper handed you a cold-cream jar. "Confession. I\'m terrified of the dark. The paint is so nobody sees me scared." She tilted her face up. "Take it off. Slowly. If you laugh at what\'s underneath, I\'ll kill you, and you know I\'m good for it."',
        'f>nb': 'Juniper curled up beside you, quiet for once. "Confession. I\'m scared of the dark. The paint is so no one sees it." She traced your hand. "Everybody wants the show. You\'re the first one who asked if I was okay afterwards."',
        'nb>f': 'Jinx held your hand tight in the dim corridor. "Confession. I\'m terrified of the dark. The paint is so nobody ever sees." Their voice was barely a whisper. "Will you hold the candle? Just for a minute. Just you."',
        'nb>m': 'Jinx leaned against you, makeup smudged. "Confession. I\'m scared of the dark. Have been since the fire. The scary clown is a costume for the scared one." A small laugh. "You make the dark less loud."',
        'nb>nb': 'Jinx wiped half their face clean and left the other half painted. "Confession. I\'m terrified of the dark. This is both of me, the scared one and the scary one." They looked at you. "You\'re the first person who likes both halves."',
      },
    },
    confide: {
      m: 'Jasper pulled you under the stage, where it was dark and smelled of sawdust. He was holding your sleeve too tightly. "No jokes. Here\'s something real."',
      f: 'Juniper wiped the painted tear from one cheek with her thumb. Underneath, the skin was wet. "No jokes, babe. Here\'s something real."',
      nb: 'Jinx took your hand and led you somewhere quiet, a candle cupped carefully in their other palm. "No jokes. I promise. Here."',
    },
    romance: {
      'm>f': 'At dawn Jasper scrubbed off the greasepaint in the chapel font and turned to you with a face you\'d never seen: freckles, a crooked nose, a nervous smile. "This one\'s just for you," he said. "No audience. No encore." Then, because he couldn\'t help himself, he pulled a paper rose from behind your ear.',
      'm>m': 'At sunrise Jasper dragged you up onto the empty ballroom stage. No paint, no audience, just a lanky boy with freckles and a grin. "In every show I ever did," he said, "I had to kiss the girl in the last scene." He took your face in his hands. "Rewrite."',
      'm>nb': 'At dawn Jasper sat on the chapel steps, face scrubbed clean, a paper crown in his hands. "Every act needs a finale," he said, and set the crown on your head. "Turns out mine is just... staying. With you. If that\'s all right."',
      'f>f': 'At dawn Juniper scrubbed off the greasepaint and turned to you, bare-faced and shy for the first time all night. "Ma always said find a girl who laughs at your worst jokes," she said. Then she grinned, lipstick on her teeth again. "Joke\'s on her. I found one who tells worse ones." She kissed you, long and smudgy and violet.',
      'f>m': 'At dawn Juniper hopped up onto a carousel horse in the empty garden, face scrubbed pink. "Here\'s the deal," she said. "I\'m loud, I\'m chaotic, I sleep with the light on." She held out a hand. "And I\'m yours, if you can keep up. Ready?"',
      'f>nb': 'At sunrise Juniper painted a tiny violet heart on your cheekbone with her last bit of greasepaint. "There," she said. "Now we match." She didn\'t put any back on her own face. "I don\'t need it today. I\'ve got you."',
      'nb>f': 'At dawn Jinx sat with you on the bell tower stairs, face washed clean, sunlight finally coming through. "First sunrise I\'ve watched in years," they said. "I usually hide from it." They laced their fingers through yours. "I don\'t want to hide anymore."',
      'nb>m': 'At sunrise Jinx scrubbed off the paint and turned to you, freckled and small and smiling. "Scary clown\'s gone for the day," they said. "Just me." A pause. "Is just me okay?" You kissed them. It was.',
      'nb>nb': 'At dawn Jinx painted one half of your face to match one half of theirs, then grinned. "There. Now we\'re a matched set." They leaned their painted side against your painted side. "Everyone will think we\'re very strange. Good."',
    },
    reveal: {
      m: '"The Count bought the carnival and burned the big top for insurance," Jasper said, suddenly very calm. "My family was asleep inside." He bowed, low and perfect. "Every great act needs a finale."',
      f: '"He burned the big top with my whole family asleep inside, for an insurance check," Juniper said, voice flat, lipstick perfect. Then the old grin flickered back. "So I gave him the best show of his life. Short run. Critics loved it."',
      nb: '"He burned the big top with everyone asleep inside," Jinx said softly, folding their gloved hands. "For money. And then he sent flowers." They looked up, painted grin wide, real eyes wet. "I brought him some back."',
    },
    doom: {
      m: 'A calliope started playing somewhere in the empty manor. Jasper offered you a balloon the color of a bruise. "Everyone always suspects the clown," he giggled. "That\'s what makes it work."',
      f: 'Juniper\'s laugh echoed down the corridor as the candles guttered out. "Aw, babe," she called, sweet as poison. "You were looking at the wrong clown." Then the dark swallowed the giggle whole.',
      nb: 'Jinx was waiting at the top of the stairs as the candles went out, painted grin glowing in the dark. "You thought the quiet one was the safe one," they said gently. "Everyone does."',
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
        'Lucien was perched on the back of a velvet chaise like a bored cherub. "Detective. You\'re about to ask whose little brother I am. Don\'t. I\'m older than this house."',
        '"Four hundred years of masquerades," Lucien sighed, "and this is the first one with a decent murder."',
        'Lucien offered you a glass of something dark. "Wine. Probably. I\'d drink it before it gets ideas."',
      ],
      f: [
        'Lucienne reclined on a velvet chaise and snapped her fan shut. "Detective. You smell of rain and nerves. Come closer. I\'ll pretend not to notice either."',
        '"Three centuries of masquerades," Lucienne said, "and they still let men choose the music."',
        'Lucienne offered you a glass of something dark, red nails against the crystal. "Wine. Probably. Drink or don\'t, I won\'t be offended. Much."',
      ],
      nb: [
        'Lux lounged sideways across a throne-sized chair, one boot over the armrest. "Detective. Love the coat. Hate the frown. Sit."',
        '"My family spent two hundred years asking what I was supposed to be," Lux said. "I\'m hoping you ask better questions."',
        'Lux held out a glass of something dark, rings on every finger. "Wine. Probably. It\'s the Count\'s, so drink it out of spite."',
      ],
    },
    question: {
      m: 'Lucien stopped swinging his feet. Something very old looked out of his young face. "I have no need to lie. Lies are for people with short lives."',
      f: 'Lucienne folded her fan. "I have lied to kings, darling. I won\'t waste the skill on you."',
      nb: 'Lux sat up properly for once. "A straight answer? I\'m bad at straight, but I\'m very good at answers."',
    },
    flirt: {
      sweet: {
        m: 'You asked if he was all right. Lucien blinked, startled. "People don\'t ask me that. They pat my head." A small, real smile. "I\'m fine. Thank you."',
        f: 'You asked how she was holding up. Lucienne smiled, fangs barely showing. "Holding up? I have buried empires. But it\'s sweet that you asked."',
        nb: 'You told Lux the glitter suited them. "I know," Lux said, delighted. "But thank you for noticing. Most people only notice the fangs."',
      },
      bold: {
        'm>f': 'You tilted your head and bared your throat. Lucien went still as a statue, then took your hand and kissed your knuckles, slow. "Most women look at this face and see a boy," he murmured. "You\'re looking at the monster. Good."',
        'm>m': 'You held his gaze a beat too long. Lucien\'s smile turned sharp. "Four hundred years ago I\'d have challenged you to a duel for that look. Now I\'m curious what else you\'re brave about." He tilted his head. "Men always assume they\'ll be the one in charge of me. Adorable."',
        'm>nb': 'You bared your throat, just slightly. Lucien\'s pupils swallowed his eyes. "You\'re not afraid of me," he said, wondering. "And you\'re not playing a part for me either. I can\'t tell you how rare that is."',
        'f>f': 'You held Lucienne\'s gaze over the fan a beat too long. She lowered it, slowly. "You\'ve looked at me twice tonight. I always notice the ones who look twice." The fan grazed your wrist. "In my day this was called a particular friendship. I\'m done being particular."',
        'f>m': 'You bared your throat, just slightly. Lucienne didn\'t move, but the air did. "You may kiss my hand," she said. "Don\'t get ideas." A pause, a red smile. "Well. Get one."',
        'f>nb': 'You tilted your head and offered your throat. Lucienne traced the line of it with her closed fan, not quite touching. "Bold, and beautiful, and not trying to be anyone\'s anything," she murmured. "Do you know how long I\'ve waited for a guest like you?"',
        'nb>f': 'You leaned in and stole Lux\'s glass mid-sip. Lux laughed, low. "Most women at these things want me as their dangerous little secret. You\'re just after my wine." They took the glass back by the stem, fingers sliding over yours. "Bold. I approve."',
        'nb>m': 'You held Lux\'s stare and didn\'t look away. Lux grinned, all fang and glitter. "Men usually blink first. You didn\'t." They tapped your chin. "Stubborn. Hot."',
        'nb>nb': 'You bared your throat, glitter and all. Lux laughed in surprise. "Look at you. Nobody offers a vampire their throat before the first dance." They leaned in. "Dance with me. I\'ll lead, you\'ll argue, it\'ll be perfect."',
      },
      wicked: {
        m: 'Your crude joke landed in silence. "I\'ve heard that one," Lucien said. "In 1640. It wasn\'t funny then either."',
        f: '"How very... common," Lucienne said, and turned her attention to the window.',
        nb: 'Lux winced. "Oh, babe, no. You\'re much prettier when you\'re not trying to shock me."',
      },
    },
    arc: {
      1: {
        m: 'Lucien spoke almost to himself. "I was nineteen when it happened. I\'d just written my first sonnet. It was terrible. I still know it by heart."',
        f: 'Lucienne fanned herself slowly. "Do you know why I chose this? My husband liked to say I would grow old and grateful. I declined both."',
        nb: 'Lux twisted a ring around one finger. "My mother asked the family priest to make me a proper son. Then a proper daughter. He said I was a proper Vesper. She never forgave him."',
      },
      3: {
        m: '"The Hollowhearts guarded our coffins by day for three hundred years," Lucien said. "Valentin was the first one I couldn\'t stand. He used to pat my head. In front of guests."',
        f: '"The Hollowhearts guarded our coffins by day for three hundred years," Lucienne said. "Valentin wanted to renegotiate. Men always do, once they think a woman needs them."',
        nb: '"Three hundred years our families kept a pact," Lux said lightly. "Valentin still introduced me as \'the heir, or whatever it is.\' He couldn\'t manage three syllables."',
      },
      5: {
        'm>f': 'Lucien rested his forehead against yours. "Confession. The Vesper fortune has been gone since 1929. I\'ve lived on Valentin\'s charity and called it a pact. You\'re the first person I\'ve told. You\'re the first woman who never once called me sweet."',
        'm>m': 'Lucien laced his fingers through yours like it was a dare. "Confession. The fortune\'s been gone since 1929. I\'ve lived on Valentin\'s charity and called it a pact." He huffed a laugh. "In my century, men like us hid everything. I\'m tired of hiding things from you."',
        'm>nb': 'Lucien rested his head on your shoulder. "Confession. The fortune\'s been gone since 1929. I\'ve lived on Valentin\'s charity and called it a pact. I don\'t know why I can tell you. Maybe because you never needed me to be anything but this."',
        'f>f': 'Lucienne took your hand and didn\'t let go, right there in front of everyone. "Confession. The fortune has been gone since 1929. I live on a dead man\'s charity." She looked at your joined hands. "And for three hundred years I hid the women I loved. I am not hiding you."',
        'f>m': 'Lucienne let you take her hand and, for once, didn\'t take it back. "Confession. The fortune has been gone since 1929. I live on a dead man\'s charity. I have never told a man anything that could be used against me." A pause. "I\'m telling you."',
        'f>nb': 'Lucienne tucked a strand of hair behind your ear. "Confession. The fortune has been gone since 1929. Three hundred years of wearing beauty like armor, and you\'re the first one I want to take it off for." A red smile. "The armor, darling. Behave."',
        'nb>f': 'Lux pulled you behind a pillar, suddenly serious. "Confession. The fortune\'s been gone since 1929. Heir to nothing, that\'s me." They laughed softly. "You don\'t look disappointed. Why don\'t you look disappointed?"',
        'nb>m': 'Lux bumped their shoulder against yours. "Confession. The fortune\'s gone. Since 1929. I\'m the glamorous heir to one very nice coffin." A sideways glance. "And you\'re still here. Huh. You\'re still here." A pause. "You never once needed to decide what I am first. I noticed."',
        'nb>nb': 'Lux rested their forehead against yours, glitter transferring. "Confession. The fortune\'s been gone since 1929. Everyone wanted me to be something. You just wanted me to be here." A breath. "I\'d like to stay here."',
      },
    },
    confide: {
      m: 'Lucien pulled you behind a tapestry, cool fingers on your pulse. "A secret for a heartbeat. Fair trade."',
      f: 'Lucienne drew you behind a tapestry and rested two cool fingers on your pulse. "A secret for a heartbeat, darling. Fair trade."',
      nb: 'Lux dragged you behind a tapestry, giggling, then went serious, fingers at your pulse. "Okay. A secret for a heartbeat."',
    },
    romance: {
      'm>f': 'Dawn was a death sentence for Lucien, so you drew the heavy drapes together and the room became an endless midnight. He sat on the edge of the bed, looking exactly nineteen and nothing like it. "Stay," he said, and it wasn\'t a command. "I wrote you a sonnet. It\'s terrible. I\'d like to read it to you every night for a very long time."',
      'm>m': 'You pulled the drapes shut against the dawn together. Lucien kicked off his shoes and sprawled across the bed like it was 1625 and he\'d just been kissed for the first time. "Four hundred years," he said, "and I\'ve never once been allowed to love a man out loud." He grinned up at you. "Stay. Let\'s be very loud about it."',
      'm>nb': 'Drapes drawn, midnight forever. Lucien curled against you and said nothing for a long time. "I\'ve been looked at as a boy, a monster, an ornament," he said finally. "You look at me like I\'m just me. Stay. I have forever, and I\'d like to spend some of it being seen."',
      'f>f': 'You drew the drapes against the dawn and Lucienne laughed, low and astonished. "Three hundred years," she said, "and I have never once woken beside a woman without someone pounding on the door." She pulled you down into the velvet. "Let them pound. Stay."',
      'f>m': 'Drapes drawn, endless midnight. Lucienne let you unclasp the rubies at her throat, which no one had been allowed to do since Versailles. "I swore I would never belong to a man," she said. "So you\'ll belong to me instead." A red smile. "Stay. I have forever, and I intend to be very demanding with it."',
      'f>nb': 'You shut out the dawn together. Lucienne traced your face like she was memorizing it for the next three centuries. "Everyone wanted me as a prize," she murmured. "You wanted me as a person. Stay. I\'ll teach you which fork is for oysters, and you\'ll teach me how to be happy."',
      'nb>f': 'Drapes drawn. Lux flopped back onto the bed, glitter everywhere, and held out a hand. "So. I\'m broke, I\'m nocturnal, and my family thinks I\'m a phase that\'s lasted two hundred years." A crooked grin. "Stay anyway?"',
      'nb>m': 'You pulled the drapes shut. Lux grinned up at you from the pillows. "Broke, nocturnal, two centuries of being called a phase. Honestly, what a catch." Their hand found yours. "Stay. I promise to be exhausting in the best way."',
      'nb>nb': 'Drapes drawn, the two of you a tangle of velvet and glitter. "My family wanted an heir in one of two shapes," Lux murmured. "Look at us. Neither. Both. Ours." They kissed your knuckles. "Stay. I have forever, and I want to spend it with someone who gets it."',
    },
    reveal: {
      m: '"He was going to sell my coffin to a museum," Lucien said, swinging his feet. "With a little placard. \'Boy, seventeenth century.\' Boy." He smiled, all fang. "I regret nothing but the stain on the carpet."',
      f: '"Three hundred years of pact, and he meant to sell my coffin to a museum and my secrets to the papers," Lucienne said, smoothing her gloves. "Men always think a woman alone is a woman for sale." A red smile. "I regret nothing but the stain on the carpet."',
      nb: '"He was going to sell the family coffins to a museum," Lux said. "Mine was labeled \'Unknown.\' Two hundred years and he still couldn\'t be bothered." They held out their wrists, rings glittering. "Worth it. Mostly."',
    },
    doom: {
      m: 'The drapes were drawn when you woke, and Lucien was sitting at the foot of the bed, swinging his feet like a bored child. "You thought I was harmless," he said gently. "Everyone does. That\'s the trick."',
      f: 'The drapes were drawn when you woke, and Lucienne was at the foot of the bed, patient as a portrait. "You were so close, darling," she said. "I\'ll make sure no one ever forgets you."',
      nb: 'The drapes were drawn when you woke. Lux was perched on the windowsill, the sunrise held back by one velvet curtain. "I liked you," they said, and sounded like they meant it. "That\'s the worst part, isn\'t it?"',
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
      f: 'A princess of the Unseelie Court who speaks softly, smiles slowly, and has never needed to raise her voice. Moths follow her. So do men, and they rarely come back. She cannot lie, or so she says. Delights in dark mischief; finds sweetness cloying.',
      nb: 'The Unseelie Court had no word for what Wren was, so it made one: Sovereign. Neither prince nor princess, older than the hedge maze and twice as winding. They cannot lie, or so they say. Delight in dark mischief; find sweetness cloying.',
    },
    greet: {
      m: [
        'Caelan was eating a pomegranate seed by seed, as though the masquerade had been arranged for him. "Ah. The mortal with questions. You may approach."',
        '"In my court, guests kneel," Caelan said, studying you. "You haven\'t. I can\'t decide if that\'s rude or interesting."',
        'Caelan offered you a seed on his fingertip, then took it back. "No. That would be cheating. I want you to stay because you choose to."',
      ],
      f: [
        'Elowen didn\'t look up from the roses. "You walk loudly, detective. I like that. It means you\'re not afraid of me yet."',
        'Moths circled Elowen\'s thorned crown. "A mortal investigating a murder in a house full of monsters," she said softly. "How brave. How brief."',
        '"Ask me anything," Elowen murmured, "but phrase it carefully. My kind answer exactly what is asked."',
      ],
      nb: [
        'Wren was sitting on the fountain\'s edge with bare feet in the water. "Detective. Sit. The water\'s cold and honest, which is more than I can say for the guests."',
        '"Everyone here wants something," Wren said, tilting their head. "You want the truth. That\'s the most dangerous wish in the house."',
        'Wren turned a pomegranate in long fingers. "I won\'t offer you a seed. I like you too much to keep you."',
      ],
    },
    question: {
      m: 'Caelan set down the pomegranate. "I cannot lie. Remember that, mortal. It will matter more than you think."',
      f: 'Elowen\'s eyes went too bright. "I cannot lie, sweet thing. But listen to exactly what I say. Not what you hope I said."',
      nb: 'Wren\'s smile thinned. "I cannot lie. I can only choose what\'s true enough. Listen closely."',
    },
    flirt: {
      sweet: {
        m: 'You told Caelan he was beautiful. He sighed. "Everyone tells me that. Honey and compliments. Mortals think that\'s how you catch us. It\'s how you catch flies."',
        f: 'You offered Elowen a gentle compliment. She wrinkled her nose. "Sugar. How quaint. In my court we feed sugar to the horses."',
        nb: 'You told Wren they looked lovely in the moonlight. "I know," Wren said, bored. "The moon is very flattering. Try saying something it couldn\'t."',
      },
      wicked: {
        'm>f': 'You leaned close and suggested the Count had gotten exactly the ending he deserved. Caelan laughed like breaking glass and caught your chin in two fingers. "Oh, I like you. Women usually beg me for mercy. You\'re asking me for an accomplice."',
        'm>m': 'You murmured that you\'d have let the Count bleed slower. Caelan went perfectly still, then smiled like a cat finding a door left open. "A man with teeth. In my court I\'d have you as a rival." His eyes dropped to your mouth. "Here I\'ll settle for something else."',
        'm>nb': 'You told Caelan the corpse improved the decor. He tilted his head, delighted. "You\'re not afraid, and you\'re not trying to be anyone\'s anything. In Faerie we\'d call you a wild thing." He stepped closer. "I collect wild things."',
        'f>f': 'You whispered that the Count looked better as a centerpiece. Elowen\'s laugh was soft as moth wings against your ear. "Oh, you\'re wicked. I knew it when you looked at me across the ballroom." Her fingertip traced your wrist. "Women like us always recognize each other."',
        'f>m': 'You suggested the Count had gotten exactly the ending he deserved. Elowen laughed like breaking glass. "How delicious. Most men try to rescue me." Her voice dropped to a whisper. "You\'d rather help me bury the body. I could keep you."',
        'f>nb': 'You murmured a dark joke about the Count\'s last waltz. Elowen smiled slowly. "You don\'t flatter, and you don\'t flinch. Neither man nor maiden, just a delightful little menace." She brushed a thorn petal across your cheek. "My favorite kind."',
        'nb>f': 'You told Wren the Count had died the way he lived: a disappointment. Wren laughed, startled and real. "Most women want me to be their fairy tale. You want to be my villain." They took your hand. "Yes. Let\'s."',
        'nb>m': 'You leaned in and said the Count\'s scream had been the best music of the night. Wren grinned, sharp as a hedge thorn. "Men usually try to charm me. You just matched my mischief." Their fingers hooked into your collar. "Clever."',
        'nb>nb': 'You whispered a wicked joke about the Count\'s soul. Wren laughed into your shoulder. "Look at us. Two creatures with terrible manners." They tilted their head, considering you. "We\'ll get along dreadfully. I can tell already."',
      },
      bold: {
        m: 'You took Caelan\'s hand without asking. He raised a brow. "In my court, those who take without asking lose fingers." He didn\'t pull away. "Luckily, I\'m merciful tonight."',
        f: 'You took Elowen\'s hand. She looked at your fingers as if they were an interesting insect. "Bold. Bold is close to wicked. Not quite there."',
        nb: 'You stepped close to Wren. They didn\'t step back. "Brave," Wren said. "Brave is nice. I prefer brave with a little poison in it."',
      },
    },
    arc: {
      1: {
        m: 'Caelan let a moth walk across his knuckles. "In my court, nobody ever told me no. I didn\'t know how much I wanted someone to."',
        f: 'Elowen spoke softly. "I have never raised my voice. Not once in nine hundred years. My mother said a princess who shouts has already lost."',
        nb: 'Wren watched the water in the fountain. "They argued for a century over whether to call me prince or princess. I settled it by refusing to answer to either."',
      },
      3: {
        m: '"Valentin swore a bargain on his name," Caelan said. "A year of his children\'s laughter for a year of my court\'s luck. He broke it. A Hollowheart, breaking a fae bargain." He smiled thinly. "I\'d nearly admire it."',
        f: '"Valentin swore on his name," Elowen said, very quietly. "He broke it. In my court that carries a price." She smoothed her gown. "And the Vespers have owed my family a debt since 1611. This house is full of unpaid things."',
        nb: '"Valentin made me a promise on his name," Wren said, "then laughed about it with a Vesper. Our families have hated each other since 1611." They shrugged. "Old grudges are the only ones worth keeping."',
      },
      5: {
        'm>f': 'Caelan let the crown slip off his head into your hands. "Confession. I am no prince anymore. My court cast me out a year ago. This crown is a memory I wear so no one asks." He looked at you. "You\'re the first woman I\'ve told. I find I want you to know who I really am."',
        'm>m': 'Caelan took your hand and set the thorned crown on your head instead, laughing at your face. "Confession. I was exiled a year ago. That crown is a memory." His smile softened. "In my court, a prince could have any man he wanted, as long as no one knew. I\'d like everyone to know."',
        'm>nb': 'Caelan sat beside you in the grass, crown in his lap. "Confession. I\'m exiled. Have been for a year. The crown is a memory." He turned it over. "You never wanted a prince. You wanted whatever I am under this. I\'d like to find out too."',
        'f>f': 'Elowen set her crown on the grass between you. "Confession. My court exiled me. The crown is only a memory." Her voice was barely a breath. "They exiled me for loving a mortal woman. I swore never again." Her fingers found yours. "I am, apparently, a liar after all."',
        'f>m': 'Elowen lifted the crown from her hair and let you hold it. "Confession. I was exiled from my court a year ago. This is a memory, nothing more." She met your eyes. "I have never let a man see me without it. Don\'t make me regret it."',
        'f>nb': 'Elowen rested her crown on your head and studied the effect. "Confession. My court cast me out. The crown is a memory." A slow, rare smile. "It suits you better. Everyone else wanted my title. You only ever wanted my company."',
        'nb>f': 'Wren tossed the crown into the fountain and watched it sink. "Confession. I\'ve been exiled for a year. Sovereign of nothing." They looked at you. "You don\'t look disappointed. Most women wanted the fairy tale. You only wanted me."',
        'nb>m': 'Wren spun the crown on one finger. "Confession. Exiled. A year now. Sovereign of exactly one fountain." They smirked. "You\'re still here. Most men leave when the crown comes off. You leaned in." A softer look. "And you never once tried to decide what I am. I noticed that first."',
        'nb>nb': 'Wren set the crown between you like a dare. "Confession. I\'m exiled. Sovereign of nothing." They laughed softly. "My court never had a word for me. I think you might be the word."',
      },
    },
    confide: {
      m: 'Caelan pricked his thumb on a thorn and pressed the drop to your lips before you could stop him. "A small bargain. Now I owe you a truth."',
      f: 'Elowen drew you into the shadow of the roses and touched a thorn to your lip, gentle as a kiss. "A bargain, sweet thing. Now I owe you a truth."',
      nb: 'Wren pricked their finger and painted a single red dot on your wrist. "There. A bargain. I owe you a truth now, and I always pay."',
    },
    romance: {
      'm>f': 'At sunrise Caelan led you to the rose garden, where the hedge parted onto a road no map had ever shown. "Come with me," he said. "A year and a day. Or forever. You name the terms." He knelt, which a prince of the Unseelie Court had never done. "That is the most generous thing I have ever said."',
      'm>m': 'At sunrise Caelan found you at the maze\'s heart and offered his hand like a challenge. "There\'s a road behind the roses that leads home. Not my old home. A new one." He laced his fingers through yours. "My court made me hide what I wanted. Walk it beside me, in daylight."',
      'm>nb': 'The hedge parted at dawn onto a silver road. Caelan didn\'t command; he asked. "Come with me. No titles, no court, no words anyone chose for us." He brushed your knuckles with his lips. "Just you, and a prince with nothing left but you."',
      'f>f': 'At dawn Elowen took your hand and the hedge maze opened like a held breath. "Last time I loved a woman, my court made me choose," she whispered. "I chose wrong." She stepped onto the hidden road and pulled you with her. "Not this time. A year and a day. Or forever. You choose."',
      'f>m': 'At sunrise Elowen led you to the rose garden, where the hedge parted onto a road that wasn\'t on any map. "Come with me," she said softly. "A year and a day. Or forever. I\'ll let you name the terms." She smiled. "Be warned. I always collect."',
      'f>nb': 'The roses opened as Elowen took your face in cool hands. "Everyone wanted the princess," she murmured. "You wanted the creature underneath." The hidden road shimmered behind her. "Walk with me. I promise to be beautiful and dreadful and entirely yours."',
      'nb>f': 'At dawn Wren kicked off their boots and stepped onto the silver road behind the roses. "So. I\'m exiled, ancient, and very bad at being anyone\'s fairy tale." They held out a hand. "Come anyway? I\'ll show you the parts of Faerie no one survives. Mostly."',
      'nb>m': 'The hedge parted onto a road made of moonlight. Wren grinned over their shoulder. "Exiled. Penniless. Terrible at rules. Honestly, what a catch." They held out a hand. "Coming? I promise to be trouble in all the ways you like."',
      'nb>nb': 'At dawn Wren led you to the silver road and stopped at its edge. "My court spent a century deciding what I was. You never asked." They slipped their hand into yours. "Let\'s go somewhere with no words for us at all, and invent better ones."',
    },
    reveal: {
      m: '"He swore on his name and broke his word," Caelan said, as if explaining the weather. "In my court that carries a price. I collected it." He tilted his head. "I told you I couldn\'t lie. I never said I couldn\'t mislead."',
      f: '"He swore on his name," Elowen said softly, never raising her voice. "He broke it. I collected." She folded her hands. "I told you I cannot lie, sweet thing. You simply never asked the right question."',
      nb: '"He swore on his name and laughed while he broke it," Wren said. "So I took the name back. With interest." They held out their wrists. "I never lied to you once. Isn\'t that the cruelest part?"',
    },
    doom: {
      m: 'The roses closed their petals as Caelan drew you into the hedge maze. "You should have phrased your questions more carefully," he murmured. The path behind you was already gone.',
      f: 'Elowen led you into the maze without a word. When you finally turned, she was gone, and so was the way out. Far off, softly, you heard her laugh.',
      nb: 'Wren walked you to the fountain at dawn and pressed a pomegranate seed into your palm. "I liked you," they said. "Truly. That\'s why I\'m keeping you." The maze closed behind you both.',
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
      m: 'The Count\'s groundskeeper: built like a barn door, all beard, flannel, and apology. Silas once carried a fallen stag a mile so it could die somewhere warm. Tonight is a blood moon, and he can\'t account for the last hour. Softens for gentleness; flinches at cruelty.',
      f: 'The Count\'s groundskeeper. Work boots, rolled sleeves, forearms like fence posts, and a habit of carrying lost lambs home through the snow. Sloane doesn\'t do parties. Tonight is a blood moon, and she can\'t account for the last hour. Softens for gentleness; has no patience for cruelty.',
      nb: 'The Count\'s groundskeeper, with burrs in their hair and dirt under their nails, more at ease with the hounds than the guests. Sage talks to the garden when they think no one\'s listening. Tonight is a blood moon, and they can\'t account for the last hour. Softens for gentleness; shrinks from cruelty.',
    },
    greet: {
      m: [
        'Silas was wedged into a ballroom chair two sizes too small, holding a teacup like it might shatter if he breathed. "Sorry. I don\'t... I\'m not usually allowed in the house."',
        'Silas\'s eyes caught the candlelight like an animal\'s. He looked away fast. "Moon\'s loud tonight. If I\'m short with you, it\'s not you. Promise."',
        '"I found the Count first," Silas said quietly, turning his cap in his huge hands. "I keep smelling it. Iron and roses."',
      ],
      f: [
        'Sloane leaned in the doorway, arms folded, boots muddy on the marble. "You\'re the detective. Good. Somebody in this house should be doing actual work."',
        'Sloane\'s eyes flashed gold for half a second. She rolled her shoulders like she was shrugging off a coat. "Blood moon. Ignore the eyes. Everyone else does."',
        '"I found him," Sloane said flatly. "Iron and roses. I can still smell it. So no, I\'m not dancing."',
      ],
      nb: [
        'Sage was half-hidden behind a potted fern, feeding canapés to a wolfhound. "Oh. Hi. He\'s not supposed to be in here either. Don\'t tell."',
        'Sage\'s eyes shone gold in the dark of the alcove. "Sorry. The moon. It makes everything... loud. You\'re quiet, though. That\'s nice."',
        '"I found him first," Sage whispered. "I keep smelling it. Iron and roses. I don\'t think I\'ll ever stop."',
      ],
    },
    question: {
      m: 'Silas set the teacup down very carefully. "I don\'t remember everything," he said. "But what I remember, I\'ll tell you straight. I\'m not good at lying. Never had the face for it."',
      f: 'Sloane cracked her knuckles. "Ask. I don\'t do riddles and I don\'t do flattery. You\'ll get the truth, and you won\'t like how it\'s phrased."',
      nb: 'Sage pulled at a loose thread on their sleeve. "Okay. Ask slow, please. I\'ll tell you true. I just... need a second sometimes."',
    },
    flirt: {
      sweet: {
        'f>f': 'You told Sloane there was nothing to be afraid of, not with you. She laughed once, surprised. "Afraid? Sweetheart, I\'m the one who opens the jar." But she uncrossed her arms, and when you took her calloused hand she let you, and her thumb started tracing your knuckles like she didn\'t notice she was doing it.',
        'f>m': 'You told Sloane she didn\'t have to be tough all the time. She snorted. "Says the man in a borrowed waistcoat." Then, quieter, looking at your hand on her sleeve: "Nobody ever says that to me. They just hand me the heavy end."',
        'f>nb': 'You brushed a bit of straw from Sloane\'s collar and told her she was doing fine. She went very still, then laughed under her breath. "You\'re dangerous. You know that? Gentle\'s my weak spot." She didn\'t move away.',
        'm>f': 'You took Silas\'s enormous hand in both of yours and told him he didn\'t have to be afraid of himself. His breath shook out of him. "Everyone\'s always scared I\'ll break something," he said. "You\'re holding on like I\'m the thing that might break."',
        'm>m': 'You straightened Silas\'s crooked collar and let your hand rest on his chest a second longer than you needed to. He went pink to the tips of his ears. "Most men look at me like I\'m a wall to climb or a fight to win," he mumbled. "You\'re just... being nice. I don\'t know what to do with nice."',
        'm>nb': 'You told Silas he was the gentlest person at the party. He blinked at you, eyes going gold and soft. "I\'m the biggest thing in every room," he said. "Nobody ever says gentle. Can you... say it again?"',
        'nb>f': 'You crouched beside Sage and scratched the wolfhound\'s ears without a word. After a long moment Sage leaned their shoulder against yours. "Most people talk at me," they whispered. "You just sat down. That\'s the nicest thing anyone\'s done all night."',
        'nb>m': 'You told Sage they had kind eyes, even gold ones. They ducked their head, smiling into their collar. "You\'re not supposed to say that to the werewolf," they murmured. "Now I\'m going to think about it all night."',
        'nb>nb': 'You picked a burr out of Sage\'s hair and tucked the strand behind their ear. They went still, then leaned into your hand like a cat finding sunlight. "Oh," Sage said. "Oh, that\'s... yeah. Do that again."',
      },
      bold: {
        m: 'You stepped right into Silas\'s space. He didn\'t step back, but he didn\'t breathe either. "You\'re not scared of me," he said, wondering. "Huh. That\'s new."',
        f: 'You planted yourself in front of Sloane and held her stare. Her mouth twitched. "Bold. I like bold." A beat. "I\'d like it better if you meant it gently."',
        nb: 'You leaned in close. Sage\'s eyes went wide and gold. "That\'s... a lot of you all at once," they whispered. "Not bad. Just a lot. Maybe slower?"',
      },
      wicked: {
        m: 'You joked that he had probably eaten the Count. Silas flinched like you\'d struck him. "That\'s not funny," he said, very quietly. "Not tonight. Not to me."',
        f: 'You made a crack about dog collars. Sloane\'s jaw tightened. "Careful. I\'ve put down things that bit for less."',
        nb: 'Your dark joke landed wrong. Sage curled in on themself, eyes on the floor. "Oh. You\'re one of those," they whispered, and the wolfhound growled at you.',
      },
    },
    arc: {
      1: {
        m: 'Silas rubbed the back of his neck. "When I was a kid I broke my brother\'s arm without meaning to. Just grabbed him too hard. I\'ve been holding everything like eggshells ever since."',
        f: 'Sloane stared down at her boots. "First time I turned, I was fifteen. Woke up in a sheep pen. Every sheep alive, curled up around me like I was one of them. Nobody believes that part."',
        nb: 'Sage spoke very quietly. "When I was little I thought the moon was talking to me. Turns out it was. It just never says anything kind."',
      },
      3: {
        m: '"The Count kept a cage in the cellar," Silas said. "For full moons. Called it charity. I thanked him every month for eleven years." His hands curled. "I\'d lock myself in. He\'d check the bolt. Every time."',
        f: '"He kept a cage in the cellar for me," Sloane said. "Full moons. Told the guests I was \'a project.\' I fixed his roof, his fences, his drains. And every month he watched me walk into that cage and called it kindness."',
        nb: '"There\'s a cage in the cellar," Sage murmured. "Mine. For the full moon. He used to bring guests down to look. Like a menagerie." They swallowed. "I\'d hide my face in the straw."',
      },
      5: {
        'f>f': 'Sloane pulled you out onto the frozen terrace and didn\'t let go of your hand. "Two things. One: I remember everything from the full moons. Always have. Told everyone I didn\'t, because remembering\'s worse." Her thumb moved over your wrist. "Two: I\'ve been carrying a torch for that angel for years. Watched from the garden like a fool. But it\'s your hand I\'m holding." A crooked, rare smile. "Figured I\'d better say it before I lose my nerve."',
        'f>m': 'Sloane walked you out under the moon and finally looked at you straight. "Confession. I remember every full moon. Every one. Told everyone I didn\'t." She exhaled. "And I spent years mooning over that angel from the potting shed. Then you showed up and treated me like I wasn\'t the heavy end of everything. Don\'t make me say it twice."',
        'f>nb': 'Sloane sat beside you on the cold steps, shoulder to shoulder. "Truth? I remember every full moon. All of it. Always have." She bumped your knee with hers. "And I used to watch the angel from across the garden like a lovesick dog. Haven\'t thought about them once since you sat down." A low laugh. "Funny how that works."',
        'm>f': 'Silas sat down on the steps so he was finally eye-level with you. "I lied," he said. "I remember all of it. Every full moon. I always have." His big hand covered yours, careful as a bird. "And I spent years watching the angel from the garden, too scared to say hello. I\'m not scared of you. That\'s the strangest thing that\'s ever happened to me."',
        'm>m': 'Silas leaned his forehead against yours, beard rough, voice shaking. "I remember the moons. All of them. I told everyone I didn\'t." He laughed, wet. "And I\'ve been in love with the angel for years without saying a word, because men like me in places like this don\'t get to say a word. But I\'m saying it to you. I don\'t want to be quiet anymore."',
        'm>nb': 'Silas pulled his coat around both of you against the cold. "Confession," he rumbled. "I remember every full moon. Always have." He hesitated. "And I loved the angel from the potting shed for years. Never said hello. With you I keep saying everything. I can\'t seem to stop."',
        'nb>f': 'Sage led you to the rose garden and knelt in the frost, picking at the dirt. "I lied. I remember the full moons. Every one." They looked up at you, eyes gold. "I used to watch the angel from behind the hedges. Wrote them letters I burned. I don\'t want to burn anything I write to you."',
        'nb>m': 'Sage sat with you in the doghouse doorway, the wolfhound snoring between you. "I remember the moons," they whispered. "All of them. I always have." They twisted the wolf-tooth cord in their fingers. "I loved the angel from a distance for years. I don\'t want to love you from a distance. Is that... okay?"',
        'nb>nb': 'Sage curled up next to you on the cold garden bench, knees tucked up, head on your shoulder. "I remember the full moons. Every single one. I lied to everyone." A long breath. "I used to watch the angel and think nobody would ever look at me like that. You do. You look at me like that."',
      },
    },
    confide: {
      m: 'Silas walked you out into the cold where the moon could see you both, and stood so his shadow covered you from the wind. "I remember more than I said," he murmured. "I\'ll tell you. Just you."',
      f: 'Sloane jerked her head toward the garden door. Outside, the frost crunched under her boots. "Off the record," she said. "Because you\'ve been decent to me. That\'s rarer than you\'d think."',
      nb: 'Sage took your hand and tugged you behind the kennels, where the hounds slept in a warm pile. "I remember more," they whispered. "I\'ll tell you. But only here. Only you."',
    },
    romance: {
      'f>f': 'The blood moon set and Sloane went still in your arms as the wild drained out of her. When she finally looked up her eyes were just brown again, and she laughed, rough and astonished. "Every month," she said. "It happens every month." You told her you\'d be there every month. Sloane swung you up into her arms like you weighed nothing, boots crunching on the frost, and carried you home the way she carried lost lambs: like she\'d fight the whole winter for you.',
      'f>m': 'Dawn came up pink over the frozen grounds. Sloane leaned against the stable door, arms crossed, trying to look like she wasn\'t waiting for you. "There\'s a cottage at the edge of the woods," she said. "Leaky roof. Too many dogs. Full moons are rough." She held out a calloused hand. "I\'ll fix the roof. You stay. Deal?"',
      'f>nb': 'The moon set and Sloane sat beside you in the dewy grass, shoulders finally loose. "Every month," she said. "It\'s going to happen every month." You told her you knew, and you\'d stay anyway. She looked at you for a long moment, then pulled you into her lap and tucked her chin over your head. "Then you\'re stuck with me," she said gruffly. "And the dogs. Mostly the dogs."',
      'm>f': 'The blood moon set and Silas shook in your arms as the wildness left him. When he finally looked up his eyes were just eyes again, wet and astonished. "Every month," he whispered. "It happens every month." You told him you\'d be there every month. Silas laughed, a big helpless sound, and wrapped himself around you so carefully it was like being held by a mountain that had learned to be gentle.',
      'm>m': 'Sunrise found the two of you on the stable roof, Silas\'s coat around your shoulders, his beard scratchy against your temple. "The Count told me nobody would ever want a man like me," he said. "Too big. Too much. Too dangerous." You turned and kissed him, slow, and felt him melt like snow. "Every month," he murmured against your mouth. "You\'ll stay every month?" Every month, you told him. He held on like he finally believed it.',
      'm>nb': 'The moon set and Silas sank onto the garden bench, exhausted, leaning into you like a tired bear into a sunny hillside. "Every month," he said. "It happens every month." You told him you\'d be there. He took your hand in both of his, so careful, and just held it while the sun came up. "I\'m going to build us a house," he said. "With a very strong door. And a very big bed. For the dogs. And us."',
      'nb>f': 'At dawn Sage led you to the walled garden where nothing grew but the things they\'d planted. "I grew these for the angel," they admitted, touching a white rose. "Years of them." Then they picked one, cut the thorns away with their teeth, and tucked it behind your ear. "Every month the moon takes me," they whispered. "Every other day, I\'m yours. If you want."',
      'nb>m': 'The moon set and Sage curled against your side in the hay of the empty stable, the hounds piled around you both. "Every month," they mumbled sleepily. "It happens every month." You told them you\'d be there. Sage smiled without opening their eyes and burrowed closer. "Good," they whispered. "You\'re warm. You\'re the warmest thing I\'ve ever found."',
      'nb>nb': 'Sunrise. Sage led you down to the cellar and, together, the two of you dragged the cage out into the light and left it rusting in the roses. "Every month," Sage said. "It still happens every month." You told them you knew. You\'d be there. Sage laughed, bright and sudden, and kissed you with dirt on their hands and sun in their hair. "No more cages," they whispered. "Just us."',
    },
    reveal: {
      m: '"He kept me in a cage on full moons and called it charity," Silas said, his voice breaking. "Eleven years. Tonight he forgot to lock it." He looked down at his enormous hands. "I didn\'t forget. I remember everything. That\'s the worst part."',
      f: '"Charity," Sloane spat. "He kept me in a cage every full moon and charged guests to watch. Tonight he left it open to make a point." She didn\'t fight the irons. "I made one too. And I remember every second of it."',
      nb: '"He kept me in a cage on full moons and called it charity," Sage whispered. "He used to bring people down to look at me." They held out their dirty, shaking hands. "Tonight he forgot the lock. I didn\'t forget anything. I never do."',
    },
    doom: {
      m: 'A howl rose from the grounds as the moon set. Silas was waiting by the gate, shaking, enormous and gentle and utterly lost. "I\'m sorry," he whispered. "I\'m so sorry. You were kind to me."',
      f: 'Sloane was waiting by the gate when the moon went down, arms crossed, eyes still gold. "You were good to me," she said roughly. "Wish you\'d been faster." She didn\'t look back as she walked into the trees.',
      nb: 'The hounds started howling as the moon set. Sage was waiting by the kennels, tears on their dirty cheeks. "I\'m sorry," they whispered. "You sat with me. Nobody ever sits with me."',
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
  { id: 'ballroom', name: 'Ballroom',    icon: '🎭', desc: 'Masked dancers stood frozen before you mid-waltz, and a string quartet continued playing as though nothing was amiss.' },
  { id: 'crypt',    name: 'Crypt',       icon: '⚰️', desc: 'Hollowheart ancestors were carved into stone. One coffin lid sat askew, not quite closed.' },
  { id: 'garden',   name: 'Rose Garden', icon: '🌹', desc: 'Black roses looked stunning under the blood moon. The hedge maze beyond seemed to shift with every blink.' },
  { id: 'library',  name: 'Library',     icon: '📚', desc: 'Ladders climbed into the darkness, a fire burned low in the hearth, and one book sat on the table. When you grazed its cover with your fingers, you found it still warm from someone else\'s hand.' },
  { id: 'chapel',   name: 'Chapel',      icon: '⛪', desc: 'Stained glass windows stretched from floor to ceiling, showing saints with their eyes eerily scratched out. If that wasn\'t disconcerting enough, the font was bone dry.' },
  { id: 'tower',    name: 'Bell Tower',  icon: '🔔', desc: 'The bell that tolled midnight sat utterly still on its long pull, and a cold wind whispered up the tower shaft.' },
];

/* Three places to search in each room. Each game, one hides the room's clue, one hides candles
   (or a page of the Count's diary), and one hides nothing. */
KMK.SPOTS = {
  ballroom: ['Under the orchestra stage', 'Behind the velvet curtains', 'Among the abandoned masks'],
  crypt:    ['Inside the open sarcophagus', 'Behind the bone niches', 'Under the altar slab'],
  garden:   ['In the dry fountain', 'Beneath the rose arbor', 'Inside the potting shed'],
  library:  ['Behind the fireplace screen', 'Inside a hollowed-out book', 'Under the reading desk'],
  chapel:   ['Beneath the pews', 'Behind the confessional', 'Inside the stone font'],
  tower:    ['Up among the bell ropes', 'Under a loose floorboard', 'In the cluttered window ledge'],
};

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
  roomSuspect: 'Tucked in the shadows of the {room} you found {keepsake}, {other}\'s, dropped at the very stroke of midnight, far from the Count. {Other_they} couldn\'t have done it.',
  roomWeapon:  'In the {room} you found the {weapon}, clean and cold, dust undisturbed. It hadn\'t been used that night.',
  roomRoom:    'The butler\'s key ledger, hidden in the {room}, showed the {room2} had been locked from eleven until dawn. Nobody had died there.',
  saySuspect:  '"{other} was with me when the bell rang at midnight. Whatever else {other_they} {other_is}, {other_they} {other_is} not the killer."',
  sayWeapon:   '"The {weapon}? It was locked in the trophy case all night. I saw it there myself."',
  sayRoom:     '"I was in the {room2} when the bell rang. Nobody died there, trust me."',
};

KMK.PROLOGUE = [
  'The invitation came sealed in black wax: <em>The Blood Moon Masquerade. Hollowheart Manor. Midnight. Come as your darkest self.</em>',
  'At the twelfth chime of the tower bell, the music stopped. Count Valentin Hollowheart lay dead, and the doors would not open until dawn.',
  'Six guests. Six secrets. Every one of them was looking at you like you were dessert. And one of them was a murderer.',
  'Find the killer, the weapon, and the room before the candles burn out. Fall for whoever you like. Just try not to fall for the wrong one.',
];
