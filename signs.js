/* ScamCheck BD: the warning signs and how they are found. Nothing here uses the internet. */
"use strict";

/* Words in these sentences warn you NOT to share a code, so they are not a request for it. */
const WARNS = /(never|do\s*n[o']?t|don’t|not)\s+(\w+\s+){0,2}(share|tell|give|disclose|send|reveal)|(শেয়ার|শেয়ার|প্রকাশ)\s*করবেন\s*না|(দিবেন|দেবেন|বলবেন|জানাবেন|পাঠাবেন)\s*না|(korben|diben|deben|bolben|janaben)\s+na\b|will never ask|কখনো(ই)?\s+(.{0,30})\s*(চায়|চাইবে|চায়)\s*না/iu;
const SECRET = "(?:\\b(?:pin|otp|cvv|password|passcode)\\b|(?:verification|security|secret)\\s*code|\\b\\d\\s*digit(?:er)?\\s*code|পিন|ওটিপি|পাসওয়ার্ড|পাসওয়ার্ড|গোপন\\s*(?:কোড|নম্বর|নাম্বার)|(?:ভেরিফিকেশন|সংখ্যার|ডিজিটের)\\s*কোড|কোডটি|কোডটা|code\\s*(?:ta|ti)\\b)";
const ASK = "(?:\\b(?:send|share|tell|give|reply|provide|enter|submit|confirm|say|update|bolun|bolen|den|din|pathan|janan)\\b|বলুন|বলেন|দিন|দেন|পাঠান|পাঠিয়ে|পাঠিয়ে|জানান|লিখুন|লাগবে|দিতে হবে|আপডেট)";
const BRANDS = "(?:b[ -]?kash|বিকাশ|nagad|নগদ|rocket|রকেট|upay|উপায়|উপায়|bank|ব্যাংক)";
const TAKA = "(?:\\b(?:tk|taka|bdt)\\.?\\s*[\\d,]+|[\\d,]+\\s*(?:tk|taka|bdt|/-)|৳\\s*[\\d০-৯,]+|[\\d০-৯,]+\\s*(?:লাখ|হাজার|কোটি)?\\s*(?:টাকা|৳))";
const OFFICIAL = /(^|\.)(bkash\.com|nagad\.com\.bd|gov\.bd)$/i;
const rx = s => new RegExp(s, "giu");
/* Letters such as য় can be stored in two ways. Text and rules are both changed to the same one. */
const same = re => new RegExp(re.source.normalize("NFC"), re.flags);

const SIGNS = [
  {id: "secret", weight: 3, find: [rx(`${SECRET}[^.!?।\\n]{0,45}${ASK}`), rx(`${ASK}[^.!?।\\n]{0,30}${SECRET}`)], skip: WARNS,
    bn: ["গোপন কোড চাইছে", "পিন, ওটিপি বা পাসওয়ার্ড কেউ চাইতে পারে না। বিকাশ, নগদ বা ব্যাংকের আসল কর্মীও না।"],
    en: ["Asks for a secret code", "Nobody should ask for your PIN, OTP or password. That includes real bKash, Nagad or bank staff."]},
  {id: "remote", weight: 3, find: [/\b(any\s?desk|team\s?viewer|quick\s?support|rust\s?desk)\b/giu, /\S*\.apk\b/giu, /\b(install|download)\b[^.!?।\n]{0,30}\bapp\b[^.!?।\n]{0,30}\b(link|whatsapp|telegram)\b/giu, /(\*\*?(21|61|62|67|401|004)\*[\d০-৯+*]*#?)/gu],
    bn: ["ফোনের নিয়ন্ত্রণ নিতে চায়", "এমন অ্যাপ বা ডায়াল কোড দিয়ে আপনার ফোন, কল বা ওটিপি অন্যের হাতে চলে যেতে পারে।"],
    en: ["Tries to control your phone", "Apps or dial codes like this can hand your screen, calls or OTPs to someone else."]},
  {id: "prize", weight: 3, find: [/\b(lottery|lotari|jackpot|lucky\s*(draw|winner)|you\s*(have|'ve|’ve)?\s*won|winner of|prize money|jitechen|jitesen|jite\s*(gechen|giyechen))\b/giu, /(লটারি|লটারী|জিতেছেন|জিতে\s*(গেছেন|গিয়েছেন|গিয়েছেন)|ভাগ্যবান|বিজয়ী\s*(হয়েছেন|হয়েছেন)|বিজয়ী\s*হয়েছেন|পুরস্কার\s*(পেয়েছেন|পেয়েছেন))/gu],
    bn: ["পুরস্কারের লোভ দেখাচ্ছে", "যে লটারি আপনি কাটেননি, তার পুরস্কার পাওয়ার কথা নয়।"],
    en: ["Offers a prize", "You cannot win a lottery you never entered."]},
  {id: "fee", weight: 3, find: [rx(`(?:\\b(?:processing|registration|service|delivery|customs|advance|security|clearance|tax|training)\\s*(?:fee|charge|deposit|payment|money)s?\\b|\\b(?:fee|charge|advance)\\b[^.!?।\\n]{0,25}(?:pathan|send|pay|den|din)\\b)`), /((রেজিস্ট্রেশন|নিবন্ধন|প্রসেসিং|সার্ভিস|ডেলিভারি|কাস্টমস|ভ্যাট|জামানত|ট্রেনিং|অগ্রিম)\s*(ফি|চার্জ|বাবদ|টাকা|খরচ)|(ফি|চার্জ|অগ্রিম)[^.!?।\n]{0,25}(পাঠান|দিন|দিতে হবে|পাঠাতে হবে|বিকাশ করুন))/gu],
    bn: ["আগে টাকা দিতে বলছে", "চাকরি, পুরস্কার, ঋণ বা পার্সেলের নামে আগে টাকা চাওয়া প্রতারণার খুব চেনা কৌশল।"],
    en: ["Asks for money first", "Asking for a fee before a job, prize, loan or parcel is a very common trick."]},
  {id: "refund", weight: 3, find: [/\b(vul|bhul|by mistake|mistakenly|wrong(ly)?( number)?)\b[^।!?\n]{0,60}\b(ferot|ferat|return|refund|send (it )?back)\b/giu, /ভুল\s*(করে|বশত|নম্বরে|নাম্বারে)?[^।!?\n]{0,60}(ফেরত|ফিরিয়ে|ফিরিয়ে)/gu],
    bn: ["ভুলে টাকা গেছে বলছে", "আগে নিজের অ্যাপে ব্যালান্স দেখুন। এসএমএস নকল হতে পারে। সত্যি টাকা এলে হেল্পলাইনের মাধ্যমে ফেরত দিন।"],
    en: ["Says money was sent by mistake", "Check the balance in your own app first, because the SMS may be fake. If money really came, return it through the helpline."]},
  {id: "family", weight: 3, find: [/\b(new number|notun number|phone (is )?(lost|broken|broke)|accident|hospital)\b[^!?\n]{0,90}\b(send|pathao|pathan|bkash|nagad|taka|money|tk)\b/giu, /(নতুন নম্বর|নতুন নাম্বার|ফোন (হারিয়ে|হারিয়ে|নষ্ট)|এক্সিডেন্ট|অ্যাক্সিডেন্ট|দুর্ঘটনা|হাসপাতালে)[^!?\n]{0,90}(টাকা|বিকাশ|নগদ|পাঠাও|পাঠান)/gu],
    bn: ["আপনজন সেজে টাকা চাইছে", "আগের চেনা নম্বরে ফোন করে নিজে কথা বলুন। কণ্ঠও নকল করা যায়।"],
    en: ["Claims to be family in trouble", "Call the number you already know and speak to them. Voices can be faked too."]},
  {id: "job", weight: 2, find: [/\b(part[ -]?time|work from home|online job|ghore bose|home[ -]based)\b[^!?\n]{0,80}/giu, /\b(daily|per day|everyday|protidin|doinik)\s*(income|earn|salary|ay|aay)?\s*[^!?\n]{0,15}\d[\d,]{2,}/giu, /\b(earn|income)\b[^!?।\n]{0,30}\d[\d,]{2,}[^!?।\n]{0,25}(\/day|daily|per day|a day|per hour)/giu, /(ঘরে বসে (আয়|আয়|ইনকাম|কাজ)|পার্ট[ -]?টাইম (কাজ|চাকরি|জব)|(দৈনিক|প্রতিদিন|দিনে)\s*(আয়|আয়|ইনকাম)?\s*[\d০-৯][\d০-৯,-]{2,}|লাইক (দিয়ে|দিয়ে|করে)[^।!?\n]{0,25}(আয়|আয়|ইনকাম|টাকা))/gu],
    bn: ["সহজ আয়ের লোভ দেখাচ্ছে", "অচেনা কেউ অল্প কাজে বেশি টাকা দিতে চাইলে প্রায়ই পরে আপনার কাছেই টাকা চাওয়া হয়।"],
    en: ["Promises easy money", "When a stranger offers high pay for little work, they often ask you for money later."]},
  {id: "invest", weight: 2, find: [/\b(guaranteed|sure|100%)\s*(profit|return|income)\b/giu, /\b(double|triple) your (money|taka)\b/giu, /\binvest\b[^.!?\n]{0,60}\b(get|return|profit)\b/giu, /(নিশ্চিত\s*(লাভ|মুনাফা)|টাকা\s*(দ্বিগুণ|ডবল)|বিনিয়োগ[^।!?\n]{0,50}(লাভ|দ্বিগুণ|ফেরত)|বিনিয়োগ[^।!?\n]{0,50}(লাভ|দ্বিগুণ|ফেরত))/gu],
    bn: ["নিশ্চিত লাভের কথা বলছে", "সত্যিকারের কোনো বিনিয়োগে লাভের নিশ্চয়তা নেই।"],
    en: ["Promises a sure profit", "No real investment can guarantee a profit."]},
  {id: "threat", weight: 2, find: [/\b(account|a\/c|card|sim|number|wallet|id)\b[^.!?।\n]{0,40}\b(blocked?|suspend(ed)?|closed?|deactivat\w+|locked|restricted|off|bondho|bando|terminated)\b/giu, /\b(arrest|police case|legal action|warrant|mamla)\b/giu, /((অ্যাকাউন্ট|একাউন্ট|এ্যাকাউন্ট|হিসাব|কার্ড|সিম|নম্বর|নাম্বার)[^.!?।\n]{0,40}(বন্ধ|ব্লক|স্থগিত|লক|বাতিল)|গ্রেপ্তার|গ্রেফতার|মামলা (হবে|হয়েছে|হয়েছে|করা হবে)|আইনি ব্যবস্থা)/gu],
    bn: ["ভয় দেখাচ্ছে", "ভয় পেলে মানুষ ভাবার সময় পায় না। নিজে অফিসিয়াল নম্বরে ফোন করে জেনে নিন।"],
    en: ["Tries to scare you", "Fear stops people from thinking. Call the official number yourself and ask."]},
  {id: "loan", weight: 2, find: [/\b(instant|easy|quick|without (any )?(documents?|guarantor)|no documents?)\b[^.!?\n]{0,25}\bloans?\b/giu, /\bloans?\b[^.!?\n]{0,40}\b(without|no) (any )?(documents?|guarantor|papers?)\b/giu, /(কাগজপত্র ছাড়া|কাগজপত্র ছাড়া|জামিনদার ছাড়া|জামানত ছাড়া|সহজ শর্তে|মাত্র [\d০-৯]+ মিনিটে)[^।!?\n]{0,30}(ঋণ|লোন)/gu],
    bn: ["খুব সহজে ঋণ দিতে চায়", "এমন ঋণের অ্যাপ বা এজেন্ট আগে ফি চায়, বা ফোনের তথ্য নিয়ে পরে ভয় দেখায়।"],
    en: ["Offers a very easy loan", "Loan apps or agents like this may ask for a fee first, or take your phone data and threaten you later."]},
  {id: "grant", weight: 2, find: [/(উপবৃত্তি|বৃত্তির টাকা|ভাতার টাকা|ভাতা|প্রণোদনা|সরকারি অনুদান|অনুদানের টাকা)[^!?\n]{0,80}(যোগাযোগ|কল|ফোন|নম্বর|নাম্বার|কোড|লিংক|লিঙ্ক)/gu, /\b(upobritti|stipend|scholarship money|government (grant|aid)|bhata)\b[^!?\n]{0,80}\b(call|contact|code|link|jogajog|number)\b/giu],
    bn: ["ভাতা বা উপবৃত্তির নামে যোগাযোগ করতে বলছে", "স্কুল, ইউনিয়ন পরিষদ বা সরকারি অফিসে নিজে জেনে নিন। এসএমএসের নম্বরে নয়।"],
    en: ["Uses a stipend or government aid", "Ask your school, union council or a government office yourself, not the number in the SMS."]},
  {id: "chat", weight: 1, find: [/\b(whats\s?app|telegram|imo|wa\.me|t\.me)\b\S*/giu, /(হোয়াটসঅ্যাপ|হোয়াটসঅ্যাপ|হোয়াটসএপ|টেলিগ্রাম|ইমো)/gu],
    bn: ["অন্য অ্যাপে যেতে বলছে", "প্রতারকেরা প্রায়ই কথা হোয়াটসঅ্যাপ, টেলিগ্রাম বা ইমোতে নিয়ে যায়।"],
    en: ["Moves you to another app", "Scammers often move the talk to WhatsApp, Telegram or imo."]},
  {id: "hurry", weight: 1, find: [/\b(urgent(ly)?|immediately|right now|within \d+ ?(hours?|hrs?|minutes?|mins?)|last chance|expires? (today|soon)|today only|ekhoni|ekhuni|taratari|joruri|ajkei|ajker moddhe)\b/giu, /(এখনই|এখনি|এক্ষুনি|জরুরি|জরুরী|আজকের মধ্যে|আজই|দ্রুত|[\d০-৯]+\s*(ঘণ্টার|ঘন্টার|মিনিটের)\s*মধ্যে|শেষ সুযোগ|তাড়াতাড়ি|তাড়াতাড়ি)/gu],
    bn: ["তাড়াহুড়া করাচ্ছে", "তাড়া দেওয়া হয় যাতে কাউকে জিজ্ঞেস করার সময় না পান।"],
    en: ["Rushes you", "They hurry you so that you have no time to ask anyone."]},
];

for (const s of SIGNS) { s.find = s.find.map(same); if (s.skip) s.skip = same(s.skip); }

const NOTE = {
  link: {bn: ["অচেনা লিংক", "লিংকে চাপ দেবেন না। দরকার হলে অফিসিয়াল অ্যাপ নিজে খুলে দেখুন।"], en: ["Unknown link", "Do not tap it. If you need to check something, open the official app yourself."]},
  fakelink: {bn: ["নকল ঠিকানা হতে পারে", "নামটা চেনা মনে হলেও এটা বিকাশ বা নগদের আসল ওয়েব ঠিকানা নয়।"], en: ["Looks like a copied address", "The name looks familiar, but this is not bKash's or Nagad's real web address."]},
  caller: {bn: ["সাধারণ মোবাইল নম্বর", "বিকাশ ফোন করে ১৬২৪৭ থেকে, নগদ ১৬১৬৭ থেকে। এটা একজনের ব্যক্তিগত নম্বর।"], en: ["An ordinary mobile number", "bKash calls from 16247 and Nagad from 16167. This is someone's personal number."]},
};

/* Links: known official addresses are left alone. Shorteners, odd addresses and copied names are not. */
function links(text) {
  const out = [], re = /(?:https?:\/\/|www\.)[^\s<>"'।]+|\b[a-z0-9-]+(?:\.[a-z0-9-]+)*\.(?:com|net|org|info|xyz|top|site|online|shop|live|vip|club|icu|cc|link|click|app|me|ly|gd|co|bd|io)\b(?:\/[^\s<>"'।]*)?/giu;
  for (const m of text.matchAll(re)) {
    const host = m[0].replace(/^https?:\/\//i, "").split(/[/?#:]/)[0].toLowerCase();
    if (OFFICIAL.test(host) || text[m.index - 1] === "@" || /^(wa|t)\.me$/.test(host)) continue;
    const copied = /b-?k[a4]sh|n[a4]g[a4]d/i.test(host);
    out.push({id: copied ? "fakelink" : "link", weight: copied ? 3 : 1, start: m.index, end: m.index + m[0].replace(/[.,!?)]+$/, "").length});
  }
  return out;
}

const clauseAround = (text, i) => {
  const before = Math.max(...[".", "!", "?", "।", "\n"].map(c => text.lastIndexOf(c, i - 1))) + 1;
  const after = text.slice(i).search(/[.!?।\n]/);
  return text.slice(before, after < 0 ? undefined : i + after);
};

/* Text -> {level, score, hits: [{id, start, end}], signs: [ids], code} */
function check(raw) {
  const text = raw.normalize("NFC"); // "hits" are positions in this text
  const hits = [];
  for (const sign of SIGNS) for (const re of sign.find) for (const m of text.matchAll(re)) {
    if (!m[0].trim() || (sign.skip && sign.skip.test(clauseAround(text, m.index)))) continue;
    hits.push({id: sign.id, weight: sign.weight, start: m.index, end: m.index + m[0].trimEnd().length});
  }
  hits.push(...links(text));
  if (new RegExp(BRANDS.normalize("NFC"), "iu").test(text) && hits.some(h => h.weight >= 2)) {
    for (const m of text.matchAll(/(?:\+?88)?01[3-9]\d{2}-?\d{6}|(?:\+?৮৮)?০১[৩-৯][০-৯]{2}-?[০-৯]{6}/gu)) hits.push({id: "caller", weight: 1, start: m.index, end: m.index + m[0].length});
  }
  const signs = [...new Map(hits.map(h => [h.id, h])).values()].sort((a, b) => b.weight - a.weight);
  const score = signs.reduce((n, s) => n + s.weight, 0);
  // A code message from a real service: it holds a code and tells you not to share it.
  const code = !signs.some(s => s.id === "secret") && new RegExp((SECRET + "|\\bcode\\b|কোড").normalize("NFC"), "iu").test(text) && /[\d০-৯]{4,8}/u.test(text);
  return {level: score >= 3 ? 2 : score ? 1 : 0, score, signs: signs.map(s => s.id), code, hits: tidyHits(hits)};
}

/* Overlapping marks: keep the heavier one, then the earlier one */
function tidyHits(hits) {
  const kept = [];
  for (const h of [...hits].sort((a, b) => b.weight - a.weight || a.start - b.start)) if (!kept.some(k => h.start < k.end && k.start < h.end)) kept.push(h);
  return kept.sort((a, b) => a.start - b.start);
}

const about = (id, lang) => (NOTE[id] || SIGNS.find(s => s.id === id))[lang];

if (typeof module !== "undefined") module.exports = {check, about, SIGNS, NOTE};
