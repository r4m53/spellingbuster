const heroes = [
  // PJ Masks — grouped together in the certificate room.
  ['Gekko', 'gekko.png', 'PJ Masks'], ['Catboy', 'catboy.png', 'PJ Masks'], ['Owlette', 'owlette.png', 'PJ Masks'],
  // Paw Patrol.
  ['Skye', 'skye.png', 'Paw Patrol'], ['Chase', 'chase.png', 'Paw Patrol'], ['Marshall', 'marshall.png', 'Paw Patrol'],
  // Avatar: The Last Airbender.
  ['Aang', 'aang.png', 'Avatar'], ['Katara', 'katara.png', 'Avatar'], ['Zuko', 'zuko.png', 'Avatar'],
  // Harry Potter.
  ['Harry', 'harry.png', 'Harry Potter'], ['Hermione', 'hermione.png', 'Harry Potter'], ['Ron', 'ron.png', 'Harry Potter'],
  // Saint Seiya.
  ['Seiya', 'seiya.png', 'Zodiac Knights'], ['Shiryu', 'shiryu.png', 'Zodiac Knights'], ['Ikki', 'ikki.png', 'Zodiac Knights'],
  // Spider-Man.
  ['Peter Parker', 'peter-parker.png', 'Spider-Man'], ['Miles Morales', 'miles.png', 'Spider-Man'], ['Gwen', 'gwen.png', 'Spider-Man'],
  // Avengers.
  ['Iron Man', 'iron-man.png', 'Avengers'], ['Thor', 'thor.png', 'Avengers']
].map(([name, image, universe]) => ({ name, universe, image: `assets/characters/${image}` }));

const mathematicians = [
  ['Euclid', 'I organized geometry into a clear system of definitions and proofs.'],
  ['Pythagoras', 'The theorem named for me shows how the sides of a right triangle are related.'],
  ['Archimedes', 'I found ways to calculate areas and volumes and estimated the value of pi.'],
  ['Hypatia', 'I taught mathematics and helped students study important mathematical works.'],
  ['Al-Khwarizmi', 'I organized methods for solving algebra problems.'],
  ['Fibonacci', 'I helped introduce the Hindu-Arabic number system to many readers in Europe.'],
  ['René Descartes', 'I connected algebra and geometry using coordinates.'],
  ['Emmy Noether', 'I showed deep connections between symmetry and conservation laws.'],
  ['Katherine Johnson', 'My calculations helped plan paths for early NASA space missions.'],
  ['Leonhard Euler', 'I used a bridge puzzle to develop important ideas in graph theory.'],
  ['Carl Friedrich Gauss', 'I made important discoveries about whole numbers and number patterns.'],
  ['Sophie Germain', 'I made advances in number theory and the mathematics of elasticity.'],
  ['Blaise Pascal', 'My work helped establish probability as a mathematical subject.'],
  ['Maryam Mirzakhani', 'I studied the geometry and motion of curved surfaces.'],
  ['Srinivasa Ramanujan', 'I discovered remarkable patterns involving numbers and infinite series.'],
  ['Ada Lovelace', 'I wrote mathematical instructions for a proposed computing machine.'],
  ['Isaac Newton', 'I developed calculus to help describe change and motion.'],
  ['Gottfried Leibniz', 'I developed calculus and introduced notation mathematicians still use.'],
  ['Alan Turing', 'I described a mathematical model of how a machine follows instructions.'],
  ['John Nash', 'I developed game theory ideas, including the Nash equilibrium.']
].map(([name, message]) => ({ name, message }));

const lessonTitles = [
  'PJ Masks Word Mission I', 'PJ Masks Word Mission II', 'PJ Masks Word Mission III',
  'Paw Patrol Spelling Rescue I', 'Paw Patrol Spelling Rescue II', 'Paw Patrol Spelling Rescue III',
  'Avatar Word Journey I', 'Avatar Word Journey II', 'Avatar Word Journey III',
  'Wizarding Spelling Challenge I', 'Wizarding Spelling Challenge II', 'Wizarding Spelling Challenge III',
  'Zodiac Knights Word Trial I', 'Zodiac Knights Word Trial II', 'Zodiac Knights Word Trial III',
  'Spider-Verse Spelling Quest I', 'Spider-Verse Spelling Quest II', 'Spider-Verse Spelling Quest III',
  'Avengers Word Battle I', 'Avengers Word Battle II'
];

const groups = [
  ['animal','basket','button','cabin','candle','carpet','castle','cattle','circle','closet','cheerful','chicken','chimney','choose','collect'],
  ['corner','cousin','crayon','curious','dentist','different','dinner','dollar','elephant','engine','enough','excited','family','favorite','feather'],
  ['February','finally','flannel','flower','frighten','friend','gentle','glacier','grammar','grocery','happen','healthy','holiday','honest','hundred'],
  ['imagine','important','instead','island','journey','kitchen','language','leather','library','machine','measure','medicine','message','minute','mountain'],
  ['muscle','mystery','natural','neither','ninety','notice','number','October','opposite','ordinary','perhaps','picture','popular','position','possible'],
  ['practice','president','probably','promise','quarter','quietly','rather','receive','remember','restaurant','rhythm','sandwich','Saturday','science','separate'],
  ['several','shoulder','similar','somewhere','special','straight','strength','surprise','thought','through','tomorrow','together','triangle','trouble','Tuesday'],
  ['umbrella','vacation','vegetable','village','weather','whether','whistle','wonderful','writing','yesterday','accident','actually','address','adventure','against'],
  ['although','beginning','believe','calendar','carefully','celebrate','certain','complete','consider','decide','describe','disappear','environment','excellent','experience'],
  ['experiment','familiar','government','knowledge','opportunity','necessary','occasion','particular','accommodate','recommend','responsible','temperature','unfortunately','valuable','wonder'],
  ['achieve','acquire','awkward','bargain','boundary','breathe','business','category','ceiling','colleague','committee','communicate','community','competition','confidence'],
  ['conscious','convenience','correspond','courage','delicious','description','develop','dictionary','education','electricity','emergency','encourage','especially','establish','exaggerate'],
  ['fierce','foreign','guarantee','immediately','independent','intelligent','interrupt','lightning','luggage','marvelous','parallel','passenger','patience','permission','persuade'],
  ['physical','pleasant','privilege','pronounce','punctuation','recognize','reference','refrigerator','regular','relevant','relief','religion','resource','response','ridiculous'],
  ['sacrifice','schedule','secretary','sincerely','soldier','solution','stomach','succeed','suggest','successful','trustworthy','twelfth','typical','unique','universe'],
  ['variety','vehicle','villain','visible','volunteer','wealth','Wednesday','welcome','whisper','woman','women','woolen','worried','wound','worthy'],
  ['abundance','accessible','accomplish','accurate','acknowledge','additional','admire','advantage','analyze','annual','appropriate','assignment','atmosphere','available','average'],
  ['behavior','beneficial','camouflage','captain','ceremony','characteristic','circumstance','civilization','coincidence','comparison','conclusion','consequence','continuous','courageous','curiosity'],
  ['determined','disastrous','efficient','enormous','equipment','essential','eventually','evidence','existence','explanation','frequently','frustrated','generous','grateful','humorous'],
  ['immediate','individual','influence','ingredient','introduce','magnificent','mysterious','nutritious','observe','phenomenon','poisonous','profession','pronunciation','qualification','quarantine']
];

const sentences = {
  animal:'The {word} rested quietly near the garden.', basket:'We carried the apples in a {word}.', button:'She sewed a new {word} on her coat.', cabin:'Our family stayed in a small {word}.', candle:'A {word} lit the room during the storm.', carpet:'Please wipe your shoes before walking on the {word}.', castle:'The old {word} stood on top of the hill.', cattle:'The farmer led the {word} to the field.', circle:'Draw a {word} around the correct answer.', closet:'He hung his jacket inside the {word}.',
  cheerful:'The {word} singer made everyone smile.', chicken:'We cooked {word} and rice for dinner.', chimney:'Smoke rose from the {word}.', choose:'You may {word} one book to take home.', collect:'We {word} leaves for our science project.', corner:'The store is on the next {word}.', cousin:'My {word} came to visit on Sunday.', crayon:'She used a blue {word} to color the sky.', curious:'The {word} puppy sniffed the box.', dentist:'The {word} checked my teeth.',
  different:'Each snowflake looks {word}.', dinner:'We ate {word} together at the table.', dollar:'The toy cost one {word}.', elephant:'The {word} used its trunk to pick up a branch.', engine:'The mechanic checked the {word}.', enough:'We have {word} time to finish.', excited:'Everyone felt {word} about the field trip.', family:'My {word} likes to play board games.', favorite:'That is my {word} story.', feather:'A soft {word} floated to the ground.',
  February:'My birthday is in {word}.', finally:'The rain stopped {word}.', flannel:'He wore a warm {word} shirt.', flower:'A yellow {word} bloomed by the fence.', frighten:'Loud noises can {word} the baby.', friend:'I shared my snack with a {word}.', gentle:'Be {word} with the tiny kitten.', glacier:'A {word} is a huge, slow-moving river of ice.', grammar:'We learned a new {word} rule today.', grocery:'Mom made a list before going to the {word} store.',
  happen:'What will {word} if we mix the colors?', healthy:'A {word} breakfast gives us energy.', holiday:'We visit our grandparents during the {word}.', honest:'An {word} person tells the truth.', hundred:'There are one {word} cents in a dollar.', imagine:'Can you {word} a house on the moon?', important:'It is {word} to listen carefully.', instead:'We walked {word} of taking the bus.', island:'The boat sailed around the {word}.', journey:'The explorers began a long {word}.',
  kitchen:'Dad made soup in the {word}.', language:'English is the {word} we are learning.', leather:'The shoes are made of soft {word}.', library:'We borrowed books from the {word}.', machine:'The {word} helps wash our clothes.', measure:'Use a ruler to {word} the paper.', medicine:'Take the {word} only with an adult’s help.', message:'I left a {word} on the desk.', minute:'Wait one {word}, please.', mountain:'Snow covered the top of the {word}.',
  muscle:'Exercise can make each {word} stronger.', mystery:'The missing key was a {word}.', natural:'The lake is surrounded by {word} beauty.', neither:'{word} answer was correct.', ninety:'The number after eighty-nine is {word}.', notice:'Did you {word} the rainbow?', number:'Write your house {word} on the form.', October:'Leaves turn colors in {word}.', opposite:'The {word} of up is down.', ordinary:'It was an {word} school day.',
  perhaps:'{word} we can read after lunch.', picture:'Draw a {word} of your favorite place.', popular:'Soccer is a {word} game around the world.', position:'Put the chair back in its {word}.', possible:'Is it {word} to finish today?', practice:'We {word} spelling every afternoon.', president:'The {word} gave a speech.', probably:'It will {word} rain later.', promise:'I {word} to return your pencil.', quarter:'A {word} of an hour is fifteen minutes.',
  quietly:'The class read {word}.', rather:'I would {word} walk than wait.', receive:'Did you {word} my letter?', remember:'Please {word} to bring your lunch.', restaurant:'We ordered dinner at the {word}.', rhythm:'The drummer kept a steady {word}.', sandwich:'I packed a cheese {word}.', Saturday:'Our game is on {word}.', science:'We studied plants in {word} class.', separate:'Keep the clean clothes {word} from the dirty ones.',
  several:'We saw {word} birds near the pond.', shoulder:'She carried the bag over her {word}.', similar:'The twins have {word} smiles.', somewhere:'I left my book {word} in the house.', special:'Today is a {word} day.', straight:'Draw a {word} line between the dots.', strength:'The team showed great {word}.', surprise:'We planned a {word} for Dad.', thought:'I {word} about your idea.', through:'We walked {word} the tunnel.',
  tomorrow:'We will visit the museum {word}.', together:'The class worked {word} on the project.', triangle:'A shape with three sides is a {word}.', trouble:'The puppy got into {word} with the yarn.', Tuesday:'The day after Monday is {word}.', umbrella:'Take an {word} because it may rain.', vacation:'We took a {word} near the ocean.', vegetable:'A carrot is a {word}.', village:'The small {word} had one school.', weather:'The {word} was sunny and warm.',
  whether:'I cannot decide {word} to wear boots.', whistle:'The coach blew a {word}.', wonderful:'We had a {word} time at the park.', writing:'She is {word} a story about a dragon.', yesterday:'We played outside {word}.', accident:'No one was hurt in the {word}.', actually:'I {word} finished my homework already.', address:'Write your {word} on the envelope.', adventure:'The hike became an exciting {word}.', against:'The bicycle leaned {word} the wall.',
  although:'{word} it was cold, we went outside.', beginning:'The {word} of the book was exciting.', believe:'I {word} your story.', calendar:'Mark the date on the {word}.', carefully:'Carry the glass {word}.', celebrate:'We will {word} her birthday.', certain:'Are you {word} that this is your bag?', complete:'Please {word} the last question.', consider:'We should {word} every idea.', decide:'We need to {word} which game to play.',
  describe:'Can you {word} what you saw?', disappear:'The sun seemed to {word} behind the clouds.', environment:'We can help protect the {word}.', excellent:'You did an {word} job.', experience:'Camping was a fun {word}.', experiment:'Our class tried a science {word}.', familiar:'That song sounds {word}.', government:'The {word} makes rules for the country.', knowledge:'Books can increase your {word}.', opportunity:'This is a great {word} to learn.',
  necessary:'It is {word} to wear a helmet when biking.', occasion:'We dressed up for the {word}.', particular:'Is there a {word} book you want?', accommodate:'The hotel can {word} our whole family.', recommend:'I {word} this funny book.', responsible:'She is {word} for feeding the fish.', temperature:'The {word} dropped overnight.', unfortunately:'{word}, the game was canceled.', valuable:'The old coin is very {word}.', wonder:'I {word} what is inside the box.',
  achieve:'You can {word} your goal by practicing each day.', acquire:'We hope to {word} new skills this year.', awkward:'The tall box was {word} to carry.', bargain:'We found a {word} at the book sale.', boundary:'A fence marks the {word} of the garden.', breathe:'Take a moment to {word} slowly.', business:'Her family owns a small {word}.', category:'Place each animal in the right {word}.', ceiling:'The bright lamp hung from the {word}.', colleague:'My mother discussed the project with a {word}.',
  committee:'The {word} planned the school fair.', communicate:'We use words to {word} our ideas.', community:'Everyone helped clean up the {word} park.', competition:'He entered the spelling {word}.', confidence:'Practice gave her {word} before the speech.', conscious:'He was {word} of the quiet music.', convenience:'For your {word}, the library opens early.', correspond:'The two maps {word} to different routes.', courage:'It took {word} to speak in front of the class.', delicious:'The fresh bread smelled {word}.',
  description:'Write a short {word} of the setting.', develop:'Plants {word} from tiny seeds.', dictionary:'Look up the word in a {word}.', education:'Reading is an important part of {word}.', electricity:'The storm knocked out the {word}.', emergency:'Call an adult in an {word}.', encourage:'Our coach will {word} the whole team.', especially:'I enjoy science, {word} experiments.', establish:'The group worked to {word} a new club.', exaggerate:'Try not to {word} what happened.',
  fierce:'The {word} wind shook the branches.', foreign:'We learned a few words in a {word} language.', guarantee:'The shop will {word} the repair.', immediately:'Please come inside {word}.', independent:'The {word} student finished the project alone.', intelligent:'The {word} dolphin learned a new trick.', interrupt:'Please wait and do not {word}.', lightning:'A flash of {word} lit the sky.', luggage:'We packed our {word} before the trip.', marvelous:'We had a {word} afternoon at the museum.',
  parallel:'The two train tracks are {word}.', passenger:'Each {word} wore a seat belt.', patience:'Learning a new skill takes {word}.', permission:'Ask for {word} before borrowing it.', persuade:'She tried to {word} her brother to join.', physical:'The class did a {word} activity outside.', pleasant:'A cool breeze made the walk {word}.', privilege:'It is a {word} to help our neighbors.', pronounce:'Can you {word} this word clearly?', punctuation:'Add the correct {word} to the sentence.',
  recognize:'I can {word} my friend by her laugh.', reference:'The atlas is a useful {word} book.', refrigerator:'Put the milk in the {word}.', regular:'They meet at a {word} time each week.', relevant:'Please choose facts that are {word} to the topic.', relief:'Rain brought {word} to the dry garden.', religion:'The book explains the history of a {word}.', resource:'Our library is a helpful learning {word}.', response:'She gave a thoughtful {word}.', ridiculous:'That hat looked funny and {word}.',
  sacrifice:'The team made a {word} to help the town.', schedule:'Check the {word} for tomorrow’s game.', secretary:'The {word} organized the meeting notes.', sincerely:'He {word} thanked the volunteers.', soldier:'The {word} returned home safely.', solution:'We found a {word} to the puzzle.', stomach:'A healthy lunch is good for your {word}.', succeed:'You can {word} when you keep trying.', suggest:'I {word} reading the next chapter.', successful:'Their garden was {word} this year.',
  trustworthy:'A {word} friend keeps a promise.', twelfth:'December is the {word} month of the year.', typical:'A {word} school day begins with class.', unique:'Every snowflake has a {word} shape.', universe:'The moon is part of our {word}.', variety:'The market sells a {word} of fruit.', vehicle:'A bicycle is a useful {word}.', villain:'The hero outsmarted the {word}.', visible:'The lighthouse was {word} through the fog.', volunteer:'I will {word} to help at the event.',
  wealth:'The explorer dreamed of finding great {word}.', Wednesday:'Our music lesson is on {word}.', welcome:'We gave the new student a warm {word}.', whisper:'Please {word} in the quiet room.', woman:'The {word} waved to her neighbor.', women:'The {word} on the team practiced together.', woolen:'He wore a {word} scarf in winter.', worried:'She felt {word} when the bus was late.', wound:'The nurse cleaned the small {word}.', worthy:'Your effort is {word} of praise.',
  abundance:'The garden had an {word} of tomatoes.', accessible:'The ramp makes the building {word} to everyone.', accomplish:'We can {word} more by working together.', accurate:'Check that your answer is {word}.', acknowledge:'Please {word} the help you received.', additional:'We need one {word} chair for our guest.', admire:'I {word} the artist’s careful work.', advantage:'A map gives us an {word} on the hike.', analyze:'Scientists {word} the results of an experiment.', annual:'The school holds an {word} science fair.',
  appropriate:'Choose an {word} book for your age.', assignment:'The teacher explained the reading {word}.', atmosphere:'The room had a cheerful {word}.', available:'Are any seats {word} near the front?', average:'The class calculated the {word} score.', behavior:'Kind {word} helps everyone learn.', beneficial:'Daily reading is {word} for learning.', camouflage:'The lizard used {word} to hide.', captain:'The {word} led the team onto the field.', ceremony:'The class attended a graduation {word}.',
  characteristic:'Curiosity is a {word} of a good scientist.', circumstance:'Under the {word}, we changed our plans.', civilization:'The museum displayed objects from an ancient {word}.', coincidence:'Meeting at the same place was a funny {word}.', comparison:'The chart makes a {word} between the two teams.', conclusion:'Write a clear {word} for your report.', consequence:'One {word} of the rain was a muddy field.', continuous:'The machine made a {word} humming sound.', courageous:'The {word} firefighter helped the family.', curiosity:'Her {word} led her to ask questions.',
  determined:'He was {word} to finish the race.', disastrous:'The storm had a {word} effect on the crops.', efficient:'A list is an {word} way to remember tasks.', enormous:'An {word} whale swam beside the boat.', equipment:'The players packed their sports {word}.', essential:'Water is {word} for life.', eventually:'The puzzle was hard, but we {word} solved it.', evidence:'The footprints were {word} of an animal nearby.', existence:'The discovery proved the {word} of the tiny insect.', explanation:'She gave a clear {word} of the rules.',
  frequently:'We {word} visit the science museum.', frustrated:'He felt {word} when the pieces would not fit.', generous:'The {word} neighbor shared fresh oranges.', grateful:'We are {word} for your help.', humorous:'The book had a {word} ending.', immediate:'The alarm required {word} attention.', individual:'Each {word} student received a certificate.', influence:'Friends can have a positive {word}.', ingredient:'Flour is one {word} in the recipe.', introduce:'Please {word} yourself to the new student.',
  magnificent:'The palace looked {word} in the sunlight.', mysterious:'A {word} sound came from the attic.', nutritious:'Beans are a {word} food.', observe:'We used a magnifier to {word} the leaf.', phenomenon:'A rainbow is a natural {word}.', poisonous:'Never eat a {word} plant.', profession:'Teaching is a rewarding {word}.', pronunciation:'The dictionary shows the {word} of each word.', qualification:'She earned a {word} for the final round.', quarantine:'The sick bird stayed in {word} away from the others.'
};

const definitions = {
  animal:'a living creature', basket:'a container woven or made to carry things', button:'a small fastener on clothing', cabin:'a small simple house or room', candle:'a stick of wax that gives light', carpet:'a thick floor covering', castle:'a large fortified building', cattle:'cows and bulls kept on a farm', circle:'a round shape', closet:'a small space for storing clothes',
  receive:'to get or be given something', separate:'to keep things apart', necessary:'needed or required', rhythm:'a regular pattern of sounds or movement', environment:'the natural world around us'
};

export const lessons = groups.map((words, index) => ({
  id: `lesson-${String(index + 1).padStart(2, '0')}`,
  number: index + 1,
  title: lessonTitles[index],
  description: `Practice these 15 words with ${heroes[index].name}. Your certificate will feature ${mathematicians[index].name} and a mathematical idea they helped develop.`,
  hero: heroes[index],
  mathematician: mathematicians[index],
  words: words.map((word) => ({
    word,
    sentence: (sentences[word] || `Read the word {word} and spell it carefully.`).replaceAll('{word}', word),
    meaning: definitions[word] || 'Read the sentence for a clue to the word’s meaning.'
  }))
}));
