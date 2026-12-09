/*
 * ============================================================
 *  GLOSOR – här lägger du till nya veckor
 * ============================================================
 *
 *  KIDS:   vilka som övar. Färg och emoji går att ändra fritt.
 *
 *  WEEKS:  en vecka per block. Lägg till en ny vecka ÖVERST i listan.
 *  Enklast: öppna add.html på sajten, klistra in glosorna och kopiera koden.
 *
 *  - id:     unikt namn, t.ex. "astrid-2026-v51"
 *  - kid:    vems glosor (id från KIDS, t.ex. "olivia" eller "astrid")
 *  - lang:   språket: "en" = engelska, "es" = spanska
 *  - title:  rubriken som visas
 *  - due:    datum för förhöret (ÅÅÅÅ-MM-DD)
 *  - note:   valfri text från läraren
 *  - words:  sv = svenska, en/es = ordet på det andra språket,
 *            sentences = exempelmeningar. Sätt [hakparenteser] runt
 *            ordet i meningen, så används det i lucktext-övningen.
 *            Meningar är valfria – utan dem hoppar sajten över
 *            mening-övningarna för det ordet.
 */
const KIDS = [
  { id: "olivia", name: "Olivia", emoji: "🦊", color: "#5b5bd6" },
  { id: "astrid", name: "Astrid", emoji: "🐼", color: "#d6336c" },
];

const WEEKS = [
  {
    id: "astrid-2026-v51",
    kid: "astrid",
    lang: "es",
    title: "Vecka 51 – El tiempo (vädret)",
    due: "2026-12-14",
    note: "Spanska: väder.",
    words: [
      { sv: "vilket väder är det?", es: "¿qué tiempo hace?", sentences: [
        "Abuela, [¿qué tiempo hace?]",
        "Hola Pedro, [¿qué tiempo hace?]",
      ]},
      { sv: "det är bra/fint väder", es: "hace buen tiempo", sentences: [
        "Hoy [hace buen tiempo].",
        "En verano [hace buen tiempo] en España.",
      ]},
      { sv: "det är dåligt väder", es: "hace mal tiempo", sentences: [
        "En noviembre [hace mal tiempo] en Suecia.",
        "No vamos a la playa porque [hace mal tiempo].",
      ]},
      { sv: "det är soligt", es: "hace sol", sentences: [
        "[Hace sol] y vamos a la playa.",
        "Hoy [hace sol] en Madrid.",
      ]},
      { sv: "det är varmt", es: "hace calor", sentences: [
        "En verano [hace calor].",
        "[Hace calor], ¡quiero un helado!",
      ]},
      { sv: "det är kallt", es: "hace frío", sentences: [
        "En invierno [hace frío] en Suecia.",
        "[Hace frío], necesito una chaqueta.",
      ]},
      { sv: "det är blåsigt", es: "hace viento", sentences: [
        "[Hace viento] en la playa.",
        "Hoy [hace viento] y llueve.",
      ]},
      { sv: "det snöar", es: "nieva", sentences: [
        "En diciembre [nieva] en Suecia.",
        "¡Mira, [nieva]!",
      ]},
      { sv: "det regnar", es: "llueve", sentences: [
        "Hoy [llueve] mucho.",
        "Cuando [llueve], uso un paraguas.",
      ]},
      { sv: "det är molnigt", es: "está nublado", sentences: [
        "Hoy [está nublado].",
        "No hace sol, [está nublado].",
      ]},
    ],
  },
  {
    id: "2026-v50",
    kid: "olivia",
    lang: "en",
    title: "Vecka 50 – Numbers 0–20",
    due: "2026-12-07",
    note: "Siffror 0–20 på engelska.",
    words: [
      { sv: "noll", en: "zero", sentences: [
        "It is [zero] degrees outside today.",
        "Our team scored [zero] goals.",
      ]},
      { sv: "ett", en: "one", sentences: [
        "I have [one] little brother.",
        "There is only [one] cookie left!",
      ]},
      { sv: "två", en: "two", sentences: [
        "A bike has [two] wheels.",
        "Birds have [two] legs.",
      ]},
      { sv: "tre", en: "three", sentences: [
        "I have [three] pets at home.",
        "The cat is [three] years old.",
      ]},
      { sv: "fyra", en: "four", sentences: [
        "A dog has [four] legs.",
        "We are [four] people in my family.",
      ]},
      { sv: "fem", en: "five", sentences: [
        "I have [five] fingers on each hand.",
        "School starts in [five] minutes.",
      ]},
      { sv: "sex", en: "six", sentences: [
        "An insect has [six] legs.",
        "I wake up at [six] o'clock.",
      ]},
      { sv: "sju", en: "seven", sentences: [
        "There are [seven] days in a week.",
        "My little sister is [seven] years old.",
      ]},
      { sv: "åtta", en: "eight", sentences: [
        "A spider has [eight] legs.",
        "We eat dinner at [eight] o'clock.",
      ]},
      { sv: "nio", en: "nine", sentences: [
        "I go to bed at [nine] o'clock.",
        "There are [nine] cats on the roof.",
      ]},
      { sv: "tio", en: "ten", sentences: [
        "I have [ten] toes.",
        "Count to [ten] and open your eyes!",
      ]},
      { sv: "elva", en: "eleven", sentences: [
        "A football team has [eleven] players.",
        "My cousin is [eleven] years old.",
      ]},
      { sv: "tolv", en: "twelve", sentences: [
        "There are [twelve] months in a year.",
        "We eat lunch at [twelve] o'clock.",
      ]},
      { sv: "tretton", en: "thirteen", sentences: [
        "My sister turns [thirteen] next week.",
        "There are [thirteen] apples in the bowl.",
      ]},
      { sv: "fjorton", en: "fourteen", sentences: [
        "I have [fourteen] books on my shelf.",
        "The bus comes in [fourteen] minutes.",
      ]},
      { sv: "femton", en: "fifteen", sentences: [
        "Our break is [fifteen] minutes long.",
        "I can do [fifteen] jumps in a row.",
      ]},
      { sv: "sexton", en: "sixteen", sentences: [
        "My cousin is [sixteen] years old.",
        "There are [sixteen] chairs in the classroom.",
      ]},
      { sv: "sjutton", en: "seventeen", sentences: [
        "My big brother is [seventeen] years old.",
        "I found [seventeen] shells on the beach.",
      ]},
      { sv: "arton", en: "eighteen", sentences: [
        "In Sweden you can vote when you are [eighteen].",
        "There are [eighteen] eggs in the box.",
      ]},
      { sv: "nitton", en: "nineteen", sentences: [
        "I have [nineteen] stickers in my book.",
        "Grandma has [nineteen] grandchildren.",
      ]},
      { sv: "tjugo", en: "twenty", sentences: [
        "There are [twenty] pupils in my class.",
        "I can count to [twenty] in English!",
      ]},
    ],
  },
  {
    id: "2026-v49",
    kid: "olivia",
    lang: "en",
    title: "Vecka 49 – Food & school lunch",
    due: "2026-11-30",
    note: "Förhör mån 30/11 – tänk på att du ska kunna skriva in orden i meningar.",
    words: [
      { sv: "förmodligen", en: "probably", sentences: [
        "It will [probably] rain tomorrow.",
        "We will [probably] have pizza for dinner.",
      ]},
      { sv: "måltid", en: "meal", sentences: [
        "Breakfast is my favourite [meal].",
        "We eat a warm [meal] at school every day.",
      ]},
      { sv: "nyttig", en: "healthy", sentences: [
        "Fruit is [healthy] food.",
        "It is [healthy] to drink a lot of water.",
      ]},
      { sv: "ris", en: "rice", sentences: [
        "We eat [rice] with chicken.",
        "[Rice] is popular in many countries.",
      ]},
      { sv: "tunnbröd", en: "flatbread", sentences: [
        "I like [flatbread] with butter and cheese.",
        "Dad makes a hot dog roll with [flatbread].",
      ]},
      { sv: "vete", en: "wheat", sentences: [
        "Bread is made from [wheat].",
        "The farmer grows [wheat] on the big field.",
      ]},
      { sv: "majs", en: "corn", sentences: [
        "We eat [corn] with butter.",
        "[Corn] is yellow and sweet.",
      ]},
      { sv: "onyttig", en: "unhealthy", sentences: [
        "Too much candy is [unhealthy].",
        "Chips are [unhealthy] but very tasty.",
      ]},
      { sv: "ändra", en: "change", sentences: [
        "The school wants to [change] the lunch menu.",
        "Can we [change] places, please?",
      ]},
      { sv: "för dyrt", en: "too expensive", sentences: [
        "This jacket is [too expensive] for me.",
        "We can't buy the game, it is [too expensive].",
      ]},
      { sv: "mattor", en: "mats", sentences: [
        "Wipe your shoes on the [mats].",
        "We put [mats] on the floor in the gym.",
      ]},
      { sv: "golv", en: "floor", sentences: [
        "Don't drop food on the [floor].",
        "The [floor] in the hall is wet.",
      ]},
      { sv: "skolmatsal", en: "school cafeteria", sentences: [
        "We eat lunch in the [school cafeteria].",
        "The [school cafeteria] is very noisy today.",
      ]},
      { sv: "grönsaker", en: "vegetables", sentences: [
        "Eat your [vegetables], please!",
        "Carrots and peas are [vegetables].",
      ]},
      { sv: "köpa", en: "buy", sentences: [
        "I want to [buy] new shoes.",
        "Mum goes to the shop to [buy] milk.",
      ]},
    ],
  },
  {
    id: "2026-v48",
    kid: "olivia",
    lang: "en",
    title: "Vecka 48 – Let's bake!",
    due: "2026-11-23",
    note: "Veckans glosor – tänk på att ni ska kunna skriva meningar med orden.",
    words: [
      { sv: "läcker", en: "delicious", sentences: [
        "This chocolate cake is [delicious].",
        "Mum makes [delicious] pancakes on Sundays.",
      ]},
      { sv: "bjud", en: "treat", sentences: [
        "Cookies are my favourite [treat].",
        "We bake a sweet [treat] for the party.",
      ]},
      { sv: "socker", en: "sugar", sentences: [
        "Add two cups of [sugar] to the bowl.",
        "Too much [sugar] is bad for your teeth.",
      ]},
      { sv: "mjöl", en: "flour", sentences: [
        "Mix the [flour] with the eggs.",
        "There is [flour] all over the kitchen table!",
      ]},
      { sv: "tesked", en: "teaspoon", sentences: [
        "Add one [teaspoon] of salt.",
        "I stir my tea with a [teaspoon].",
      ]},
      { sv: "kanel", en: "cinnamon", sentences: [
        "[Cinnamon] buns are very popular in Sweden.",
        "Sprinkle some [cinnamon] on the apples.",
      ]},
      { sv: "värm", en: "heat", sentences: [
        "[Heat] the milk in a small pan.",
        "Please [heat] the butter until it melts.",
      ]},
      { sv: "ugn", en: "oven", sentences: [
        "Put the cake in the [oven].",
        "The [oven] is very hot, so be careful!",
      ]},
      { sv: "grader", en: "degrees", sentences: [
        "Bake the cookies at 200 [degrees].",
        "It is 25 [degrees] outside today.",
      ]},
      { sv: "vispa", en: "whisk", sentences: [
        "[Whisk] the eggs and the sugar together.",
        "I [whisk] the cream until it is thick.",
      ]},
      { sv: "smet", en: "batter", sentences: [
        "Mix the [batter] until it is smooth.",
        "The pancake [batter] needs more milk.",
      ]},
      { sv: "skala", en: "peel", sentences: [
        "[Peel] the apples before you cut them.",
        "Can you help me [peel] the potatoes?",
      ]},
      { sv: "häll", en: "pour", sentences: [
        "[Pour] the milk into a big bowl.",
        "Please [pour] me a glass of juice.",
      ]},
      { sv: "bakform", en: "baking tin", sentences: [
        "Put some butter in the [baking tin] first.",
        "The cake is stuck in the [baking tin]!",
      ]},
    ],
  },
  {
    id: "2026-v47",
    kid: "olivia",
    lang: "en",
    title: "Vecka 47 – Food & shopping",
    due: "2026-11-16",
    note: "Veckans glosor – tänk på att ni ska kunna skriva meningar med orden.",
    words: [
      { sv: "frukost", en: "breakfast", sentences: [
        "I eat [breakfast] at seven o'clock.",
        "Eggs and toast are a good [breakfast].",
      ]},
      { sv: "middag", en: "dinner", sentences: [
        "We have [dinner] at six.",
        "What's for [dinner] tonight?",
      ]},
      { sv: "limpor", en: "loaves of bread", sentences: [
        "The baker makes ten [loaves of bread] every morning.",
        "We buy two [loaves of bread] at the shop.",
      ]},
      { sv: "ost", en: "cheese", sentences: [
        "I put [cheese] on my sandwich.",
        "Mice love [cheese].",
      ]},
      { sv: "flingor", en: "cereal", sentences: [
        "I eat [cereal] with milk.",
        "This [cereal] has too much sugar.",
      ]},
      { sv: "vitlök", en: "garlic", sentences: [
        "[Garlic] has a very strong smell.",
        "Mum puts [garlic] in the pasta sauce.",
      ]},
      { sv: "godis", en: "sweets", sentences: [
        "We eat [sweets] on Saturdays.",
        "Too many [sweets] are bad for your teeth.",
      ]},
      { sv: "recept", en: "recipes", sentences: [
        "My grandma has lots of old [recipes].",
        "We look for [recipes] on the internet.",
      ]},
      { sv: "färdig", en: "done", sentences: [
        "I am [done] with my homework!",
        "Is the cake [done] yet?",
      ]},
      { sv: "tidningar", en: "magazines", sentences: [
        "I read [magazines] about football.",
        "There are many [magazines] in the shop.",
      ]},
      { sv: "snabbt", en: "fast", sentences: [
        "My brother runs very [fast].",
        "Don't eat so [fast]!",
      ]},
      { sv: "sakta", en: "slowly", sentences: [
        "The old dog walks [slowly].",
        "Please speak [slowly].",
      ]},
      { sv: "smör", en: "butter", sentences: [
        "I put [butter] on my bread.",
        "We need [butter] for the cookies.",
      ]},
      { sv: "livsmedelsaffär", en: "grocery shop", sentences: [
        "We buy food at the [grocery shop].",
        "The [grocery shop] closes at nine.",
      ]},
      { sv: "ägg", en: "egg", sentences: [
        "I eat a boiled [egg] for breakfast.",
        "Crack the [egg] into the bowl.",
      ]},
    ],
  },
  {
    id: "2026-v46",
    kid: "olivia",
    lang: "en",
    title: "Vecka 46 – At the restaurant",
    due: "2026-11-09",
    note: "Kom ihåg att ni även ska kunna skriva in orden i meningar.",
    words: [
      { sv: "kypare", en: "waiter", sentences: [
        "The [waiter] brings us the menu.",
        "Can we ask the [waiter] for some water?",
      ]},
      { sv: "skål", en: "bowl", sentences: [
        "I eat my soup from a [bowl].",
        "Put the apples in the big [bowl].",
      ]},
      { sv: "sugrör", en: "straw", sentences: [
        "I drink my juice with a [straw].",
        "Can I have a [straw], please?",
      ]},
      { sv: "utan", en: "without", sentences: [
        "I want a pizza [without] onions.",
        "I can't live [without] music!",
      ]},
      { sv: "road", en: "amused", sentences: [
        "The children were [amused] by the funny clown.",
        "My teacher did not look [amused].",
      ]},
      { sv: "knä", en: "lap", sentences: [
        "The cat is sleeping in my [lap].",
        "Put the napkin in your [lap].",
      ]},
      { sv: "hämnd", en: "revenge", sentences: [
        "My sister took [revenge] and ate my candy.",
        "The team wants [revenge] after losing the game.",
      ]},
      { sv: "nöjd", en: "pleased", sentences: [
        "The teacher is [pleased] with our work.",
        "I am very [pleased] with my new bike.",
      ]},
      { sv: "gurka", en: "cucumber", sentences: [
        "I put [cucumber] in my salad.",
        "The [cucumber] is long and green.",
      ]},
      { sv: "svamp", en: "mushrooms", sentences: [
        "I don't like [mushrooms] on my pizza.",
        "We picked [mushrooms] in the forest.",
      ]},
      { sv: "kyckling", en: "chicken", sentences: [
        "We eat [chicken] and rice.",
        "The [chicken] lays an egg every day.",
      ]},
      { sv: "mjölk", en: "milk", sentences: [
        "I drink a glass of [milk].",
        "We need [milk] for the pancakes.",
      ]},
      { sv: "räkor", en: "prawns", sentences: [
        "My dad loves [prawns] with mayonnaise.",
        "We eat [prawns] at Midsummer.",
      ]},
      { sv: "restaurang", en: "restaurant", sentences: [
        "We eat at a [restaurant] on my birthday.",
        "The new [restaurant] is very popular.",
      ]},
    ],
  },
  {
    id: "2026-v41",
    kid: "olivia",
    lang: "en",
    title: "Vecka 41 – Clothes & colours",
    due: "2026-10-05",
    note: "Tänk på att ni ska kunna skriva meningar med orden.",
    words: [
      { sv: "elever", en: "pupils", sentences: [
        "There are 25 [pupils] in my class.",
        "The [pupils] play outside at break.",
      ]},
      { sv: "ha på sig", en: "wear", sentences: [
        "I [wear] a jacket when it is cold.",
        "What will you [wear] to the party?",
      ]},
      { sv: "kavaj", en: "blazer", sentences: [
        "Dad wears a [blazer] at work.",
        "My [blazer] is dark blue.",
      ]},
      { sv: "slips", en: "tie", sentences: [
        "Grandpa wears a [tie] on Sundays.",
        "Can you help me with my [tie]?",
      ]},
      { sv: "föräldrar", en: "parents", sentences: [
        "My [parents] work at a hospital.",
        "The [parents] come to the school party.",
      ]},
      { sv: "mode", en: "fashion", sentences: [
        "My sister loves [fashion] and clothes.",
        "Big jackets are in [fashion] now.",
      ]},
      { sv: "olika", en: "different", sentences: [
        "We have [different] favourite colours.",
        "My twin and I look [different].",
      ]},
      { sv: "gemenskap", en: "community", sentences: [
        "Our school is a friendly [community].",
        "The [community] helps to clean the park.",
      ]},
      { sv: "utmattad", en: "exhausted", sentences: [
        "I am [exhausted] after the football game.",
        "The dog is [exhausted] after the long walk.",
      ]},
      { sv: "lila", en: "purple", sentences: [
        "My bike is [purple].",
        "Grapes can be green or [purple].",
      ]},
      { sv: "gul", en: "yellow", sentences: [
        "The sun is [yellow].",
        "I have a [yellow] raincoat.",
      ]},
      { sv: "rosa", en: "pink", sentences: [
        "Flamingos are [pink].",
        "My little sister loves [pink] dresses.",
      ]},
      { sv: "grön", en: "green", sentences: [
        "The grass is [green].",
        "You can cross when the light turns [green].",
      ]},
      { sv: "blå", en: "blue", sentences: [
        "The sky is [blue] today.",
        "My favourite colour is [blue].",
      ]},
      { sv: "svart", en: "black", sentences: [
        "Our cat is [black].",
        "I wear [black] shoes.",
      ]},
    ],
  },
];
