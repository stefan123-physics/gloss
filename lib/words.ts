export interface WordEntry {
  id: string;
  word: string;
  variants?: string[];
  partOfSpeech: string;
  pronunciation: string;
  definition: string;
  friendly: string;
  example: string;
  tags: string[];
}

export const CATEGORIES: { id: string; label: string }[] = [
  { id: "speech", label: "Speech & Rhetoric" },
  { id: "character", label: "Character & Temperament" },
  { id: "criticism", label: "Criticism & Insult" },
  { id: "virtue", label: "Virtue" },
  { id: "vice", label: "Vice" },
  { id: "knowledge", label: "Knowledge & Thought" },
  { id: "religion", label: "Religion & Spirit" },
  { id: "beginnings", label: "Beginnings" },
  { id: "conflict", label: "Conflict & Deceit" },
  { id: "appearance", label: "Appearance & Light" },
  { id: "people", label: "People & Roles" },
  { id: "objects", label: "Objects & Things" },
  { id: "emotion", label: "Emotion" },
  { id: "archaic", label: "Old & Archaic" },
];

function slugify(word: string): string {
  return word
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

const raw: Omit<WordEntry, "id">[] = [
  {
    word: "Edulcorate",
    partOfSpeech: "verb",
    pronunciation: "ee-DUL-cor-ate",
    definition: "To sweeten or purify; to remove harshness from something.",
    friendly:
      "To take the sting or bitterness out of something — literally sweetening it, or figuratively softening a harsh idea so it goes down easier.",
    example: "The editor edulcorated the harsh review before it went to print.",
    tags: ["speech", "objects"],
  },
  {
    word: "Pietistic",
    partOfSpeech: "adjective",
    pronunciation: "py-uh-TISS-tik",
    definition: "Excessively or affectedly religious or pious.",
    friendly:
      "Describes someone whose religious devotion feels put-on for show, more performance than genuine faith.",
    example: "His pietistic sighing during the sermon annoyed the rest of the pew.",
    tags: ["character", "religion", "criticism"],
  },
  {
    word: "Amphiboly",
    partOfSpeech: "noun",
    pronunciation: "am-FIB-uh-lee",
    definition: "Ambiguity arising from grammatical structure — a sentence readable two ways.",
    friendly:
      "A sentence that's grammatically fine but can be read in two completely different ways, like \"I saw the man with a telescope.\"",
    example: "\"Visiting relatives can be tiring\" is a classic amphiboly — are the relatives tiring, or is visiting them?",
    tags: ["speech", "knowledge"],
  },
  {
    word: "Trenchant",
    partOfSpeech: "adjective",
    pronunciation: "TREN-chunt",
    definition: "Sharp, incisive, cutting straight to the point.",
    friendly:
      "Cuts right through the fluff — a trenchant comment or mind gets to the heart of the matter fast, with no wasted words.",
    example: "Her trenchant critique left no room for the film's plot holes to hide.",
    tags: ["speech", "character"],
  },
  {
    word: "Inchoative",
    partOfSpeech: "adjective",
    pronunciation: "in-KOH-uh-tiv",
    definition: "Just beginning; in an early or rudimentary stage.",
    friendly:
      "Still in its opening moments — a plan, feeling, or process that has only just started to take shape.",
    example: "The inchoative stages of the treaty were promising, but many details remained unsettled.",
    tags: ["beginnings"],
  },
  {
    word: "Panegyric",
    partOfSpeech: "noun",
    pronunciation: "pan-uh-JEER-ik",
    definition: "A formal speech or piece of writing praising someone highly.",
    friendly:
      "A full-blown, formal tribute of praise — think of a glowing eulogy or a speech that sings someone's achievements from the rooftops.",
    example: "The retiring professor was sent off with a panegyric from her closest students.",
    tags: ["speech"],
  },
  {
    word: "Ontic",
    partOfSpeech: "adjective",
    pronunciation: "ON-tik",
    definition: "Relating to real existence or factual being, as opposed to abstract theory.",
    friendly:
      "About things as they actually exist in reality, not just as ideas or theories about them.",
    example: "Philosophers debate whether numbers have any ontic status or exist only in our minds.",
    tags: ["knowledge", "religion"],
  },
  {
    word: "Fructify",
    partOfSpeech: "verb",
    pronunciation: "FRUK-tih-fy",
    definition: "To bear fruit, or to become productive.",
    friendly:
      "To finally pay off — an effort, idea, or investment that fructifies has grown from seed into something useful.",
    example: "Years of quiet research finally fructified into a working vaccine.",
    tags: ["knowledge"],
  },
  {
    word: "Proleptical",
    partOfSpeech: "adjective",
    pronunciation: "proh-LEP-tih-kul",
    definition: "Anticipating or representing something as done before it has actually happened.",
    friendly:
      "Jumping the gun in a literary way — describing a future event as if it's already finished, to make a point land harder.",
    example: "The general's proleptical toast to \"victory\" was delivered a full week before the battle.",
    tags: ["speech", "knowledge"],
  },
  {
    word: "Pneumatic",
    partOfSpeech: "adjective",
    pronunciation: "noo-MAT-ik",
    definition: "Operated by air pressure; also relating to spirit or breath.",
    friendly:
      "Usually means \"powered by compressed air,\" like a pneumatic drill — but its older sense is about breath and spirit, the invisible force that animates something.",
    example: "The pneumatic brakes hissed as the bus pulled up to the curb.",
    tags: ["objects", "religion"],
  },
  {
    word: "Cataphatic",
    partOfSpeech: "adjective",
    pronunciation: "kat-uh-FAT-ik",
    definition: "Describing God or the divine through positive statements — the opposite of apophatic.",
    friendly:
      "A way of talking about God by saying what God is — \"God is love,\" \"God is good\" — rather than only describing what God is not.",
    example: "Cataphatic theology speaks confidently of God as loving, just, and merciful.",
    tags: ["religion"],
  },
  {
    word: "Fiducial",
    partOfSpeech: "adjective",
    pronunciation: "fih-DOO-shul",
    definition: "Based on trust or faith; also used as a fixed reference point.",
    friendly:
      "Something you take on trust and then use as your anchor point — a fiducial mark is the fixed spot everything else gets measured against.",
    example: "Surveyors placed a fiducial marker in the bedrock before mapping the site.",
    tags: ["knowledge", "virtue"],
  },
  {
    word: "Theodicy",
    partOfSpeech: "noun",
    pronunciation: "thee-OD-ih-see",
    definition: "A defense of God's goodness given the existence of evil.",
    friendly:
      "The age-old attempt to answer \"if God is good and all-powerful, why does suffering exist?\" — the whole field of thought built around that question.",
    example: "Her thesis explored theodicy through the lens of the Book of Job.",
    tags: ["religion", "knowledge"],
  },
  {
    word: "Circumincession",
    partOfSpeech: "noun",
    pronunciation: "sir-kum-in-SESH-un",
    definition:
      "Mutual indwelling — a theological term for how the persons of the Trinity exist within one another.",
    friendly:
      "A theology word for three-in-one togetherness so complete that each part fully contains and is contained by the others.",
    example: "The doctrine of circumincession tries to explain how Father, Son, and Spirit are distinct yet inseparable.",
    tags: ["religion"],
  },
  {
    word: "Redound",
    partOfSpeech: "verb",
    pronunciation: "rih-DOWND",
    definition: "To have a consequence that benefits or reflects back on someone.",
    friendly:
      "When credit (or blame) bounces back onto the person responsible — good deeds that redound to your reputation come back around to reward you.",
    example: "The team's success will redound to the credit of its quiet, hardworking coach.",
    tags: ["character"],
  },
  {
    word: "Ineluctable",
    partOfSpeech: "adjective",
    pronunciation: "in-ee-LUK-tuh-bul",
    definition: "Unable to be avoided or escaped.",
    friendly:
      "Bound to happen no matter what you do — there's no wriggling out of an ineluctable outcome.",
    example: "Old age comes for everyone; it's simply ineluctable.",
    tags: ["knowledge"],
  },
  {
    word: "Periphrastic",
    partOfSpeech: "adjective",
    pronunciation: "per-ih-FRAS-tik",
    definition: "Using roundabout, wordy phrasing instead of a direct form.",
    friendly:
      "Taking the long way round with words — saying \"in the event that it should happen to rain\" instead of just \"if it rains.\"",
    example: "His periphrastic emails could have said in one line what took him three paragraphs.",
    tags: ["speech", "criticism"],
  },
  {
    word: "Hebetude",
    partOfSpeech: "noun",
    pronunciation: "HEB-ih-tood",
    definition: "Mental dullness or lethargy.",
    friendly:
      "That foggy, sluggish state of mind where thinking feels like wading through syrup.",
    example: "A wave of hebetude hit the class right after lunch.",
    tags: ["character", "criticism"],
  },
  {
    word: "Unpropitious",
    partOfSpeech: "adjective",
    pronunciation: "un-proh-PISH-us",
    definition: "Not favorable; bode ill.",
    friendly:
      "A bad sign — conditions or timing that seem to be working against you before you've even started.",
    example: "Grey skies and a dead car battery made for an unpropitious start to the road trip.",
    tags: ["knowledge"],
  },
  {
    word: "Fricaseed",
    variants: ["Fricassee"],
    partOfSpeech: "adjective / verb",
    pronunciation: "FRIK-uh-seed",
    definition:
      "Meat stewed or braised in sauce — properly spelled \"fricassee\"; likely a mis-transcription in the source list.",
    friendly:
      "A cozy old cooking term for meat that's been cut up and simmered slowly in its own sauce until tender.",
    example: "Grandmother's fricasseed chicken was the highlight of every Sunday dinner.",
    tags: ["objects"],
  },
  {
    word: "Ersatz",
    partOfSpeech: "adjective",
    pronunciation: "AIR-zahts",
    definition: "An artificial or inferior substitute.",
    friendly:
      "A knockoff standing in for the real thing — technically does the job, but everyone can tell it's not the genuine article.",
    example: "Wartime shoppers made do with ersatz coffee brewed from roasted chicory.",
    tags: ["objects", "criticism"],
  },
  {
    word: "Reify",
    partOfSpeech: "verb",
    pronunciation: "RAY-ih-fy",
    definition: "To treat an abstract idea as if it were a concrete thing.",
    friendly:
      "To make an idea feel real and solid — turning something fuzzy, like \"the economy\" or \"freedom,\" into something you talk about as if you could touch it.",
    example: "Calling a nation's \"spirit\" its own being reifies something that's really just millions of individual choices.",
    tags: ["knowledge"],
  },
  {
    word: "Eluded",
    partOfSpeech: "verb (past tense)",
    pronunciation: "ee-LOOD-ed",
    definition: "Escaped or avoided skillfully.",
    friendly:
      "Slipped away cleanly — dodged something, often cleverly or narrowly, whether that's capture, a question, or an answer.",
    example: "The answer eluded her for hours until it suddenly clicked in the shower.",
    tags: ["conflict"],
  },
  {
    word: "Aporetic",
    partOfSpeech: "adjective",
    pronunciation: "ap-oh-RET-ik",
    definition: "Expressing doubt, puzzlement, or an unresolved contradiction.",
    friendly:
      "Stuck at a genuine dead end of thought — not confused out of laziness, but because the question itself resists a tidy answer.",
    example: "Socrates often ended his dialogues on an aporetic note, with more questions than answers.",
    tags: ["knowledge"],
  },
  {
    word: "Metonymy",
    partOfSpeech: "noun",
    pronunciation: "meh-TON-uh-mee",
    definition: "A figure of speech naming something by an associated term, e.g., \"the crown\" for royalty.",
    friendly:
      "Using a related word to stand in for the real thing — saying \"the White House\" when you mean the U.S. president's administration.",
    example: "\"Wall Street had a rough day\" is metonymy — it really means the stock market did.",
    tags: ["speech"],
  },
  {
    word: "Deracinate",
    partOfSpeech: "verb",
    pronunciation: "dee-RASS-ih-nate",
    definition: "To uproot; to tear from a natural environment.",
    friendly:
      "To pull something (or someone) out by the roots, away from the place or culture they belong to.",
    example: "War deracinated an entire generation, scattering families across borders.",
    tags: ["conflict"],
  },
  {
    word: "Euphonious",
    partOfSpeech: "adjective",
    pronunciation: "yoo-FOH-nee-us",
    definition: "Pleasant-sounding.",
    friendly:
      "Just nice to hear — a euphonious word, name, or sentence rolls off the ear smoothly, almost musically.",
    example: "\"Murmuring brook\" is a euphonious little phrase, soft and easy to say.",
    tags: ["speech", "appearance"],
  },
  {
    word: "Putative",
    partOfSpeech: "adjective",
    pronunciation: "PYOO-tuh-tiv",
    definition: "Generally assumed or supposed to be.",
    friendly:
      "Widely believed to be true, even if it hasn't actually been proven — the \"supposed\" version of a fact.",
    example: "The putative author of the letter later turned out to be a total stranger.",
    tags: ["knowledge"],
  },
  {
    word: "Neologism",
    partOfSpeech: "noun",
    pronunciation: "nee-OL-uh-jiz-um",
    definition: "A newly coined word or phrase.",
    friendly:
      "A brand-new word — freshly invented, not yet (or barely) in the dictionary.",
    example: "\"Doomscrolling\" started as a neologism and quickly became everyday slang.",
    tags: ["speech"],
  },
  {
    word: "Splenetic",
    partOfSpeech: "adjective",
    pronunciation: "spleh-NET-ik",
    definition: "Angry or bad-tempered.",
    friendly:
      "In a foul, irritable mood — quick to snap, the way people once believed the spleen controlled your temper.",
    example: "He fired off a splenetic reply to the email within seconds of reading it.",
    tags: ["character", "vice"],
  },
  {
    word: "Sententious",
    partOfSpeech: "adjective",
    pronunciation: "sen-TEN-shus",
    definition: "Given to moralizing in a pompous or affected manner.",
    friendly:
      "Loves to deliver little life lessons in a self-important way, like every sentence is a fortune cookie.",
    example: "His sententious toast about \"the true meaning of friendship\" made everyone check their watches.",
    tags: ["speech", "criticism"],
  },
  {
    word: "Garrulous",
    partOfSpeech: "adjective",
    pronunciation: "GAIR-uh-lus",
    definition: "Excessively talkative, especially about trivial things.",
    friendly:
      "Just won't stop chatting — rambling on about small stuff long after everyone else has run out of things to say.",
    example: "The garrulous cab driver told us his entire life story before we'd left the airport.",
    tags: ["speech", "character", "criticism"],
  },
  {
    word: "Fatuity",
    partOfSpeech: "noun",
    pronunciation: "fuh-TOO-ih-tee",
    definition: "Foolishness, silliness.",
    friendly:
      "Plain foolishness — a comment or plan so silly it barely deserves a serious response.",
    example: "The sheer fatuity of the plan became obvious the moment they tried it.",
    tags: ["criticism", "vice"],
  },
  {
    word: "Peroration",
    partOfSpeech: "noun",
    pronunciation: "per-uh-RAY-shun",
    definition: "The concluding part of a speech, often summarizing.",
    friendly:
      "The big finish of a speech — the closing section where the speaker pulls everything together and drives the point home.",
    example: "By the peroration, half the audience was on its feet.",
    tags: ["speech"],
  },
  {
    word: "Tautology",
    partOfSpeech: "noun",
    pronunciation: "taw-TOL-uh-jee",
    definition: "Needless repetition of the same idea in different words.",
    friendly:
      "Saying the same thing twice without adding anything new, like \"a free gift\" or \"the reason why is because.\"",
    example: "\"It is what it is\" is a favorite tautology of people avoiding a real explanation.",
    tags: ["speech", "criticism"],
  },
  {
    word: "Laconism",
    partOfSpeech: "noun",
    pronunciation: "LAK-uh-niz-um",
    definition: "The use of very few words; terse speech.",
    friendly:
      "Saying a lot with very little — the art of the short, blunt reply, named after the notoriously brief Spartans of Laconia.",
    example: "\"Molon labe\" — \"come and take them\" — is history's most famous piece of laconism.",
    tags: ["speech", "virtue"],
  },
  {
    word: "Pabulum",
    variants: ["Pablum"],
    partOfSpeech: "noun",
    pronunciation: "PAB-yoo-lum",
    definition: "Bland, oversimplified ideas; originally, bland food or mush.",
    friendly:
      "Thin, watered-down thinking — content so simplified and safe that it has no nutritional value for the mind.",
    example: "The politician's speech was mostly pabulum: vague promises with nothing you could pin down.",
    tags: ["criticism", "speech"],
  },
  {
    word: "Soporific",
    partOfSpeech: "adjective",
    pronunciation: "sop-uh-RIF-ik",
    definition: "Causing sleep or drowsiness.",
    friendly:
      "So dull — or so literally sedative — that it makes you sleepy. Think warm milk, or a three-hour budget meeting.",
    example: "The lecture's soporific drone had half the room fighting to keep their eyes open.",
    tags: ["character", "objects"],
  },
  {
    word: "Unctuous",
    partOfSpeech: "adjective",
    pronunciation: "UNK-choo-us",
    definition: "Excessively flattering or oily in manner.",
    friendly:
      "So smoothly charming it feels slippery — flattery laid on so thick you can practically feel the grease.",
    example: "The unctuous salesman kept complimenting my \"excellent taste\" before every upsell.",
    tags: ["character", "vice", "criticism"],
  },
  {
    word: "Captious",
    partOfSpeech: "adjective",
    pronunciation: "KAP-shus",
    definition: "Quick to find fault, overly critical of trivial things.",
    friendly:
      "Nitpicky to a fault — the type of person who finds a problem with everything, even when it doesn't really matter.",
    example: "His captious notes on the report focused entirely on comma placement.",
    tags: ["character", "criticism", "vice"],
  },
  {
    word: "Torpid",
    partOfSpeech: "adjective",
    pronunciation: "TOR-pid",
    definition: "Sluggish, mentally or physically inactive.",
    friendly:
      "Slow and half-asleep, like a bear in hibernation — barely moving, barely thinking.",
    example: "The office fell torpid in the heavy heat of August.",
    tags: ["character"],
  },
  {
    word: "Seneschal",
    partOfSpeech: "noun",
    pronunciation: "SEN-uh-shul",
    definition: "A steward or official managing a medieval household.",
    friendly:
      "The medieval version of a head of staff — the trusted official who ran a lord's household and estate day to day.",
    example: "The castle's seneschal managed everything from the harvest accounts to the guest list.",
    tags: ["people", "archaic"],
  },
  {
    word: "Expatiate",
    partOfSpeech: "verb",
    pronunciation: "ek-SPAY-shee-ate",
    definition: "To speak or write at length on a topic.",
    friendly:
      "To really get going on a subject — talking or writing on and on, covering it from every angle.",
    example: "Ask him about vintage cars and he'll expatiate for a solid hour.",
    tags: ["speech"],
  },
  {
    word: "Nugatory",
    partOfSpeech: "adjective",
    pronunciation: "NOO-guh-tor-ee",
    definition: "Of no value, trifling; also invalid or ineffective.",
    friendly:
      "Worth basically nothing — a nugatory clause in a contract is one that doesn't actually do anything.",
    example: "The court ruled the old bylaw nugatory, since it had never actually been enforced.",
    tags: ["criticism"],
  },
  {
    word: "Sagacity",
    partOfSpeech: "noun",
    pronunciation: "suh-GASS-ih-tee",
    definition: "Wisdom, shrewd judgment.",
    friendly:
      "Sharp, practical wisdom — the kind of good judgment that comes from experience, not just book smarts.",
    example: "The old captain's sagacity kept the crew out of trouble more than once.",
    tags: ["virtue", "knowledge"],
  },
  {
    word: "Canaille",
    partOfSpeech: "noun",
    pronunciation: "kuh-NYE",
    definition: "The common rabble or masses, used contemptuously.",
    friendly:
      "A snobbish, dismissive word for \"the common crowd\" — used by someone looking down their nose at ordinary people.",
    example: "The count sneered at the canaille gathering outside the palace gates.",
    tags: ["people", "criticism"],
  },
  {
    word: "Contumely",
    partOfSpeech: "noun",
    pronunciation: "KON-too-muh-lee",
    definition: "Insolent, humiliating treatment or language.",
    friendly:
      "Cruel, scornful treatment meant to humiliate — the kind of insult designed to sting.",
    example: "He endured years of contumely from critics before his work was finally recognized.",
    tags: ["conflict", "criticism"],
  },
  {
    word: "Askance",
    partOfSpeech: "adverb",
    pronunciation: "uh-SKANSS",
    definition: "With suspicion or disapproval; a sideways look.",
    friendly:
      "The sideways glance you give something you don't quite trust — a look loaded with doubt.",
    example: "The teacher looked askance at the suspiciously tidy homework.",
    tags: ["character"],
  },
  {
    word: "Clodpate",
    partOfSpeech: "noun",
    pronunciation: "KLOD-pate",
    definition: "A stupid person; a blockhead.",
    friendly:
      "An old-fashioned, almost affectionate insult for someone being dim or dense — a blockhead.",
    example: "\"You clodpate,\" she laughed, \"you've had the map upside down the whole time.\"",
    tags: ["criticism", "people"],
  },
  {
    word: "Actuate",
    partOfSpeech: "verb",
    pronunciation: "AK-choo-ate",
    definition: "To put into motion or action; to motivate.",
    friendly:
      "To be the spark that sets something moving — whether that's a machine switching on or a person finally acting on an idea.",
    example: "Fear of losing the contract actuated the whole team into a weekend of overtime.",
    tags: ["character"],
  },
  {
    word: "Peculation",
    partOfSpeech: "noun",
    pronunciation: "pek-yoo-LAY-shun",
    definition: "Embezzlement of funds entrusted to one's care.",
    friendly:
      "Quietly stealing money you were trusted to look after — embezzlement, dressed in an old-fashioned coat.",
    example: "The treasurer's peculation went unnoticed for nearly a decade.",
    tags: ["vice", "conflict"],
  },
  {
    word: "Demi-monde",
    partOfSpeech: "noun",
    pronunciation: "DEM-ee-mond",
    definition: "A group considered on the fringes of respectable society.",
    friendly:
      "The glamorous-but-shady social underworld — people living just outside the rules of \"proper\" society, often stylishly so.",
    example: "The novel follows a singer navigating the demi-monde of 1920s cabarets.",
    tags: ["people"],
  },
  {
    word: "Extant",
    partOfSpeech: "adjective",
    pronunciation: "ek-STANT",
    definition: "Still existing; not extinct or destroyed.",
    friendly:
      "Still around today — used for old things (manuscripts, species, buildings) that have managed to survive.",
    example: "Only three extant copies of the first printing are known to exist.",
    tags: ["knowledge"],
  },
  {
    word: "Perfidy",
    partOfSpeech: "noun",
    pronunciation: "PER-fih-dee",
    definition: "Deceitfulness; betrayal of trust.",
    friendly:
      "Deep, deliberate betrayal — breaking a trust that someone was right to expect you'd keep.",
    example: "The general never forgave his old friend's perfidy at the negotiating table.",
    tags: ["vice", "conflict"],
  },
  {
    word: "Patois",
    partOfSpeech: "noun",
    pronunciation: "PAT-wah",
    definition: "A regional dialect, especially a non-standard one.",
    friendly:
      "The distinctive, local way people talk in a particular region — full of words and rhythms an outsider might not catch.",
    example: "Her grandmother still spoke the island's patois at family dinners.",
    tags: ["speech", "people"],
  },
  {
    word: "Prerogative",
    partOfSpeech: "noun",
    pronunciation: "prih-ROG-uh-tiv",
    definition: "A special right belonging to a person or group.",
    friendly:
      "A privilege that's yours and yours alone — a right that comes with your role, position, or status.",
    example: "Choosing the family's holiday destination is Grandpa's prerogative, and everyone knows it.",
    tags: ["people"],
  },
  {
    word: "Hardihood",
    partOfSpeech: "noun",
    pronunciation: "HAR-dee-hood",
    definition: "Boldness, audacity; also toughness or endurance.",
    friendly:
      "Rugged, gutsy resilience — the nerve to push forward and the toughness to keep going once you do.",
    example: "It took real hardihood to cross the pass in a snowstorm with no map.",
    tags: ["virtue", "character"],
  },
  {
    word: "Effloresce",
    partOfSpeech: "verb",
    pronunciation: "ef-luh-RESS",
    definition: "To burst into bloom; also, to develop or gradually appear.",
    friendly:
      "To blossom out into full expression — like a flower opening, or an idea finally coming into its own.",
    example: "Her quiet talent for painting effloresced once she had a studio of her own.",
    tags: ["appearance"],
  },
  {
    word: "Plumb line",
    partOfSpeech: "noun",
    pronunciation: "PLUM line",
    definition:
      "A weighted string used to determine verticality; figuratively, a standard of judgment.",
    friendly:
      "A weight on a string that hangs perfectly straight down, used to check if something's truly vertical — and, by extension, any fixed standard you measure everything else against.",
    example: "He used his own grandfather's honesty as a kind of plumb line for every decision.",
    tags: ["objects", "knowledge"],
  },
  {
    word: "Fain",
    partOfSpeech: "adverb",
    pronunciation: "FAYN",
    definition: "Gladly, willingly (archaic).",
    friendly:
      "An old-fashioned way of saying \"gladly\" or \"I'd rather\" — the kind of word you'd find in a Shakespeare line.",
    example: "\"I would fain rest here a while,\" the traveler sighed.",
    tags: ["archaic", "character"],
  },
  {
    word: "Opprobrium",
    partOfSpeech: "noun",
    pronunciation: "uh-PROH-bree-um",
    definition: "Harsh public criticism or disgrace.",
    friendly:
      "Public shame heaped on someone in a big, visible way — the disgrace that comes from widespread disapproval.",
    example: "The scandal brought public opprobrium down on the entire firm.",
    tags: ["criticism"],
  },
  {
    word: "Mordant",
    partOfSpeech: "adjective",
    pronunciation: "MOR-dunt",
    definition: "Sharply sarcastic, biting in wit or criticism.",
    friendly:
      "Wit with real teeth — a mordant comment stings a little precisely because it's so cleverly aimed.",
    example: "Her mordant film reviews were feared by directors and loved by readers.",
    tags: ["speech", "character"],
  },
  {
    word: "Pronunciamento",
    partOfSpeech: "noun",
    pronunciation: "proh-nun-see-uh-MEN-toh",
    definition: "A formal proclamation, often political or military.",
    friendly:
      "A big, official announcement — usually one declaring a new government, uprising, or major decree.",
    example: "The general's pronunciamento announced the new government at dawn.",
    tags: ["speech", "people"],
  },
  {
    word: "Sciolist",
    partOfSpeech: "noun",
    pronunciation: "SY-uh-list",
    definition: "A person with superficial knowledge who pretends to be an expert.",
    friendly:
      "Someone who's skimmed the surface of a topic and then talks like they wrote the textbook on it.",
    example: "The dinner party sciolist confidently corrected the actual astrophysicist at the table.",
    tags: ["criticism", "knowledge", "people"],
  },
  {
    word: "Dotage",
    partOfSpeech: "noun",
    pronunciation: "DOH-tij",
    definition: "A decline of mental faculties in old age.",
    friendly:
      "The foggy, forgetful stretch of very old age when the sharpness of mind starts to fade.",
    example: "In his dotage, he'd tell the same three stories every visit, each time as if it were new.",
    tags: ["character"],
  },
  {
    word: "Lee side",
    partOfSpeech: "noun",
    pronunciation: "LEE side",
    definition: "The side sheltered from the wind.",
    friendly:
      "The calm, sheltered side of something — a hill, a ship, a wall — where the wind can't quite reach you.",
    example: "The hikers pitched their tent on the lee side of the ridge to escape the gusts.",
    tags: ["objects"],
  },
  {
    word: "Parry",
    partOfSpeech: "verb",
    pronunciation: "PAR-ee",
    definition: "To deflect or ward off a blow, question, or argument.",
    friendly:
      "To smoothly bat something away — a sword strike, an awkward question, or an accusation — without missing a beat.",
    example: "She parried the reporter's tricky question with an easy joke.",
    tags: ["conflict"],
  },
  {
    word: "Mephitic",
    partOfSpeech: "adjective",
    pronunciation: "meh-FIT-ik",
    definition: "Foul-smelling, noxious.",
    friendly:
      "Reeking in a way that feels almost toxic — a stench so bad it seems dangerous to breathe.",
    example: "A mephitic smell drifted up from the swamp as the sun set.",
    tags: ["appearance", "criticism"],
  },
  {
    word: "Sybarite",
    partOfSpeech: "noun",
    pronunciation: "SIB-uh-rite",
    definition: "A person devoted to luxury and pleasure.",
    friendly:
      "Someone who lives for comfort and indulgence — fine food, soft beds, easy living — named after the ancient Greek city of Sybaris, famous for its excess.",
    example: "A true sybarite, he refused any hotel room without a bathtub.",
    tags: ["character", "vice", "people"],
  },
  {
    word: "Prescind",
    partOfSpeech: "verb",
    pronunciation: "prih-SIND",
    definition: "To deliberately set aside or ignore a part of something.",
    friendly:
      "To mentally set a piece of the puzzle aside on purpose, so you can focus cleanly on the rest.",
    example: "Let's prescind from the cost for a moment and just ask if the plan actually works.",
    tags: ["knowledge"],
  },
  {
    word: "Excoriate",
    partOfSpeech: "verb",
    pronunciation: "ek-SKOR-ee-ate",
    definition: "To criticize severely; also, to strip off skin.",
    friendly:
      "To tear into someone with harsh criticism — verbally, as if you were literally stripping the skin off.",
    example: "The critics excoriated the sequel for betraying everything fans loved about the original.",
    tags: ["criticism", "conflict"],
  },
  {
    word: "Adduce",
    partOfSpeech: "verb",
    pronunciation: "uh-DOOSS",
    definition: "To cite as evidence or proof.",
    friendly:
      "To bring forward a fact or example to back up your point — the thing you point to when someone asks \"how do you know?\"",
    example: "The lawyer adduced three witnesses to support her client's alibi.",
    tags: ["speech", "knowledge"],
  },
  {
    word: "Peregrinations",
    partOfSpeech: "noun",
    pronunciation: "per-uh-grih-NAY-shunz",
    definition: "Travels or wanderings, especially long or extensive ones.",
    friendly:
      "Long, roaming journeys — the kind of extensive wandering that takes you far from home for a good long while.",
    example: "His peregrinations across three continents filled a whole shelf of travel journals.",
    tags: ["archaic"],
  },
  {
    word: "Mendicant",
    partOfSpeech: "noun",
    pronunciation: "MEN-dih-kunt",
    definition: "A beggar, or one living on alms.",
    friendly:
      "Someone who lives by asking for charity — historically, this also described monks who took vows of poverty and lived off donations.",
    example: "The mendicant friars owned nothing and relied entirely on the kindness of villagers.",
    tags: ["people"],
  },
  {
    word: "Munificent",
    partOfSpeech: "adjective",
    pronunciation: "myoo-NIFF-ih-sent",
    definition: "Extremely generous.",
    friendly:
      "Generous on a grand, almost showy scale — the kind of gift that makes people gasp a little.",
    example: "The munificent donation funded the entire new wing of the library.",
    tags: ["virtue"],
  },
  {
    word: "Inanition",
    partOfSpeech: "noun",
    pronunciation: "in-uh-NISH-un",
    definition: "Exhaustion from lack of nourishment; also a lack of vitality.",
    friendly:
      "A weak, drained state from not being fed or fueled — literally from hunger, or figuratively from having nothing left to run on.",
    example: "By the end of the siege, the soldiers were near inanition.",
    tags: ["character"],
  },
  {
    word: "Vituperation",
    partOfSpeech: "noun",
    pronunciation: "vy-too-per-AY-shun",
    definition: "Bitter, abusive criticism.",
    friendly:
      "Criticism that's gone well past fair and turned into an angry, bitter tirade.",
    example: "The online comments dissolved into pure vituperation within minutes.",
    tags: ["criticism", "conflict"],
  },
  {
    word: "Inimical",
    partOfSpeech: "adjective",
    pronunciation: "in-IM-ih-kul",
    definition: "Hostile, harmful in effect.",
    friendly:
      "Working against you, even if quietly — conditions or attitudes that are unfriendly to your interests.",
    example: "The new policy was inimical to small businesses, even if that wasn't the intent.",
    tags: ["conflict", "vice"],
  },
  {
    word: "Invidious",
    partOfSpeech: "adjective",
    pronunciation: "in-VID-ee-us",
    definition: "Likely to cause resentment or discontent, often through unfair comparisons.",
    friendly:
      "Bound to make someone feel slighted — usually because it stacks people or things against each other unfairly.",
    example: "Ranking the siblings by \"who Mom loves best\" is an invidious game nobody should play.",
    tags: ["criticism", "conflict"],
  },
  {
    word: "Subaltern",
    partOfSpeech: "noun",
    pronunciation: "sub-AWL-turn",
    definition: "A person of lower rank or status; a subordinate.",
    friendly:
      "Someone lower down the chain of command or social ladder — a junior, working under someone with more power.",
    example: "As a young subaltern, he took orders long before he ever gave them.",
    tags: ["people"],
  },
  {
    word: "Execrate",
    partOfSpeech: "verb",
    pronunciation: "EK-sih-krate",
    definition: "To feel or express strong hatred for.",
    friendly:
      "To loathe something so much you curse it out loud — pure, vocal detestation.",
    example: "The villagers execrated the tax collector every time his cart rolled through town.",
    tags: ["conflict", "criticism"],
  },
  {
    word: "Integument",
    partOfSpeech: "noun",
    pronunciation: "in-TEG-yoo-ment",
    definition: "A natural outer covering, like skin or a shell.",
    friendly:
      "Nature's own protective wrapping — skin, shell, husk, or rind, whatever covers and shields something living.",
    example: "A turtle's shell is a remarkably tough integument.",
    tags: ["objects"],
  },
  {
    word: "Ingenuous",
    partOfSpeech: "adjective",
    pronunciation: "in-JEN-yoo-us",
    definition: "Innocent, naive, showing childlike simplicity; the opposite of \"ingenious.\"",
    friendly:
      "Openly trusting and a little naive, without any hidden agenda — easy to mix up with \"ingenious,\" but it means almost the opposite.",
    example: "Her ingenuous question — \"why would anyone lie about that?\" — showed how little guile she had.",
    tags: ["character", "virtue"],
  },
  {
    word: "Pedantry",
    partOfSpeech: "noun",
    pronunciation: "PED-un-tree",
    definition: "Excessive concern with minor details or rules.",
    friendly:
      "Getting lost in the tiny rules while missing the bigger picture — obsessing over the fine print nobody else cares about.",
    example: "His pedantry over Oxford commas derailed the whole meeting.",
    tags: ["criticism", "knowledge"],
  },
  {
    word: "Perscrutation",
    partOfSpeech: "noun",
    pronunciation: "per-skroo-TAY-shun",
    definition: "A thorough, careful examination.",
    friendly:
      "A deep, no-stone-unturned look at something — going over every detail with real care.",
    example: "Only after a careful perscrutation of the ledgers did the discrepancy turn up.",
    tags: ["knowledge"],
  },
  {
    word: "Demur",
    partOfSpeech: "verb",
    pronunciation: "dih-MER",
    definition: "To raise objections; to show reluctance.",
    friendly:
      "To politely push back or hesitate rather than go along right away — a soft \"actually, wait a minute.\"",
    example: "When asked to sign without reading it, she demurred.",
    tags: ["conflict", "speech"],
  },
  {
    word: "Specious",
    partOfSpeech: "adjective",
    pronunciation: "SPEE-shus",
    definition: "Superficially plausible but actually wrong.",
    friendly:
      "Sounds convincing at first glance but falls apart the moment you actually check it.",
    example: "\"Everyone's doing it\" is a specious argument that never quite holds up under scrutiny.",
    tags: ["criticism", "knowledge"],
  },
  {
    word: "Cant",
    variants: ["Canting"],
    partOfSpeech: "noun",
    pronunciation: "KANT",
    definition: "Insincere, hypocritical talk, often moralizing.",
    friendly:
      "Preachy talk that sounds virtuous but isn't backed by any real feeling — moral posturing on autopilot.",
    example: "He was tired of the corporate cant about \"family\" from a company that never gave anyone time off.",
    tags: ["speech", "criticism", "vice"],
  },
  {
    word: "Pusillanimous",
    partOfSpeech: "adjective",
    pronunciation: "pyoo-sih-LAN-ih-mus",
    definition: "Lacking courage, cowardly.",
    friendly:
      "Timid to the point of spinelessness — too scared to stand up even when it clearly matters.",
    example: "The board's pusillanimous silence let the scandal spiral out of control.",
    tags: ["character", "vice", "criticism"],
  },
  {
    word: "Vulpine",
    partOfSpeech: "adjective",
    pronunciation: "VUL-pine",
    definition: "Fox-like; cunning, crafty.",
    friendly:
      "Sly and clever the way a fox is — quick-witted, a little sneaky, always a step ahead.",
    example: "He gave a vulpine grin the moment he spotted the loophole.",
    tags: ["character"],
  },
  {
    word: "Seriatim",
    partOfSpeech: "adverb",
    pronunciation: "seer-ee-AY-tim",
    definition: "One after another, in sequence.",
    friendly:
      "Taken up strictly one at a time, in order — no skipping ahead, no doing two at once.",
    example: "The judge addressed each of the twelve claims seriatim.",
    tags: ["knowledge"],
  },
  {
    word: "Parsimony",
    partOfSpeech: "noun",
    pronunciation: "PAR-sih-moh-nee",
    definition: "Extreme frugality; stinginess.",
    friendly:
      "Being tight with money (or words, or resources) well past the point of reasonable thrift.",
    example: "His parsimony was legendary — he reused tea bags three times over.",
    tags: ["character", "vice"],
  },
  {
    word: "Emendation",
    partOfSpeech: "noun",
    pronunciation: "ee-men-DAY-shun",
    definition: "A correction, especially in a text.",
    friendly:
      "A fix made to a piece of writing — a scholarly tweak that corrects an error in an old or important text.",
    example: "The new edition includes dozens of emendations to the original manuscript.",
    tags: ["knowledge", "speech"],
  },
  {
    word: "Abstemious",
    partOfSpeech: "adjective",
    pronunciation: "ab-STEE-mee-us",
    definition: "Moderate in eating and drinking.",
    friendly:
      "Deliberately restrained around food and drink — never overindulging, always leaving a little on the plate.",
    example: "His abstemious habits kept him sharp long after his peers had slowed down.",
    tags: ["virtue", "character"],
  },
  {
    word: "Solecism",
    partOfSpeech: "noun",
    pronunciation: "SOL-ih-siz-um",
    definition: "A grammatical mistake or breach of etiquette.",
    friendly:
      "A slip-up in grammar or manners — the kind of small error that makes a stickler wince.",
    example: "\"Between you and I\" is a common solecism that still makes grammarians flinch.",
    tags: ["speech", "criticism"],
  },
  {
    word: "Internecine",
    partOfSpeech: "adjective",
    pronunciation: "in-ter-NESS-een",
    definition: "Relating to conflict within a group; mutually destructive.",
    friendly:
      "Infighting that tears a group apart from the inside — a fight where everyone loses, because it's family against family.",
    example: "The party's internecine squabbling did more damage than any outside opponent could.",
    tags: ["conflict"],
  },
  {
    word: "Pococurante",
    variants: ["Pococurantism"],
    partOfSpeech: "adjective / noun",
    pronunciation: "poh-koh-kyoo-RAN-tee",
    definition: "Indifferent, careless attitude.",
    friendly:
      "A shrug turned into a whole personality — caring so little about things that used to matter that nothing seems worth the effort anymore.",
    example: "His pococurante attitude toward the awards ceremony surprised everyone who knew how hard he'd worked.",
    tags: ["character"],
  },
  {
    word: "Imbroglio",
    partOfSpeech: "noun",
    pronunciation: "im-BROHL-yoh",
    definition: "A confused, complicated situation or dispute.",
    friendly:
      "A tangled, messy situation that's hard to make sense of — part misunderstanding, part drama, all confusion.",
    example: "The whole seating-chart imbroglio started with one misplaced name card.",
    tags: ["conflict"],
  },
  {
    word: "Minatory",
    partOfSpeech: "adjective",
    pronunciation: "MIN-uh-tor-ee",
    definition: "Threatening, menacing.",
    friendly:
      "Carrying an unmistakable air of threat — a minatory look or letter makes it very clear something bad might follow.",
    example: "The minatory tone of the letter made the tenant nervous before she'd even opened the envelope.",
    tags: ["conflict"],
  },
  {
    word: "Obloquy",
    partOfSpeech: "noun",
    pronunciation: "OB-luh-kwee",
    definition: "Strong public criticism or verbal abuse.",
    friendly:
      "Loud, public condemnation — the kind of blistering criticism that plays out in front of everyone.",
    example: "The whistleblower faced years of public obloquy before history proved her right.",
    tags: ["criticism"],
  },
  {
    word: "Paroxysm",
    partOfSpeech: "noun",
    pronunciation: "PAR-uk-siz-um",
    definition: "A sudden violent outburst, of emotion or action.",
    friendly:
      "A sudden, intense burst that overwhelms you all at once — a fit of laughter, rage, or coughing that hits like a wave.",
    example: "She was seized by a paroxysm of laughter she couldn't explain to anyone else in the room.",
    tags: ["emotion"],
  },
  {
    word: "Adscititious",
    partOfSpeech: "adjective",
    pronunciation: "ad-sih-TISH-us",
    definition: "Added from an external source, not inherent.",
    friendly:
      "Bolted on from outside rather than built in from the start — an extra, not a core part.",
    example: "The commentary feels adscititious, as if it were tacked onto an already finished text.",
    tags: ["knowledge"],
  },
  {
    word: "Nescience",
    partOfSpeech: "noun",
    pronunciation: "NESH-unss",
    definition: "Lack of knowledge, ignorance.",
    friendly:
      "Simple not-knowing — a gap in knowledge, without any judgment attached to it.",
    example: "He admitted his nescience of French wine and let the sommelier choose.",
    tags: ["knowledge", "criticism"],
  },
  {
    word: "Prurience",
    partOfSpeech: "noun",
    pronunciation: "PROOR-ee-enss",
    definition: "Excessive interest in sexual matters.",
    friendly:
      "An overeager, leering kind of curiosity about anything racy — interest that's gone past healthy into nosy.",
    example: "The tabloid's prurience over the couple's private life bordered on obsessive.",
    tags: ["vice", "character"],
  },
  {
    word: "Fuliginous",
    partOfSpeech: "adjective",
    pronunciation: "fyoo-LIJ-ih-nus",
    definition: "Sooty, dark, murky.",
    friendly:
      "Dark and smoky-looking, like everything's coated in a thin layer of soot.",
    example: "A fuliginous haze hung over the factory town at dusk.",
    tags: ["appearance"],
  },
  {
    word: "Gainsay",
    partOfSpeech: "verb",
    pronunciation: "GAYN-say",
    definition: "To deny or contradict.",
    friendly:
      "To flatly speak against something someone else said — to say \"no, that's not right\" straight to their face.",
    example: "No one dared gainsay the old captain's account of the storm.",
    tags: ["speech", "conflict"],
  },
  {
    word: "Ignavia",
    partOfSpeech: "noun",
    pronunciation: "ig-NAH-vee-uh",
    definition: "Laziness, sloth (from Latin).",
    friendly:
      "An old Latin word for pure laziness — the drag of not wanting to do anything at all.",
    example: "The monks preached against ignavia as one of the soul's quiet dangers.",
    tags: ["vice", "archaic"],
  },
  {
    word: "Escutcheon",
    partOfSpeech: "noun",
    pronunciation: "eh-SKUTCH-un",
    definition: "A shield displaying a coat of arms.",
    friendly:
      "The shield-shaped emblem showing a family's coat of arms — its heraldic \"logo,\" basically.",
    example: "The family's escutcheon still hangs above the old manor's front door.",
    tags: ["objects", "archaic"],
  },
  {
    word: "Superannuated",
    partOfSpeech: "adjective",
    pronunciation: "soo-per-AN-yoo-ay-ted",
    definition: "Outdated, obsolete, or retired due to age.",
    friendly:
      "Past its useful prime and put out to pasture — too old-fashioned or worn out to keep doing the job.",
    example: "The superannuated printer finally got replaced after fifteen years of jamming.",
    tags: ["criticism"],
  },
  {
    word: "Succedanea",
    partOfSpeech: "noun",
    pronunciation: "suk-sih-DAY-nee-uh",
    definition: "Substitutes, especially in medicine.",
    friendly:
      "Stand-in remedies used when the real treatment isn't available — medical understudies, essentially.",
    example: "Wartime doctors often relied on succedanea when proper medicines ran out.",
    tags: ["objects", "knowledge"],
  },
  {
    word: "Rodomontade",
    partOfSpeech: "noun",
    pronunciation: "rod-oh-mon-TAYD",
    definition: "Boastful, blustering talk.",
    friendly:
      "Big, blustery bragging — loud talk about your own greatness that's mostly hot air.",
    example: "His rodomontade about \"single-handedly\" saving the project fooled no one who'd actually been there.",
    tags: ["speech", "criticism", "vice"],
  },
  {
    word: "Chicane",
    partOfSpeech: "verb",
    pronunciation: "shih-KAYN",
    definition: "To use trickery or deceit to achieve something.",
    friendly:
      "To wriggle your way to a goal through sneaky tricks rather than fair play.",
    example: "He chicaned his way into the deal with a contract full of fine print.",
    tags: ["conflict", "vice"],
  },
  {
    word: "Mathesis",
    partOfSpeech: "noun",
    pronunciation: "muh-THEE-sis",
    definition: "The pure or abstract science of learning or knowledge, often mathematics.",
    friendly:
      "Learning in its purest, most abstract form — the deep structure of knowledge itself, especially the mathematical kind.",
    example: "The philosopher dreamed of a universal mathesis that could unify every field of knowledge.",
    tags: ["knowledge"],
  },
  {
    word: "Pedantic",
    partOfSpeech: "adjective",
    pronunciation: "puh-DAN-tik",
    definition: "Excessively concerned with formal rules or trivial detail.",
    friendly:
      "Overly strict about the small stuff — correcting minor technicalities that don't really change anything.",
    example: "It felt a little pedantic to argue about \"who\" versus \"whom\" in a text message.",
    tags: ["criticism", "knowledge"],
  },
  {
    word: "Coruscation",
    partOfSpeech: "noun",
    pronunciation: "kor-uh-SKAY-shun",
    definition: "A flashing, sparkling light.",
    friendly:
      "A quick, glittering flash of light — think sunlight bouncing off water, or a diamond catching the light.",
    example: "The coruscation of the chandelier scattered light across every corner of the ballroom.",
    tags: ["appearance"],
  },
  {
    word: "Tyro",
    partOfSpeech: "noun",
    pronunciation: "TY-roh",
    definition: "A beginner, novice.",
    friendly:
      "Someone brand new to a skill or field — still learning the ropes, not yet an expert.",
    example: "Even a tyro chess player can spot that blunder.",
    tags: ["beginnings", "people"],
  },
  {
    word: "Execrable",
    partOfSpeech: "adjective",
    pronunciation: "EK-sih-kruh-bul",
    definition: "Extremely bad, detestable.",
    friendly:
      "Bad in a way that deserves real disgust — not just \"not great,\" but genuinely awful.",
    example: "The reviewer called the sequel execrable, and the box office numbers agreed.",
    tags: ["criticism"],
  },
  {
    word: "Incarnadine",
    partOfSpeech: "adjective",
    pronunciation: "in-KAR-nuh-dine",
    definition: "Blood-red in color.",
    friendly:
      "A deep, vivid red — the color of fresh blood, famously used by Shakespeare's Macbeth.",
    example: "The sunset turned the whole sky an incarnadine glow.",
    tags: ["appearance"],
  },
  {
    word: "Interstice",
    partOfSpeech: "noun",
    pronunciation: "in-TER-stiss",
    definition: "A small gap or space between things.",
    friendly:
      "The tiny in-between space that's easy to overlook — the crack between the floorboards, the gap in a schedule.",
    example: "Weeds pushed up through every interstice in the old brick path.",
    tags: ["objects"],
  },
  {
    word: "Animadversion",
    partOfSpeech: "noun",
    pronunciation: "an-ih-mad-VER-zhun",
    definition: "Critical or censorious remarks.",
    friendly:
      "Pointed, disapproving comments — the kind of critique that carries a bit of a scolding tone.",
    example: "The professor's animadversions on the essay filled the margins in red ink.",
    tags: ["criticism"],
  },
  {
    word: "Irrefragable",
    partOfSpeech: "adjective",
    pronunciation: "ir-eh-FRAG-uh-bul",
    definition: "Impossible to refute, undeniable.",
    friendly:
      "So solidly proven there's no arguing with it — the case is simply closed.",
    example: "The DNA evidence was irrefragable, and the trial ended within the hour.",
    tags: ["knowledge"],
  },
  {
    word: "Involution",
    partOfSpeech: "noun",
    pronunciation: "in-voh-LOO-shun",
    definition: "Complexity, intricacy; also a curling inward.",
    friendly:
      "A tangled, folded-in-on-itself kind of complexity — things wrapped so tightly together they're hard to pull apart.",
    example: "The plot's involution left half the audience trying to untangle it after the credits.",
    tags: ["knowledge", "appearance"],
  },
  {
    word: "Dint",
    partOfSpeech: "noun",
    pronunciation: "DINT",
    definition: "Force or effort, as in \"by dint of.\"",
    friendly:
      "Sheer effort or force — mostly survives today in the phrase \"by dint of hard work.\"",
    example: "He passed the exam by dint of sheer, stubborn practice.",
    tags: ["archaic"],
  },
  {
    word: "Mortised",
    partOfSpeech: "adjective",
    pronunciation: "MOR-tist",
    definition: "Joined using a mortise-and-tenon joint; fitted securely together.",
    friendly:
      "Locked together the old-fashioned carpenter's way — one piece slotting snugly into a hole cut just for it.",
    example: "The old barn's beams were mortised together without a single nail.",
    tags: ["objects"],
  },
  {
    word: "Apposite",
    partOfSpeech: "adjective",
    pronunciation: "AP-uh-zit",
    definition: "Highly relevant, apt.",
    friendly:
      "Exactly the right fit for the moment — a comment, quote, or example that lands perfectly on point.",
    example: "Her apposite remark summed up the whole debate in one sentence.",
    tags: ["speech", "virtue"],
  },
  {
    word: "Lambent",
    partOfSpeech: "adjective",
    pronunciation: "LAM-bent",
    definition: "Softly glowing or flickering (light); also, light wit.",
    friendly:
      "Glowing gently rather than blazing — a soft, flickering light, or a wit that's playful rather than sharp.",
    example: "Candlelight cast a lambent glow across the old dining room.",
    tags: ["appearance"],
  },
  {
    word: "Anchorite",
    partOfSpeech: "noun",
    pronunciation: "ANG-kor-ite",
    definition: "A religious recluse living in solitude.",
    friendly:
      "Someone who withdraws from the world entirely to live alone in prayer and reflection.",
    example: "The anchorite lived in a small cell attached to the church for over thirty years.",
    tags: ["people", "religion"],
  },
  {
    word: "Slake",
    partOfSpeech: "verb",
    pronunciation: "SLAYK",
    definition: "To satisfy thirst; to quench.",
    friendly:
      "To fully satisfy a craving — most often thirst, but figuratively any deep want or need.",
    example: "One cold glass of water slaked his thirst after the long hike.",
    tags: ["character"],
  },
  {
    word: "Acicular",
    partOfSpeech: "adjective",
    pronunciation: "uh-SIK-yoo-lar",
    definition: "Needle-shaped.",
    friendly:
      "Long, thin, and pointed like a needle — the shape of a pine needle or a sharp little crystal.",
    example: "Pine trees are easy to identify by their acicular leaves.",
    tags: ["appearance", "objects"],
  },
  {
    word: "Effete",
    partOfSpeech: "adjective",
    pronunciation: "eh-FEET",
    definition: "Exhausted of vitality, weak, overrefined.",
    friendly:
      "Worn out and soft — having lost its original strength or vigor through too much comfort or refinement.",
    example: "Critics called the once-daring magazine effete, a shadow of its bold early years.",
    tags: ["character", "criticism"],
  },
  {
    word: "Appurtenance",
    partOfSpeech: "noun",
    pronunciation: "uh-PER-tuh-nuns",
    definition: "An accessory or minor attached item or right.",
    friendly:
      "A small extra that comes attached to something bigger — the accessories and add-ons that belong with the main thing.",
    example: "The lease included the garage and all its appurtenances.",
    tags: ["objects"],
  },
  {
    word: "Gloze",
    partOfSpeech: "verb",
    pronunciation: "GLOHZ",
    definition: "To gloss over or minimize a fault.",
    friendly:
      "To smooth over a mistake with soft words, making it sound smaller than it really is.",
    example: "He tried to gloze over the missed deadline with vague talk of \"unforeseen challenges.\"",
    tags: ["speech", "vice"],
  },
  {
    word: "Incipient",
    partOfSpeech: "adjective",
    pronunciation: "in-SIP-ee-ent",
    definition: "In an early stage, just beginning.",
    friendly:
      "Just starting to show itself — the very first, barely-visible stage of something bigger to come.",
    example: "Doctors caught the incipient signs of the illness before it could spread.",
    tags: ["beginnings"],
  },
  {
    word: "Afflatus",
    partOfSpeech: "noun",
    pronunciation: "uh-FLAY-tus",
    definition: "Creative inspiration, especially divine.",
    friendly:
      "A sudden rush of inspiration that feels bigger than you — as if the idea were breathed into you from somewhere else.",
    example: "The poet described the whole piece arriving in one burst of afflatus at 3 a.m.",
    tags: ["religion", "virtue", "knowledge"],
  },
];

export const words: WordEntry[] = raw.map((w) => ({
  id: slugify(w.word),
  ...w,
}));

export function getWordOfTheDay(date: Date = new Date()): WordEntry {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date.getTime() - start.getTime();
  const dayOfYear = Math.floor(diff / (1000 * 60 * 60 * 24));
  return words[dayOfYear % words.length];
}
