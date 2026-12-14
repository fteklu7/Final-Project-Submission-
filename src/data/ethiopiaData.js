// All of the content for the site lives in this file.
// Pages import the arrays they need and pass them to components as props,
// so the components themselves don't have any hard-coded content.
// Images are in public/images/ (credits are in the PDF documentation).
//
// NOTE: anything marked TODO verify should be double checked before submitting.

// ---------- Navbar + Footer ----------
export const navLinks = [
  { path: "/", label: "Home" },
  { path: "/about", label: "History" },
  { path: "/orthodox", label: "Orthodox Heritage" },
  { path: "/stories", label: "Cultural Stories" },
  { path: "/contact", label: "Contact" },
];

export const footerLinks = [
  {
    label: "UNESCO – Ethiopia World Heritage",
    url: "https://whc.unesco.org/en/statesparties/et",
  },
  {
    label: "Smithsonian National Museum of African Art",
    url: "https://africa.si.edu",
  },
];

// ---------- Home page ----------
// TODO verify: UNESCO listing years
export const heritageSites = [
  {
    image: "/images/aksum-stelae.jpg",
    title: "Aksum",
    description:
      "Capital of the Aksumite Kingdom, a trading power in the first centuries AD. The tall carved stone stelae marked royal tombs. UNESCO World Heritage Site since 1980.",
  },
  {
    image: "/images/lalibela-st-george.jpg",
    title: "Rock-Hewn Churches of Lalibela",
    description:
      "Eleven churches carved down into solid rock during the reign of King Lalibela (12th–13th century). Bete Giyorgis, shaped like a cross, is the best known. UNESCO site since 1978.",
  },
  {
    image: "/images/fasil-ghebbi.jpg",
    title: "Fasil Ghebbi, Gondar",
    description:
      "A royal fortress-city started by Emperor Fasilides in the 1630s, when Gondar became the capital. UNESCO site since 1979.",
  },
  {
    image: "/images/harar-jugol.jpg",
    title: "Harar Jugol",
    description:
      "The walled old city of Harar in eastern Ethiopia, known for its many mosques and shrines and seen as an important center of Islam. UNESCO site since 2006.",
  },
];

// short highlight cards on the Home page. "term" gets a Tooltip with its meaning.
// TODO verify: Amharic spellings
export const highlights = [
  {
    term: "ቡና (buna)",
    meaning: "Amharic for coffee",
    title: "Coffee",
    text: "Coffee arabica grows wild in the forests of southwest Ethiopia, and the coffee ceremony is still a big part of daily life.",
  },
  {
    term: "እንጀራ (injera)",
    meaning: "Sour, spongy flatbread made from teff",
    title: "Food",
    text: "Meals are shared from one large plate. Injera is both the plate and the spoon.",
  },
  {
    term: "እስክስታ (eskista)",
    meaning: "Traditional dance focused on the shoulders",
    title: "Music & Dance",
    text: "Eskista dancers move their shoulders, neck and chest to fast rhythms from drums and string instruments.",
  },
  {
    term: "ግዕዝ (Ge'ez)",
    meaning: "Ancient language whose script is used for Amharic today",
    title: "Writing",
    text: "Ethiopia has its own writing system, called fidel, which goes back to the Ge'ez script of Aksum.",
  },
];

// ---------- About / History page ----------
// TODO verify: dates
export const timeline = [
  {
    year: "c. 8th century BC",
    event: "The kingdom of D'mt rises in what is now northern Ethiopia and Eritrea.",
  },
  {
    year: "c. 1st – 7th century AD",
    event:
      "The Aksumite Kingdom trades across the Red Sea, mints its own coins and builds the great stelae.",
  },
  {
    year: "4th century AD",
    event: "King Ezana of Aksum adopts Christianity.",
  },
  {
    year: "12th – 13th century",
    event: "The Zagwe dynasty rules. King Lalibela has the rock-hewn churches carved.",
  },
  {
    year: "1270",
    event: "Yekuno Amlak takes power and starts the Solomonic dynasty.",
  },
  {
    year: "1636",
    event: "Emperor Fasilides makes Gondar the capital.",
  },
  {
    year: "1896",
    event: "Emperor Menelik II's army defeats Italy at the Battle of Adwa.",
  },
  {
    year: "1936 – 1941",
    event: "Italy occupies Ethiopia until British and Ethiopian forces drive them out.",
  },
  {
    year: "1963",
    event: "The Organization of African Unity is founded in Addis Ababa.",
  },
];

// used by the Accordion on the About page
// TODO verify: calendar details and language count
export const faqItems = [
  {
    title: "Why does Ethiopia have 13 months?",
    content:
      "The Ethiopian calendar has 12 months of 30 days, plus a short 13th month called Pagume with 5 days (6 in a leap year). It runs about 7–8 years behind the Gregorian calendar, and the new year, Enkutatash, falls in September.",
  },
  {
    title: "What is Ge'ez?",
    content:
      "Ge'ez is an ancient Semitic language from the Aksum period. It is no longer spoken day to day, but it is still used in Orthodox church services, and its script is used to write Amharic and Tigrinya.",
  },
  {
    title: "Is coffee really from Ethiopia?",
    content:
      "Yes. Coffea arabica is native to the highland forests of southwest Ethiopia. The famous story of Kaldi the goat herder finding coffee is a legend, not a recorded event, but the plant itself comes from here.",
  },
  {
    title: "Was Ethiopia ever colonized?",
    content:
      "Ethiopia was never made a colony. It defeated Italy at Adwa in 1896. Italy did occupy the country from 1936 to 1941, but that occupation ended during World War II.",
  },
  {
    title: "How many languages are spoken?",
    content:
      "More than 80 languages are spoken in Ethiopia. Amharic is the working language of the federal government, and Afaan Oromo has the most native speakers.",
  },
];

// ---------- Orthodox Heritage page ----------
// TODO verify: all dates in this section
export const orthodoxTimeline = [
  {
    title: "4th century – King Ezana and Frumentius",
    content:
      "Frumentius, a Syrian Christian who grew up at the Aksumite court, was made the first bishop of Ethiopia by Athanasius of Alexandria. Ethiopians call him Abba Salama. King Ezana became Christian, and his later coins show a cross instead of the old moon symbols.",
  },
  {
    title: "Late 5th century – The Nine Saints",
    content:
      "A group of monks known as the Nine Saints came to Aksum. They started monasteries and helped translate scripture into Ge'ez.",
  },
  {
    title: "12th–13th century – Lalibela",
    content:
      "King Lalibela of the Zagwe dynasty had churches carved straight down into rock. Tradition says the town was meant to be a 'New Jerusalem' for people who could not make the trip to the Holy Land.",
  },
  {
    title: "17th century – The Gondar period",
    content:
      "Emperors in Gondar built many churches. Debre Berhan Selassie is known for its ceiling painted with rows of winged angel faces.",
  },
  {
    title: "1959 – Its own patriarch",
    content:
      "For about 1,600 years the church's head bishop was an Egyptian monk sent by the Coptic Church of Alexandria. In 1959 the church became self-governing, and Abuna Basilios became the first Ethiopian patriarch.",
  },
  {
    title: "Today",
    content:
      "The Ethiopian Orthodox Tewahedo Church is one of the oldest churches in the world and has tens of millions of members. Every church holds a tabot, a tablet that stands for the Ark of the Covenant.",
  },
];

// terms with tooltips on the Orthodox page
export const orthodoxTerms = [
  { term: "Tewahedo", meaning: "Ge'ez for 'made one', about the nature of Christ" },
  { term: "Tabot", meaning: "Consecrated tablet kept in every church" },
  { term: "Abuna", meaning: "'Our father', title for a bishop" },
  { term: "Ge'ez", meaning: "Ancient language still used in church services" },
];

export const orthodoxChurches = [
  {
    image: "/images/mary-of-zion.jpg",
    title: "Church of Our Lady Mary of Zion, Aksum",
    description:
      "Church tradition holds that the Ark of the Covenant is kept in a chapel here, guarded by a single monk. No one else is allowed to see it, so the claim can't be checked.",
  },
  {
    image: "/images/lalibela-st-george.jpg",
    title: "Bete Giyorgis, Lalibela",
    description:
      "The Church of Saint George, cut in the shape of a cross from a single block of rock. Pilgrims still come here for Genna and Timkat.",
  },
  {
    image: "/images/debre-berhan-selassie.jpg",
    title: "Debre Berhan Selassie, Gondar",
    description:
      "Built in the Gondar period. Its walls and ceiling are covered in paintings of saints and Bible stories.",
  },
  {
    image: "/images/abuna-yemata-guh.jpg",
    title: "Abuna Yemata Guh, Tigray",
    description:
      "A church carved into a cliff face. Visitors have to climb the rock to reach it, and priests still hold services there.",
  },
];

// holy days shown as cards that open a Modal
// TODO verify: dates and UNESCO years
export const holyDays = [
  {
    id: 1,
    title: "Timkat (Epiphany)",
    category: "January 19",
    image: "/images/timkat.jpg",
    summary: "Celebrates the baptism of Jesus in the Jordan River.",
    body: [
      "Timkat falls on January 19 (January 20 in leap years). The night before, priests carry the tabots out of the churches, wrapped in cloth, to a pool or river.",
      "People stay up through the night. In the morning the water is blessed and sprinkled on the crowd, and many people renew their baptismal vows.",
      "Gondar and Lalibela have some of the biggest celebrations. UNESCO added Timkat to its list of Intangible Cultural Heritage in 2019.",
    ],
  },
  {
    id: 2,
    title: "Meskel (Finding of the True Cross)",
    category: "September 27",
    image: "/images/meskel.jpg",
    summary: "Remembers Queen Helena finding the cross Jesus was crucified on.",
    body: [
      "Meskel is held on September 27 (September 28 in leap years). It remembers the story of Queen Eleni (Helena), who, following the smoke from a fire, found the True Cross.",
      "People build a large bonfire called a demera, topped with a cross and yellow Meskel daisies. It is lit on the eve of the holiday.",
      "UNESCO added Meskel to its list of Intangible Cultural Heritage in 2013.",
    ],
  },
  {
    id: 3,
    title: "Genna (Christmas)",
    category: "January 7",
    image: "/images/lalibela-st-george.jpg",
    summary: "Ethiopian Christmas, after the Advent fast called Tsome Nebiyat.",
    body: [
      "Ethiopian Orthodox Christians celebrate Christmas on January 7, using the Ethiopian calendar.",
      "Many people fast before it, go to a church service that lasts through the night, and then share a big meal, often doro wat (spicy chicken stew).",
      "Lalibela draws thousands of pilgrims for Genna.",
    ],
  },
  {
    id: 4,
    title: "Fasika (Easter)",
    category: "Spring",
    image: "/images/debre-berhan-selassie.jpg",
    summary: "The biggest holiday of the year, after a 55-day fast.",
    body: [
      "Fasika comes after the longest fast of the year, called Abiy Tsom, which lasts 55 days. During fasts people eat no meat, dairy or eggs.",
      "The night before Easter there is a long service, and the fast is broken after midnight.",
      "Because the church uses its own way of setting the date, Fasika often falls on a different Sunday than Western Easter.",
    ],
  },
];

// ---------- Cultural Stories page ----------
export const storyCategories = ["All", "Coffee", "Food", "Music", "Textiles"];

// TODO verify: details in the stories
export const stories = [
  {
    id: 1,
    title: "The Coffee Ceremony",
    category: "Coffee",
    image: "/images/coffee-ceremony.jpg",
    summary: "Roasting, grinding and brewing coffee by hand, with three rounds.",
    body: [
      "The ceremony usually starts with green coffee beans washed and roasted in a flat pan over a small charcoal stove. The host walks the pan around so guests can smell the smoke.",
      "The beans are ground by hand and brewed in a clay pot called a jebena. Frankincense is burned while the coffee brews, and popcorn or bread is often served.",
      "Coffee is poured in three rounds: abol, tona and baraka. Staying for all three is a sign of respect, and the whole thing can take an hour or more.",
    ],
  },
  {
    id: 2,
    title: "Injera and Wot",
    category: "Food",
    image: "/images/injera.jpg",
    summary: "Teff flatbread shared from one plate with spicy stews.",
    body: [
      "Injera is made from teff, a tiny grain grown in the Ethiopian highlands. The batter ferments for a few days, which gives the bread its sour taste.",
      "Stews called wot are spooned on top. Many are spiced with berbere, a red blend with chili, garlic, ginger and other spices.",
      "Everyone eats from the same plate with their right hand. Feeding someone else a bite, called gursha, is a way to show respect and friendship.",
    ],
  },
  {
    id: 3,
    title: "Fasting Food",
    category: "Food",
    image: "/images/injera.jpg",
    summary: "Why so many Ethiopian dishes are vegan.",
    body: [
      "Orthodox Christians fast on most Wednesdays and Fridays and during longer seasons like the fast before Easter. On fasting days they eat no meat, dairy or eggs.",
      "That's why there are so many vegetable and legume dishes, like shiro (ground chickpea stew) and misir wot (red lentils).",
      "A plate of several fasting dishes on injera is called beyaynetu.",
    ],
  },
  {
    id: 4,
    title: "Eskista",
    category: "Music",
    image: "/images/eskista.jpg",
    summary: "A dance where the shoulders do most of the work.",
    body: [
      "Eskista is a traditional dance from the Amhara region, though different versions are danced across Ethiopia.",
      "Dancers bounce and roll their shoulders, neck and chest very fast while the rest of the body stays mostly still.",
      "It's usually danced to the kebero drum and string instruments, and you see it at weddings, holidays and cultural shows.",
    ],
  },
  {
    id: 5,
    title: "Krar and Masenqo",
    category: "Music",
    image: "/images/krar.jpg",
    summary: "Two string instruments heard all over Ethiopia.",
    body: [
      "The krar is a five- or six-string lyre that is plucked or strummed. Modern players sometimes plug it into an amp.",
      "The masenqo has a single string and is played with a bow. Traveling singers called azmari play it and make up funny or teasing verses on the spot.",
      "Both instruments use Ethiopian scales called qenet, which give the music its sound.",
    ],
  },
  {
    id: 6,
    title: "Habesha Kemis and Netela",
    category: "Textiles",
    image: "/images/habesha-kemis.jpg",
    summary: "Handwoven white cotton dresses with colorful borders.",
    body: [
      "The habesha kemis is a long dress woven from cotton cloth called shemma. Its colorful woven border is called tibeb.",
      "A netela is a thin cotton shawl worn over the shoulders or head, especially to church.",
      "Weavers still make this cloth by hand on wooden looms. People wear it for holidays, weddings and church services.",
    ],
  },
];

// ---------- Contact page ----------
export const interestOptions = [
  "Planning a visit",
  "History and heritage",
  "Coffee and food",
  "Music and dance",
  "Other",
];
