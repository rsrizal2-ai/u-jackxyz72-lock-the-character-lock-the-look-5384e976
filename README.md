# Lock the Character, Lock the Look

[![make.fun bounty](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976)
[![rank](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/rsrizal2-ai/u-jackxyz72-lock-the-character-lock-the-look-5384e976/rank.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976/leaderboard)
[![reward](https://make.fun/badge/u-jackxyz72-lock-the-character-lock-the-look-5384e976/rsrizal2-ai/u-jackxyz72-lock-the-character-lock-the-look-5384e976/reward.svg)](https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976/leaderboard)

A dense, copy-paste AI-video formula for keeping one character identical
across every shot — reference sheet, identity anchors, shot template with
negative prompt, seed/LoRA continuity, voice and lip-sync, QC/export, and
a troubleshooting card, all inside a 1000-character gate.

- Bounty: https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976
- Leaderboard: https://make.fun/bounty/u-jackxyz72-lock-the-character-lock-the-look-5384e976/leaderboard
- New to make.fun? Join with my referral: https://make.fun/r/3a433hx8

## The entry

```text
LOCK THE CHARACTER, LOCK THE LOOK
1) REF SHEET: front/3-4/profile/full-body + expressions, same outfit/hair; name 5 identity anchors (face shape, eyes, nose, hairline, signature item) paste verbatim every prompt.
2) SHOT TEMPLATE: [anchors] + [wardrobe] + [action] + [camera/lens] + [light] + [setting] + [style]; negative: different person, face drift, extra fingers, warped hands, logo/text, flicker.
3) CONTINUITY: fix seed, reference weight high, same LoRA/version/strength, aspect and fps; change one variable per take; log seed+settings per shot.
4) VOICE/LIP-SYNC: clone/record one clean voice, same mic/EQ, generate dialogue before animation, align mouth to phonemes, keep head turns small during lines.
5) QC/EXPORT: check face/hands/wardrobe frame-by-frame at cuts, upscale last, export master + platform copy, archive project/refs.
TROUBLESHOOT: drift→raise ref weight/lower motion; flicker→lock seed/light; bad hands→crop/reframe; lip lag→shift audio 1-2 frames.
```

## Run it

```bash
node main.ts
```

This validates the entry against the 1000-character gate and the required
formula sections, writes it to `entry.txt` inside `$MAKEFUN_OUTPUT_DIR`
(default `/output`), then reads the file back and verifies it matches the
winning entry exactly. To choose the output folder yourself:

```bash
MAKEFUN_OUTPUT_DIR=./output node main.ts
```
