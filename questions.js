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

  /* ---------------------------------------------------------------------------
     THE BIRTHDAY CATEGORY
     The easy way: open the game, tap Host a game, then "Birthday category".
     Questions you type there stay private on your device.

     Or add them here (this file is public if the repo is public, so the birthday
     person could read it). Take out the // at the start of a line to use it.
     --------------------------------------------------------------------------- */
  birthday: {
    name: "",
    title: "",
    questions: [
      // { level: 1, question: "Their favorite color.", answer: "Blue", hint: "", accept: [] },
      // { level: 2, question: "", answer: "", hint: "", accept: [] },
      // { level: 3, question: "", answer: "", hint: "", accept: [] },
      // { level: 4, question: "", answer: "", hint: "", accept: [] },
      // { level: 5, question: "", answer: "", hint: "", accept: [] },
    ]
  },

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
        { level: 5, question: "Only two countries are landlocked entirely by other landlocked countries. One is Liechtenstein. Name the other.", answer: "Uzbekistan", hint: "It’s in Central Asia.", accept: [] }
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
        { level: 5, question: "Which country’s flag is this?", answer: "Mauritius", hint: "An island nation in the Indian Ocean, once home to the dodo.", accept: [], image: "art:mauritius" }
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
        { level: 5, question: "In golf, finishing a hole three strokes under par.", answer: "Albatross", hint: "It’s a large seabird, one better than an eagle.", accept: ["double eagle"] }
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
        { level: 5, question: "Today’s name for the city once called Byzantium, and then Constantinople.", answer: "Istanbul", hint: "It’s in Türkiye.", accept: [] }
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
        { level: 5, question: "The Russian chemist who published his periodic table in 1869.", answer: "Dmitri Mendeleev", hint: "Element 101 is named after him.", accept: ["mendeleev"] }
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
        { level: 5, question: "This animal’s poop is shaped like cubes.", answer: "Wombat", hint: "A furry digger from Australia.", accept: ["wombats"] }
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
        { level: 5, question: "The nut ground up to make marzipan.", answer: "Almond", hint: "It’s also made into a popular dairy-free milk.", accept: ["almonds"] }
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
        { level: 5, question: "He composed the music for Star Wars, Jaws, Harry Potter and Home Alone.", answer: "John Williams", hint: "His last name is also a tennis family’s.", accept: ["williams"] }
      ]
    },
    {
      name: "Music Mix", group: "General",
      questions: [
        { level: 1, question: "He’s known as the “King of Pop.”", answer: "Michael Jackson", hint: "He made the moonwalk famous.", accept: ["mj","jackson"] },
        { level: 1, question: "This instrument normally has 88 keys.", answer: "Piano", hint: "Some are black and some are white.", accept: [] },
        { level: 2, question: "Fans of this singer are called Swifties.", answer: "Taylor Swift", hint: "Her tours are divided into eras.", accept: ["swift"] },
        { level: 2, question: "John, Paul, George and Ringo were in this band.", answer: "The Beatles", hint: "They came from Liverpool.", accept: ["beatles"] },
        { level: 3, question: "“Bohemian Rhapsody” is by this rock band.", answer: "Queen", hint: "Freddie Mercury sang lead.", accept: [] },
        { level: 3, question: "Fans of this K-pop group are called ARMY.", answer: "BTS", hint: "It has seven members.", accept: ["bangtan boys"] },
        { level: 4, question: "This German composer kept writing music after losing his hearing.", answer: "Beethoven", hint: "“Für Elise” is his.", accept: ["ludwig van beethoven"] },
        { level: 4, question: "The musical word for gradually getting louder.", answer: "Crescendo", hint: "It’s an Italian word that starts with C.", accept: [] },
        { level: 5, question: "The composer of “The Four Seasons.”", answer: "Antonio Vivaldi", hint: "An Italian violinist from Venice.", accept: ["vivaldi"] },
        { level: 5, question: "The lowest female singing voice.", answer: "Contralto", hint: "The word contains “alto.”", accept: ["alto"] }
      ]
    },
    {
      name: "Tech & Internet", group: "General",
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
        { level: 5, question: "This 1800s mathematician is often called the first computer programmer.", answer: "Ada Lovelace", hint: "Her father was the poet Lord Byron.", accept: ["lovelace"] }
      ]
    },
    {
      name: "Rhyme Time", group: "General",
      questions: [
        { level: 1, question: "Two words that rhyme: an overweight kitty.", answer: "Fat cat", hint: "The second word says meow.", accept: [] },
        { level: 1, question: "Two words that rhyme: a comical rabbit.", answer: "Funny bunny", hint: "The second word hops.", accept: [] },
        { level: 2, question: "Two words that rhyme: a soaked dog or hamster.", answer: "Wet pet", hint: "The first word is the opposite of dry.", accept: [] },
        { level: 2, question: "Two words that rhyme: a mouse’s home.", answer: "Mouse house", hint: "You already have the first word.", accept: [] },
        { level: 3, question: "Two words that rhyme: someone who steals from the library.", answer: "Book crook", hint: "The second word means thief.", accept: [] },
        { level: 3, question: "Two words that rhyme: an angry father.", answer: "Mad dad", hint: "Both words have three letters.", accept: [] },
        { level: 4, question: "Two words that rhyme: a taxi for a shellfish.", answer: "Crab cab", hint: "It has claws.", accept: [] },
        { level: 4, question: "Two words that rhyme: an unhappy boy.", answer: "Sad lad", hint: "The second word is a British word for a boy.", accept: [] },
        { level: 5, question: "Two words that rhyme: a fake small horse.", answer: "Phony pony", hint: "The first word starts with “ph.”", accept: [] },
        { level: 5, question: "Two words that rhyme: an author who is smarter than the rest.", answer: "Brighter writer", hint: "The first word can also describe a light.", accept: [] }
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
        { level: 5, question: "😈👠👜", answer: "The Devil Wears Prada", hint: "Miranda Priestly runs the magazine.", accept: ["devil wears prada"] }
      ]
    },
    {
      name: "Story Time", group: "General",
      questions: [
        { level: 1, question: "This wooden puppet’s nose grows when he lies.", answer: "Pinocchio", hint: "Geppetto made him.", accept: [] },
        { level: 1, question: "She lost a glass slipper at the ball.", answer: "Cinderella", hint: "She had to leave by midnight.", accept: [] },
        { level: 2, question: "This detective lives at 221B Baker Street.", answer: "Sherlock Holmes", hint: "His partner is Dr. Watson.", accept: ["sherlock","holmes"] },
        { level: 2, question: "The author of the Harry Potter books.", answer: "J.K. Rowling", hint: "Her initials are J.K.", accept: ["rowling","jk rowling"] },
        { level: 3, question: "The boy who never grows up and lives in Neverland.", answer: "Peter Pan", hint: "He travels with Tinker Bell.", accept: [] },
        { level: 3, question: "“To be, or not to be” comes from this Shakespeare play.", answer: "Hamlet", hint: "He’s the prince of Denmark.", accept: [] },
        { level: 4, question: "The author of “1984” and “Animal Farm.”", answer: "George Orwell", hint: "His real name was Eric Blair.", accept: ["orwell"] },
        { level: 4, question: "The captain who hunts Moby Dick.", answer: "Captain Ahab", hint: "His name starts with A.", accept: ["ahab"] },
        { level: 5, question: "She wrote “Frankenstein,” which was published when she was 20.", answer: "Mary Shelley", hint: "Her husband was the poet Percy.", accept: ["shelley"] },
        { level: 5, question: "The Spanish author of “Don Quixote.”", answer: "Miguel de Cervantes", hint: "His last name starts with C.", accept: ["cervantes"] }
      ]
    },
    {
      name: "The Human Body", group: "General",
      questions: [
        { level: 1, question: "This organ pumps blood around your body.", answer: "Heart", hint: "It beats.", accept: [] },
        { level: 1, question: "This organ, inside your skull, does your thinking.", answer: "Brain", hint: "It weighs about 3 pounds.", accept: [] },
        { level: 2, question: "The body’s largest organ.", answer: "Skin", hint: "You can see it.", accept: [] },
        { level: 2, question: "A full set of adult teeth, wisdom teeth included, has this many.", answer: "32", hint: "More than 30.", accept: ["thirty two"] },
        { level: 3, question: "Your body makes this vitamin when sunlight hits your skin.", answer: "Vitamin D", hint: "One letter.", accept: ["d"] },
        { level: 3, question: "The colored part of the eye.", answer: "Iris", hint: "It’s also a flower.", accept: [] },
        { level: 4, question: "The longest bone in the body.", answer: "Femur", hint: "It’s in your thigh.", accept: ["thigh bone","thighbone"] },
        { level: 4, question: "The number of bones in a typical adult body.", answer: "206", hint: "Just over 200.", accept: [] },
        { level: 5, question: "The smallest bone in the body, found in the ear.", answer: "Stapes", hint: "It’s also called the stirrup.", accept: ["stirrup"] },
        { level: 5, question: "Hiccups happen when this muscle under your lungs spasms.", answer: "Diaphragm", hint: "You use it to breathe.", accept: [] }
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
        { level: 5, question: "The angel who earns his wings in “It’s a Wonderful Life.”", answer: "Clarence", hint: "His last name is Odbody.", accept: ["clarence odbody"] }
      ]
    },
    {
      name: "Christmas Around the World", group: "Christmas",
      questions: [
        { level: 1, question: "“Feliz Navidad” means Merry Christmas in this language.", answer: "Spanish", hint: "It’s spoken in Mexico.", accept: [] },
        { level: 1, question: "Santa’s workshop is said to be at this chilly place.", answer: "North Pole", hint: "The top of the world.", accept: ["the north pole"] },
        { level: 2, question: "“Joyeux Noël” is how you say Merry Christmas in this language.", answer: "French", hint: "It’s spoken in Paris.", accept: ["france"] },
        { level: 2, question: "In Australia, Christmas falls during this season.", answer: "Summer", hint: "Bring sunscreen.", accept: [] },
        { level: 3, question: "Families in this country made KFC a popular Christmas meal.", answer: "Japan", hint: "It’s in East Asia.", accept: [] },
        { level: 3, question: "The decorated Christmas tree tradition is usually traced to this country.", answer: "Germany", hint: "O Tannenbaum!", accept: [] },
        { level: 4, question: "Mexico’s nine nights of parties and processions before Christmas.", answer: "Las Posadas", hint: "The name means “the inns.”", accept: ["posadas"] },
        { level: 4, question: "Every year, this country gives London the big tree in Trafalgar Square.", answer: "Norway", hint: "It’s a thank-you for help in World War II.", accept: [] },
        { level: 5, question: "In Iceland, 13 mischievous troll brothers with this name visit before Christmas.", answer: "Yule Lads", hint: "The first word is an old word for Christmas.", accept: ["the yule lads","yule boys"] },
        { level: 5, question: "In Italy, this kind old witch brings children gifts on the eve of Epiphany.", answer: "La Befana", hint: "Her name starts with B.", accept: ["befana"] }
      ]
    },
    {
      name: "Christmas Traditions", group: "Christmas",
      questions: [
        { level: 1, question: "If you’re standing under this plant, you’re supposed to kiss.", answer: "Mistletoe", hint: "It starts with M.", accept: [] },
        { level: 1, question: "Santa leaves this for kids on the naughty list.", answer: "Coal", hint: "It’s black and it burns.", accept: ["lump of coal","a lump of coal"] },
        { level: 2, question: "In “The Twelve Days of Christmas,” the gift on the first day.", answer: "A partridge in a pear tree", hint: "A bird in a fruit tree.", accept: ["partridge","partridge in a pear tree"] },
        { level: 2, question: "You open one little door on this each day in December.", answer: "Advent calendar", hint: "There’s often chocolate inside.", accept: ["advent"] },
        { level: 3, question: "The wise men brought gold, frankincense and this.", answer: "Myrrh", hint: "It’s a fragrant resin.", accept: [] },
        { level: 3, question: "“Xmas” isn’t new slang. The X is the first letter of “Christ” in this language.", answer: "Greek", hint: "The letter is called chi.", accept: [] },
        { level: 4, question: "In the UK and Canada, December 26 has this name.", answer: "Boxing Day", hint: "It isn’t about the sport.", accept: [] },
        { level: 4, question: "The red Christmas plant that comes from Mexico.", answer: "Poinsettia", hint: "It’s named after an American diplomat.", accept: ["poinsettias"] },
        { level: 5, question: "Add up every gift given in “The Twelve Days of Christmas” and you get this number.", answer: "364", hint: "One less than the days in a year.", accept: [] },
        { level: 5, question: "This author published “A Christmas Carol” in 1843.", answer: "Charles Dickens", hint: "He also wrote “Oliver Twist.”", accept: ["dickens"] }
      ]
    },
    {
      name: "Santa & Friends", group: "Christmas",
      questions: [
        { level: 1, question: "The reindeer with the bright red nose.", answer: "Rudolph", hint: "He led the way on a foggy night.", accept: [] },
        { level: 1, question: "Santa flies around the world in this.", answer: "Sleigh", hint: "Reindeer pull it.", accept: ["a sleigh","sled"] },
        { level: 2, question: "The classic snack kids leave out for Santa.", answer: "Milk and cookies", hint: "A drink and a baked treat.", accept: ["cookies and milk","cookies","milk"] },
        { level: 2, question: "Count Rudolph, and Santa has this many reindeer.", answer: "9", hint: "Eight, plus one.", accept: ["nine"] },
        { level: 3, question: "This reindeer shares his name with the winged archer of Valentine’s Day.", answer: "Cupid", hint: "He shoots arrows of love.", accept: [] },
        { level: 3, question: "This reindeer shares a name with an icy space object with a glowing tail.", answer: "Comet", hint: "Halley’s is the famous one.", accept: [] },
        { level: 4, question: "In North America, wild reindeer are called this.", answer: "Caribou", hint: "It starts with C.", accept: [] },
        { level: 4, question: "Santa is based on this real 4th-century bishop.", answer: "Saint Nicholas", hint: "December 6 is his feast day.", accept: ["st nicholas","st nick","saint nick","nicholas"] },
        { level: 5, question: "Rudolph was created in 1939 for this department store’s giveaway book.", answer: "Montgomery Ward", hint: "A Chicago-based catalog and store chain.", accept: ["montgomery wards"] },
        { level: 5, question: "“The Night Before Christmas” was first published in 1823 under this title.", answer: "A Visit from St. Nicholas", hint: "It names the famous visitor.", accept: ["a visit from saint nicholas","visit from st nicholas"] }
      ]
    },
    {
      name: "Christmas Treats", group: "Christmas",
      questions: [
        { level: 1, question: "This red-and-white striped treat is shaped like a hook.", answer: "Candy cane", hint: "It tastes like peppermint.", accept: ["candy canes"] },
        { level: 1, question: "Build a house or bake a little man out of this.", answer: "Gingerbread", hint: "It’s a spiced cookie.", accept: [] },
        { level: 2, question: "A creamy holiday drink made with milk, sugar and eggs.", answer: "Eggnog", hint: "The recipe is in the name.", accept: ["egg nog"] },
        { level: 2, question: "These nuts are famously roasted on an open fire.", answer: "Chestnuts", hint: "It’s in the first line of “The Christmas Song.”", accept: ["chestnut"] },
        { level: 3, question: "France’s bûche de Noël is a cake shaped like this.", answer: "A log", hint: "Something you’d burn in a fireplace.", accept: ["log","yule log"] },
        { level: 3, question: "A tall, fluffy Italian Christmas bread with candied fruit.", answer: "Panettone", hint: "It starts with P.", accept: ["pannetone","panetone"] },
        { level: 4, question: "A German Christmas bread with fruit and nuts, dusted in powdered sugar.", answer: "Stollen", hint: "Dresden is famous for it.", accept: [] },
        { level: 4, question: "The Italian American Christmas Eve feast includes this many fishes.", answer: "7", hint: "A lucky number.", accept: ["seven"] },
        { level: 5, question: "This spirit is traditionally poured over a British Christmas pudding and set on fire.", answer: "Brandy", hint: "It’s distilled from wine.", accept: [] },
        { level: 5, question: "This British pie’s name suggests meat, but it’s usually filled with fruit and spices.", answer: "Mince pie", hint: "It’s left out for Santa in the UK.", accept: ["mincemeat pie","mincemeat","mince pies"] }
      ]
    },
    {
      name: "The First Christmas", group: "Christmas",
      questions: [
        { level: 1, question: "Jesus was born in this town.", answer: "Bethlehem", hint: "“O little town of…”", accept: [] },
        { level: 1, question: "The mother of Jesus.", answer: "Mary", hint: "She was married to Joseph.", accept: [] },
        { level: 2, question: "With no room at the inn, baby Jesus was laid in this.", answer: "A manger", hint: "It’s a feeding trough for animals.", accept: ["manger"] },
        { level: 2, question: "The wise men followed this in the sky.", answer: "A star", hint: "It’s on top of many Christmas trees.", accept: ["star","the star of bethlehem"] },
        { level: 3, question: "Angels announced the birth to these workers in the fields at night.", answer: "Shepherds", hint: "They looked after sheep.", accept: ["shepherd"] },
        { level: 3, question: "The angel who told Mary she would have a son.", answer: "Gabriel", hint: "He shares a name with many boys today.", accept: [] },
        { level: 4, question: "The jealous king who wanted to find the newborn child.", answer: "King Herod", hint: "He ruled Judea.", accept: ["herod","herod the great"] },
        { level: 4, question: "Joseph worked at this trade.", answer: "Carpenter", hint: "He built things from wood.", accept: ["carpentry","woodworker"] },
        { level: 5, question: "Mary and Joseph fled with the baby to this country.", answer: "Egypt", hint: "Think of pyramids.", accept: [] },
        { level: 5, question: "The Roman emperor who ordered the census that sent Joseph to Bethlehem.", answer: "Caesar Augustus", hint: "A summer month is named after him.", accept: ["augustus"] }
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
        { level: 5, question: "👀👩💋🎅", answer: "I Saw Mommy Kissing Santa Claus", hint: "A child sees a surprise under the mistletoe.", accept: ["mommy kissing santa","i saw mommy kissing santa"] }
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
        { level: 5, question: "“Good King Wenceslas looked out on the feast of ___”", answer: "Stephen", hint: "A saint whose day is December 26.", accept: ["saint stephen","st stephen","steven"] }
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
        { level: 5, question: "An Ilocano dish of mixed vegetables whose name comes from a word for “shriveled.”", answer: "Pinakbet", hint: "It’s also shortened to “pakbet.”", accept: ["pakbet"] }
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
        { level: 5, question: "The Filipina crowned Miss Universe 2018, famous for her “lava walk.”", answer: "Catriona Gray", hint: "Her last name is a color.", accept: ["catriona","gray"] }
      ]
    },
    {
      name: "Paskong Pinoy", group: "Filipino",
      questions: [
        { level: 1, question: "“Maligayang Pasko!” means this in English.", answer: "Merry Christmas", hint: "You hear it every December.", accept: ["happy christmas"] },
        { level: 1, question: "The star-shaped Christmas lantern seen all over the Philippines.", answer: "Parol", hint: "It starts with P.", accept: ["parols"] },
        { level: 2, question: "The Filipino Christmas season famously begins in this month, the first of the “ber” months.", answer: "September", hint: "It comes right after August.", accept: [] },
        { level: 2, question: "The big family feast eaten at midnight on Christmas Eve.", answer: "Noche Buena", hint: "It’s Spanish for “good night.”", accept: ["nochebuena"] },
        { level: 3, question: "The nine dawn masses before Christmas.", answer: "Simbang Gabi", hint: "“Gabi” means night.", accept: ["misa de gallo","simbang gabi mass"] },
        { level: 3, question: "The singer of “Christmas in Our Hearts,” who takes over the internet every September.", answer: "Jose Mari Chan", hint: "His last name is Chan.", accept: ["chan","jose marie chan"] },
        { level: 4, question: "A purple rice treat steamed in bamboo tubes and sold outside church.", answer: "Puto bumbong", hint: "“Bumbong” is the bamboo tube.", accept: ["puto bungbong"] },
        { level: 4, question: "A rice cake baked in banana leaves, often topped with salted egg and cheese.", answer: "Bibingka", hint: "It starts with B.", accept: [] },
        { level: 5, question: "The crisp bills or coins that godparents give children at Christmas.", answer: "Aguinaldo", hint: "It’s also the name of the first Philippine president.", accept: ["pamasko"] },
        { level: 5, question: "The secret gift exchange, like Secret Santa, played at Filipino Christmas parties.", answer: "Monito-Monita", hint: "It’s also called Kris Kringle.", accept: ["monito monita","kris kringle","manito manita","manito"] }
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
        { level: 5, question: "The famous phrase that means “whatever happens, happens” or “come what may.”", answer: "Bahala na", hint: "Three syllables, then “na.”", accept: ["bahala na si batman"] }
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
     around the second chorus. artistLevel sets the difficulty in "Who Sings It?". */
  spotify: {
    /* background theme for the lobby and board */
    theme: "https://open.spotify.com/track/4qkYiZablQoG7f0Qu4Nd1c",
    categories: [
      {
        name: "Christmas Hits", question: "Listen to the clip. Name this Christmas song.", artistCategory: "Who Sings It?",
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
      },
      {
        name: "Pinoy Christmas Songs", question: "Listen to the clip. Name this Filipino Christmas song.",
        songs: [
          { level: 1, title: "Star ng Pasko", artist: "ABS-CBN Music All Star", spotify: "https://open.spotify.com/track/0VM3fjo52ixDZVrlv4VYBm", accept: [] },
          { level: 2, title: "Ang Pasko Ay Sumapit", artist: "Bayanihan Philippine Dance Company", spotify: "https://open.spotify.com/track/5F1Fi1NevW0Y7YBTPFeZCZ", accept: ["pasko ay sumapit"] },
          { level: 2, title: "Sa Maybahay ang Aming Bati", artist: "Bayanihan Philippine Dance Company", spotify: "https://open.spotify.com/track/3XcNqztBWFDuMvUQlP3qiu", accept: ["sa may bahay ang aming bati","sa may bahay","sa maybahay"] },
          { level: 3, title: "Kumukutikutitap", artist: "Joey Albert", spotify: "https://open.spotify.com/track/5MW7ZUhEBysv0ZlBDnKiiL", accept: ["kumukuti kutitap"] },
          { level: 4, title: "Pasko Na Sinta Ko", artist: "Gary Valenciano", spotify: "https://open.spotify.com/track/6LivYvzWanzTQm8Tm3aTsa", accept: ["pasko na, sinta ko"] },
          { level: 5, title: "Miss Kita Kung Christmas", artist: "Sharon Cuneta", spotify: "https://open.spotify.com/track/5rtl8XzTliUIoLGDCLZnPX", accept: [] }
        ]
      }
    ]
  }
};
