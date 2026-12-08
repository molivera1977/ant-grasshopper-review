/* ═══════════════════════════════════════════════════════
   THE ANT AND THE GRASSHOPPER — REVIEW SET 2 (built 2026-12-07)
   Same design as Dollars and Sense and Animal Adaptations (Marcos 11/3: "Since the reviews can be done
   multiple times, can the kids get different questions?"). Each part of the review has 2 tries (more with
   the Teacher PIN): try 1 is Set 1 (data/banks.js), try 2 is this set, a PIN-allowed try 3 is Set 1 again,
   and so on (reviewSet() in script.js). Same level as the test at every item
   (ant-grasshopper-unit-test/tools/check-banks.js):
     VOCAB_BANK_2  every word asked THE OTHER KIND from Set 1: the 12 words Set 1 asks as Used Right are
                   Endings here, and the 12 it asks as Endings are Used Right. Each word keeps Set 1's id
                   (V26 = lounge on both sets), so the dashboard's skill report counts any try the same way.
     COMP_BANK_2   P01–P10 play details asked a new way · P11–P20 new Part A / Part B pairs, each Part B
                   with a different right sentence from Set 1's and the test's
     CLOZE_BANK_2  C01–C24, same word and choices per id, new sentences
   Loaded after data/banks.js (uses its agUsedRight() and agEnding()). Same answer rules: answer = index into choices.
═══════════════════════════════════════════════════════ */

window.VOCAB_BANK_2 = [
  /* ── USED RIGHT: WHICH SENTENCE USES THE WORD THE RIGHT WAY? (the 12 even-numbered words) ── */
  { id:"V26", q:agUsedRight("lounge"), choices:["We lounge to school as fast as we can so we won’t be late.", "Our two lazy cats lounge on the sofa every afternoon.", "Please lounge your lunch box and zip it before you leave.", "My lounge is a bright yellow raincoat with a big hood."], answer:1 },
  { id:"V28", q:agUsedRight("commotion"), choices:["The commotion was so quiet that no one in the house heard it.", "I wear my warm commotion on my head whenever it rains.", "We heard a commotion outside and saw two squirrels fighting.", "A commotion is a slow, sleepy turtle in the pond at school."], answer:2 },
  { id:"V30", q:agUsedRight("notice"), choices:["I notice my bike to school every day and park it by the door.", "Please notice the cake into eight slices so everyone gets one.", "The ducks notice across the pond in a line behind their mother.", "Ana was the first to notice the rainbow stretching over the field."], answer:3 },
  { id:"V32", q:agUsedRight("sigh"), choices:["When Ben heard recess was canceled, he started to sigh.", "The sigh is the brightest star in the sky at night.", "Please sigh the door shut behind you when you come in.", "Birds sigh their nests out of twigs, grass, and mud."], answer:0 },
  { id:"V34", q:agUsedRight("specialty"), choices:["My specialty is a game that I have never tried or heard of.", "The bakery’s specialty is cinnamon rolls that people love.", "We put our dirty specialty in the washing machine with soap.", "A specialty is a kind of tall tree that grows by the river."], answer:1 },
  { id:"V36", q:agUsedRight("frustrated"), choices:["Ana felt frustrated after she won the race so easily.", "We ate warm frustrated with syrup for breakfast on Sunday.", "Tom was frustrated when his tower of blocks kept falling over.", "The frustrated is a big ship that sails into the harbor."], answer:2 },
  { id:"V38", q:agUsedRight("attitude"), choices:["I keep my attitude in my pencil box with my erasers.", "Her attitude is a small, furry pet that sleeps in a cage.", "We swam across the attitude to get to the island.", "Jamal’s helpful attitude made him a great class leader."], answer:3 },
  { id:"V40", q:agUsedRight("energetic"), choices:["The energetic kids ran and jumped at recess until the bell rang.", "The energetic sloth hung still in its tree from morning to night.", "I spread energetic on my toast with a butter knife this morning.", "Energetic is the quiet rule in the library that says to whisper."], answer:0 },
  { id:"V42", q:agUsedRight("suffer"), choices:["We suffer a chocolate cake for Mom’s birthday every year.", "Without food, the lost dog began to suffer, so we helped it.", "Sunflowers suffer when they get plenty of sun and rain.", "My suffer is a green crayon I use to color the grass."], answer:1 },
  { id:"V44", q:agUsedRight("prepare"), choices:["Kim will prepare for her math quiz after the quiz is over.", "Prepare is the funny sound a duck makes in the pond.", "Before a hurricane, families prepare by stocking up on water.", "The cat will prepare the mouse across the room and away."], answer:2 },
  { id:"V46", q:agUsedRight("deed"), choices:["I wore my brand-new deed to the birthday party last week.", "The deed swam to the bottom of the lake to look for food.", "I keep my deed in my lunch box right next to my apple.", "Shoveling Mr. Park’s driveway was a generous deed."], answer:3 },
  { id:"V48", q:agUsedRight("advice"), choices:["Grandpa’s advice was to always say please and thank you.", "I put a spoonful of advice in my soup to make it salty.", "My advice is the tallest kid in class, and he plays ball.", "Advice barked at the squirrel in the tree until it ran off."], answer:0 },
  /* ── ENDINGS: WHICH ENDING MAKES THE MOST SENSE? (the 12 odd-numbered words) ── */
  { id:"V01", q:agEnding("Dad said the old corner store seemed familiar because", "familiar"), choices:["he had never been to that town before.", "he grew up on that very block as a boy.", "it was built brand new that same day.", "it was on the moon, far from Earth."], answer:1 },
  { id:"V03", q:agEnding("When the light turned red, the cars had to halt", "halt"), choices:["and zoom through the crosswalk fast.", "and race each other down the street.", "until the light turned green again.", "and fly up into the sky like birds."], answer:2 },
  { id:"V05", q:agEnding("Ms. Ruiz was annoyed because", "annoyed"), choices:["the class worked quietly all morning.", "she won a free trip to the beach.", "everyone turned in their homework.", "someone kept clicking a pen in class."], answer:3 },
  { id:"V07", q:agEnding("When the national anthem plays, the soldiers stand at attention, which means", "stand at attention"), choices:["they keep their backs straight and still.", "they slouch and whisper jokes to friends.", "they flop on the grass and take a nap.", "they run around the flagpole and shout."], answer:0 },
  { id:"V09", q:agEnding("Before the spelling bee, Omar felt tense, so he", "tense"), choices:["fell sound asleep in his chair and snored.", "took slow, deep breaths to calm down.", "forgot all about the spelling bee.", "went home early to watch TV and rest."], answer:1 },
  { id:"V11", q:agEnding("Thanks to a whole summer of toil picking apples, the orchard workers", "toil"), choices:["had done nothing at all and had no apples.", "were rested because they napped all day.", "filled hundreds and hundreds of baskets.", "never once went outside to the trees."], answer:2 },
  { id:"V13", q:agEnding("On vacation at the beach, Dad felt carefree, so he", "carefree"), choices:["worried about work the whole time.", "stayed in the hotel room fretting.", "checked his email every minute.", "laughed and built sandcastles all day."], answer:3 },
  { id:"V15", q:agEnding("Mia started to regret eating the third slice of cake when", "regret"), choices:["her stomach began to ache and hurt.", "she felt great and wanted to play.", "she asked for a fourth slice of cake.", "she won a prize for eating the most."], answer:0 },
  { id:"V17", q:agEnding("When Theo saw the huge footprints in the snow, he began to wonder", "wonder"), choices:["about nothing at all and went inside.", "what kind of animal had made them.", "how to tie his shoes, though he knew how.", "why pizza is round and has cheese."], answer:1 },
  { id:"V19", q:agEnding("Because the selfish player kept the ball to himself,", "selfish"), choices:["his teammates thanked him after the game.", "the whole team got lots of turns to kick.", "his teammates hardly ever touched it.", "everyone called him a great sharer."], answer:2 },
  { id:"V21", q:agEnding("A storm knocked out our power, and to handle the dark situation, we", "situation"), choices:["turned on every light in the house.", "went swimming in the pool at night.", "planted tulips by the front porch.", "lit candles and found flashlights."], answer:3 },
  { id:"V23", q:agEnding("The baby was cranky because", "cranky"), choices:["she was hungry and had missed her nap.", "she had just woken up from a happy nap.", "she was giggling at the silly puppy.", "she loved playing with her new toy."], answer:0 },
];

window.COMP_BANK_2 = [
  /* ── PART I: PLAY DETAILS (the play's own words) ──────────── */
  { id:"P01", page:133, lvl:1, trap:3, q:"Termite tells the audience they may have heard of Ant and Grasshopper before. Where? (page 133)", choices:["in other familiar stories","in the neighborhood","on the great plains of Africa","at Ant’s door"], answer:0 },
  { id:"P02", page:133, lvl:1, trap:3, q:"How does Grasshopper greet Ant? (page 133)", choices:["“Ant, old pal! Good to see you!”","“PLEASE, Ant! I am so thirsty!”","“Company, halt!”","“Yipes! I didn’t see you.”"], answer:0 },
  { id:"P03", page:134, lvl:1, trap:3, q:"Grasshopper tells Ant, “You’re much too __________.” Which word goes in the blank? (page 134)", choices:["tense","lazy","energetic","selfish"], answer:0 },
  { id:"P04", page:135, lvl:2, trap:0, q:"Grasshopper’s line begins with “(Begging wildly).” What do the words “Begging wildly” tell you? (page 135)", choices:["how Grasshopper speaks","what Ant will say next","when Scene II takes place","who Grasshopper is talking to"], answer:0 },
  { id:"P05", page:134, lvl:1, trap:3, q:"What does Grasshopper say Ant needs to do? (page 134)", choices:["relax","collect water","search for water","march off"], answer:0 },
  { id:"P06", page:134, lvl:1, trap:2, q:"What does Grasshopper keep doing as the ants march off? (page 134)", choices:["He continues to laugh.","He knocks on Ant’s door.","He begs for water.","He hums a song."], answer:0 },
  { id:"P07", page:135, lvl:1, trap:3, q:"What does Grasshopper do after Ant gives him a few drops of water? (page 135)", choices:["He walks slowly away.","He marches off with the ants.","He lounges under a plant.","He knocks on Ant’s door again."], answer:0 },
  { id:"P08", page:135, lvl:1, trap:2, q:"What does Ant do when Grasshopper first asks for water in Scene II? (page 135)", choices:["He tries to close the door.","He points up at a cloud.","He shouts, “Company, halt!”","He invites Grasshopper to live with the ants."], answer:0 },
  { id:"P09", page:135, lvl:1, trap:3, q:"At the end of the play, what does Termite say Grasshopper must still do? (page 135)", choices:["search for water","take a long nap","march with the army of ants","stand at attention"], answer:0 },
  { id:"P10", page:135, lvl:1, trap:2, q:"Ant says, “We cannot let you __________.” Which word goes in the blank? (page 135)", choices:["suffer","laugh","nap","dance"], answer:0 },
  /* ── PART II: PART A / PART B ────────────────────────────────────── */
  { id:"P11", page:134, lvl:3, trap:0, q:"Part A: Which lesson does Ant try to teach Grasshopper in Scene I? (page 134)", choices:["Good times do not last, so plan ahead.","Rain is dangerous, so stay inside.","Working too hard makes you tired.","Friends should nap together."], answer:0 },
  { id:"P12", page:134, lvl:2, trap:3, q:"Part B: Which sentence from page 134 best supports the answer to Part A?", choices:["“The rainy season will not last forever, Grasshopper.”","“You need to relax!”","“Oh, don’t be so serious, ol’ buddy!”","“Grasshopper sleepily rises and stands next to Ant.”"], answer:0 },
  { id:"P13", page:134, lvl:3, trap:0, q:"Part A: Why doesn’t Grasshopper collect water in Scene I? (page 134)", choices:["He thinks there is enough water already.","He is too busy helping Termite.","He does not know how to carry leaves.","The ants told him not to."], answer:0 },
  { id:"P14", page:134, lvl:2, trap:3, q:"Part B: Which sentence from page 134 best supports the answer to Part A?", choices:["“There is plenty of water now, and that’s all that matters.”","“Rain, Grasshopper!”","“Grasshopper, have you noticed what falls from the sky above you?”","“He looks at the sky.”"], answer:0 },
  { id:"P15", page:135, lvl:3, trap:0, q:"Part A: Ant shares only a few drops. What does this show about Ant? (page 135)", choices:["He is kind, but he also keeps what the ants worked for.","He is selfish and does not care about Grasshopper.","He is lazy and does not want to get up.","He is scared of Grasshopper."], answer:0 },
  { id:"P16", page:135, lvl:3, trap:3, q:"Part B: Which sentence from page 135 best supports the answer to Part A?", choices:["“Do not think us selfish, but we can only share a few drops with you.”","“Boy, can you believe how hot it is?”","“Grasshopper walks slowly away.”","“There isn’t a drop of water anywhere!”"], answer:0 },
  { id:"P17", page:134, lvl:3, trap:0, q:"Part A: Why is the setting of Scene II important to the plot? (page 134)", choices:["The water is gone, so Grasshopper is in trouble.","It is a nice day for a nap.","It is raining, so the ants are busy.","The ants have moved far away."], answer:0 },
  { id:"P18", page:134, lvl:3, trap:3, q:"Part B: Which sentence from page 134 best supports the answer to Part A?", choices:["“It is a few months later, and the plains are now dusty, dry, and brown.”","“Rain falls from the sky!”","“Stop working so hard all the time!”","“Ant, seeming strong and healthy, opens the door.”"], answer:0 },
  { id:"P19", page:135, lvl:3, trap:0, q:"Part A: What will Grasshopper most likely do the next rainy season? (page 135)", choices:["collect water to save for later","nap under a plant all day","laugh at the ants","move to a new neighborhood"], answer:0 },
  { id:"P20", page:135, lvl:3, trap:3, q:"Part B: Which sentence from page 135 best supports the answer to Part A?", choices:["“Next time, he will follow Ant’s advice!”","“Grasshopper walks slowly away.”","“Hi there, pal . . . I was in the neighborhood.”","“PLEASE, Ant! I am so thirsty!”"], answer:0 },
];

window.CLOZE_BANK_2 = [
  { id:"C01", q:"The smell of Grandma’s soup was __________ because she makes it every Sunday.", choices:["familiar","selfish","tense"], answer:0 },
  { id:"C02", q:"After a long swim, we like to __________ on our beach towels in the sun.", choices:["sigh","lounge","prepare"], answer:1 },
  { id:"C03", q:"When the referee blew the whistle, the players had to __________ right where they were.", choices:["wonder","suffer","halt"], answer:2 },
  { id:"C04", q:"The barking dogs and honking cars made such a __________ that I couldn’t hear my mom.", choices:["commotion","advice","attitude"], answer:0 },
  { id:"C05", q:"My sister gets __________ when I keep humming the same song over and over.", choices:["energetic","annoyed","familiar"], answer:1 },
  { id:"C06", q:"I didn’t __________ the puddle until my sock was soaking wet.", choices:["lounge","halt","notice"], answer:2 },
  { id:"C07", q:"The guards __________ outside the palace without moving a muscle.", choices:["stand at attention","wonder","suffer"], answer:0 },
  { id:"C08", q:"Tired after the long day, Grandpa sat down in his chair with a __________.", choices:["prepare","sigh","halt"], answer:1 },
  { id:"C09", q:"The room was quiet and __________ while everyone waited to hear who won.", choices:["advice","deed","tense"], answer:2 },
  { id:"C10", q:"Drawing horses is my cousin’s __________; she draws them better than anyone I know.", choices:["specialty","situation","commotion"], answer:0 },
  { id:"C11", q:"The farmers’ long days of __________ in the fields gave us food to eat.", choices:["deed","toil","advice"], answer:1 },
  { id:"C12", q:"I felt __________ when I couldn’t open the jar, no matter how hard I twisted.", choices:["energetic","carefree","frustrated"], answer:2 },
  { id:"C13", q:"The puppy rolled in the grass with a happy, __________ wag of its tail.", choices:["carefree","annoyed","tense"], answer:0 },
  { id:"C14", q:"Her cheerful __________ made the long car ride more fun for everyone.", choices:["situation","attitude","specialty"], answer:1 },
  { id:"C15", q:"Now that I’m soaking wet, I really __________ leaving my umbrella at home.", choices:["notice","lounge","regret"], answer:2 },
  { id:"C16", q:"The __________ dancers jumped and spun across the stage without getting tired.", choices:["energetic","selfish","familiar"], answer:0 },
  { id:"C17", q:"Do you ever __________ why the sky is blue?", choices:["halt","wonder","lounge"], answer:1 },
  { id:"C18", q:"Without its warm coat, the dog would __________ in the freezing cold.", choices:["prepare","notice","suffer"], answer:2 },
  { id:"C19", q:"The __________ king kept all the gold for himself and never shared with anyone.", choices:["selfish","energetic","cranky"], answer:0 },
  { id:"C20", q:"We packed snacks and water to __________ for the long bus ride.", choices:["suffer","prepare","wonder"], answer:1 },
  { id:"C21", q:"When our car got a flat tire in the rain, Dad stayed calm and handled the __________.", choices:["attitude","toil","situation"], answer:2 },
  { id:"C22", q:"Holding the door for the man with full arms was a kind __________.", choices:["deed","commotion","specialty"], answer:0 },
  { id:"C23", q:"The __________ old cat hissed at anyone who woke it up.", choices:["familiar","cranky","carefree"], answer:1 },
  { id:"C24", q:"The doctor’s __________ was to drink more water and get plenty of sleep.", choices:["toil","situation","advice"], answer:2 },
];
