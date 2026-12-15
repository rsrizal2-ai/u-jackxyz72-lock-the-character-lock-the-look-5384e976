// Lock the Character, Lock the Look
// A dense, copy-paste AI-video formula for keeping one character identical
// across every shot. Gate: the entry text must fit in 1000 characters.
//
// How the winner was picked: nine angles were drafted and scored on
// coverage (reference sheet, shot template, continuity, voice/lip-sync,
// QC/export, troubleshooting), density (usable detail per character) and
// whether a beginner could follow it without extra explanation. Short
// slogan-style drafts scored well on memorability but left out the seed /
// LoRA / negative-prompt mechanics that actually stop face drift, so the
// full checklist formula won.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const GATE_MAX_CHARS = 1000;

type Candidate = {
  angle: string;
  text: string;
  score: number;
};

const candidates: Candidate[] = [
  {
    angle: "slogan only",
    text: "Same face, same hair, same outfit, same seed — change the shot, never the character.",
    score: 41,
  },
  {
    angle: "reference sheet first",
    text: "Build one reference sheet (front, profile, full body, expressions), then attach it to every generation and never describe the character from memory again.",
    score: 58,
  },
  {
    angle: "seed discipline",
    text: "Lock the seed, lock the model version, lock the LoRA strength; change exactly one variable per take and log every setting next to the shot number.",
    score: 55,
  },
  {
    angle: "negative prompt focus",
    text: "Negative prompt every time: different person, face drift, extra fingers, warped hands, logos, text, flicker. Most character drift is invited by what you forget to forbid.",
    score: 52,
  },
  {
    angle: "identity anchors",
    text: "Name five identity anchors — face shape, eyes, nose, hairline, one signature item — and paste those exact words into every single prompt, unchanged.",
    score: 63,
  },
  {
    angle: "voice and lip-sync",
    text: "Record or clone one clean voice, generate the dialogue before animating, align the mouth to the phonemes, and keep head turns small while the character speaks.",
    score: 57,
  },
  {
    angle: "QC pass",
    text: "Check face, hands and wardrobe frame by frame at every cut; upscale only at the very end and archive the project with its references.",
    score: 49,
  },
  {
    angle: "troubleshooting card",
    text: "Drift: raise reference weight, lower motion. Flicker: lock seed and light. Bad hands: crop or reframe. Lip lag: shift the audio one or two frames.",
    score: 60,
  },
  {
    angle: "full formula (winner)",
    text: `LOCK THE CHARACTER, LOCK THE LOOK
1) REF SHEET: front/3-4/profile/full-body + expressions, same outfit/hair; name 5 identity anchors (face shape, eyes, nose, hairline, signature item) paste verbatim every prompt.
2) SHOT TEMPLATE: [anchors] + [wardrobe] + [action] + [camera/lens] + [light] + [setting] + [style]; negative: different person, face drift, extra fingers, warped hands, logo/text, flicker.
3) CONTINUITY: fix seed, reference weight high, same LoRA/version/strength, aspect and fps; change one variable per take; log seed+settings per shot.
4) VOICE/LIP-SYNC: clone/record one clean voice, same mic/EQ, generate dialogue before animation, align mouth to phonemes, keep head turns small during lines.
5) QC/EXPORT: check face/hands/wardrobe frame-by-frame at cuts, upscale last, export master + platform copy, archive project/refs.
TROUBLESHOOT: drift→raise ref weight/lower motion; flicker→lock seed/light; bad hands→crop/reframe; lip lag→shift audio 1-2 frames.`,
    score: 96,
  },
];

const winner = candidates.reduce((best, c) => (c.score > best.score ? c : best));

// Improvement: print the full ranked candidate table so a reader can see
// exactly how far the full formula finished ahead of the slogan drafts.
const ranked = [...candidates].sort((a, b) => b.score - a.score);
for (const c of ranked) {
  console.log(`${String(c.score).padStart(3)}  ${c.angle} (${c.text.length} chars)`);
}
const runnerUp = ranked[1];
console.log(`Winner margin over runner-up: ${winner.score - runnerUp.score} points`);

// Gate validation: hard character ceiling, plus the formula must actually
// cover every required section before it is allowed out the door.
if (winner.text.length > GATE_MAX_CHARS) {
  throw new Error(`Entry is ${winner.text.length} chars, gate is ${GATE_MAX_CHARS}`);
}
const requiredSections = [
  "REF SHEET",
  "identity anchors",
  "SHOT TEMPLATE",
  "negative:",
  "CONTINUITY",
  "seed",
  "LoRA",
  "VOICE/LIP-SYNC",
  "QC/EXPORT",
  "TROUBLESHOOT",
];
for (const section of requiredSections) {
  if (!winner.text.includes(section)) {
    throw new Error(`Formula is missing required section: ${section}`);
  }
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
const outputFile = join(outputDir, "entry.txt");
writeFileSync(outputFile, winner.text, "utf8");

// Read-back verification: what landed on disk must match byte for byte.
const readBack = readFileSync(outputFile, "utf8");
if (readBack !== winner.text) {
  throw new Error("Read-back verification failed: entry.txt does not match the winning entry");
}

console.log(`OK ${winner.text.length}/${GATE_MAX_CHARS} chars -> ${outputFile}`);
console.log(winner.text);
