import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const sourceFile = path.join(ROOT, "../data/games/content/tense-changer.ts");

const THIRD_SINGULAR = new Set([
 "He",
 "She",
 "The engineer",
 "The director",
 "The chef",
 "The driver",
 "The board",
 "My cousin",
 "The client",
 "The farmer",
 "The editor",
 "The guard",
 "The intern",
]);

const PLURAL_SUBJ = new Set([
 "We",
 "They",
 "The nurses",
 "Our team",
 "The volunteers",
 "Two students",
 "The guests",
 "The musicians",
 "The researchers",
 "The athletes",
 "The clients",
 "The farmers",
 "The editors",
 "The guards",
 "The interns",
]);

const subjects = [
 "I",
 "You",
 "We",
 "They",
 "He",
 "She",
 "The engineer",
 "The nurses",
 "Our team",
 "My cousin",
 "The volunteers",
 "The director",
 "Two students",
 "The guests",
 "The driver",
 "The chef",
 "The musicians",
 "The researchers",
 "The athletes",
 "The board",
 "The clients",
 "The farmers",
 "The editors",
 "The guards",
 "The interns",
];

const verbPacks = [
 { v: "finish", past: "finished", pp: "finished", ing: "finishing", rest: "the assignment" },
 { v: "review", past: "reviewed", pp: "reviewed", ing: "reviewing", rest: "the contract" },
 { v: "update", past: "updated", pp: "updated", ing: "updating", rest: "the software" },
 { v: "deliver", past: "delivered", pp: "delivered", ing: "delivering", rest: "the package" },
 { v: "organize", past: "organized", pp: "organized", ing: "organizing", rest: "the event" },
 { v: "explain", past: "explained", pp: "explained", ing: "explaining", rest: "the rules" },
 { v: "prepare", past: "prepared", pp: "prepared", ing: "preparing", rest: "the presentation" },
 { v: "analyze", past: "analyzed", pp: "analyzed", ing: "analyzing", rest: "the data" },
 { v: "approve", past: "approved", pp: "approved", ing: "approving", rest: "the proposal" },
 { v: "record", past: "recorded", pp: "recorded", ing: "recording", rest: "the interview" },
 { v: "restore", past: "restored", pp: "restored", ing: "restoring", rest: "the painting" },
 { v: "translate", past: "translated", pp: "translated", ing: "translating", rest: "the document" },
 { v: "compare", past: "compared", pp: "compared", ing: "comparing", rest: "the results" },
 { v: "reduce", past: "reduced", pp: "reduced", ing: "reducing", rest: "the costs" },
 { v: "expand", past: "expanded", pp: "expanded", ing: "expanding", rest: "the business" },
 { v: "confirm", past: "confirmed", pp: "confirmed", ing: "confirming", rest: "the booking" },
 { v: "reserve", past: "reserved", pp: "reserved", ing: "reserving", rest: "a table" },
 { v: "install", past: "installed", pp: "installed", ing: "installing", rest: "the equipment" },
 { v: "collect", past: "collected", pp: "collected", ing: "collecting", rest: "the samples" },
 { v: "discover", past: "discovered", pp: "discovered", ing: "discovering", rest: "a solution" },
 { v: "discuss", past: "discussed", pp: "discussed", ing: "discussing", rest: "the budget" },
 { v: "measure", past: "measured", pp: "measured", ing: "measuring", rest: "the temperature" },
 { v: "predict", past: "predicted", pp: "predicted", ing: "predicting", rest: "the outcome" },
 { v: "publish", past: "published", pp: "published", ing: "publishing", rest: "the article" },
 { v: "select", past: "selected", pp: "selected", ing: "selecting", rest: "a candidate" },
 { v: "support", past: "supported", pp: "supported", ing: "supporting", rest: "the project" },
 { v: "train", past: "trained", pp: "trained", ing: "training", rest: "new staff" },
 { v: "verify", past: "verified", pp: "verified", ing: "verifying", rest: "the details" },
 { v: "observe", past: "observed", pp: "observed", ing: "observing", rest: "the experiment" },
 { v: "adapt", past: "adapted", pp: "adapted", ing: "adapting", rest: "the plan" },
 { v: "combine", past: "combined", pp: "combined", ing: "combining", rest: "the ingredients" },
 { v: "correct", past: "corrected", pp: "corrected", ing: "correcting", rest: "the errors" },
 { v: "donate", past: "donated", pp: "donated", ing: "donating", rest: "the supplies" },
 { v: "encourage", past: "encouraged", pp: "encouraged", ing: "encouraging", rest: "the team" },
 { v: "evaluate", past: "evaluated", pp: "evaluated", ing: "evaluating", rest: "the performance" },
 { v: "handle", past: "handled", pp: "handled", ing: "handling", rest: "the complaint" },
 { v: "improve", past: "improved", pp: "improved", ing: "improving", rest: "the design" },
 { v: "introduce", past: "introduced", pp: "introduced", ing: "introducing", rest: "a policy" },
 { v: "maintain", past: "maintained", pp: "maintained", ing: "maintaining", rest: "the system" },
 { v: "negotiate", past: "negotiated", pp: "negotiated", ing: "negotiating", rest: "the terms" },
 { v: "operate", past: "operated", pp: "operated", ing: "operating", rest: "the machine" },
 { v: "protect", past: "protected", pp: "protected", ing: "protecting", rest: "the environment" },
 { v: "rebuild", past: "rebuilt", pp: "rebuilt", ing: "rebuilding", rest: "the bridge" },
 { v: "recover", past: "recovered", pp: "recovered", ing: "recovering", rest: "from the injury" },
 { v: "reflect", past: "reflected", pp: "reflected", ing: "reflecting", rest: "on the decision" },
 { v: "reject", past: "rejected", pp: "rejected", ing: "rejecting", rest: "the offer" },
 { v: "resolve", past: "resolved", pp: "resolved", ing: "resolving", rest: "the conflict" },
 { v: "respect", past: "respected", pp: "respected", ing: "respecting", rest: "the deadline" },
 { v: "replace", past: "replaced", pp: "replaced", ing: "replacing", rest: "the filter" },
 { v: "design", past: "designed", pp: "designed", ing: "designing", rest: "a new logo" },
 { v: "monitor", past: "monitored", pp: "monitored", ing: "monitoring", rest: "the network" },
];

function thirdForm(v) {
 const base = v.v;
 if (base.endsWith("ch") || base.endsWith("sh") || base.endsWith("x") || base.endsWith("s")) {
  return `${base}es`;
 }
 if (base.endsWith("y") && !/[aeiou]y$/i.test(base)) {
  return `${base.slice(0, -1)}ies`;
 }
 return `${base}s`;
}

function presVerb(subj, vp) {
 if (subj === "I" || subj === "You") return vp.v;
 if (THIRD_SINGULAR.has(subj)) return thirdForm(vp);
 return vp.v;
}

function haveForm(subj) {
 if (subj === "I" || subj === "You" || PLURAL_SUBJ.has(subj)) return "have";
 return "has";
}

function bePresent(subj) {
 if (subj === "I") return "am";
 if (THIRD_SINGULAR.has(subj)) return "is";
 return "are";
}

function bePast(subj) {
 if (subj === "I" || THIRD_SINGULAR.has(subj)) return "was";
 return "were";
}

function helpers(subj, vp) {
 const pv = presVerb(subj, vp);
 const pres = `${subj} ${pv} ${vp.rest}.`;
 const cont = `${subj} ${bePresent(subj)} ${vp.ing} ${vp.rest}.`;
 const past = `${subj} ${vp.past} ${vp.rest}.`;
 const perfect = `${subj} ${haveForm(subj)} ${vp.pp} ${vp.rest}.`;
 const pastCont = `${subj} ${bePast(subj)} ${vp.ing} ${vp.rest}.`;
 const ppc = `${subj} ${haveForm(subj)} been ${vp.ing} ${vp.rest}.`;
 const pastPerfect = `${subj} had ${vp.pp} ${vp.rest}.`;
 const pastPerfCont = `${subj} had been ${vp.ing} ${vp.rest}.`;
 const fut = `${subj} will ${vp.v} ${vp.rest}.`;
 const futCont = `${subj} will be ${vp.ing} ${vp.rest}.`;
 const futPerf = `${subj} will have ${vp.pp} ${vp.rest}.`;
 const futPerfCont = `${subj} will have been ${vp.ing} ${vp.rest}.`;
 return { pres, cont, past, perfect, pastCont, ppc, pastPerfect, pastPerfCont, fut, futCont, futPerf, futPerfCont };
}

const CONVERSIONS = [
 { src: "Present Simple", tgt: "Past Simple", key: "past", hint: "Geniş zamandan geçmişe: **V2** biçimini seç." },
 { src: "Present Simple", tgt: "Present Continuous", key: "cont", hint: "Şu anki süreç: **be + V-ing**." },
 { src: "Present Simple", tgt: "Future Simple", key: "fut", hint: "Gelecek için **will + yalın fiil**." },
 { src: "Past Simple", tgt: "Present Perfect", key: "perfect", hint: "Deneyim/sonuç: **have/has + V3**." },
 { src: "Past Simple", tgt: "Past Continuous", key: "pastCont", hint: "Geçmişte süren: **was/were + V-ing**." },
 { src: "Present Continuous", tgt: "Past Continuous", key: "pastCont", hint: "Geçmişte devam eden: **was/were + V-ing**." },
 { src: "Present Perfect", tgt: "Past Simple", key: "past", hint: "Belirli geçmiş an: **Past Simple**." },
 { src: "Present Perfect", tgt: "Present Perfect Continuous", key: "ppc", hint: "Süreklilik: **have/has been + V-ing**." },
 { src: "Past Continuous", tgt: "Past Perfect Continuous", key: "pastPerfCont", hint: "Önceki süreklilik: **had been + V-ing**." },
 { src: "Future Simple", tgt: "Future Continuous", key: "futCont", hint: "Gelecekte süren: **will be + V-ing**." },
 { src: "Future Simple", tgt: "Future Perfect", key: "futPerf", hint: "Tamamlanmış gelecek: **will have + V3**." },
 { src: "Past Perfect", tgt: "Past Simple", key: "past", hint: "Basit geçmiş anlatım: **Past Simple**." },
];

const SRC_KEY = {
 "Present Simple": "pres",
 "Present Continuous": "cont",
 "Past Simple": "past",
 "Present Perfect": "perfect",
 "Past Continuous": "pastCont",
 "Past Perfect": "pastPerfect",
 "Future Simple": "fut",
};

function formatPrompt(src, sentence, tgt) {
 return `${src}: ${sentence} → ${tgt}:`;
}

function uniqueOptions(correct, forms, correctKey) {
 const pool = Object.entries(forms)
  .filter(([k, v]) => k !== correctKey && v !== correct)
  .map(([, v]) => v);
 const unique = [...new Set(pool)];
 return [correct, unique[0], unique[1], unique[2]];
}

const globalUsed = new Set();

function buildLevels() {
 const out = {};
 let seed = 0;
 for (const level of ["B1", "B2", "C1", "C2"]) {
  const items = [];
  let guard = 0;
  while (items.length < 50 && guard < 8000) {
   guard += 1;
   const subj = subjects[(seed + guard) % subjects.length];
   const vp = verbPacks[(seed + guard * 7) % verbPacks.length];
   const conv = CONVERSIONS[(seed + items.length + guard) % CONVERSIONS.length];
   const srcKey = SRC_KEY[conv.src];
   if (!srcKey) continue;
   const forms = helpers(subj, vp);
   const sentence = forms[srcKey];
   const correct = forms[conv.key];
   if (!sentence || !correct || sentence === correct) continue;
   if (globalUsed.has(sentence)) continue;
   globalUsed.add(sentence);
   items.push({
    id: `tc-${level.toLowerCase()}-${items.length + 1}`,
    prompt: formatPrompt(conv.src, sentence, conv.tgt),
    options: uniqueOptions(correct, forms, conv.key),
    correctIndex: 0,
    hint: conv.hint,
   });
  }
  out[level] = items;
  seed += 113;
 }
 return out;
}

function emitMc(item) {
 const opts = item.options.map((o) => `        ${JSON.stringify(o)},`).join("\n");
 return `    mc(
      ${JSON.stringify(item.id)},
      ${JSON.stringify(item.prompt)},
      [
${opts}
      ],
      ${item.correctIndex},
      {
        hint: ${JSON.stringify(item.hint)},
      },
    ),`;
}

const byLevel = buildLevels();
const original = fs.readFileSync(sourceFile, "utf8");
const a1Match = original.match(/(  A1: \(mc\) => \[[\s\S]*?\n  \],)/);
const a2Match = original.match(/(  A2: \(mc\) => \[[\s\S]*?\n  \],)/);
if (!a1Match || !a2Match) throw new Error("A1/A2 not found");

const sections = [a1Match[1], a2Match[1]];
for (const level of ["B1", "B2", "C1", "C2"]) {
 sections.push(
  `  ${level}: (mc) => [\n${byLevel[level].map(emitMc).join("\n")}\n  ],`,
 );
}

fs.writeFileSync(
 sourceFile,
 `import { buildMcByLevel } from "@/data/games/content/shared";

export const tenseChangerByLevel = buildMcByLevel({
${sections.join("\n")}
});
`,
 "utf8",
);

console.log(
 Object.fromEntries(
  ["B1", "B2", "C1", "C2"].map((l) => [l, byLevel[l].length]),
 ),
);
console.log("global unique source sentences:", globalUsed.size);