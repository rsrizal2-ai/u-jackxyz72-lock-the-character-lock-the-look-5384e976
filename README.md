# Lock the Character, Lock the Look

[![make.fun](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976.svg)](https://make.fun/c/u-jackxyz72-lock-the-character-lock-the-look-5384e976)
[![rank](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/rsrizal2-ai/u-jackxyz72-lock-the-character-lock-the-look-5384e976/rank.svg)](https://make.fun/c/u-jackxyz72-lock-the-character-lock-the-look-5384e976)
[![reward](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/rsrizal2-ai/u-jackxyz72-lock-the-character-lock-the-look-5384e976/reward.svg)](https://make.fun/c/u-jackxyz72-lock-the-character-lock-the-look-5384e976)

Bounty: https://make.fun/c/u-jackxyz72-lock-the-character-lock-the-look-5384e976
Referral: https://make.fun/r/3a433hx8

## Entry

> LOCK-LOOK v1—reuse verbatim, swap [] only.
> 1 REF SHEET (once): front/¾/profile/full-body+6 expressions, grey bg. Anchors:[face/eyes/brows, hair+#hex, skin #hex, outfit+palette #hex, proportions e.g. 4 heads, signature prop]. Save CHAR_v1; never redesign.
> 2 SHOT:'[CHAR_v1 ref]+[action/expression]+[CU/MS/WS, lens, move]+[place/time]+[light dir/color]+[style: line weight, cel shading, palette]; NEG: new face/hair/outfit, extra fingers, text, watermark, morphing.'
> 3 CONTINUITY: same seed+model/version; ref every shot, LoRA/adapter .7-.9 if supported; wardrobe/prop/bg locked; start each 4-6s clip from prior last frame; cut on action.
> 4 SOUND: one voice [age/pitch/accent/pace]; TTS first, animate to audio; ≤12 words/line, .3s pauses; lip-sync; ambience -28dB, music -18dB under dialogue, SFX on cuts.
> 5 QC: reject drift/bad hands/flicker; upscale 2x, 24fps, denoise; 1080x1920 H.264, -14 LUFS.
> FIX: drift=more ref, less motion; mushy lips=shorter lines, front angle; flicker=lock seed/bg.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node --experimental-strip-types main.ts
cat /tmp/out/entry.txt
```

Writes `entry.txt` to `$MAKEFUN_OUTPUT_DIR` (default `/output`), validated against the sealed gate (1-1000 characters, not only white space).
