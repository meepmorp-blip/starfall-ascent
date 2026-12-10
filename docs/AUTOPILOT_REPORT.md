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
