/* ═══════════════════════════════════════════════════════
   THE ANT AND THE GRASSHOPPER — REVIEW QUESTION BANKS (built 2026-12-07)
   Written new for this year's class (Marcos 10/21: never last year's test or review — last year's
   the-ant-and-the-grasshopper-review / -test folders were not opened).
   The review and the test cover the same words and the same parts of the play with different
   sentences and stems. Pages 132–135 (132 = the title page + Essential Question; Scene I starts on
   133, Scene II starts at the bottom of 134).
   Marcos 12/7: "start building the review and test site". As with Animal Adaptations (Marcos 11/17),
   all 24 vocab words (List 1: 12, List 2: 12) on every form.
     VOCAB_BANK  24 items, each word once: 12 Used Right + 12 Endings, the Vocab Practice kinds.
                 Set 2 asks each word the other kind. A word keeps one id on every form (V01 = familiar
                 as Used Right, V26 = lounge as Endings: id = word number, +24 for the words Set 1 asks as
                 Endings), so the dashboard's skill report counts any try the same way.
     COMP_BANK   P01–P10 play details (in the play's own words) · P11–P20 Part A / Part B pairs
     CLOZE_BANK  C01–C24 (same word per id on every form; new sentence)
   answer = index into choices (choices are shuffled at run time).
   page = the story page (132–135) the story panel opens to.
   lvl / trap (comprehension), the CLOZE choices and the vocabulary's kinds are what
   ant-grasshopper-unit-test/tools/check-banks.js compares with the test, item by item: they must match.
   The teacher dashboard reads this file (REVIEW_FILES) — keep ids stable.
═══════════════════════════════════════════════════════ */

/* Vocabulary: the Vocab Practice's two kinds, with four choices. Used Right: four sentences, one uses the
   word the right way. Endings: the start of a sentence with the word underlined, and four endings, one
   that fits what the word means. */
function agUsedRight(word) { return `Which sentence uses <b>${word}</b> the right way?`; }
function agEnding(stem, word) {
  const underlined = stem.replace(new RegExp('\\b' + word + '\\b', 'i'), m => `<u>${m}</u>`);
  // the hidden period: the voice stops after the blank before "Which ending…" (Marcos 11/3, Dollars and Sense);
  // the question sits on its own line with space above it
  return `${underlined} __________<span class="say-stop" style="display:none">.</span> <span class="end-ask" style="display:block;margin-top:0.75em">Which ending makes the most sense?</span>`;
}

window.VOCAB_BANK = [
  /* ── USED RIGHT: WHICH SENTENCE USES THE WORD THE RIGHT WAY? (the 12 odd-numbered words) ── */
  { id:"V01", q:agUsedRight("familiar"), choices:["The familiar song was one I had never heard before today.", "I knew Grandma’s familiar laugh before she said a word.", "A familiar is a sharp tool that carpenters use to cut wood.", "We ate a bowl of familiar with crackers for dinner tonight."], answer:1 },
  { id:"V03", q:agUsedRight("halt"), choices:["Please halt your sandwich with mustard and a slice of cheese.", "My halt is a blue backpack with three zippers and a pocket.", "Our van had to halt when a mother goose crossed the road.", "The race cars halt around the track at top speed all day."], answer:2 },
  { id:"V05", q:agUsedRight("annoyed"), choices:["The annoyed puppy wagged its tail and licked everyone happily.", "We planted annoyed seeds in the garden and watered them daily.", "An annoyed is a kind of soft cheese you spread on crackers.", "Mom grew annoyed as the neighbor’s alarm beeped and beeped."], answer:3 },
  { id:"V07", q:agUsedRight("stand at attention"), choices:["When the captain walks in, the soldiers stand at attention.", "To stand at attention, Leo slouched and leaned on the wall.", "Cats stand at attention when they curl up and fall asleep.", "I stand at attention my cereal with a big silver spoon."], answer:0 },
  { id:"V09", q:agUsedRight("tense"), choices:["The tense kitten purred and stretched out to nap in the sun.", "Jada felt tense as she waited for her turn to sing on stage.", "I poured some tense into my glass and drank it with lunch.", "The tense is the tallest tree in the park by the school."], answer:1 },
  { id:"V11", q:agUsedRight("toil"), choices:["Toil is a sweet, juicy fruit that grows on long green vines.", "A short nap on the sofa is the hardest toil of my whole day.", "Weeks of hard toil turned the empty lot into a big garden.", "My toil barked at the mail truck and chased it down the street."], answer:2 },
  { id:"V13", q:agUsedRight("carefree"), choices:["The carefree boy worried about every little thing all day.", "Dad put the carefree in the oven to bake for thirty minutes.", "A carefree is a loud bell at the fire station downtown.", "With school out, we felt carefree as we flew our kites."], answer:3 },
  { id:"V15", q:agUsedRight("regret"), choices:["Sam will regret leaving his coat home when the cold wind blows.", "I always regret my shoes and tie them tight before I go out.", "We regret the birthday cake with pink frosting and candles.", "Birds regret across the sky in a long line every morning."], answer:0 },
  { id:"V17", q:agUsedRight("wonder"), choices:["I wonder my sandwich into four small pieces before I eat it.", "Ella likes to wonder what life is like on other planets.", "The dog will wonder its bone in the backyard under the tree.", "Please wonder the door behind you when you leave for recess."], answer:1 },
  { id:"V19", q:agUsedRight("selfish"), choices:["The selfish girl happily handed out her crayons to the class.", "We swam with a big silver selfish in the lake behind our cabin.", "Max was selfish to eat every cookie and save none for his sister.", "The selfish rainbow had seven bright colors across the sky."], answer:2 },
  { id:"V21", q:agUsedRight("situation"), choices:["My situation is a red crayon that I keep inside my desk.", "We ate situation with butter and syrup for breakfast today.", "The situation barked at the cat next door until Mom said hush.", "When the power went out, we made the best of the situation."], answer:3 },
  { id:"V23", q:agUsedRight("cranky"), choices:["The baby grew cranky and fussy when her bottle was late.", "The cranky toddler giggled and played happily all day long.", "We drank a tall cup of cold, sweet cranky with our lunch.", "The cranky is a tall stone tower in the center of town."], answer:0 },
  /* ── ENDINGS: WHICH ENDING MAKES THE MOST SENSE? (the 12 even-numbered words) ── */
  { id:"V26", q:agEnding("On a lazy Sunday, Uncle Ray likes to lounge", "lounge"), choices:["in a hurry so he can finish his chores.", "by mowing the lawn and washing the car.", "in his hammock with a good book all day.", "on the roof while he fixes the shingles."], answer:2 },
  { id:"V28", q:agEnding("When the goat got loose in the school garden, the commotion", "commotion"), choices:["brought kids and teachers running to see.", "was so quiet that no one heard a thing.", "put every person in the school to sleep.", "made the garden calm and still all day."], answer:0 },
  { id:"V30", q:agEnding("If you look closely at the leaf, you will notice", "notice"), choices:["that it is really a fish in a pond.", "a tiny green caterpillar hiding on it.", "that it is louder than a big drum.", "nothing, because your eyes are shut."], answer:1 },
  { id:"V32", q:agEnding("After raking leaves for three hours, Mia began to sigh", "sigh"), choices:["and jumped up to rake the yard again.", "because she was not tired one bit.", "and flopped down on the porch to rest.", "like a trumpet in a loud parade."], answer:2 },
  { id:"V34", q:agEnding("Grandpa’s specialty is fixing old bikes, so", "specialty"), choices:["he has never touched a bike in his life.", "he cannot even fix a bike’s loose chain.", "bikes scare him, and he runs from them.", "neighbors bring him their broken bikes."], answer:3 },
  { id:"V36", q:agEnding("Kai grew frustrated because the last puzzle piece", "frustrated"), choices:["would not fit no matter how he turned it.", "slid right into its spot on the first try.", "finished the whole puzzle for him.", "turned into a cookie that he ate."], answer:0 },
  { id:"V38", q:agEnding("Nora kept a cheerful attitude on the long, rainy hike, so she", "attitude"), choices:["complained and whined the whole way.", "smiled and cheered on her friends.", "refused to take even a single step.", "stayed home in bed and sulked."], answer:1 },
  { id:"V40", q:agEnding("The energetic puppy", "energetic"), choices:["slept on the rug all afternoon long.", "was too tired to lift its sleepy head.", "raced around the yard chasing its tail.", "sat as still as a statue in the corner."], answer:2 },
  { id:"V42", q:agEnding("When it did not rain for weeks, Grandma’s tomato vines began to suffer", "suffer"), choices:["and grew tall and green with shiny leaves.", "and bloomed with bright yellow flowers.", "and made more tomatoes than ever before.", "as their leaves turned brown and droopy."], answer:3 },
  { id:"V44", q:agEnding("Diego wanted to prepare well for Friday’s spelling quiz, so he", "prepare"), choices:["studied his word list every evening.", "forgot all about the quiz until Friday.", "threw his word list in the trash can.", "watched cartoons instead of studying."], answer:0 },
  { id:"V46", q:agEnding("We carried Mrs. Hale’s heavy bags, which was a thoughtful deed, so she", "deed"), choices:["yelled at us to go away and leave her be.", "thanked us with a big, warm smile.", "felt sad and lonely all day long.", "locked her door and closed the shades."], answer:1 },
  { id:"V48", q:agEnding("Coach gave me advice about kicking the ball, so I", "advice"), choices:["never kicked a ball again all season.", "forgot what a soccer ball looks like.", "tried kicking the way he showed me.", "threw the ball in the trash by the gym."], answer:2 },
];

window.COMP_BANK = [
  /* ── PART I: PLAY DETAILS (the play's own words) ──────────── */
  { id:"P01", page:133, lvl:1, trap:3, q:"According to the SETTING list, where does the play take place? (page 133)", choices:["on the African grasslands","under a plant","at Ant’s door","up on a cloud"], answer:0 },
  { id:"P02", page:133, lvl:1, trap:3, q:"Who is the narrator of the play? (page 133)", choices:["Termite","Ant","Grasshopper","the army of ants"], answer:0 },
  { id:"P03", page:133, lvl:1, trap:3, q:"What does Ant say in a loud voice to make the army of ants stop? (page 133)", choices:["“Company, halt!”","“What’s all the commotion?”","“Stop working so hard all the time!”","“Ant, old pal!”"], answer:0 },
  { id:"P04", page:133, lvl:2, trap:0, q:"Read this line: “ANT: (In a loud voice) Company, halt!” What do the words “In a loud voice” tell you? (page 133)", choices:["how Ant says his words","what the army of ants says back","where the play takes place","who is telling the story"], answer:0 },
  { id:"P05", page:134, lvl:1, trap:3, q:"Ant asks Grasshopper what falls from the sky. What does Ant do next? (page 134)", choices:["He stands at attention and points up at a cloud.","He gives Grasshopper a sip of water.","He tries to close the door.","He shakes his head and marches off."], answer:0 },
  { id:"P06", page:134, lvl:1, trap:2, q:"What does Grasshopper say when Ant tells him there is work to be done? (page 134)", choices:["“Huh?”","“PLEASE, Ant!”","“Company, halt!”","“Hooray!”"], answer:0 },
  { id:"P07", page:134, lvl:1, trap:3, q:"What does Grasshopper tell Ant to make his new specialty? (page 134)", choices:["napping","collecting water","marching","knocking on doors"], answer:0 },
  { id:"P08", page:134, lvl:1, trap:2, q:"What does Ant do as he tells Grasshopper the rainy season will not last forever? (page 134)", choices:["He shakes his head as he grows frustrated.","He smiles and scratches his head.","He stretches and yawns.","He dances and sings."], answer:0 },
  { id:"P09", page:134, lvl:1, trap:3, q:"In Scene II, how does Grasshopper look when he knocks on Ant’s door? (page 134)", choices:["weak and sickly","strong and healthy","happy and carefree","wet and soggy"], answer:0 },
  { id:"P10", page:135, lvl:1, trap:2, q:"What does Ant give Grasshopper? (page 135)", choices:["a sip of water","a leaf filled with water","a spot under a plant","a bowl of soup"], answer:0 },
  /* ── PART II: PART A / PART B ────────────────────────────────────── */
  { id:"P11", page:135, lvl:3, trap:0, q:"Part A: What lesson does Grasshopper learn in the play? (page 135)", choices:["It is smart to get ready before hard times come.","Napping is the best way to stay healthy.","Friends should always share everything they have.","Rain makes everyone feel happy."], answer:0 },
  { id:"P12", page:135, lvl:2, trap:3, q:"Part B: Which sentence from page 135 best supports the answer to Part A?", choices:["“If you had prepared, you would not be in this situation.”","“Boy, can you believe how hot it is?”","“There isn’t a drop of water anywhere!”","“Termite watches him go.”"], answer:0 },
  { id:"P13", page:134, lvl:3, trap:0, q:"Part A: Which word best describes Grasshopper in Scene I? (page 134)", choices:["lazy","hardworking","nervous","selfish"], answer:0 },
  { id:"P14", page:134, lvl:2, trap:3, q:"Part B: Which sentence from page 134 best supports the answer to Part A?", choices:["“Why don’t you make napping your new specialty instead of all this silly toil?”","“Rain falls from the sky!”","“The rainy season will not last forever, Grasshopper.”","“He looks at the sky.”"], answer:0 },
  { id:"P15", page:135, lvl:3, trap:0, q:"Part A: Why does Ant share only a few drops of water with Grasshopper? (page 135)", choices:["The ants worked hard to collect the water.","Ant wants Grasshopper to stay thirsty forever.","Ant thinks Grasshopper is not really thirsty.","The ants already gave all their water away."], answer:0 },
  { id:"P16", page:135, lvl:3, trap:3, q:"Part B: Which sentence from page 135 best supports the answer to Part A?", choices:["“We ants worked hard to collect this water, but we cannot let you suffer.”","“Hi there, pal . . . I was in the neighborhood.”","“Grasshopper walks slowly away.”","“Ant tries to close the door, but Grasshopper quickly grabs it.”"], answer:0 },
  { id:"P17", page:135, lvl:3, trap:0, q:"Part A: How is Grasshopper different in Scene II than in Scene I? (page 135)", choices:["He is worried and begging instead of relaxed and laughing.","He is stronger and healthier than before.","He works harder than Ant does.","He is still napping without a care."], answer:0 },
  { id:"P18", page:135, lvl:3, trap:3, q:"Part B: Which sentence from page 135 best supports the answer to Part A?", choices:["“PLEASE, Ant! I am so thirsty!”","“We ants worked hard to collect this water, but we cannot let you suffer.”","“Termite watches him go.”","“Do not think us selfish, but we can only share a few drops with you.”"], answer:0 },
  { id:"P19", page:133, lvl:3, trap:0, q:"Part A: What is Termite’s job in the play? (page 133)", choices:["She is the narrator who talks to the audience.","She leads the army of ants.","She tells Grasshopper to collect water.","She gives Grasshopper water to drink."], answer:0 },
  { id:"P20", page:133, lvl:3, trap:3, q:"Part B: Which sentence from page 133 best supports the answer to Part A?", choices:["“Termite turns and sees the audience.”","“Company, halt!”","“What’s all the commotion?”","“They approach Grasshopper, who lounges lazily under a plant.”"], answer:0 },
];

window.COMP_PAIRS = [['P11','P12'], ['P13','P14'], ['P15','P16'], ['P17','P18'], ['P19','P20']];

window.CLOZE_BANK = [
  { id:"C01", q:"The path through the park was __________ to Leo because he walked it every day.", choices:["familiar","selfish","tense"], answer:0 },
  { id:"C02", q:"On hot afternoons, the lions __________ in the shade and barely move.", choices:["sigh","lounge","prepare"], answer:1 },
  { id:"C03", q:"The train will __________ at the station so people can get off.", choices:["wonder","suffer","halt"], answer:2 },
  { id:"C04", q:"There was a big __________ in the hallway when the fire alarm went off.", choices:["commotion","advice","attitude"], answer:0 },
  { id:"C05", q:"Dad felt __________ when the neighbor’s dog barked all night long.", choices:["energetic","annoyed","familiar"], answer:1 },
  { id:"C06", q:"Did you __________ that Mrs. Lee got a new haircut?", choices:["lounge","halt","notice"], answer:2 },
  { id:"C07", q:"When the coach blew her whistle, the players had to __________ and listen.", choices:["stand at attention","wonder","suffer"], answer:0 },
  { id:"C08", q:"When Jen saw the long line for the slide, she let out a big __________.", choices:["prepare","sigh","halt"], answer:1 },
  { id:"C09", q:"My shoulders felt __________ as I waited to hear my test score.", choices:["advice","deed","tense"], answer:2 },
  { id:"C10", q:"Pizza is the __________ of the little restaurant on Main Street.", choices:["specialty","situation","commotion"], answer:0 },
  { id:"C11", q:"Building the stone wall by hand took months of __________.", choices:["deed","toil","advice"], answer:1 },
  { id:"C12", q:"Max got __________ when his kite kept crashing into the ground.", choices:["energetic","carefree","frustrated"], answer:2 },
  { id:"C13", q:"On the last day of school, the kids ran outside feeling __________ and happy.", choices:["carefree","annoyed","tense"], answer:0 },
  { id:"C14", q:"Even when he loses, Andre keeps a positive __________ and says, “Good game!”", choices:["situation","attitude","specialty"], answer:1 },
  { id:"C15", q:"I __________ eating all that candy. I wish I had not done it!", choices:["notice","lounge","regret"], answer:2 },
  { id:"C16", q:"After a good night’s sleep, I felt __________ and ready to play.", choices:["energetic","selfish","familiar"], answer:0 },
  { id:"C17", q:"When I look at the ocean, I __________ what lives at the very bottom.", choices:["halt","wonder","lounge"], answer:1 },
  { id:"C18", q:"Animals at the zoo should never __________ from hunger.", choices:["prepare","notice","suffer"], answer:2 },
  { id:"C19", q:"It is __________ to take the biggest piece and leave only crumbs for everyone else.", choices:["selfish","energetic","cranky"], answer:0 },
  { id:"C20", q:"Squirrels __________ for winter by burying acorns in the fall.", choices:["suffer","prepare","wonder"], answer:1 },
  { id:"C21", q:"Being lost in the big mall was a scary __________ for little Ana.", choices:["attitude","toil","situation"], answer:2 },
  { id:"C22", q:"Helping the lost kitten find its way home was a good __________.", choices:["deed","commotion","specialty"], answer:0 },
  { id:"C23", q:"When Leo is hungry, he gets __________ and snaps at everyone.", choices:["familiar","cranky","carefree"], answer:1 },
  { id:"C24", q:"My older sister gave me good __________ about making new friends.", choices:["toil","situation","advice"], answer:2 },
];
