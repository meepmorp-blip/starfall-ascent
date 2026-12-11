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

## Phase 3 · Art polish

**What changed**
- **Back views** (`CHDIR==='up'`), via a new `c2Back` pass drawn over the figure:
  - Zoe: quiver across her back with fletchings over the shoulder, plus her leaf-cape tips.
  - Nia: long hair down her back and the jar-chain strap. Her jars are hidden from behind.
  - Moth: the moth-wing cape spreads over her back, with eye spots.
  - Basil: robe seam, a moss patch, and the kettle strap.
  - Seth: the coat's centre seam, split tails and a half-belt. The front rivet ring no longer shows from behind (it used to, because of an `||true`).
  - Cain: back vent showing the oxblood lining, and the chain coiled at his hip. His white shirt collar is hidden from behind.
  - Faces were already hidden from behind.
- **Menu idle poses** (`IDLE_ACT`), the same keyframe style as Cassie's and Dess's:
  - Zoe spins an arrow and tosses it once.
  - Nia taps her jars, one then another, and looks down.
  - Moth flips her dagger twice.
  - Basil sips tea with his eyes closed (with steam).
  - Seth opens his pocket watch, checks it and snaps it shut.
  - Cain tugs his glove cuff, then flexes his hand.
  - Like the Chapter 1 cast, weapons are put away in the menus (`unarmed`).
- **Chapter 2 enemies** (all 16 Vices, elites and bosses share one wrapper, `c2DrawPolished`):
  - **Silhouette:** a dark plate behind every body, so they read on bright floors at phone size.
  - **Wind-up tell before every attack:** a pulsing red ring, plus a "!" when the hit is close. It triggers on the enemy's own telegraph, on contact range (the bite is coming), on the Overdue's last 3 seconds, and on Cain's Misfortune at 80+.
  - **Hurt state:** cracks and a glint below 35% HP. Every hit also gives a squash and a white flash.
  - The existing hand-drawn bodies are kept. Nothing was redrawn from scratch.
- Ultimates are untouched (still unanimated).

**Screenshots** (`docs/art/`):
- `ch2_art_before_cast.png` / `ch2_art_after_cast.png`: front, side, back and 4 idle frames for each of the 6.
- `ch2_art_before_vices.png` / `ch2_art_after_vices.png`: the 16 enemies in normal / tell / hurt rows.
- `sprites_before/` and `sprites_after/`: `tools/sprites.js` sheets (6 idle sheets and `vices.png`).

**New tool:** `tools/art_ch2.js <tag> [page]` makes the two comparison sheets. `sprites.js` can now take `SF_PAGE` to render an older snapshot.

**Risks / unfinished**
- The enemy work is an overlay on the existing art (plate, tell, cracks), not new drawings. A per-enemy pose for each attack would be the next step.
- The contact-range tell can show on several enemies at once in a crowd. That's honest (they can all bite), but it's busy.

**Test results:** regression set + `ch2_act1`: **ALL PASSED · 24 runs · 772 checks**. `art_ch2.js` drew every back view, idle frame and enemy state with no page errors.

---

## Summary for the owner
- **Chapter 2 Act 1 is playable.** Finish Chapter 1, then open Story. The Chapter 1 menu now has a "Chapter 2 · Act 1" button. There are 4 scenes plus a cold open, about 25 minutes. It has its own save, and your Chapter 1 save is never touched.
- **Balance is now measured, not guessed.** A new bot plays in game time. Kairos is still the strongest. Lucas was secretly stronger than Kairos, so he was toned down. Nia and Cain sit at about 88–90% of Kairos. Cain teams used to lose every Tier III Chapter 2 rift; now they win.
- **Art:** the 6 new characters have real back views and their own menu idle moves (arrow spin, jar taps, dagger flip, tea, pocket watch, glove tug). Chapter 2 enemies are easier to read: a dark outline plate, a red "!" warning before attacks, and cracks when they're low.

## What to test first on the phone
1. **Story → Chapter 2 · Act 1** (with a finished Chapter 1 save). Play the whole act. Check the walk in the sign-up line, the stealth raid (use the Sun button to stop time), the yard fight with the gold-masked Inquisitor, and Moth's tunnel.
2. **Close the game mid-chapter and reopen it.** It should say "Previously" and continue from the same scene.
3. **Cain + Moth + Seth in a Tier III Chapter 2 rift.** Does Cain feel risky but fair now? He should drop low but rarely die.
4. **Lucas.** Does he still feel good after the ATK cut (16.5 → 14.5)?
5. **Party Setup / Builds screens:** watch the 6 new idle moves. Check whether the red "!" on enemies is readable or too busy in big fights.

## Open questions for you
- **Lucas nerf:** I lowered Lucas (a Chapter 1 character) because he out-damaged Kairos. OK, or would you rather buff Kairos instead?
- **Cain's risk level:** he still drops to 3–28% HP in every rift. Do you want him safer (for example, the Ultimate drops him to 40% instead of 30%)?
- **Dess** fights in the yard and is then caught. She is not added to the Chapter 2 roster. Correct?
- **Moth's favor:** she asks Kairos for "one favor, I pick when". I meant this as setup for her Act 5 betrayal. Keep it?
- **Bram's mother:** she can't remember her son's name and says "Benno" (from Lore v1.1: "called Bram by his brother's name"). Is Benno the right name for the brother?
- **Stealth raid and tunnel art:** they reuse the Institute stealth layout and the street background. Do you want custom maps for these?
- **Enemy art:** do you want full new attack poses per enemy next, or is the overlay (plate + tell + cracks) enough for now?

## Round 2 (owner feedback)
- **Targets:** Kairos = 100%. Other DPS aim for about 90% of his damage, and supports aim for about 90% total value.
- **New value calculator:** `docs/value_calculator.html` (live at `/docs/value_calculator.html`). For each character it has measured DPS, plus sustain, buff, off-field and ease ratings with notes. Everything is editable.
- **Measured (single target, best team):** Kairos ≈284, Lucas 261 (92%), Nia 252 (89%), Cain 194–268 (≈81–94%).
- **DEF scaling:**
  - Bram's, Dess's and Seth's shields now scale off DEF (×current DEF ÷ base DEF).
  - Seth's Question gives team +12 DEF for 10s instead of +20% ATK.
  - Cain is the first DPS that scales off DEF: +1% damage per DEF point. His DEF went 0.12 → 0.28 and ATK 14 → 11.
  - Result: Cain now stays at 22%+ HP in every Tier III rift (before: 0–28%), and every run is won with no downs.
- **Lucas:** his 3rd Focus shot (Gale Shot) now has a 0.8s wind-up where he can't attack. His ATK went 14.5 → 17.5 to keep him at about 92%.
- **Bram's brother** is renamed Tomas → **Benno** everywhere, including the Chapter 1 lines and script.
- **Chapter 2 enemies are more visible and detailed:**
  - Drawn 1.3× bigger (hitboxes unchanged).
  - A two-layer outline: their own color outside, dark inside.
  - Top light and bottom shade on the body.
  - The tells and hurt cracks from earlier stay.
  - Close-up: `tools/vice_zoom.js`.
- **Open:** at the default weight, Seth's value is about 74%, the lowest. He does almost no damage by design. Should he get more utility, or some damage?

## Round 3 · Seth and Cain kit rework
**Seth (on-field buffer, no shields):**
- **Overdue:** builds to 10 stacks. Each stack is +5% Ultimate damage for the whole team. Off the field the stacks hold for 8s, then drop one a second.
- **Entrance:** petrifies enemies nearby for 2s (150% damage). +2 Overdue.
- **Basic:** 4 long-range bolts, then a finisher that gives +2 Overdue and the team +6 Pneuma. Hold: 0.8s wind-up, then a piercing bolt; +1 Overdue, team +2 Pneuma.
- **Sun:** team +25% crit rate. **Moon:** team +50% crit damage.
- **Combo:** team +10 Pneuma.
- **Ultimate:** a small area strike (300%). Seth gets +50% crit rate and 30 Pneuma back.
- **Team passive:** +8 DEF for everyone.
- **Numbers:** ATK 7 → 15.
- **Result:** Kairos+Moth+Seth team damage is ≈330 vs Kairos+Moth+Basil ≈362. Cain+Moth+Seth is Cain's best team.

**Cain (snake whip, poison):**
- **Basic:** 4-hit string; the finisher gives +12 Misfortune. Hold: 0.6s wind-up, then a fan lash (+10 Misfortune).
- **Entrance:** drains 20% of an enemy's HP (5% on bosses and elites, capped at 10× his ATK) and heals him 20%.
- **Sun:** costs 20% HP (never below 30%). Poisons allies: 1% HP a second, never below 10%, +15 Misfortune per ally.
- **Moon:** poisons enemies; +4 Misfortune per 10% HP they lose, at most +4 every 0.5s.
- **Combo:** heals him up to 50%.
- **Misfortune:** stacks to 200, Ultimate at 100. The Ultimate is ×(Misfortune ÷ 100). Each poison tick gives Venom (+10% Ultimate damage, 5 max).
- **Ultimate:** 950% on the target and 140% around it, HP drops to 30%, then −60% damage taken for 5s.
- **Removed:** the bleed and the 70% heal cap.
- **Numbers:** ATK 12.2, DEF 0.28.

**Measured (single target, best team):** Kairos 275–279, Cain 253 (92%), Lucas 253 (91%, ATK raised 17.5 → 20.5 because Seth's old crit passive is gone), Nia ≈255–273.

**Rifts:** every team wins. Cain is about level with Kairos there (≈228 vs ≈222 avg), slightly above.

**Risk:** in Cain teams, poisoned allies can drop very low (Moth went down once in Pleroma House).

## Round 4 · Nia, Zoe, Cassie, Basil and Moth
**Roles now:**

| Character | Role | Best with |
|---|---|---|
| Zoe | Fire applier and sub-DPS | Nia |
| Cassie | Generalist support (fire, heals, team +8% ATK) | Kairos teams |
| Basil | Shielder for reaction teams | Nia, Cain |
| Moth | Quick-swap entrance buffer | Anyone with a strong entrance (Lucas, Kairos) |
| Seth | Buffer, plus team DEF | Cain |

**Nia (rework):**
- **Entrance:** air hit; absorbs the elements on nearby enemies, and empty jars fill with water/earth.
- **Basic:** 3 taps each absorb one element; the 4th hit releases every jar as a reaction. Hold also releases.
- **Sun:** water in front, 100% water meter, +1 water jar.
- **Moon:** 3 earth shockwaves, 70% earth meter, +1 earth jar.
- **Combo:** +30 Essence, +25% attack speed, 1 random jar.
- **Ultimate:** air damage to every enemy on the field, then 10s where jars stay after releases, reaction elements last 3× longer, and reactions deal +40%.
- **Passives:** +0.5% ATK per Essence point (I first tried 1%, but she reached 667 damage). Team +20 Essence; Nia and Zoe +10 more each when both are in the team.

**Zoe:**
- ATK 10 → 11.
- Every arrow now applies fire.
- Bench arrows every 1.5s (was 2s) at 45% (was 35%).

**Cassie:**
- New team passive: +8% ATK.
- Entrance heals the team 8%. Her altar heals 3% a second.

**Basil:**
- Rising is now Virgo (Earth).
- Roots now give shields instead of heals: 8% of his HP, scaling off DEF. 5 roots max, and a 6th pops the oldest.
- He applies heavy earth.
- Ultimate: team shield of 40% of his HP.

**Moth:**
- ATK 8.5 → 10.
- Entrances recharge 40% faster with her in the team.
- Whoever swaps in after Moth gets a 1.5× entrance and +15% damage for 5s.

**Lucas:** ATK 20.5 → 18, because Moth's entrance boost made his whirlwind very strong.

**Measured (single target, best team):** Kairos ≈303, Nia 277 (91%), Lucas ≈275 (~91%), Cain 260 (86%). Zoe 125 solo vs Cassie 83.

**Rifts:** every tested team wins. Basil keeps Nia at full HP. Cain + Seth + Basil wins with no downs.

## Round 5 · Lucas passive, sustain matters
- **Lucas, Covering Fire:** the bench Gale Shot now fires only when Kairos's finisher actually hits an enemy.
- **Tier II/III rifts hit harder:** enemy damage ×1.25 → ×1.5 (Tier II) and ×1.5 → ×1.9 (Tier III).
- **New Rift Surge** (Tier II+ rifts): every 9s an unavoidable pulse after a 1.5s red warning ring. The active character takes 10% (Tier III) or 6% (Tier II) of max HP; the bench takes half and can't be knocked out by it. Shields soak it and healing undoes it.
- **Rift sweep** (all 364 teams × 3 Tier III Chapter 2 rifts): teams with a healer or shielder lost 13% of runs, teams without lost 27%. Cain without Basil now struggles (Cain + Moth + Seth lost the jungle rift). Fast teams like Kairos + Lucas still finish before the Surge adds up. Full tables are in `docs/TEAM_SWEEP.md`.
- **Tests:** `rift_boss` now keeps its idle character topped up while it watches the boss. Its rift_dust check is flaky under heavy load; it fails the same way on the previous version.
- **Round 6:** Lucas's Covering Fire now has a 3s cooldown. Kairos + Lucas + Moth: 603 → 440 team dmg/s (single target), now level with other top teams (416–454).

## Round 7 · Battle animations for the reworked kits
- **Seth:**
  - Bolt: a staff thrust with recoil.
  - Finisher: a bigger raised thrust with a squash.
  - Wind-up: staff raised for 0.8s, with light pulling in that turns gold when ready.
  - Petrify: drops in and slams.
- **Cain (snake whip):**
  - Taps: 2 alternating lashes.
  - Finisher: an overhead crack with a "CRACK" spark at the whip tip.
  - Fan: wind-up with venom bubbles, then a wide sweep.
  - Snakebite: a lunge.
  - Drain: the whip reaches out, then pulls back.
- **Nia:**
  - Absorb tap: a lean, with an element stream flowing from the enemy to her jar.
  - Release: a squash-then-thrust with the jars blazing.
  - Earth shockwaves: a stomp each wave.
- **Moth's Deal:** whoever swaps in after Moth shows purple moth-wing aura and drifting particles for the 5s boost.
- Ultimates are untouched.
- **Sheet:** `docs/art/ch2_battle_anims.png` (made with `tools/anim_sheet.js`).
