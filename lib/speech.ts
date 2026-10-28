import type { WordEntry } from "@/lib/words";

/*
 * What the voice is handed, and which voice hands it over.
 *
 * Ported from Gloss (the Flutter edition of this lexicon), where every rule
 * below was measured on a device first: lib/models/respelling.dart,
 * lib/models/word_entry.dart and lib/state/speech_controller.dart. Browsers
 * ignore SSML, so Gloss's <phoneme> route has no counterpart here; the
 * respelling is what carries the sound instead.
 */

/**
 * A respelling as a voice should hear it.
 *
 * The respellings mark stress in capitals (`HEB-ih-tood`), and an engine reads
 * a short run of capitals as an initialism: *hebetude* came out "aitch ee bee,
 * tood". So the voice gets the syllables in lower case, separated by spaces
 * (a hyphen is read as a pause or as "dash"). The page keeps its capitals.
 */
export function spokenRespelling(respelling: string): string {
  return respelling
    .split(/[-\s]+/)
    .filter(Boolean)
    .map((s) => (s === s.toUpperCase() ? s.toLowerCase() : s))
    .map((s) => SPOKEN_SYLLABLES[s] ?? s)
    .join(" ");
}

/**
 * Syllables an engine spells instead of saying, and what to hand it instead.
 * Measured, not reasoned: `par` is spelled and `tuh` is not. Same table as
 * Gloss; see the comments there for the word each one was measured against.
 */
const SPOKEN_SYLLABLES: Record<string, string> = {
  ak: "ack",
  ap: "app",
  // Two letters are two names: "E-E-dul-kuh-rate". The name of E is the sound.
  ee: "e",
  ek: "eck",
  ig: "ihg",
  ih: "ihh",
  im: "ihmm",
  ir: "ihhr",
  ob: "obb",
  od: "odd",
  ol: "awl",
  uk: "uck", // was read "U.K."
  cor: "core",
  guh: "gah",
  koh: "koe",
  luh: "lah",
  pab: "pabb",
  par: "parr",
  parr: "parre",
  pid: "pidd",
  ret: "rett",
  rih: "rihh",
  vid: "vidd",
  sy: "sigh", // was read "ess-why"
  vy: "vye", // was read "vee-why"
  // Ordinary words, so no engine has to guess: *pietistic* opened on "pee".
  py: "pie",
  fy: "fie",
  ty: "tie",
};

/** The short reading a card gives: the word, then what it means. */
export function spokenGlance(entry: WordEntry): string {
  return `${entry.word}. ${entry.friendly}`;
}

/**
 * The whole entry, in the order the page sets it out, under the page's own
 * headings. Returned as separate passages so each is its own utterance:
 * Chrome cuts a single long utterance off partway through.
 */
export function spokenEntry(entry: WordEntry): string[] {
  return [
    `${entry.word}. ${spokenRespelling(entry.pronunciation)}.`,
    `${entry.partOfSpeech}.`,
    entry.variants?.length ? `Also ${entry.variants.join(", ")}.` : "",
    `In plain words: ${entry.friendly}`,
    `The definition: ${entry.definition}`,
    `In a sentence: ${entry.example}`,
  ].filter(Boolean);
}

/**
 * Apple's novelty and effect voices. Safari on iPhone, iPad and Mac lists them
 * alongside the reading voices, and none of them is fit to read a lexicon.
 * Matched on the voice's name with any "(English (US))" suffix removed.
 */
const NOVELTY_VOICES = new Set([
  "albert",
  "bad news",
  "bahh",
  "bells",
  "boing",
  "bubbles",
  "cellos",
  "deranged",
  "good news",
  "hysterical",
  "jester",
  "junior",
  "organ",
  "pipe organ",
  "princess",
  "ralph",
  "superstar",
  "trinoids",
  "whisper",
  "wobble",
  "zarvox",
]);

function baseName(voice: SpeechSynthesisVoice): string {
  return voice.name.replace(/\s*\(.*\)\s*$/, "").trim().toLowerCase();
}

export function isNoveltyVoice(voice: SpeechSynthesisVoice): boolean {
  return NOVELTY_VOICES.has(baseName(voice));
}

function isEnglish(voice: SpeechSynthesisVoice): boolean {
  return /^en([-_]|$)/i.test(voice.lang);
}

const REGION_NAMES: Record<string, string> = {
  "en-au": "Australian English",
  "en-ca": "Canadian English",
  "en-gb": "British English",
  "en-ie": "Irish English",
  "en-in": "Indian English",
  "en-nz": "New Zealand English",
  "en-ph": "Philippine English",
  "en-sg": "Singapore English",
  "en-us": "American English",
  "en-za": "South African English",
};

/** Where an English voice is spoken, in the words a reader would use. */
export function regionName(lang: string): string {
  const key = lang.replace("_", "-").toLowerCase();
  return REGION_NAMES[key] ?? `English (${lang})`;
}

/** "Samantha · American English", with "online" for a network voice. */
export function voiceLabel(voice: SpeechSynthesisVoice): string {
  const label = `${voice.name.replace(/\s*\(.*\)\s*$/, "")} · ${regionName(voice.lang)}`;
  return voice.localService ? label : `${label} · online`;
}

/** The English voices a reader may choose between, best first. */
export function englishVoices(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice[] {
  // Prefers US, then GB, then any English; an on-device voice over an online
  // one, which reads with the network off and sends nothing anywhere.
  const score = (v: SpeechSynthesisVoice) => {
    const lang = v.lang.replace("_", "-").toLowerCase();
    let value = lang === "en-us" ? 40 : lang === "en-gb" ? 30 : 20;
    if (v.localService) value += 15;
    if (v.default) value += 5;
    return value;
  };
  return voices
    .filter((v) => isEnglish(v) && !isNoveltyVoice(v))
    .sort((a, b) => score(b) - score(a) || a.name.localeCompare(b.name));
}
