/*
  CHRISTMAS JEOPARDY SHOWDOWN QUESTION BANK
  =========================================
  Edit this file to change questions or add your own categories.

  Each question has:
    level      1 to 5: 1 = 100 points (easiest) ... 5 = 500 points (hardest)
    question   the clue shown on screen
    answer     the correct answer
    hint       optional, the host can show it
    accept     optional, other answers that count when players type on their phones

  Each category has:
    name       shown at the top of the board
    group      "General", "Christmas", "Filipino" or "Songs". Random boards mix the groups.
    style      optional: "emoji" shows the question as giant emojis

  Extras for a question:
    image      "images/your-photo.jpg" (a picture you uploaded to the repo)
    melody     notes the game plays itself, like "C4:1 E4:1 G4:2", plus bpm and length in seconds
    audio      a sound file you uploaded, like "songs/clip.mp3", plus start and length in seconds

  Tips:
  - Give each category at least one question for every level, 1 to 5.
  - Keep the commas between items, and put text in "double quotes".
  - Write ___ (three underscores) to show a blank.
*/
window.QUESTION_BANK = {

  categories: [
    {
      name: "Around the Globe", group: "General",
      questions: [
        { level: 1, question: "The largest ocean on Earth.", answer: "Pacific Ocean", hint: "It touches both Asia and the Americas.", accept: ["pacific"] },
        { level: 1, question: "This European country is famously shaped like a boot.", answer: "Italy", hint: "Its capital is Rome.", accept: [] },
        { level: 2, question: "The longest river in Africa.", answer: "The Nile", hint: "It flows through Egypt.", accept: ["nile","nile river"] },
        { level: 2, question: "This giant desert covers most of North Africa.", answer: "Sahara Desert", hint: "Its name starts with S.", accept: ["sahara"] },
        { level: 3, question: "The capital city of Australia. (It isn’t Sydney!)", answer: "Canberra", hint: "It starts with C.", accept: [] },
        { level: 3, question: "The smallest country in the world.", answer: "Vatican City", hint: "It sits completely inside Rome.", accept: ["vatican","the vatican"] },
        { level: 4, question: "The only US state whose name is just one syllable.", answer: "Maine", hint: "It’s in New England.", accept: [] },
        { level: 4, question: "This mountain range separates Spain and France.", answer: "The Pyrenees", hint: "It starts with P.", accept: ["pyrenees"] },
        { level: 5, question: "The only sea in the world with no coastline.", answer: "Sargasso Sea", hint: "It’s in the Atlantic and named after a seaweed.", accept: ["sargasso"] },
        { level: 5, question: "Only two countries are landlocked entirely by other landlocked countries. One is Liechtenstein. Name the other.", answer: "Uzbekistan", hint: "It’s in Central Asia.", accept: [] },
        { level: 1, question: "The country directly north of the mainland United States.", answer: "Canada", hint: "Its flag has a maple leaf.", accept: [] },
        { level: 1, question: "The Statue of Liberty stands in the harbor of this city.", answer: "New York City", hint: "The Big Apple.", accept: ["new york","nyc"] },
        { level: 2, question: "The Great Barrier Reef is off the coast of this country.", answer: "Australia", hint: "Home of kangaroos.", accept: [] },
        { level: 2, question: "This continent is almost completely covered in ice.", answer: "Antarctica", hint: "Penguins live there.", accept: [] },
        { level: 3, question: "The river that runs through London.", answer: "Thames", hint: "It rhymes with “hems.”", accept: ["the thames","river thames"] },
        { level: 3, question: "The capital of Canada. (It isn’t Toronto!)", answer: "Ottawa", hint: "It starts with O.", accept: [] },
        { level: 4, question: "The tallest mountain in Africa.", answer: "Mount Kilimanjaro", hint: "It’s in Tanzania.", accept: ["kilimanjaro"] },
        { level: 4, question: "The largest island in the world.", answer: "Greenland", hint: "Its name makes it sound warmer than it is.", accept: [] },
        { level: 5, question: "The capital of New Zealand.", answer: "Wellington", hint: "It shares its name with a beef dish.", accept: [] },
        { level: 5, question: "This strait separates Alaska from Russia.", answer: "Bering Strait", hint: "It starts with B.", accept: ["bering","the bering strait"] }
      ]
    },
    {
      name: "Name That Flag", group: "General",
      questions: [
        { level: 1, question: "Which country’s flag is this?", answer: "Japan", hint: "The Land of the Rising Sun.", accept: [], image: "art:japan" },
        { level: 1, question: "Which country’s flag is this?", answer: "Philippines", hint: "It has more than 7,000 islands.", accept: ["the philippines","pilipinas"], image: "art:philippines" },
        { level: 2, question: "Which country’s flag is this?", answer: "France", hint: "Think of the Eiffel Tower.", accept: [], image: "art:france" },
        { level: 2, question: "Which country’s flag is this?", answer: "Germany", hint: "Its capital is Berlin.", accept: [], image: "art:germany" },
        { level: 3, question: "Which country’s flag is this?", answer: "Sweden", hint: "The home of IKEA.", accept: [], image: "art:sweden" },
        { level: 3, question: "Which country’s flag is this?", answer: "Ukraine", hint: "Think of blue sky over wheat fields.", accept: [], image: "art:ukraine" },
        { level: 4, question: "Which country’s flag is this?", answer: "Thailand", hint: "Its capital is Bangkok.", accept: [], image: "art:thailand" },
        { level: 4, question: "Which country’s flag is this?", answer: "Colombia", hint: "A South American country famous for coffee.", accept: [], image: "art:colombia" },
        { level: 5, question: "Which country’s flag is this?", answer: "Estonia", hint: "A Baltic country. Its capital is Tallinn.", accept: [], image: "art:estonia" },
        { level: 5, question: "Which country’s flag is this?", answer: "Mauritius", hint: "An island nation in the Indian Ocean, once home to the dodo.", accept: [], image: "art:mauritius" },
        { level: 1, question: "Which country’s flag is this?", answer: "Italy", hint: "Home of pizza and pasta.", accept: [], image: "art:italy" },
        { level: 1, question: "Which country’s flag is this?", answer: "United Kingdom", hint: "It’s called the Union Jack.", accept: ["uk","great britain","britain","england"], image: "art:uk" },
        { level: 2, question: "Which country’s flag is this?", answer: "China", hint: "Its capital is Beijing.", accept: [], image: "art:china" },
        { level: 2, question: "Which country’s flag is this?", answer: "Switzerland", hint: "Known for chocolate, watches and the Alps.", accept: [], image: "art:switzerland" },
        { level: 3, question: "Which country’s flag is this?", answer: "Greece", hint: "The birthplace of the Olympics.", accept: [], image: "art:greece" },
        { level: 3, question: "Which country’s flag is this?", answer: "Jamaica", hint: "Usain Bolt and Bob Marley come from here.", accept: [], image: "art:jamaica" },
        { level: 4, question: "Which country’s flag is this?", answer: "Norway", hint: "A Scandinavian country famous for its fjords.", accept: [], image: "art:norway" },
        { level: 4, question: "Which country’s flag is this?", answer: "Nigeria", hint: "The African country with the most people.", accept: [], image: "art:nigeria" },
        { level: 5, question: "Which country’s flag is this?", answer: "Botswana", hint: "A landlocked country in southern Africa.", accept: [], image: "art:botswana" },
        { level: 5, question: "Which country’s flag is this?", answer: "Madagascar", hint: "A huge island off the coast of Africa, and an animated movie.", accept: [], image: "art:madagascar" }
      ]
    },
    {
      name: "Game Day", group: "General",
      questions: [
        { level: 1, question: "How many players from one basketball team are on the court at the same time?", answer: "5", hint: "Count one hand.", accept: ["five"] },
        { level: 1, question: "In this sport, you knock down pins and hope for a strike.", answer: "Bowling", hint: "You rent the shoes.", accept: [] },
        { level: 2, question: "The Summer Olympics are normally held once every this many years.", answer: "4", hint: "Same as a leap year.", accept: ["four","four years","4 years"] },
        { level: 2, question: "In soccer, the only player who can use their hands during regular play.", answer: "Goalkeeper", hint: "They guard the net.", accept: ["goalie","keeper"] },
        { level: 3, question: "The boxer who said he would “float like a butterfly, sting like a bee.”", answer: "Muhammad Ali", hint: "He was born Cassius Clay.", accept: ["ali","cassius clay"] },
        { level: 3, question: "The highest possible score in a single game of bowling.", answer: "300", hint: "You need 12 strikes in a row.", accept: ["three hundred"] },
        { level: 4, question: "The only Grand Slam tennis tournament played on clay.", answer: "French Open", hint: "It’s held in Paris.", accept: ["roland garros"] },
        { level: 4, question: "The length of a marathon, in miles.", answer: "26.2 miles", hint: "More than 25, less than 27.", accept: ["26.2","26 miles","26"] },
        { level: 5, question: "He invented basketball in 1891 using peach baskets.", answer: "James Naismith", hint: "The Hall of Fame carries his name.", accept: ["naismith"] },
        { level: 5, question: "In golf, finishing a hole three strokes under par.", answer: "Albatross", hint: "It’s a large seabird, one better than an eagle.", accept: ["double eagle"] },
        { level: 1, question: "You score a touchdown in this sport.", answer: "American football", hint: "The Super Bowl is its biggest game.", accept: ["football"] },
        { level: 1, question: "In this sport, players hit a ball over a net with rackets, and “love” means zero.", answer: "Tennis", hint: "Wimbledon is a famous tournament.", accept: [] },
        { level: 2, question: "The Lakers and the Clippers both play in this city.", answer: "Los Angeles", hint: "Hollywood is there.", accept: ["la"] },
        { level: 2, question: "How many players from one soccer team are on the field at kickoff?", answer: "11", hint: "Ten, plus the goalkeeper.", accept: ["eleven"] },
        { level: 3, question: "The Jamaican sprinter who set the 100-meter world record in 2009.", answer: "Usain Bolt", hint: "His last name fits his speed.", accept: ["bolt"] },
        { level: 3, question: "The trophy given to the champions of the National Hockey League.", answer: "Stanley Cup", hint: "It’s also the name of a trendy tumbler.", accept: ["the stanley cup"] },
        { level: 4, question: "“Scrum” and “try” are terms from this sport.", answer: "Rugby", hint: "New Zealand’s All Blacks play it.", accept: [] },
        { level: 4, question: "This American tennis star won 23 Grand Slam singles titles.", answer: "Serena Williams", hint: "Her sister Venus played too.", accept: ["serena"] },
        { level: 5, question: "The city that hosted the first modern Olympics in 1896.", answer: "Athens", hint: "It’s in Greece.", accept: [] },
        { level: 5, question: "Teams from Europe and the United States play for the Ryder Cup in this sport.", answer: "Golf", hint: "You need clubs.", accept: [] }
      ]
    },
    {
      name: "Back in Time", group: "General",
      questions: [
        { level: 1, question: "The first president of the United States.", answer: "George Washington", hint: "He’s on the $1 bill.", accept: ["washington"] },
        { level: 1, question: "These ancient people built the pyramids at Giza.", answer: "Egyptians", hint: "Ruled by pharaohs.", accept: ["ancient egyptians","egypt"] },
        { level: 2, question: "This “unsinkable” ship hit an iceberg in 1912.", answer: "Titanic", hint: "It was sailing to New York.", accept: [] },
        { level: 2, question: "The first person to walk on the Moon.", answer: "Neil Armstrong", hint: "“One small step for man…”", accept: ["armstrong"] },
        { level: 3, question: "The city whose famous dividing wall came down in 1989.", answer: "Berlin", hint: "It’s in Germany.", accept: ["berlin wall"] },
        { level: 3, question: "The year World War II ended.", answer: "1945", hint: "The middle of the 1940s.", accept: [] },
        { level: 4, question: "This Roman city was buried by Mount Vesuvius in AD 79.", answer: "Pompeii", hint: "It’s near modern Naples.", accept: [] },
        { level: 4, question: "The Egyptian queen linked to both Julius Caesar and Mark Antony.", answer: "Cleopatra", hint: "She was the last active ruler of her dynasty.", accept: [] },
        { level: 5, question: "The 1919 treaty that formally ended World War I between Germany and the Allies.", answer: "Treaty of Versailles", hint: "It was signed at a palace near Paris.", accept: ["versailles"] },
        { level: 5, question: "Today’s name for the city once called Byzantium, and then Constantinople.", answer: "Istanbul", hint: "It’s in Türkiye.", accept: [] },
        { level: 1, question: "He sailed across the Atlantic from Spain in 1492.", answer: "Christopher Columbus", hint: "He sailed the ocean blue.", accept: ["columbus"] },
        { level: 1, question: "He gave the “I Have a Dream” speech.", answer: "Martin Luther King Jr.", hint: "He has a holiday in January.", accept: ["mlk","martin luther king","dr king"] },
        { level: 2, question: "This huge barrier was built over centuries to protect China’s northern border.", answer: "Great Wall of China", hint: "The answer is partly in the question.", accept: ["great wall","the great wall"] },
        { level: 2, question: "The US president during the Civil War.", answer: "Abraham Lincoln", hint: "He wore a tall top hat.", accept: ["lincoln","abe lincoln"] },
        { level: 3, question: "This French emperor was defeated at Waterloo.", answer: "Napoleon Bonaparte", hint: "People joke about his height.", accept: ["napoleon"] },
        { level: 3, question: "Britain’s prime minister for most of World War II.", answer: "Winston Churchill", hint: "He was known for his cigars and speeches.", accept: ["churchill"] },
        { level: 4, question: "The French teenager who led troops and was burned at the stake in 1431.", answer: "Joan of Arc", hint: "She later became a saint.", accept: [] },
        { level: 4, question: "The nickname of the plague that swept through Europe in the 1340s.", answer: "The Black Death", hint: "A color, then a grim word.", accept: ["black death","black plague","bubonic plague"] },
        { level: 5, question: "The famous English document King John agreed to in 1215.", answer: "Magna Carta", hint: "It’s Latin for “Great Charter.”", accept: ["the magna carta"] },
        { level: 5, question: "The empire that built Machu Picchu.", answer: "Inca", hint: "It was based in what’s now Peru.", accept: ["the incas","incan","incas","inca empire"] }
      ]
    },
    {
      name: "Science Lab", group: "General",
      questions: [
        { level: 1, question: "This planet is known as the Red Planet.", answer: "Mars", hint: "It’s next door to Earth.", accept: [] },
        { level: 1, question: "H₂O is better known as this.", answer: "Water", hint: "You drink it.", accept: [] },
        { level: 2, question: "The force that keeps your feet on the ground.", answer: "Gravity", hint: "Newton and the apple.", accept: [] },
        { level: 2, question: "The largest planet in our solar system.", answer: "Jupiter", hint: "It has a Great Red Spot.", accept: [] },
        { level: 3, question: "The hardest natural material, often found on engagement rings.", answer: "Diamond", hint: "It’s made of carbon.", accept: ["diamonds"] },
        { level: 3, question: "Au is the chemical symbol for this metal.", answer: "Gold", hint: "One of the wise men brought some.", accept: [] },
        { level: 4, question: "Known as the “powerhouse of the cell.”", answer: "Mitochondria", hint: "It starts with M.", accept: ["mitochondrion","the mitochondria"] },
        { level: 4, question: "This gas makes up most of the air we breathe. (It isn’t oxygen!)", answer: "Nitrogen", hint: "Its symbol is N.", accept: [] },
        { level: 5, question: "The unit used to measure electrical resistance.", answer: "Ohm", hint: "Its symbol is the Greek letter omega.", accept: ["ohms"] },
        { level: 5, question: "The Russian chemist who published his periodic table in 1869.", answer: "Dmitri Mendeleev", hint: "Element 101 is named after him.", accept: ["mendeleev"] },
        { level: 1, question: "The star at the center of our solar system.", answer: "The Sun", hint: "Don’t look straight at it.", accept: ["sun"] },
        { level: 1, question: "Ice is water in this state of matter.", answer: "Solid", hint: "The other two are liquid and gas.", accept: [] },
        { level: 2, question: "This planet is famous for its bright rings.", answer: "Saturn", hint: "It’s the sixth planet from the Sun.", accept: [] },
        { level: 2, question: "Animals that eat only plants are called this.", answer: "Herbivores", hint: "It starts with H.", accept: ["herbivore"] },
        { level: 3, question: "The process plants use to turn sunlight into food.", answer: "Photosynthesis", hint: "“Photo” means light.", accept: [] },
        { level: 3, question: "The scientist behind E = mc².", answer: "Albert Einstein", hint: "He’s famous for his wild white hair.", accept: ["einstein"] },
        { level: 4, question: "Fe is the chemical symbol for this metal.", answer: "Iron", hint: "You also use one on wrinkled shirts.", accept: [] },
        { level: 4, question: "She won Nobel Prizes in both physics and chemistry for her work on radioactivity.", answer: "Marie Curie", hint: "She was born in Poland and worked in France.", accept: ["curie"] },
        { level: 5, question: "An element’s atomic number counts these particles in its nucleus.", answer: "Protons", hint: "They have a positive charge.", accept: ["proton"] },
        { level: 5, question: "The name for the coldest temperature possible, about −459.67°F.", answer: "Absolute zero", hint: "It’s 0 on the Kelvin scale.", accept: ["0 kelvin","zero kelvin"] }
      ]
    },
    {
      name: "Animal Kingdom", group: "General",
      questions: [
        { level: 1, question: "The tallest animal in the world.", answer: "Giraffe", hint: "It has a very long neck.", accept: [] },
        { level: 1, question: "The fastest animal on land.", answer: "Cheetah", hint: "A spotted big cat.", accept: [] },
        { level: 2, question: "A baby kangaroo is called this.", answer: "Joey", hint: "It’s also a guy’s name.", accept: [] },
        { level: 2, question: "The largest animal that has ever lived.", answer: "Blue whale", hint: "It lives in the ocean.", accept: [] },
        { level: 3, question: "The only mammals that can truly fly.", answer: "Bats", hint: "They hang upside down.", accept: ["bat"] },
        { level: 3, question: "How many hearts does an octopus have?", answer: "3", hint: "More than two.", accept: ["three"] },
        { level: 4, question: "The only bird that can truly fly backward.", answer: "Hummingbird", hint: "It’s tiny and drinks nectar.", accept: [] },
        { level: 4, question: "A group of crows is called this spooky word.", answer: "A murder", hint: "It’s also a crime.", accept: ["murder"] },
        { level: 5, question: "Only two kinds of mammals lay eggs. One is the platypus. Name the other.", answer: "Echidna", hint: "It’s also called a spiny anteater.", accept: ["spiny anteater","echidnas"] },
        { level: 5, question: "This animal’s poop is shaped like cubes.", answer: "Wombat", hint: "A furry digger from Australia.", accept: ["wombats"] },
        { level: 1, question: "This African animal looks like a horse with black and white stripes.", answer: "Zebra", hint: "It starts with Z.", accept: [] },
        { level: 1, question: "This insect makes honey.", answer: "Bee", hint: "It buzzes.", accept: ["honeybee","bees","honey bee"] },
        { level: 2, question: "The largest animal that lives on land.", answer: "Elephant", hint: "It has a trunk.", accept: ["african elephant"] },
        { level: 2, question: "A group of lions is called this.", answer: "A pride", hint: "It’s also a feeling.", accept: ["pride"] },
        { level: 3, question: "Another name for the killer whale.", answer: "Orca", hint: "It’s four letters long.", accept: [] },
        { level: 3, question: "The dads of this penguin species balance the egg on their feet all winter.", answer: "Emperor penguin", hint: "They share a title with Napoleon.", accept: ["emperor"] },
        { level: 4, question: "A female fox is called this.", answer: "Vixen", hint: "One of Santa’s reindeer has this name too.", accept: [] },
        { level: 4, question: "This flightless bird from New Zealand shares its name with a fruit.", answer: "Kiwi", hint: "The fruit is fuzzy and green inside.", accept: [] },
        { level: 5, question: "This Australian animal has fingerprints that look almost human.", answer: "Koala", hint: "It eats eucalyptus.", accept: [] },
        { level: 5, question: "A group of flamingos is called this flashy word.", answer: "A flamboyance", hint: "It starts the same way as the bird’s name.", accept: ["flamboyance"] }
      ]
    },
    {
      name: "Food & Drink", group: "General",
      questions: [
        { level: 1, question: "The main ingredient in guacamole.", answer: "Avocado", hint: "It’s green with a big pit.", accept: ["avocados"] },
        { level: 1, question: "Dry out a grape and you get this.", answer: "Raisin", hint: "They show up in trail mix.", accept: ["raisins"] },
        { level: 2, question: "Sushi comes from this country’s cuisine.", answer: "Japan", hint: "Its capital is Tokyo.", accept: [] },
        { level: 2, question: "The spicy fermented cabbage served with Korean meals.", answer: "Kimchi", hint: "It starts with K.", accept: [] },
        { level: 3, question: "Tofu is made from this bean.", answer: "Soybean", hint: "It’s also turned into sauce.", accept: ["soy","soybeans","soya"] },
        { level: 3, question: "Hummus is made mainly from these.", answer: "Chickpeas", hint: "They’re also called garbanzo beans.", accept: ["garbanzo beans","garbanzo","chickpea"] },
        { level: 4, question: "This Italian coffee dessert’s name means “pick me up.”", answer: "Tiramisu", hint: "It’s layered with ladyfingers.", accept: [] },
        { level: 4, question: "By weight, this is usually the world’s most expensive spice.", answer: "Saffron", hint: "It comes from a crocus flower.", accept: [] },
        { level: 5, question: "The Scoville scale measures this.", answer: "Spiciness of chili peppers", hint: "A jalapeño scores a few thousand.", accept: ["spiciness","heat","how spicy","hotness","spicy","how hot peppers are"] },
        { level: 5, question: "The nut ground up to make marzipan.", answer: "Almond", hint: "It’s also made into a popular dairy-free milk.", accept: ["almonds"] },
        { level: 1, question: "You crack these to make an omelet.", answer: "Eggs", hint: "Chickens lay them.", accept: ["egg"] },
        { level: 1, question: "This long yellow fruit has a peel you can slip on in cartoons.", answer: "Banana", hint: "Monkeys are known for liking it.", accept: [] },
        { level: 2, question: "Tacos come from this country.", answer: "Mexico", hint: "Its capital has the same name.", accept: [] },
        { level: 2, question: "Chocolate is made from these beans.", answer: "Cacao beans", hint: "You also drink a hot version of this word in winter.", accept: ["cacao","cocoa","cocoa beans"] },
        { level: 3, question: "The green herb in classic pesto.", answer: "Basil", hint: "It’s also on a margherita pizza.", accept: [] },
        { level: 3, question: "The famous noodle soup from Vietnam.", answer: "Pho", hint: "It’s only three letters.", accept: [] },
        { level: 4, question: "This Spanish rice dish is colored with saffron and often has seafood.", answer: "Paella", hint: "It comes from Valencia.", accept: [] },
        { level: 4, question: "This fruit wears its seeds on the outside.", answer: "Strawberry", hint: "It’s red.", accept: ["strawberries"] },
        { level: 5, question: "The French kitchen phrase that means “everything in its place.”", answer: "Mise en place", hint: "Three words, starting with M.", accept: ["mise"] },
        { level: 5, question: "Most of the world’s vanilla comes from this African island country.", answer: "Madagascar", hint: "It’s also an animated movie with a dancing lemur.", accept: [] }
      ]
    },
    {
      name: "Screen Time", group: "General",
      questions: [
        { level: 1, question: "A dad clownfish crosses the ocean to find his son in this Pixar movie.", answer: "Finding Nemo", hint: "Just keep swimming.", accept: ["nemo"] },
        { level: 1, question: "Elsa and Anna are sisters in this Disney movie.", answer: "Frozen", hint: "Brrr.", accept: [] },
        { level: 2, question: "The name of Harry Potter’s school.", answer: "Hogwarts", hint: "It’s for witches and wizards.", accept: [] },
        { level: 2, question: "Ross, Rachel, Monica, Chandler, Joey and Phoebe star in this sitcom.", answer: "Friends", hint: "They hang out at Central Perk.", accept: [] },
        { level: 3, question: "Black Panther protects this fictional African nation.", answer: "Wakanda", hint: "“___ forever!”", accept: [] },
        { level: 3, question: "The Simpsons live in this town.", answer: "Springfield", hint: "Many US states have a town with this name.", accept: [] },
        { level: 4, question: "This Korean film was the first non-English movie to win the Oscar for Best Picture.", answer: "Parasite", hint: "Directed by Bong Joon Ho.", accept: [] },
        { level: 4, question: "A boy says he sees dead people in this 1999 thriller.", answer: "The Sixth Sense", hint: "Bruce Willis plays his psychologist.", accept: ["sixth sense"] },
        { level: 5, question: "Disney’s first full-length animated feature, from 1937.", answer: "Snow White and the Seven Dwarfs", hint: "Heigh-ho!", accept: ["snow white"] },
        { level: 5, question: "He composed the music for Star Wars, Jaws, Harry Potter and Home Alone.", answer: "John Williams", hint: "His last name is also a tennis family’s.", accept: ["williams"] },
        { level: 1, question: "This yellow character lives in a pineapple under the sea.", answer: "SpongeBob SquarePants", hint: "His best friend is Patrick.", accept: ["spongebob","sponge bob"] },
        { level: 1, question: "The green ogre who lives in a swamp.", answer: "Shrek", hint: "Donkey won’t leave him alone.", accept: [] },
        { level: 2, question: "Tony Stark is the real name of this superhero.", answer: "Iron Man", hint: "He builds a metal suit.", accept: [] },
        { level: 2, question: "Dinosaurs get loose in a theme park in this 1993 movie.", answer: "Jurassic Park", hint: "It’s named after a time period.", accept: [] },
        { level: 3, question: "Eleven and her friends fight monsters in Hawkins, Indiana, in this series.", answer: "Stranger Things", hint: "It’s set in the 1980s.", accept: [] },
        { level: 3, question: "Michael Scott works for this paper company in “The Office.”", answer: "Dunder Mifflin", hint: "Two last names, D and M.", accept: [] },
        { level: 4, question: "In this 2010 movie, a spinning top shows whether someone is dreaming.", answer: "Inception", hint: "Leonardo DiCaprio stars.", accept: [] },
        { level: 4, question: "Don Vito Corleone leads the family in this 1972 classic.", answer: "The Godfather", hint: "He makes an offer you can’t refuse.", accept: ["godfather"] },
        { level: 5, question: "Released in 1995, it was the first feature-length film made entirely with computer animation.", answer: "Toy Story", hint: "Pixar made it.", accept: [] },
        { level: 5, question: "The alias Walter White uses in “Breaking Bad.”", answer: "Heisenberg", hint: "It’s the name of a real physicist.", accept: [] }
      ]
    },
    {
      name: "Technology", group: "General",
      questions: [
        { level: 1, question: "The company that makes the iPhone.", answer: "Apple", hint: "Its logo has a bite taken out.", accept: [] },
        { level: 1, question: "This Google-owned site is the place to watch and upload videos.", answer: "YouTube", hint: "Its logo is a red play button.", accept: [] },
        { level: 2, question: "What the “www” in a web address stands for.", answer: "World Wide Web", hint: "All three words start with W.", accept: [] },
        { level: 2, question: "The social network that was renamed X.", answer: "Twitter", hint: "Its old logo was a blue bird.", accept: [] },
        { level: 3, question: "What “GPS” stands for.", answer: "Global Positioning System", hint: "The G is Global.", accept: [] },
        { level: 3, question: "You mine blocks, build and avoid creepers in this video game.", answer: "Minecraft", hint: "Everything is made of cubes.", accept: [] },
        { level: 4, question: "What “CPU” stands for.", answer: "Central Processing Unit", hint: "It’s the brain of a computer.", accept: [] },
        { level: 4, question: "This wireless technology is named after a 10th-century Viking king.", answer: "Bluetooth", hint: "Your headphones probably use it.", accept: [] },
        { level: 5, question: "The British scientist who invented the World Wide Web.", answer: "Tim Berners-Lee", hint: "He worked at CERN.", accept: ["berners lee","sir tim berners lee"] },
        { level: 5, question: "This 1800s mathematician is often called the first computer programmer.", answer: "Ada Lovelace", hint: "Her father was the poet Lord Byron.", accept: ["lovelace"] },
        { level: 1, question: "The photo app with Stories and Reels, owned by Meta.", answer: "Instagram", hint: "People call it IG.", accept: ["ig","insta"] },
        { level: 1, question: "The company that makes Windows and Xbox.", answer: "Microsoft", hint: "Bill Gates co-founded it.", accept: [] },
        { level: 2, question: "The electric car company led by Elon Musk.", answer: "Tesla", hint: "It’s named after an inventor.", accept: [] },
        { level: 2, question: "The voice assistant in Amazon’s Echo speakers.", answer: "Alexa", hint: "You say its name to wake it up.", accept: [] },
        { level: 3, question: "The Apple co-founder known for his black turtlenecks.", answer: "Steve Jobs", hint: "His last name is another word for careers.", accept: ["jobs"] },
        { level: 3, question: "What “AI” stands for.", answer: "Artificial intelligence", hint: "The A means “not natural.”", accept: [] },
        { level: 4, question: "What “USB” stands for.", answer: "Universal Serial Bus", hint: "The last word is also something you ride.", accept: [] },
        { level: 4, question: "The number of bits in a byte.", answer: "8", hint: "Same as the legs on a spider.", accept: ["eight"] },
        { level: 5, question: "What “HTML” stands for.", answer: "HyperText Markup Language", hint: "It’s what web pages are written in.", accept: ["hypertext markup"] },
        { level: 5, question: "The British mathematician who helped break Germany’s Enigma code and shaped computer science.", answer: "Alan Turing", hint: "A famous test for machines carries his name.", accept: ["turing"] }
      ]
    },
    {
      name: "Emoji Movies", group: "General", style: "emoji",
      questions: [
        { level: 1, question: "🦁👑", answer: "The Lion King", hint: "Hakuna matata.", accept: ["lion king"] },
        { level: 1, question: "🕷️🧑", answer: "Spider-Man", hint: "A friendly neighborhood hero.", accept: ["spiderman","spider man"] },
        { level: 2, question: "🤠🧸🚀", answer: "Toy Story", hint: "Woody and Buzz.", accept: [] },
        { level: 2, question: "🚢🧊💔", answer: "Titanic", hint: "Jack and Rose.", accept: [] },
        { level: 3, question: "🐀👨‍🍳🇫🇷", answer: "Ratatouille", hint: "A rat who cooks in Paris.", accept: [] },
        { level: 3, question: "🚫👻", answer: "Ghostbusters", hint: "Who you gonna call?", accept: ["ghost busters"] },
        { level: 4, question: "🏠🎈👴", answer: "Up", hint: "A very short title from Pixar.", accept: [] },
        { level: 4, question: "🐼🥋", answer: "Kung Fu Panda", hint: "Po is the Dragon Warrior.", accept: [] },
        { level: 5, question: "🚗⚡🕰️", answer: "Back to the Future", hint: "You’ll need 88 miles per hour.", accept: [] },
        { level: 5, question: "😈👠👜", answer: "The Devil Wears Prada", hint: "Miranda Priestly runs the magazine.", accept: ["devil wears prada"] },
        { level: 1, question: "❄️👸⛄", answer: "Frozen", hint: "Elsa and Anna are sisters.", accept: [] },
        { level: 1, question: "🐠🔍🌊", answer: "Finding Nemo", hint: "A clownfish is missing.", accept: ["nemo"] },
        { level: 2, question: "🧙‍♂️⚡👓", answer: "Harry Potter", hint: "The Boy Who Lived.", accept: [] },
        { level: 2, question: "🦖🏞️😱", answer: "Jurassic Park", hint: "Life finds a way.", accept: ["jurassic world"] },
        { level: 3, question: "👽🚲🌕", answer: "E.T.", hint: "He wants to phone home.", accept: ["et","e t","et the extra terrestrial"] },
        { level: 3, question: "🏴‍☠️🚢💀", answer: "Pirates of the Caribbean", hint: "Captain Jack Sparrow.", accept: ["pirates"] },
        { level: 4, question: "💍🌋🧝", answer: "The Lord of the Rings", hint: "One of them rules them all.", accept: ["lord of the rings","lotr"] },
        { level: 4, question: "🧠😀😡😢", answer: "Inside Out", hint: "Joy and Sadness are in it.", accept: [] },
        { level: 5, question: "🤖❤️🌱", answer: "WALL-E", hint: "A little trash robot falls in love.", accept: ["walle","wall e"] },
        { level: 5, question: "🥊🥚🏃🔔", answer: "Rocky", hint: "He trains on the steps in Philadelphia.", accept: [] }
      ]
    },
    {
      name: "Christmas Movies", group: "Christmas",
      questions: [
        { level: 1, question: "Kevin’s family flies to Paris without him in this movie.", answer: "Home Alone", hint: "He defends the house from burglars.", accept: [] },
        { level: 1, question: "He’s green, grumpy and tries to steal Christmas from Whoville.", answer: "The Grinch", hint: "His dog is Max.", accept: ["grinch"] },
        { level: 2, question: "Buddy travels to New York City to find his dad in this movie.", answer: "Elf", hint: "Will Ferrell stars.", accept: [] },
        { level: 2, question: "A magical train takes kids to the North Pole in this movie.", answer: "The Polar Express", hint: "Tom Hanks voices the conductor.", accept: ["polar express"] },
        { level: 3, question: "Jack Skellington discovers Christmas Town in this movie.", answer: "The Nightmare Before Christmas", hint: "He’s from Halloween Town.", accept: ["nightmare before christmas"] },
        { level: 3, question: "Tim Allen puts on a red suit and slowly turns into Santa in this movie.", answer: "The Santa Clause", hint: "The title has a legal pun.", accept: ["santa clause","santa claus"] },
        { level: 4, question: "George Bailey sees what the world would be like without him in this 1946 classic.", answer: "It’s a Wonderful Life", hint: "James Stewart stars.", accept: ["its a wonderful life","wonderful life"] },
        { level: 4, question: "In “A Christmas Story,” Ralphie wants this present, but everyone says he’ll shoot his eye out.", answer: "Red Ryder BB gun", hint: "It’s an air rifle.", accept: ["bb gun","red ryder","air rifle"] },
        { level: 5, question: "The skyscraper where “Die Hard” takes place.", answer: "Nakatomi Plaza", hint: "It starts with N.", accept: ["nakatomi","nakatomi tower"] },
        { level: 5, question: "The angel who earns his wings in “It’s a Wonderful Life.”", answer: "Clarence", hint: "His last name is Odbody.", accept: ["clarence odbody"] },
        { level: 1, question: "The name of the boy left behind in “Home Alone.”", answer: "Kevin", hint: "His last name is McCallister.", accept: ["kevin mccallister"] },
        { level: 1, question: "The Grinch’s loyal dog.", answer: "Max", hint: "A three-letter name.", accept: [] },
        { level: 2, question: "Three ghosts visit this grumpy miser in “A Christmas Carol.”", answer: "Ebenezer Scrooge", hint: "Bah, humbug!", accept: ["scrooge"] },
        { level: 2, question: "Kevin gets lost in this city in “Home Alone 2.”", answer: "New York City", hint: "He stays at the Plaza Hotel.", accept: ["new york","nyc"] },
        { level: 3, question: "Buddy the Elf says the four main food groups are candy, candy canes, candy corns and this.", answer: "Syrup", hint: "He pours it on spaghetti.", accept: ["maple syrup"] },
        { level: 3, question: "This Muppet plays Bob Cratchit in “The Muppet Christmas Carol.”", answer: "Kermit the Frog", hint: "It isn’t easy being green.", accept: ["kermit"] },
        { level: 4, question: "The nickname the two burglars give themselves in “Home Alone.”", answer: "The Wet Bandits", hint: "They leave the water running.", accept: ["wet bandits"] },
        { level: 4, question: "Kris Kringle works as Santa at this New York store in “Miracle on 34th Street.”", answer: "Macy’s", hint: "It also puts on a Thanksgiving parade.", accept: ["macys"] },
        { level: 5, question: "The last name of the family in “National Lampoon’s Christmas Vacation.”", answer: "Griswold", hint: "Clark covers the house in lights.", accept: ["griswolds","the griswolds"] },
        { level: 5, question: "The town where “It’s a Wonderful Life” takes place.", answer: "Bedford Falls", hint: "The second word is also a season, with an S.", accept: [] }
      ]
    },
    {
      name: "Emoji Christmas", group: "Christmas", style: "emoji",
      questions: [
        { level: 1, question: "⛄🎩❄️", answer: "Frosty the Snowman", hint: "He has a magic hat.", accept: ["frosty"] },
        { level: 1, question: "🔔🔔🛷", answer: "Jingle Bells", hint: "Dashing through the snow…", accept: [] },
        { level: 2, question: "🔴👃🦌", answer: "Rudolph the Red-Nosed Reindeer", hint: "He guides the sleigh.", accept: ["rudolph","red nosed reindeer"] },
        { level: 2, question: "🏠👦😱", answer: "Home Alone", hint: "A Christmas movie.", accept: [] },
        { level: 3, question: "🤫🌙", answer: "Silent Night", hint: "A quiet carol.", accept: [] },
        { level: 3, question: "🔔🔔🪨", answer: "Jingle Bell Rock", hint: "A 1957 Christmas hit.", accept: [] },
        { level: 4, question: "3️⃣👑🐪⭐", answer: "We Three Kings", hint: "They came from the Orient.", accept: ["we three kings of orient are"] },
        { level: 4, question: "👦🥁", answer: "The Little Drummer Boy", hint: "Pa rum pum pum pum.", accept: ["little drummer boy","drummer boy"] },
        { level: 5, question: "👵💥🦌", answer: "Grandma Got Run Over by a Reindeer", hint: "A novelty song about a family member.", accept: ["grandma got run over"] },
        { level: 5, question: "👀👩💋🎅", answer: "I Saw Mommy Kissing Santa Claus", hint: "A child sees a surprise under the mistletoe.", accept: ["mommy kissing santa","i saw mommy kissing santa"] },
        { level: 1, question: "🎅➡️🏘️", answer: "Santa Claus Is Coming to Town", hint: "You better watch out.", accept: ["santa claus is comin to town","santa is coming to town"] },
        { level: 1, question: "⬇️❄️❄️❄️", answer: "Let It Snow", hint: "The weather outside is frightful.", accept: [] },
        { level: 2, question: "⚪🎄", answer: "White Christmas", hint: "Bing Crosby sang it.", accept: [] },
        { level: 2, question: "🟢😠🎁🐶", answer: "The Grinch", hint: "He lives above Whoville.", accept: ["how the grinch stole christmas","grinch"] },
        { level: 3, question: "1️⃣2️⃣📅🎄", answer: "The Twelve Days of Christmas", hint: "It has a partridge.", accept: ["twelve days of christmas","12 days of christmas"] },
        { level: 3, question: "🚂❄️🎅", answer: "The Polar Express", hint: "All aboard!", accept: ["polar express"] },
        { level: 4, question: "💙🎄🕺", answer: "Blue Christmas", hint: "Elvis made it famous.", accept: [] },
        { level: 4, question: "🧝‍♂️🗽🍝", answer: "Elf", hint: "He puts syrup on his pasta.", accept: [] },
        { level: 5, question: "🦛🎁🎄", answer: "I Want a Hippopotamus for Christmas", hint: "A very big pet.", accept: ["hippopotamus for christmas","i want a hippo for christmas"] },
        { level: 5, question: "🌰🔥👃🥶", answer: "The Christmas Song", hint: "Nat King Cole sang it. It starts with chestnuts.", accept: ["chestnuts roasting on an open fire","chestnuts"] }
      ]
    },
    {
      name: "Finish the Carol", group: "Christmas",
      questions: [
        { level: 1, question: "“Jingle bells, jingle bells, jingle all the ___”", answer: "Way", hint: "It rhymes with sleigh.", accept: [] },
        { level: 1, question: "“Silent night, holy ___”", answer: "Night", hint: "You just heard it.", accept: [] },
        { level: 2, question: "“Deck the halls with boughs of ___”", answer: "Holly", hint: "A plant with red berries.", accept: [] },
        { level: 2, question: "“Joy to the world, the Lord is ___”", answer: "Come", hint: "He has arrived.", accept: [] },
        { level: 3, question: "“Away in a manger, no crib for a ___”", answer: "Bed", hint: "You sleep in it.", accept: [] },
        { level: 3, question: "“Hark! the herald angels sing, glory to the newborn ___”", answer: "King", hint: "He wears a crown.", accept: [] },
        { level: 4, question: "“O holy night, the stars are brightly ___”", answer: "Shining", hint: "It’s what stars do.", accept: [] },
        { level: 4, question: "“We three kings of Orient ___”", answer: "Are", hint: "A tiny three-letter word.", accept: [] },
        { level: 5, question: "“God rest ye merry, gentlemen, let nothing you ___”", answer: "Dismay", hint: "It means to upset or worry.", accept: [] },
        { level: 5, question: "“Good King Wenceslas looked out on the feast of ___”", answer: "Stephen", hint: "A saint whose day is December 26.", accept: ["saint stephen","st stephen","steven"] },
        { level: 1, question: "“We wish you a merry Christmas, and a happy New ___”", answer: "Year", hint: "January 1.", accept: [] },
        { level: 1, question: "“’Tis the season to be ___”", answer: "Jolly", hint: "Like old Saint Nick.", accept: [] },
        { level: 2, question: "“Dashing through the snow, in a one-horse open ___”", answer: "Sleigh", hint: "Santa has one too.", accept: [] },
        { level: 2, question: "“Silent night, holy night, all is calm, all is ___”", answer: "Bright", hint: "The opposite of dark.", accept: [] },
        { level: 3, question: "“O come, all ye faithful, joyful and ___”", answer: "Triumphant", hint: "It means victorious.", accept: [] },
        { level: 3, question: "“The first Noel the angel did say, was to certain poor ___”", answer: "Shepherds", hint: "They were in fields as they lay.", accept: [] },
        { level: 4, question: "“O little town of Bethlehem, how still we see thee ___”", answer: "Lie", hint: "It rhymes with “by.”", accept: [] },
        { level: 4, question: "“Angels we have heard on high, sweetly singing o’er the ___”", answer: "Plains", hint: "Wide, flat land.", accept: ["plain"] },
        { level: 5, question: "“It came upon the midnight clear, that glorious song of ___”", answer: "Old", hint: "The opposite of new.", accept: [] },
        { level: 5, question: "“What child is this, who, laid to rest, on Mary’s lap is ___”", answer: "Sleeping", hint: "It rhymes with “keeping.”", accept: [] }
      ]
    },
    {
      name: "Pinoy Food", group: "Filipino",
      questions: [
        { level: 1, question: "Meat simmered in vinegar, soy sauce and garlic: often called the Philippines’ unofficial national dish.", answer: "Adobo", hint: "It starts with A.", accept: ["chicken adobo","pork adobo"] },
        { level: 1, question: "This colorful dessert of shaved ice, milk and sweet beans means “mix-mix.”", answer: "Halo-halo", hint: "Say the same word twice.", accept: ["halo halo","halohalo"] },
        { level: 2, question: "Crispy Filipino fried spring rolls.", answer: "Lumpia", hint: "A party favorite that starts with L.", accept: ["lumpiang shanghai","shanghai"] },
        { level: 2, question: "A whole roasted pig with crunchy skin, the star of any fiesta.", answer: "Lechon", hint: "Cebu is famous for it.", accept: [] },
        { level: 3, question: "A sour soup, usually flavored with tamarind.", answer: "Sinigang", hint: "It starts with S.", accept: [] },
        { level: 3, question: "Sizzling chopped pork from Pampanga, served on a hot plate.", answer: "Sisig", hint: "It’s two syllables and starts with S.", accept: [] },
        { level: 4, question: "Oxtail stew in a thick peanut sauce.", answer: "Kare-kare", hint: "Say the same word twice.", accept: ["kare kare","karekare"] },
        { level: 4, question: "A boiled duck egg with the embryo inside, sold as street food.", answer: "Balut", hint: "Tourists often take it as a dare.", accept: [] },
        { level: 5, question: "The salty fermented shrimp or fish paste served with kare-kare and green mango.", answer: "Bagoong", hint: "It starts with B.", accept: ["bagoong alamang","alamang"] },
        { level: 5, question: "An Ilocano dish of mixed vegetables whose name comes from a word for “shriveled.”", answer: "Pinakbet", hint: "It’s also shortened to “pakbet.”", accept: ["pakbet"] },
        { level: 1, question: "The bright purple yam used in Filipino desserts.", answer: "Ube", hint: "It’s three letters long.", accept: [] },
        { level: 1, question: "These noodles are served on birthdays for a long life.", answer: "Pancit", hint: "It starts with P.", accept: ["pansit","pancit canton","pancit bihon"] },
        { level: 2, question: "Banana and brown sugar rolled in a wrapper and fried.", answer: "Turon", hint: "A sweet cousin of lumpia.", accept: [] },
        { level: 2, question: "The tiny green citrus squeezed on everything.", answer: "Calamansi", hint: "It’s smaller than a lime.", accept: ["kalamansi"] },
        { level: 3, question: "A breakfast of cured beef, garlic rice and a fried egg.", answer: "Tapsilog", hint: "It ends in “-silog.”", accept: [] },
        { level: 3, question: "The rich caramel custard served at almost every party.", answer: "Leche flan", hint: "“Leche” is Spanish for milk.", accept: ["flan"] },
        { level: 4, question: "Gingery chicken soup with green papaya.", answer: "Tinola", hint: "It starts with T.", accept: ["tinolang manok"] },
        { level: 4, question: "Raw fish “cooked” in vinegar and citrus.", answer: "Kinilaw", hint: "It’s like ceviche.", accept: ["kilawin"] },
        { level: 5, question: "A spicy pork stew with coconut milk and chilies, named after a train.", answer: "Bicol Express", hint: "It’s named for a region in southern Luzon.", accept: [] },
        { level: 5, question: "A dark, savory stew made with pork blood.", answer: "Dinuguan", hint: "“Dugo” means blood. Some call it “chocolate meat.”", accept: ["chocolate meat"] }
      ]
    },
    {
      name: "Proud to Be Pinoy", group: "Filipino",
      questions: [
        { level: 1, question: "The capital city of the Philippines.", answer: "Manila", hint: "A folder color is named after it.", accept: [] },
        { level: 1, question: "The colorful public ride first built from leftover US military jeeps.", answer: "Jeepney", hint: "It starts with “jeep.”", accept: ["jeepneys","jeep"] },
        { level: 2, question: "The boxing champion from the Philippines nicknamed “Pac-Man.”", answer: "Manny Pacquiao", hint: "He also became a senator.", accept: ["pacquiao","manny"] },
        { level: 2, question: "In this folk dance, dancers hop between clapping bamboo poles.", answer: "Tinikling", hint: "It’s named after a bird, the tikling.", accept: [] },
        { level: 3, question: "The national hero who wrote “Noli Me Tángere.”", answer: "José Rizal", hint: "December 30 is his day.", accept: ["rizal","jose rizal"] },
        { level: 3, question: "The three main island groups are Luzon, Visayas and this.", answer: "Mindanao", hint: "It’s in the south. Davao is there.", accept: [] },
        { level: 4, question: "In 2021, this weightlifter won the Philippines’ first Olympic gold medal.", answer: "Hidilyn Diaz", hint: "Her first name starts with H.", accept: ["diaz","hidilyn"] },
        { level: 4, question: "More than 1,000 of these sweetly named mounds turn brown in the dry season on Bohol.", answer: "Chocolate Hills", hint: "They’re named after a candy.", accept: ["the chocolate hills"] },
        { level: 5, question: "The chief of Mactan whose warriors defeated Magellan in 1521.", answer: "Lapu-Lapu", hint: "A fish shares his name.", accept: ["lapu lapu","lapulapu"] },
        { level: 5, question: "The Filipina crowned Miss Universe 2018, famous for her “lava walk.”", answer: "Catriona Gray", hint: "Her last name is a color.", accept: ["catriona","gray"] },
        { level: 1, question: "The money used in the Philippines.", answer: "Peso", hint: "Mexico’s money has the same name.", accept: ["philippine peso","pesos"] },
        { level: 1, question: "Pressing an elder’s hand to your forehead to show respect is called this.", answer: "Mano", hint: "It’s Spanish for “hand.”", accept: ["mano po","pagmamano","bless"] },
        { level: 2, question: "The cool mountain city called the “City of Pines.”", answer: "Baguio", hint: "People go there to escape the heat.", accept: [] },
        { level: 2, question: "The national flower, a small white jasmine.", answer: "Sampaguita", hint: "It’s strung into garlands.", accept: [] },
        { level: 3, question: "The volcano in Albay famous for its almost perfect cone.", answer: "Mayon", hint: "It starts with M.", accept: ["mayon volcano","mount mayon"] },
        { level: 3, question: "The famous rice terraces carved into the mountains of Ifugao.", answer: "Banaue Rice Terraces", hint: "It starts with B.", accept: ["banaue"] },
        { level: 4, question: "The first president of the Philippines.", answer: "Emilio Aguinaldo", hint: "He declared independence in 1898.", accept: ["aguinaldo"] },
        { level: 4, question: "She starred in “Miss Saigon” and is the singing voice of Jasmine and Mulan.", answer: "Lea Salonga", hint: "She won a Tony Award.", accept: ["salonga"] },
        { level: 5, question: "He helped found the Katipunan and is called the “Father of the Philippine Revolution.”", answer: "Andrés Bonifacio", hint: "November 30 is his holiday.", accept: ["bonifacio","andres bonifacio"] },
        { level: 5, question: "The date Filipinos celebrate Independence Day.", answer: "June 12", hint: "It’s in the sixth month.", accept: ["june 12th","12 june","june 12 1898"] }
      ]
    },
    {
      name: "Tagalog 101", group: "Filipino",
      questions: [
        { level: 1, question: "What “Salamat” means in English.", answer: "Thank you", hint: "You say it when you get a gift.", accept: ["thanks"] },
        { level: 1, question: "What “Mahal kita” means in English.", answer: "I love you", hint: "Three little words.", accept: ["love you"] },
        { level: 2, question: "What “Kumusta ka?” means in English.", answer: "How are you?", hint: "It comes from the Spanish “¿Cómo está?”", accept: ["how are you"] },
        { level: 2, question: "What you call your grandmother in Tagalog.", answer: "Lola", hint: "Your grandfather is “lolo.”", accept: [] },
        { level: 3, question: "What “Kain tayo!” invites you to do.", answer: "Eat", hint: "You hear it whenever food is on the table.", accept: ["lets eat","let us eat","eat together","come eat"] },
        { level: 3, question: "What you respectfully call your older sister in Tagalog.", answer: "Ate", hint: "It’s spelled like the past tense of “eat.”", accept: [] },
        { level: 4, question: "What “Ang ganda!” means in English.", answer: "How beautiful!", hint: "It’s a compliment.", accept: ["beautiful","so beautiful","so pretty","how pretty","pretty"] },
        { level: 4, question: "The Tagalog word for the gifts you bring home from a trip.", answer: "Pasalubong", hint: "It starts with P.", accept: [] },
        { level: 5, question: "The Tagalog word for the urge to squeeze something unbearably cute.", answer: "Gigil", hint: "It was added to the Oxford English Dictionary in 2025.", accept: [] },
        { level: 5, question: "The famous phrase that means “whatever happens, happens” or “come what may.”", answer: "Bahala na", hint: "Three syllables, then “na.”", accept: ["bahala na si batman"] },
        { level: 1, question: "What “Oo” means in English.", answer: "Yes", hint: "The opposite is “hindi.”", accept: [] },
        { level: 1, question: "What “Magandang umaga” means in English.", answer: "Good morning", hint: "You say it before noon.", accept: [] },
        { level: 2, question: "What “tubig” means in English.", answer: "Water", hint: "You drink it.", accept: [] },
        { level: 2, question: "What “Masarap!” means in English.", answer: "Delicious", hint: "You say it about food.", accept: ["yummy","tasty","its delicious"] },
        { level: 3, question: "What “Ingat!” means in English.", answer: "Take care", hint: "You say it when someone is leaving.", accept: ["be careful","careful"] },
        { level: 3, question: "What you respectfully call your older brother in Tagalog.", answer: "Kuya", hint: "It starts with K.", accept: [] },
        { level: 4, question: "The Tagalog word for the giddy butterflies you get from something romantic.", answer: "Kilig", hint: "It starts with K and is five letters.", accept: [] },
        { level: 4, question: "What “Sayang!” means in English.", answer: "What a waste", hint: "You say it when you just miss out.", accept: ["too bad","what a shame","waste","such a waste"] },
        { level: 5, question: "The Tagalog word for quietly sulking at someone you love until they make it up to you.", answer: "Tampo", hint: "It starts with T.", accept: ["nagtatampo","pagtatampo"] },
        { level: 5, question: "The Filipino spirit of neighbors helping each other, often shown as people carrying a house.", answer: "Bayanihan", hint: "It comes from “bayan,” meaning town or nation.", accept: [] }
      ]
    },
    {
      name: "Name That Carol", group: "Songs",
      questions: [
        { level: 1, question: "Listen to the tune. Name this Christmas carol.", answer: "Jingle Bells", hint: "It has a one-horse open sleigh.", accept: [], melody: "E4:1 E4:1 E4:2 E4:1 E4:1 E4:2 E4:1 G4:1 C4:1.5 D4:0.5 E4:4 F4:1 F4:1 F4:1.5 F4:0.5 F4:1 E4:1 E4:1 E4:0.5 E4:0.5 E4:1 D4:1 D4:1 E4:1 D4:2 G4:2", bpm: 190, length: 11 },
        { level: 1, question: "Listen to the tune. Name this Christmas carol.", answer: "We Wish You a Merry Christmas", hint: "It asks for figgy pudding.", accept: ["we wish you"], melody: "D4:1 G4:1 G4:0.5 A4:0.5 G4:0.5 F#4:0.5 E4:1 E4:1 E4:1 A4:1 A4:0.5 B4:0.5 A4:0.5 G4:0.5 F#4:1 D4:1 D4:1 B4:1 B4:0.5 C5:0.5 B4:0.5 A4:0.5 G4:1 E4:1 D4:0.5 D4:0.5 E4:1 A4:1 F#4:1 G4:2", bpm: 160, length: 11 },
        { level: 1, question: "Listen to the tune. Name this Christmas carol.", answer: "Silent Night", hint: "All is calm, all is bright.", accept: [], melody: "G4:1.5 A4:0.5 G4:1 E4:3 G4:1.5 A4:0.5 G4:1 E4:3 D5:2 D5:1 B4:3 C5:2 C5:1 G4:3", bpm: 120, length: 13 },
        { level: 2, question: "Listen to the tune. Name this Christmas carol.", answer: "Deck the Halls", hint: "Fa la la la la.", accept: ["deck the hall"], melody: "C5:1.5 Bb4:0.5 A4:1 G4:1 F4:1 G4:1 A4:1 F4:1 G4:0.5 A4:0.5 Bb4:0.5 G4:0.5 A4:1.5 G4:0.5 F4:1 E4:1 F4:2", bpm: 150, length: 11 },
        { level: 2, question: "Listen to the tune. Name this Christmas carol.", answer: "Joy to the World", hint: "Let earth receive her King.", accept: [], melody: "D5:1 C#5:0.75 B4:0.25 A4:1.5 G4:0.5 F#4:1 E4:1 D4:1.5 A4:0.5 B4:1.5 B4:0.5 C#5:1.5 C#5:0.5 D5:3", bpm: 105, length: 12 },
        { level: 2, question: "Listen to the tune. Name this Christmas carol.", answer: "The Twelve Days of Christmas", hint: "It keeps adding birds.", accept: ["twelve days of christmas","12 days of christmas"], melody: "C4:0.5 C4:0.5 C4:1 F4:0.5 F4:0.5 F4:1 E4:0.5 F4:0.5 G4:0.5 A4:0.5 Bb4:0.5 G4:0.5 A4:2 Bb4:1 C5:1 D5:0.5 Bb4:0.5 A4:0.5 F4:0.5 G4:1 F4:2", bpm: 110, length: 11 },
        { level: 3, question: "Listen to the tune. Name this Christmas carol.", answer: "O Christmas Tree", hint: "In German it’s “O Tannenbaum.”", accept: ["o tannenbaum","oh christmas tree"], melody: "C4:1 F4:0.75 F4:0.25 F4:1.5 G4:0.5 A4:0.75 A4:0.25 A4:1.5 A4:0.5 G4:0.5 A4:0.5 Bb4:1 E4:1 G4:1 F4:2", bpm: 95, length: 11 },
        { level: 3, question: "Listen to the tune. Name this Christmas carol.", answer: "The First Noel", hint: "The angel did say…", accept: ["first noel","the first nowell"], melody: "F#4:0.5 E4:0.5 D4:1.5 E4:0.5 F#4:0.5 G4:0.5 A4:2 B4:0.5 C#5:0.5 D5:1 C#5:1 B4:1 A4:3", bpm: 105, length: 10 },
        { level: 3, question: "Listen to the tune. Name this Christmas carol.", answer: "O Come, All Ye Faithful", hint: "Joyful and triumphant.", accept: ["adeste fideles","come all ye faithful"], melody: "G4:1 G4:2 D4:1 G4:1 A4:2 D4:2 B4:1 A4:1 B4:1 C5:1 B4:2 A4:1 G4:1 G4:2 F#4:1 E4:1 F#4:1 G4:1 A4:1 B4:1 F#4:2 E4:1.5 D4:0.5 D4:3", bpm: 150, length: 14 },
        { level: 4, question: "Listen to the tune. Name this Christmas carol.", answer: "Angels We Have Heard on High", hint: "The chorus is one very long “Gloria.”", accept: ["angels we have heard","gloria in excelsis deo"], melody: "C5:2 D5:0.5 C5:0.5 Bb4:0.5 A4:0.5 Bb4:2 C5:0.5 Bb4:0.5 A4:0.5 G4:0.5 A4:2 Bb4:0.5 A4:0.5 G4:0.5 F4:0.5 G4:1.5 C4:0.5 C4:2 F4:1 G4:1 A4:1 Bb4:1 A4:2 G4:3", bpm: 145, length: 11 },
        { level: 4, question: "Listen to the tune. Name this Christmas carol.", answer: "Hark! The Herald Angels Sing", hint: "Glory to the newborn King.", accept: ["hark the herald"], melody: "D4:1 G4:1 G4:1.5 F#4:0.5 G4:1 B4:1 B4:1 A4:1 D5:1 D5:1 D5:1.5 C5:0.5 B4:1 A4:1 B4:2", bpm: 130, length: 9 },
        { level: 4, question: "Listen to the tune. Name this Christmas carol.", answer: "We Three Kings", hint: "They’re bearing gifts from afar.", accept: ["we three kings of orient are"], melody: "B4:2 A4:1 G4:2 E4:1 F#4:1 G4:1 F#4:1 E4:3 B4:2 A4:1 G4:2 E4:1 F#4:1 G4:1 F#4:1 E4:3", bpm: 165, length: 11 },
        { level: 4, question: "Listen to the tune. Name this Christmas carol.", answer: "Carol of the Bells", hint: "A fast, four-note Ukrainian tune.", accept: ["ukrainian bell carol","shchedryk"], melody: "Bb4:1 A4:0.5 Bb4:0.5 G4:1 Bb4:1 A4:0.5 Bb4:0.5 G4:1 Bb4:1 A4:0.5 Bb4:0.5 G4:1 Bb4:1 A4:0.5 Bb4:0.5 G4:1 Bb4:1 A4:0.5 Bb4:0.5 G4:1 Bb4:1 A4:0.5 Bb4:0.5 G4:1 Bb4:1 A4:0.5 Bb4:0.5 G4:1 Bb4:1 A4:0.5 Bb4:0.5 G4:1", bpm: 155, length: 11 },
        { level: 5, question: "Listen to the tune. Name this Christmas carol.", answer: "God Rest Ye Merry, Gentlemen", hint: "Tidings of comfort and joy.", accept: ["god rest ye merry gentlemen","god rest you merry gentlemen","god rest ye"], melody: "E4:1 E4:1 B4:1 B4:1 A4:1 G4:1 F#4:1 E4:1 D4:1 E4:1 F#4:1 G4:1 A4:1 B4:3", bpm: 155, length: 9 },
        { level: 5, question: "Listen to the tune. Name this Christmas carol.", answer: "What Child Is This?", hint: "It uses the tune of “Greensleeves.”", accept: ["greensleeves","what child is this"], melody: "E4:1 G4:2 A4:1 B4:1.5 C5:0.5 B4:1 A4:2 F#4:1 D4:1.5 E4:0.5 F#4:1 G4:2 E4:1 E4:1.5 D#4:0.5 E4:1 F#4:2 D#4:1 B3:3", bpm: 150, length: 13 },
        { level: 5, question: "Listen to the tune. Name this Christmas carol.", answer: "Good King Wenceslas", hint: "He looked out on the feast of Stephen.", accept: ["king wenceslas","wenceslas"], melody: "G4:1 G4:1 G4:1 A4:1 G4:1 G4:1 D4:2 E4:1 D4:1 E4:1 F#4:1 G4:2 G4:2 G4:1 G4:1 G4:1 A4:1 G4:1 G4:1 D4:2 E4:1 D4:1 E4:1 F#4:1 G4:2 G4:2", bpm: 150, length: 13 },
        { level: 5, question: "Listen to the tune. Name this Christmas carol.", answer: "O Come, O Come, Emmanuel", hint: "And ransom captive Israel.", accept: ["o come emmanuel","come o come emmanuel","emmanuel"], melody: "E4:1 G4:1 B4:1 B4:1 B4:1 A4:1 C5:1 B4:1 A4:1 G4:3 A4:1 B4:1 G4:1 E4:1 G4:1 A4:1 F#4:1 E4:1 D4:1 E4:3", bpm: 110, length: 13 }
      ]
    }
  ],

  /* one of these is picked for the final round */
  finals: [
    { category: "Animated Christmas", question: "A round-headed boy picks out a sad little tree in this 1965 TV special.", answer: "A Charlie Brown Christmas", hint: "Snoopy decorates his doghouse.", accept: ["charlie brown christmas","charlie brown"] },
    { category: "Born on Christmas", question: "By the calendar England used at the time, this scientist of gravity was born on Christmas Day in 1642.", answer: "Isaac Newton", hint: "Three laws of motion carry his name.", accept: ["newton","sir isaac newton"] },
    { category: "Space", question: "In 1968, the crew of this numbered Apollo mission read to the world from Moon orbit on Christmas Eve.", answer: "Apollo 8", hint: "It’s less than 11.", accept: ["8","eight","apollo eight"] },
    { category: "Christmas Stories", question: "He’s the first ghost to visit Scrooge, and he used to be his business partner.", answer: "Jacob Marley", hint: "A famous reggae singer shares his last name.", accept: ["marley"] },
    { category: "World History", question: "Soldiers climbed out of the trenches to sing carols during the 1914 “Christmas Truce” in this war.", answer: "World War I", hint: "It was called “the Great War.”", accept: ["ww1","wwi","world war 1","world war one","first world war","the great war"] },
    { category: "The Philippines", question: "The Philippines is named after a king of this country.", answer: "Spain", hint: "The king was Philip II.", accept: [] },
    { category: "World Landmarks", question: "France gave this to the United States. It was dedicated in 1886.", answer: "Statue of Liberty", hint: "She carries a torch.", accept: ["lady liberty"] },
    { category: "Sports History", question: "This South American country hosted and won the very first soccer World Cup, in 1930.", answer: "Uruguay", hint: "Its capital is Montevideo.", accept: [] },
    { category: "In the Kitchen", question: "This popular flavor comes from the seed pods of an orchid.", answer: "Vanilla", hint: "It’s an ice cream classic.", accept: [] },
    { category: "Christmas Songs", question: "Written by Irving Berlin and sung by Bing Crosby, it’s widely listed as the best-selling single of all time.", answer: "White Christmas", hint: "Just like the ones I used to know.", accept: [] }
  ],

  /* Songs that play from Spotify. To add one: in Spotify tap Share > Copy Song Link.
     start is optional: where the clip begins, like "1:05". Without it, the clip starts
     around the second chorus. */
  spotify: {
    /* background theme for the lobby and board */
    theme: "https://open.spotify.com/track/4qkYiZablQoG7f0Qu4Nd1c",
    categories: [
      {
        name: "Christmas Hits", question: "Listen to the clip. Name this Christmas song.",
        songs: [
          { level: 1, title: "All I Want for Christmas Is You", artist: "Mariah Carey", spotify: "https://open.spotify.com/track/0bYg9bo50gSsH3LtXe2SQn", accept: ["all i want for christmas"] },
          { level: 1, title: "Last Christmas", artist: "Wham!", spotify: "https://open.spotify.com/track/2FRnf9qhLbvw8fu4IBXx78", accept: [], artistLevel: 2 },
          { level: 1, title: "Feliz Navidad", artist: "José Feliciano", spotify: "https://open.spotify.com/track/0oPdaY4dXtc3ZsaG17V972", accept: [], artistLevel: 4 },
          { level: 1, title: "Rudolph the Red-Nosed Reindeer", artist: "Gene Autry", spotify: "https://open.spotify.com/track/1dtIaSlyrLI04sqYa8nLyN", accept: ["rudolph"], artistLevel: 5 },
          { level: 1, title: "Frosty the Snowman", artist: "Gene Autry", spotify: "https://open.spotify.com/track/5pMZO580uekpfOoJcqF0ld", accept: ["frosty"], artistLevel: 5 },
          { level: 2, title: "Jingle Bell Rock", artist: "Daryl Hall & John Oates", spotify: "https://open.spotify.com/track/5wujYI1eYZN5xmJb2zpq5j", accept: [], artistLevel: 4, artistAccept: ["hall and oates","hall oates"] },
          { level: 2, title: "It’s Beginning to Look a Lot Like Christmas", artist: "Michael Bublé", spotify: "https://open.spotify.com/track/3it2BvJfyhPEWF3kD2TZJ1", accept: ["beginning to look a lot like christmas"], artistLevel: 1 },
          { level: 2, title: "It’s the Most Wonderful Time of the Year", artist: "Andy Williams", spotify: "https://open.spotify.com/track/5hslUAKq9I9CG2bAulFkHN", accept: ["most wonderful time of the year"], artistLevel: 4 },
          { level: 2, title: "Let It Snow! Let It Snow! Let It Snow!", artist: "Dean Martin", spotify: "https://open.spotify.com/track/1dQPM6NTmRjDHFiXQpwEOi", accept: ["let it snow"], artistLevel: 3 },
          { level: 2, title: "Winter Wonderland", artist: "Michael Bublé", spotify: "https://open.spotify.com/track/2rMK6uQxoSGYWOXtzPUY4Z", accept: [], artistLevel: 1 },
          { level: 3, title: "Underneath the Tree", artist: "Kelly Clarkson", spotify: "https://open.spotify.com/track/3YZE5qDV7u1ZD1gZc47ZeR", accept: [], artistLevel: 2 },
          { level: 3, title: "Santa Baby", artist: "Eartha Kitt", spotify: "https://open.spotify.com/track/59hKzj0h6ElhQv8rBqvpUz", accept: [], artistLevel: 5 },
          { level: 3, title: "Blue Christmas", artist: "Elvis Presley", spotify: "https://open.spotify.com/track/3QiAAp20rPC3dcAtKtMaqQ", accept: [], artistLevel: 1, artistAccept: ["elvis"] },
          { level: 3, title: "Sleigh Ride", artist: "The Ronettes", spotify: "https://open.spotify.com/track/5ASM6Qjiav2xPe7gRkQMsQ", accept: [], artistLevel: 4, artistAccept: ["ronettes"] },
          { level: 4, title: "Merry Christmas, Happy Holidays", artist: "*NSYNC", spotify: "https://open.spotify.com/track/4v9WbaxW8HdjqfUiWYWsII", accept: ["merry christmas happy holidays"], artistLevel: 3, artistAccept: ["nsync","n sync"] },
          { level: 4, title: "Snowman", artist: "Sia", spotify: "https://open.spotify.com/track/7uoFMmxln0GPXQ0AcCBXRq", accept: [], artistLevel: 3 },
          { level: 4, title: "Christmas (Baby Please Come Home)", artist: "Darlene Love", spotify: "https://open.spotify.com/track/46pF1zFimM582ss1PrMy68", accept: ["baby please come home","christmas baby please come home"], artistLevel: 5 },
          { level: 4, title: "This Christmas", artist: "Donny Hathaway", spotify: "https://open.spotify.com/track/38xhBO2AKrJnjdjVnhJES6", accept: [], artistLevel: 5 },
          { level: 5, title: "Driving Home for Christmas", artist: "Chris Rea", spotify: "https://open.spotify.com/track/3Z3QhZAZpqwZa1phsbQ3JZ", accept: [], artistLevel: 5 },
          { level: 5, title: "Merry Christmas Everyone", artist: "Shakin’ Stevens", spotify: "https://open.spotify.com/track/2TE4xW3ImvpltVU0cPcKUn", accept: [], artistLevel: 5 },
          { level: 5, title: "Fairytale of New York", artist: "The Pogues", spotify: "https://open.spotify.com/track/3VTNVsTTu05dmTsVFrmGpK", accept: [], artistLevel: 4, artistAccept: ["pogues","pogues and kirsty maccoll"] },
          { level: 5, title: "8 Days of Christmas", artist: "Destiny’s Child", spotify: "https://open.spotify.com/track/7o4HtESXicUqk3oRqngIsS", accept: ["eight days of christmas"], artistLevel: 2 },
          { level: 5, title: "Thank God It’s Christmas", artist: "Queen", spotify: "https://open.spotify.com/track/2AEjZQblAZwdbcYA1qiexM", accept: ["thank god its christmas"], artistLevel: 3 }
        ]
      }
    ]
  }
};
