# Autopilot report · Chapter 2 Act 1, balance pass, art polish

Started 10 Dec 2026. Each phase was tested, committed and pushed on its own.

## Phase 1 · Chapter 2 Act 1, playable

**What changed**
- New `CH2_SEQ` (same pattern as `CH1_SEQ`), with its own save slot `save.ch2b`. Chapter 1's save (`ch1b`) is never touched. Nothing is deleted or rewritten; the save only gains `ch2b` and `ch2Clears`.
- **Entry point:** Story → Chapter 1 menu now shows **"Chapter 2 · Act 1"** once Chapter 1 is complete (`ch1Clears>0` or `ch1b.done`). Its own menu has Continue / Start over / Back.
- **Dev/test jump:** `__sf.ch2(true)` starts fresh, `__sf.ch2(false)` resumes, `__sf.ch2menu()` opens the menu.
- **Scenes:**
  1. Cold open, Window 1: Lucas writes "L" and stops. No combat.
  2. Scene 1, Re-registration: walk mission **"The Long Line"** through the sign-up queue. Bram's mother is in the line (she can't remember her son's name, and calls him by his brother's name; "She has Bram's hands"). Then Naomi's lab: 6 Mercy vs 6 water volunteers, proof of forgetting. Cassie: "Every Sunday. Since I was six." One choice.
  3. Scene 2, The Mercy Barrel: stealth mission (time-stop past guards and bell-cameras), then fight **"Caught"** (Kairos, Cassie, Dess) against Chapter 1 Vices plus the **Gilded Inquisitor** as the first human elite. Marr catches Dess: "The little star core? That's your childhood. I took it." The team leaves her.
  4. Scene 3, The Plan: Theo explains the Gate only opens for a soul with a lot, only Jupiter's lands give lots, and Kairos is unwritten. One choice. Lots are not explained in full and the Demiurge is not mentioned.
  5. Scene 4, Moth's tunnel: Moth's deal (a favor, she picks when), a brother hint she shuts down. Moth joins (join card), then fight **"Under the Wall"**: pick 3, Moth must go. Second Hands, and a Border Warden elite near the exit. Ends on the grey border and a "To be continued: Saturn's Border" card.
- Party: Kairos, Theo, Cassie from the start. Moth joins in Scene 4. Dess fights only in the yard and is not added to the roster. Naomi, Agnes and Bram stay in the city.
- `CH2_RECAP` lines for every scene; the "Previously" card is now shared (`showRecap` takes a list and title). Seen lines and hold-to-fast-forward work as in Chapter 1 (same cutscene player).
- Small engine additions (they don't change Chapter 1):
  - Fight missions can list `foes` (elites that spawn at a kill count and must die before the fight ends).
  - Stealth missions can set `goalText`.
- First clear reward: +80 Stardust (+25 on replays).

**New test:** `tools/ch2_act1_test.js` (desk + phone), added to `run_tests.js` as `ch2_act1`. It checks the lock, the menu entry, every mission, the Inquisitor and tunnel enemies, Moth joining, the end, that Chapter 1's save is untouched, recap coverage, and resuming from a saved scene.

**Screenshots** (`docs/art/`): `ch2_menu.png`, `ch2_Cold_open.png`, `ch2_Scene_1.png`, `ch2_lines.png`, `ch2_Scene_2.png`, `ch2_raid.png`, `ch2_raid_fight.png`, `ch2_Scene_3.png`, `ch2_Scene_4.png`, `ch2_tunnel.png`.

**Test results:** regression set + `ch2_act1`: **ALL PASSED · 24 runs · 772 checks** (18 min, 3 at a time). No test had to be changed.

**Risks / unfinished**
- The stealth raid reuses the Institute breakout layout (the same walls and guard spots), with Church text. A custom yard layout would be nicer later.
- The tunnel uses the street theme with night tint; there is no real tunnel background yet.
- Bram's mother is a hint only (flag `c2_mother`), as asked.

## Phase 2 · Real balance pass

New tool: `tools/balance_ch2.js` (`node balance_ch2.js dummy|waves|all [--teams a+b+c,...] [--lvl 20] [--secs 60]`). It runs on a snapshot copy of index.html in `out/`, so you can keep editing while it runs. Results go to `out/balance_ch2_*.json`. Full numbers and every change, before and after, are in `docs/Ch2_Characters.md` under "Balance pass 2". Short version:
**Changes**
- **Lucas:** ATK 16.5 → **14.5**. He was out-damaging Kairos solo (244 vs 233) and in his best team (330 vs 294). Kairos must stay on top.
- **Nia:** Pour 110% → **100%** reaction value per jar. With the right rotation she was at 97% of Kairos; now ≈88%.
- **Cain:**
  - Bleed and his Sun's self-cost no longer take him below 30% HP. The Ultimate still drops him to 30%.
  - After the Ultimate: −60% damage taken for 5s (was −40% for 4s).
  - New: every kill heals him 4% HP ("he collects").
  - Patient Debt no longer banks his own Ultimate hit. This was the cause of the huge spikes (each Ultimate fed the next).
  - Patient Debt banks 40% (was 30%), to make up single-target damage lost from the fix.
  - Ultimate area hit 300% → **270%**. ATK and the 600% main hit are unchanged.

**Imbalance found and fixed:** Lucas (a Chapter 1 character) was out-damaging Kairos. He's now below Kairos in every test.

**Risk:** Cain still dips very low (3–28% HP) in every rift and had one 2-down run on Saturn's Border. His single-target numbers vary 79–99% of Kairos between runs.

**Test results:** regression set + `ch2_act1`: **ALL PASSED · 24 runs · 772 checks**. A run made while the balance bot was also running had one phone failure (rift_dust boss move, timing under CPU load); a clean re-run passed. No test had to be changed.
