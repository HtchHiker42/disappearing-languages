const WORDS_DATA = [
  {
    "id": "w044",
    "word": "nch'aa",
    "language": "Tlingit (sample)",
    "gloss": "(sample)",
    "region": "Pacific Northwest"
  },
  {
    "id": "w006",
    "word": "duende",
    "language": "Spanish",
    "gloss": "mysterious charm or passion especially in art",
    "region": "Spain/Latin America"
  },
  {
    "id": "w019",
    "word": "ngaji",
    "language": "Swahili",
    "gloss": "I read / study",
    "region": "East Africa"
  },
  {
    "id": "w036",
    "word": "ngarrpi",
    "language": "Warlpiri (sample)",
    "gloss": "(sample rare-word)",
    "region": "Australia"
  },
  {
    "id": "w042",
    "word": "sápmi",
    "language": "Sámi",
    "gloss": "the land of Sámi people",
    "region": "Northern Europe"
  },
  {
    "id": "w033",
    "word": "gökotta",
    "language": "Swedish",
    "gloss": "to wake early to hear the birds sing",
    "region": "Sweden"
  },
  {
    "id": "w038",
    "word": "tūrangawaewae",
    "language": "Māori",
    "gloss": "a place to stand; a place of belonging",
    "region": "Aotearoa/New Zealand"
  },
  {
    "id": "w012",
    "word": "qoya",
    "language": "Quechua",
    "gloss": "sacred woman; priestess",
    "region": "Andes"
  },
  {
    "id": "w014",
    "word": "komorebi",
    "language": "Japanese",
    "gloss": "sunlight through leaves",
    "region": "Japan"
  },
  {
    "id": "w010",
    "word": "tingo",
    "language": "Pascuense (Rapa Nui)",
    "gloss": "borrowing things from a friend's house until none remain",
    "region": "Easter Island"
  },
  {
    "id": "w031",
    "word": "alalá",
    "language": "Mixe (Oto-Manguean)",
    "gloss": "(sample)",
    "region": "Mexico"
  },
  {
    "id": "w039",
    "word": "tsundoku",
    "language": "Japanese",
    "gloss": "acquiring books and letting them pile up unread",
    "region": "Japan"
  },
  {
    "id": "w037",
    "word": "ili-ili",
    "language": "Hawaiian",
    "gloss": "small stone or pebble",
    "region": "Hawai'i"
  },
  {
    "id": "w034",
    "word": "schadenfreude",
    "language": "German",
    "gloss": "pleasure at another's misfortune",
    "region": "Germany"
  },
  {
    "id": "w001",
    "word": "ikigai",
    "language": "Japanese (loanword)",
    "gloss": "reason for being; life purpose",
    "region": "Japan"
  },
  {
    "id": "w021",
    "word": "sisu",
    "language": "Finnish",
    "gloss": "stubborn grit and resilience",
    "region": "Finland"
  },
  {
    "id": "w053",
    "word": "maholo",
    "language": "Hawaiian",
    "gloss": "thanks, gratitude",
    "region": "Hawai'i"
  },
  {
    "id": "w025",
    "word": "palaver",
    "language": "West African Pidgin/Portuguese origin",
    "gloss": "conversation or prolonged discussion",
    "region": "West Africa"
  },
  {
    "id": "w056",
    "word": "khushu",
    "language": "Uzbek (sample)",
    "gloss": "(sample)",
    "region": "Central Asia"
  },
  {
    "id": "w041",
    "word": "farro",
    "language": "Italian",
    "gloss": "an ancient grain; also used poetically",
    "region": "Italy"
  },
  {
    "id": "w018",
    "word": "mamaq",
    "language": "Inuktitut",
    "gloss": "mother",
    "region": "Arctic"
  },
  {
    "id": "w022",
    "word": "cherna",
    "language": "Ainu (sample)",
    "gloss": "(sample rare-word entry)",
    "region": "Northern Japan"
  },
  {
    "id": "w032",
    "word": "kawaakibi",
    "language": "Ojibwe (Anishinaabemowin)",
    "gloss": "storyteller or speaker",
    "region": "North America"
  },
  {
    "id": "w058",
    "word": "rasa",
    "language": "Sanskrit",
    "gloss": "aesthetic flavor or sentiment in art",
    "region": "South Asia"
  },
  {
    "id": "w005",
    "word": "mamihlapinatapai",
    "language": "Yagan",
    "gloss": "a look shared between two people, each wishing the other would initiate",
    "region": "Tierra del Fuego"
  },
  {
    "id": "w035",
    "word": "yūgen",
    "language": "Japanese",
    "gloss": "a profound sense of the universe's mystery",
    "region": "Japan"
  },
  {
    "id": "w013",
    "word": "meraki",
    "language": "Greek",
    "gloss": "to do something with soul, creativity, love",
    "region": "Greece"
  },
  {
    "id": "w017",
    "word": "eldur",
    "language": "Icelandic",
    "gloss": "fire",
    "region": "Iceland"
  },
  {
    "id": "w026",
    "word": "bilong",
    "language": "Tok Pisin",
    "gloss": "belonging to",
    "region": "Papua New Guinea"
  },
  {
    "id": "w059",
    "word": "sámiid",
    "language": "Sámi (sample)",
    "gloss": "(sample)",
    "region": "Sápmi"
  },
  {
    "id": "w008",
    "word": "gezelligheid",
    "language": "Dutch",
    "gloss": "coziness and conviviality",
    "region": "Netherlands"
  },
  {
    "id": "w002",
    "word": "saudade",
    "language": "Portuguese",
    "gloss": "longing for something absent",
    "region": "Portugal/Brazil"
  },
  {
    "id": "w020",
    "word": "paska",
    "language": "Finnish",
    "gloss": "Easter; also can mean something ordinary",
    "region": "Finland"
  },
  {
    "id": "w007",
    "word": "lagom",
    "language": "Swedish",
    "gloss": "just the right amount",
    "region": "Sweden"
  },
  {
    "id": "w047",
    "word": "bayanihan",
    "language": "Tagalog",
    "gloss": "community cooperative spirit",
    "region": "Philippines"
  },
  {
    "id": "w011",
    "word": "saaxa",
    "language": "Yaaku (example)",
    "gloss": "(sample rare-word entry)",
    "region": "Kenya"
  },
  {
    "id": "w046",
    "word": "qajaq",
    "language": "Inuit languages",
    "gloss": "kayak",
    "region": "Arctic"
  },
  {
    "id": "w040",
    "word": "kintsugi",
    "language": "Japanese",
    "gloss": "repairing pottery with gold; embracing flaws",
    "region": "Japan"
  },
  {
    "id": "w029",
    "word": "doxa",
    "language": "Greek",
    "gloss": "glory, opinion",
    "region": "Greece"
  },
  {
    "id": "w016",
    "word": "panglossian",
    "language": "English",
    "gloss": "unrealistically optimistic",
    "region": "Global"
  },
  {
    "id": "w024",
    "word": "tavassoli",
    "language": "Persian",
    "gloss": "spiritual elevation (poetic)",
    "region": "Iran"
  },
  {
    "id": "w049",
    "word": "mochi",
    "language": "Japanese",
    "gloss": "rice cake",
    "region": "Japan"
  },
  {
    "id": "w048",
    "word": "rūḥ",
    "language": "Arabic",
    "gloss": "spirit, soul",
    "region": "Middle East/North Africa"
  },
  {
    "id": "w030",
    "word": "ubax",
    "language": "Somali",
    "gloss": "flower",
    "region": "Horn of Africa"
  },
  {
    "id": "w060",
    "word": "sursum",
    "language": "Latin (heritage)",
    "gloss": "upward; lift up (liturgical)",
    "region": "Historical/Europe"
  },
  {
    "id": "w004",
    "word": "hiraeth",
    "language": "Welsh",
    "gloss": "homesickness for a home you cannot return to",
    "region": "Wales"
  },
  {
    "id": "w028",
    "word": "besa",
    "language": "Albanian",
    "gloss": "a pledge of honor",
    "region": "Albania"
  },
  {
    "id": "w015",
    "word": "anemoia",
    "language": "Neologism/English",
    "gloss": "nostalgia for a time you've never known",
    "region": "Global"
  },
  {
    "id": "w027",
    "word": "tzerev",
    "language": "Yiddish/Hebrew influences",
    "gloss": "(sample)",
    "region": "Eastern Europe"
  },
  {
    "id": "w054",
    "word": "ayllu",
    "language": "Quechua",
    "gloss": "community, kin group",
    "region": "Andes"
  },
  {
    "id": "w045",
    "word": "palabra",
    "language": "Spanish",
    "gloss": "word",
    "region": "Global Spanish"
  },
  {
    "id": "w052",
    "word": "qilaut",
    "language": "Inuktitut",
    "gloss": "frame drum used in ceremonies",
    "region": "Arctic"
  },
  {
    "id": "w009",
    "word": "wabi-sabi",
    "language": "Japanese",
    "gloss": "beauty in imperfection and transience",
    "region": "Japan"
  },
  {
    "id": "w003",
    "word": "ubuntu",
    "language": "Nguni Bantu",
    "gloss": "humanity; I am because we are",
    "region": "Southern Africa"
  },
  {
    "id": "w057",
    "word": "ohrwurm",
    "language": "German",
    "gloss": "song stuck in your head (earworm)",
    "region": "Germany"
  },
  {
    "id": "w043",
    "word": "hózhó",
    "language": "Navajo",
    "gloss": "balance, harmony, beauty",
    "region": "North America"
  },
  {
    "id": "w023",
    "word": "yaakunte",
    "language": "Yaakunte/Yaaku",
    "gloss": "(sample rare-word entry)",
    "region": "Kenya"
  },
  {
    "id": "w050",
    "word": "ikhteyar",
    "language": "Persian/Urdu (sample)",
    "gloss": "(sample)",
    "region": "Central/South Asia"
  },
  {
    "id": "w055",
    "word": "jirga",
    "language": "Pashto/Dari",
    "gloss": "council, assembly",
    "region": "Afghanistan/Pakistan"
  },
  {
    "id": "w051",
    "word": "jānib",
    "language": "Urdu (sample)",
    "gloss": "(sample)",
    "region": "South Asia"
  }
];
/* Note: this is a curated demo dataset for the interactive exhibit. For authoritative
language status (endangered/vulnerable), consult UNESCO's Atlas and the Endangered Languages Project. */
