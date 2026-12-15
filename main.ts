// Lock the Character, Lock the Look - make.fun entry
// Candidates drafted and judged before picking the winner:
//  1. checklist-only (clear, generic)
//  2. prompt-only template (no sound/QC)
//  3. LoRA-training recipe (not reusable for all tools)
//  4. storyboard-first workflow (long)
//  5. seed-lock only (weak identity)
//  6. ref-sheet + shot + continuity + sound + QC (full criteria)
//  7. negative-prompt heavy (brittle)
//  8. voice-first pipeline (visual drift)
//  9. tool-specific Runway steps (dates fast)
//  10. dense numbered LOCK-LOOK (all judge axes, defaults)
// Revision: tightened after re-judging (cap/voice/punch) - see verdict.
// Verdict: Judge: consistency+sound/lip+visual+reusability+clarity. #10 wins: every axis, numeric defaults, copy-paste template, troubleshooting, under cap.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry: string = "LOCK-LOOK v1\u2014reuse verbatim, swap [] only.\n1 REF SHEET (once): front/\u00be/profile/full-body+6 expressions, grey bg. Anchors:[face/eyes/brows, hair+#hex, skin #hex, outfit+palette #hex, proportions e.g. 4 heads, signature prop]. Save CHAR_v1; never redesign.\n2 SHOT:'[CHAR_v1 ref]+[action/expression]+[CU/MS/WS, lens, move]+[place/time]+[light dir/color]+[style: line weight, cel shading, palette]; NEG: new face/hair/outfit, extra fingers, text, watermark, morphing.'\n3 CONTINUITY: same seed+model/version; ref every shot, LoRA/adapter .7-.9 if supported; wardrobe/prop/bg locked; start each 4-6s clip from prior last frame; cut on action.\n4 SOUND: one voice [age/pitch/accent/pace]; TTS first, animate to audio; \u226412 words/line, .3s pauses; lip-sync; ambience -28dB, music -18dB under dialogue, SFX on cuts.\n5 QC: reject drift/bad hands/flicker; upscale 2x, 24fps, denoise; 1080x1920 H.264, -14 LUFS.\nFIX: drift=more ref, less motion; mushy lips=shorter lines, front angle; flicker=lock seed/bg.";

// Sealed gate, exactly: UTF-8 text of 1 to 1000 characters, not only white space.
const chars = [...entry].length;
if (chars < 1 || chars > 1000 || entry.trim().length === 0) {
  throw new Error(`gate failed: ${chars} chars (cap 1000)`);
}
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry, "utf8");
console.log(`wrote ${chars}/1000 chars to entry.txt`);
