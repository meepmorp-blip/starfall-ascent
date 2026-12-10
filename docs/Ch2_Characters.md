# Chapter 2 characters: kits (v2) and design prompts

Owner-directed kits, 10 Dec 2026. These replace the kit section in `Lore_Updates_v1.3.md`. Not coded yet.

**How to read the numbers:**
- "%" with damage means % of ATK.
- "Meter" means an enemy's element meter.
- Balance rule: **Kairos stays the strongest overall.**

**Base stats:**
| | HP | ATK | DEF | ASPD | SPD | Range | Essence |
|---|---|---|---|---|---|---|---|
| Kairos (ref) | 120 | 12 | 16% | 3.4 | 172 | Close | 0 |
| Zoe | 92 | 10 | 10% | 2.2 | 162 | Long | 30 |
| Nia ★ | 95 | 8 | 10% | 2.0 | 150 | Mid | 50 |
| Moth | 86 | 8.5 | 8% | 2.8 | 190 | Close | 20 |
| Basil | 115 | 7 | 20% | 1.2 | 140 | Mid | 20 |
| Seth | 130 | 7 | 26% | 1.4 | 138 | Close | 0 |
| Cain | 125 | 14 | 12% | 1.6 | 160 | Close | 0 |

---

## ZOE HART · Reaction Sub DPS · quick-swap element applier
*Sagittarius ☉ Fire · Cancer ☽ Water · Aries ↑ Fire · Quincunx · BOW*

**Mechanic, Quick Draw:**
- Her Entrance and both skills fill element meters heavily, so she can swap in, set up a reaction and swap out.
- She has exactly **one** off-field source: Passive 1.

**Kit:**
- **Entrance · Kick the Door (Fire):**
  - 3 flaming arrows (100% each) at the nearest enemies.
  - Fills 60% of their fire meter.
- **Basic · Bow:**
  - **Tap:** fast fire arrows (100%) that aim themselves.
  - **Hold · Flame Pin:** a heavy arrow (240%) that fills 50% fire meter and pins the target for 1s.
- **Sun · Bonfire Shot (Fire · 8s):** an exploding arrow (280% area) that fills 70% fire meter.
- **Moon · Homeward Rain (Water · 10s):**
  - A sudden burst of arrow rain (200% area) that fills 70% water meter.
  - Zoe heals 6% HP.
- **Combo · Quincunx · Odd One Out:** using both skills in a row makes her next skill or Entrance apply **both** Fire and Water.
- **Ultimate · Last Hunt (Fire · instant):** 6 huge arrows (170% each) that alternate Fire and Water and fill 40% meter each.
- **Passive 1 · Hunting Call (off-field):**
  - From the bench, every 4s she fires one arrow (60%) at the active character's target.
  - Fills 25% fire meter.
- **Passive 2 · Harrow Pack (team):** enemies take **+10% damage from the whole team**, always, with no conditions.

**Compared with Cassie:**
- Zoe deals more damage: her raw DPS is about 23 against Cassie's 16, and her skill multipliers are higher.
- Zoe buffs less: just +10% vulnerability. Cassie gives +15 Essence, burns that slow enemy damage, and +20% ATK and +30 Essence on her ultimate.

---

## NIA HART ★ · Reaction Main DPS
*Pisces ☉ Water · Virgo ☽ Earth · Libra ↑ Air · Opposition · THE THREE JARS*

**What the Vessels are:**
- At Pleroma House, Kerr made Nia carry other people's misfortune in **three glass jars** chained to her belt. Her body learned to hold what isn't hers.
- In the myth, Ennoia (the "First Thought") is the vessel that held everything before anything existed. That is Nia's gift.
- She can only **make** Air: her own breath, her Libra Rising. Every other element she **takes**.

**Why "no Fire" changed:**
- She can't *create* Fire, because Fire is will and she doesn't have one yet. That's her later arc.
- But she can **absorb** Fire. **Zoe lights enemies on fire and Nia drinks it**, and the sisters' gameplay is literally that bond.

**Mechanic, Vessel (3 jars):**
- Absorbing pulls an element **off** an enemy (it removes it from them) and stores it in a jar. A meter that is at least 25% full also counts.
- With a filled jar, her attacks deal **Air plus the stored element**:
  - Air + Fire = Wildfire
  - Air + Water = Storm
  - Air + Earth = Dust
- Each jar holds one element. Up to 3 jars can be filled at once, and the same element can sit in more than one jar.

**Kit:**
- **Entrance · Inhale (Air):**
  - Breathes in: pulls every element off nearby enemies into her jars, up to 3.
  - Deals 120% Air in an area.
- **Basic · Vessel:**
  - **Tap:** slow air orbs (95%). If a jar is filled, each orb also carries that element. Every 4th orb triggers a reaction (Air + the jar element) at 80% reaction value.
  - **Hold · Pour:** empties all jars into one target. Each jar triggers its reaction at **110% reaction value**, back to back.
- **Sun · Deep Breath (self · 10s):**
  - Absorbs the elements from every enemy in a wide range.
  - Nia gains +30 Essence for 10s.
- **Moon · Keeper's Calm (self · 12s):** for 8s:
  - her basic attacks don't use up jars
  - +20% attack speed
  - she takes 15% less damage
- **Combo · Opposition · Full Vessel:** using both skills in a row refills every jar with the last element she absorbed.
- **Ultimate · First Thought (self · 10s):** for 10s:
  - every jar counts double: each reaction hits twice
  - Pour doesn't empty the jars
  - her reactions deal +30% damage
- **Passive 1 · Holds Everything:** +1 Essence for every 2% HP she is missing, up to +30.
- **Passive 2 · Nothing of Her Own (team):** when Nia absorbs an element, the ally who applied it gains +15 Essence for 6s.

**Balance:** she should reach about 85–90% of Kairos's damage in a 3-element reaction team, and much less without one.

---

## MOTH · Quick-swap Debuffer · Sub DPS
*Gemini ☉ Air · Scorpio ☽ Water · Libra ↑ Air · Quincunx · TWIN DAGGERS · Cain's preferred teammate*

**Mechanic, Two Faces:** her skills place one of two marks. An enemy can hold only one; the last one applied wins.
- **Crit Mark:** +15% crit rate and +30% crit damage against that enemy. This is her Cain mark.
- **Soft Mark:** the enemy's meters fill 40% faster and it takes +20% reaction damage.
- **Grudge Transfer:** when a marked enemy dies, its mark jumps to the nearest enemy with full duration.

**Mechanic, Overstay:** after 5s on the field she takes **+30% damage** until she swaps out.

**Kit:**
- **Entrance · Back Door (Air):**
  - Blinks behind the nearest enemy and stabs (260%).
  - Applies the mark from her last skill.
  - She gains +30% damage for 3s.
- **Basic · Twin Daggers:**
  - **Tap:** a fast 4-hit combo (70%, 70%, 70%, 150%).
  - **Hold · Wall-Slip:** dashes through enemies and thin walls (150%).
- **Sun · Silver Tongue (Air · 9s):** 3 daggers (130% each) that apply **Crit Mark** for 10s.
- **Moon · Grudge (Water · 10s):** a trap that bursts (200% area), applies water and gives **Soft Mark** for 10s.
- **Combo · Quincunx · Double Deal:** using both skills in a row makes marked enemies count as having **both** marks for 6s.
- **Ultimate · Black Market (Air · 10s):**
  - Every enemy on screen takes +20% damage from everything.
  - Each enemy gets her last-used mark.
  - She steals 1 buff from the strongest enemy.
- **Passive 1 · Parting Gift (off-field):**
  - After she swaps out, she keeps throwing a dagger from the bench every 1s for 4s (90% each) at marked enemies, or at the nearest one if none are marked.
  - Each dagger reapplies or refreshes her mark.
- **Passive 2 · Cut Rate (team):** the team gains **Pneuma 15% faster**.

**Why Cain loves her:**
- Crit Mark boosts his crit chance and crit damage.
- Her +15% Pneuma gain becomes his Misfortune.
- Her quick in-and-out leaves the field to him.

---

## BASIL · Healer · Root sustain
*Cancer ☉ Water · Taurus ☽ Earth · Pisces ↑ Water · Sextile · ROOT STAFF*

**Mechanic, Rooted (doesn't die):** once per fight, a hit that would down Basil roots him instead. He can't be damaged for 3s and heals 50% HP.

**Mechanic, Roots:**
- **How he gets roots:** whenever **any reaction** triggers, a root sprouts under that enemy. At most 1 per second, and at most 10 roots on the field.
- **What a root does:** it explodes 4s after it sprouts:
  - deals 70% Earth (lowered from 110% in testing: roots were out-damaging the main DPS) in a small area
  - fills a little earth meter (15%)
  - heals allies nearby for 4% of Basil's HP

**Kit:**
- **Entrance · Old Man Rises (Earth):**
  - Rises out of the ground (180% area).
  - Leaves 3 roots.
- **Basic · Root Staff:**
  - **Tap:** slow water swings (90%). Each hit cuts 1s from his Sun and Moon cooldowns.
  - **Hold · Wake Up:** makes 1 root explode immediately.
- **Sun · Spring Bloom (Water · 14s):**
  - A water burst (220% area) that fills 30% water meter.
  - Sprouts 5 roots.
- **Moon · Old Growth (Earth · 14s):**
  - An earth burst (220% area) that fills 30% earth meter.
  - Sprouts 5 roots.
- **Combo · Sextile · Seasons:** using both skills in a row explodes every root at once, then sprouts 3 new ones.
- **Ultimate · Long Rest (Water):**
  - Heals every ally for 30%.
  - Sprouts 5 roots.
  - The team gains +20 Essence for 12s.
  - Does **not** revive.
- **Passive 1 · Too Old to Die:** his healing is 40% stronger on allies below 30% HP.
- **Passive 2 · Garden (team):** enemies hit by a root explosion have −15% DEF for 3s.

---

## SETH · Buffer · Shielder · Cain's best-in-slot support
*Capricorn ☉ Earth · Aquarius ☽ Air · Virgo ↑ Earth · Semi-sextile · CLOCK STAFF*

**Mechanic, Duty:** when a shield from Seth breaks, it comes back once at half strength.

**Kit:**
- **Entrance · Checkpoint (Earth):** shields **every ally** for 10% of Seth's HP (lasts 10s).
- **Basic · Clock Staff:**
  - **Tap:** slow earth strikes (110%).
  - **Hold · Halt:** freezes one enemy's time for 1.5s (not bosses).
- **Sun · Order (Earth · 12s):**
  - A staff slam (240% area).
  - Team **+15% crit rate** for 10s.
- **Moon · Question (Air · 14s):**
  - A vortex (120%) that **pulls enemies together**.
  - Team **+20% ATK** for 10s.
- **Combo · Semi-sextile · Rewritten:** using both skills in a row gives the whole team **+10 Pneuma** and a small shield (6% of Seth's HP).
- **Ultimate · Slow Hour (Earth · instant):**
  - One heavy strike (450%) that is a **guaranteed crit**.
  - Refunds **30 Pneuma** to Seth.
- **Passive 1 · Warden's Patience (team):** every ally gets **+30% crit damage**.
- **Passive 2 · Final Word (team):** every ally's **Ultimate hit damage +40%** (direct ultimate hits only, not buffs or summons).

---

## CAIN · Ultimate Main DPS
*Scorpio ☉ Water · Capricorn ☽ Earth · Cancer ↑ Water · Sextile · HOOKED CHAIN*

**Mechanic, Misfortune:**
- Cain's ultimate uses Misfortune (0–100), not Pneuma. At 100 it's ready.
- **Sanity:** he loses 1% HP every second on the field, and he can't be healed above 70% HP.

**Kit:**
- **Entrance · Polite Visit (Water):** a slow chain pull (200%) that drags the target to him.
- **Basic · Hooked Chain:**
  - **Tap:** a 3-hit combo (110%, 110%, 180%). Each hit gives +2 Misfortune.
  - **Hold · Hook:** pulls everything in a line to him (200%). Gives +5 Misfortune.
- **Sun · Pass It On (Water · 9s):**
  - Costs 8% HP.
  - Hits an area for 280%.
  - Gives +20 Misfortune.
- **Moon · Patient Debt (Earth · 12s):** marks one enemy for 6s. 30% of all damage it takes is banked into his next ultimate.
- **Combo · Sextile · Collection:** using both skills in a row gives +15 Misfortune and +15% ATK for 6s.
- **Ultimate · Poorer Address (Water):**
  - One strike: 900% + 1% per Misfortune stack + the Patient Debt bank.
  - Spends all Misfortune.
  - Drops his HP to 30%.
- **Passive 1 · Collector of Debts:**
  - When **any ally uses their Ultimate**, Cain gains +20 Misfortune.
  - All Pneuma Cain would gain turns into Misfortune at **2 Pneuma = 1 Misfortune**.
- **Passive 2 · Never Lies (team):**
  - Allies below 50% HP get +25% crit damage.
  - The bonus lasts **5s after Cain leaves the field**.

**Best team:** Cain + Moth + Seth + any flex.
- Seth gives crit rate, crit damage, ultimate damage +50% and shields that offset Cain's HP loss.
- Moth gives Crit Mark and +15% Pneuma gain, which feeds Misfortune.
- **Imbalance risk:** Seth's +50% ultimate damage on Cain's 900%+ ultimate makes the single hit huge. That's fine for bosses, but sim it. Lower Final Word to +30% if Cain beats Kairos's total damage over a 60s fight.

---

# Design prompts

Write each prompt as a full character design sheet. The art standard is **Agnes (07cf0d3)**.

**Shared style line (put at the start of each prompt):**
> Anime action-RPG character design sheet, full body front view plus back view and 3 close-up callouts (face, weapon, key accessory), clean lineart, soft cel-shading, readable silhouette, neutral pose, plain light background, consistent with a dark-fantasy astrology world (Starfall: The Ascent) where the 7 planets are fallen cosmic clerks.

### Zoe Hart, the Harrow hunter (Sagittarius / Cancer / Aries · Fire + Water)
> 19-year-old jungle hunter girl, athletic, wide confident grin, sun-darkened skin with freckles, wild copper-red hair in a high messy ponytail tied with a strip of hunting cloth, one braid with tiny carved wooden charms. Outfit: practical hunter gear made from jungle scavenge — cropped sleeveless leather vest, wrapped forearms, short cape of layered leaves dyed ember-orange, loose cargo shorts over dark leggings, tall laced boots caked in red mud. Harrow faction emblem: a broken arrow painted in white on her shoulder (meaning "we know we're doomed"). A worn Abraxas stone hangs from her belt with a tally of carved day-marks, stopped at 212. A quiver of hand-painted arrows, each with a name scratched on it. Weapon: a recurve hunting bow carved from a giant overgrown root, the grip wrapped in her little sister's old hair ribbon (faded blue, Cancer water motif), arrowheads that glow ember-orange. Palette: ember orange, moss green, mud red, one accent of faded blue. Mood: loud, brave, hiding grief. Sagittarius archer centaur motif subtly in the bow's shape.

### Nia Hart, the Vessel (Pisces / Virgo / Libra · Water + Earth + Air)
> 16-year-old girl, small and thin, pale skin, soft downturned eyes with a faint golden ring in the iris, long straight silver-blue hair cut unevenly as if by someone else's hand. She wears a plain servant's shift of Pleroma House — off-white with gold trim and a gold collar band (the house's ownership mark), partly torn — under an oversized grey-green shawl. Three glass jars, each the size of a fist, hang chained to a leather belt at her hip — when filled, each glows the colour of the element inside (empty = clear, fire = orange, water = blue, earth = amber, air = pale mint). Faint vein-like cracks of light on her hands where misfortune passed through her. Barefoot, with ankle chains broken. Pisces two-fish motif on her shawl clasp, a Virgo wheat sprig tucked behind her ear, Libra scales hinted by the balanced pair of hanging jars. Weapon/focus: the jars themselves, plus floating air currents she breathes out as wispy mint ribbons. Palette: off-white, gold (oppressive), silver-blue, mint. Mood: fragile, quiet, apologetic, secretly the most powerful soul in the chapter. Gnostic note: Ennoia, the First Thought — a vessel of everything.

### Moth, the smuggler (Gemini / Scorpio / Libra · Air + Water)
> 22-year-old smuggler woman, lean and quick, a sly half-smile, sharp eyes — one hazel, one grey (Gemini two faces). Short choppy dark-brown hair with a long moth-wing-shaped fringe over one eye. Outfit: dark charcoal hooded jacket with soft dusty-lavender lining, the hood shaped with two small moth-antenna seams, many hidden pockets and pouches (contraband), fingerless gloves, a scarf that pulls up to mask her face, soft-soled tunnel boots. Moth-wing patterned half-cape that folds flat when she runs and spreads like wings when she dashes. A faded photo of a little boy tucked inside her collar (her brother). Weapon: twin curved daggers, one bright silver (Gemini, the "honest face") and one dark blued steel (Scorpio, the "grudge"), with moth-wing guards. Palette: charcoal, dusty lavender, pale moon-silver, one deep water-blue accent. Mood: charming, fast, guilty. Gnostic note: Achamoth, lost Wisdom drawn to the light in the dark.

### Basil, the Rooted Priest (Cancer / Taurus / Pisces · Water + Earth)
> Ancient man, about 130 years old, kind tired eyes, long white beard braided with tiny blooming flowers, bald head with moss creeping over the crown. Living roots grow out of his forearms and wrap around his body like veins and sleeves; one leg is partly wood. Robe of Iao's old priesthood: faded jade-green and cream, embroidered with Jupiter's old symbol (♃) in gold thread, half-hidden by patches and lichen. A teakettle and a clay cup hang from his belt (Cancer, home). A tiny bird nests in his beard. Weapon: a tall gnarled staff of living wood that is still growing, its top a hollow knot holding a glowing water-drop (Jupiter's sanctuary light). Palette: jade, cream, bark brown, soft spring-water blue, warm gold. Mood: warm, slow, dry humor, deeply tired, the only person outside the Wall who does not hate Jupiter. Gnostic note: Basilides, teacher of Abraxas; Jupiter's gift of growth turned curse — his life will not stop growing.

### Seth, the Saturn Warden (Capricorn / Aquarius / Virgo · Earth + Air)
> 24-year-old man, tall and broad, stern face, close-cropped ash-black hair with an early grey streak, a straight scar over the bridge of the nose. Saturn's Warden uniform: heavy slate-grey long coat with lead-colored plates on the shoulders, high stiff collar, a ring of seven small rivets on the chest (the seven gates), polished boots, everything perfectly neat. A small stopped pocket watch hangs on his chest, its hands frozen (Saturn = time held still). The Wardens' creed "EVERYTHING IN ITS PLACE" engraved on his gauntlet. Faint frost on his shoulders. Weapon: a long warden's staff topped with a heavy round clock face; the clock's hands can move when he halts time; its base is a capricorn-horn spike. Palette: slate grey, lead, ice white, a deep indigo (Aquarius) lining he hides. Mood: honest, stiff, few words, starting to question. Gnostic note: Seth, father of the immovable race.

### Cain, Kerr's enforcer (Scorpio / Capricorn / Cancer · Water + Earth)
> 27-year-old man, tall and lean, unsettlingly calm gentle smile, pale grey skin, dark slicked-back hair with a few loose strands, very dark red eyes. Outfit: a fine tailored black suit-coat of Pleroma House with gold buttons and a gold pin shaped like a coin with a keyhole, a crisp white shirt with a high collar, black leather gloves (one finger slightly stained red). He looks polite and caring (Cancer rising, a mask). A scorpion-tail chain coils from his right sleeve. Small black cracks spread across his neck and jaw like dried earth — the misfortune he carries and sheds onto others. Weapon: a long hooked chain of dark iron with a hook shaped like a scorpion stinger and a collector's tally tag on the end. Palette: black, oxblood red, tarnished gold, deep sea-green accent. Mood: polite, patient, cruel, never lies. Gnostic note: the Cainites, who honored Cain for defying the Demiurge; he uses it as permission for anything.

---

# Balance pass (10 Dec 2026, estimated by hand; confirm with tools/_balance_sim.js once coded)
Estimates: level 20, no fragments, 60s single target, sustained damage per second.

| Character | Solo DPS | In best team | vs Kairos solo (≈80) |
|---|---|---|---|
| Kairos | 80 | 95 | 100% |
| Nia ★ | 45 (no team) | 72 with Zoe + Basil | 90% |
| Cain | 47 | 75 with Moth + Seth (bursty: 300+ per ultimate) | 94% |
| Zoe | 34 | — | sub DPS (Cassie ≈25) |
| Moth | 28 | — | sub DPS |
| Basil | 12 | — | support |
| Seth | 10 | — | support |

**Changes made in this pass:**
- **Nia:**
  - Base Essence 60 → 50.
  - Reaction every 4th orb at 80% (was every 3rd at 100%).
  - Pour 140% → 110%.
  - Ultimate +40% → +30%.
  - Before these changes she was estimated at about 100+/s and passed Kairos.
- **Seth:** Final Word +50% → **+40%**, and it now applies to direct ultimate hits only. It doesn't boost Kairos's Overflow buff.
- **Zoe:** ATK 10.5 → 10, keeping her about 35% above Cassie.

# Playtest changes (10 Dec 2026)
The owner reported that Cain + Moth + Seth felt clunky, that Cain's Ultimate filled too slowly and looked single-target, and that the animations were hard to see.

**Cain:**
- **Misfortune gain:**
  - Hits: +3.
  - HP lost: 1 per 2% of max HP.
  - Ally Ultimates: +25.
  - Pass It On: +25.
  - Hook: +8.
- **Sanity bleed** is now 0.5% HP per second.
- **Ultimate:** he leaps to the target and hits it for 600% plus the Debt bank. Every enemy within 160 takes 300%. His HP still drops to 30%, then he takes 40% less damage for 4s.
- **Effects:** a chain-ring Ultimate with a ground crack and hit-stop.
- **Measured** with the team kept alive, against unkillable targets: about 296 DPS vs Kairos's 312, with an Ultimate every 4–8s.

**Seth:**
- Slow Hour is now 250% (guaranteed crit) and slows nearby enemies.
- The Pneuma refund is now 20.
- Reason: Seth was out-damaging Cain.

**Moth:** her Ultimate now draws a wing burst and mark beams to every enemy.

**Rotation that feels best:**
1. Seth: Entrance shield, Order, Question.
2. Moth: Back Door and a mark.
3. Cain stays on the field until his Ultimate.

Cain is the only on-field character in this team. Moth and Seth are in-and-out.

**Cain survival (owner request):**
- Every shield Cain gets also heals him 2% HP. This still respects his 70% cap.
- His bleed stops while he's shielded.
- So shields (Seth, Bram, Dess) are worth more to him than heals.

# Balance pass 2 (10 Dec 2026, measured with tools/balance_ch2.js)
**How it was measured:** level 20, no fragments, fixed 1/60 s game-time steps (the real-time loop is paused, so PC speed doesn't matter). The bot keeps each character's range, dodges telegraphs and bullets, steps out of Halt Fields, keeps one main DPS on the field and swaps subs in for their skills, and casts Ultimates when Pneuma is full. Nia holds to Pour once 2+ jars are full (her CHAR_HOW rotation). Numbers are damage per second of game time. They move ±5–10% between runs, Cain the most.

**Single target (60s, unkillable dummy), main DPS in their team**

| Team | Before | After |
|---|---|---|
| Kairos + Moth + Seth (Kairos's best) | 294 | 284–320 (≈291 avg) |
| Kairos solo | 233 | 233 |
| Lucas + Moth + Seth (Lucas's best) | **330** | 273–289 |
| Lucas solo | **244** | 215 |
| Nia + Zoe + Basil (Nia's best) | 284 | 255 (≈88%) |
| Nia + Cassie + Basil | 254 | 229 |
| Cain + Moth + Seth (Cain's best) | 286 (spiky, up to 441) | 231–288 (≈89% avg) |
| Cain + Seth + Basil | 289 | 187–235 |
| Zoe solo / Cassie solo | 113 / 74 | 112 / 74 |
| Moth / Basil / Seth solo | 66 / 50 / 6 | 67 / 51 / 6 |

(The first "before" Nia number with the old bot was 145, because the old bot didn't Pour. With the correct rotation she was at 284, above Kairos.)

**Tier III Chapter 2 rifts (waves + boss: Seth, the Grove, Kerr)**
- Before: Cain + Moth + Seth and Cain + Seth + Basil **lost all 6 runs**. Cain bled himself to 1 HP, fell, and the subs fell after him.
- After: every listed team wins all three rifts. Main DPS in rifts: Kairos ≈236 avg, Cain ≈212 (≈90%), Lucas ≈244, Nia ≈193. Supports never out-damage their main.
- Solo characters lose Tier III rifts. That's expected (Tier III is built for teams) and includes Kairos.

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

**Targets check**
- Kairos is still top single target: ✔ (≈291 vs Lucas ≈280, Cain ≈260, Nia 255).
- Cain and Nia 85–95% of Kairos in their best teams: ✔ on average (Cain ≈89%, Nia ≈88%). Cain's single runs still range 79–99%.
- Zoe out-damages Cassie (112 vs 74 solo; 99–130 vs 20–29 in Cassie + Zoe + Basil): ✔. Cassie buffs more (her Halo/Absolution team buffs; Zoe has none): ✔.
- Supports (Basil, Seth) never out-damage the main DPS: ✔ (Basil ≤50, Seth ≤17 in teams).
- No unavoidable downs in intended teams: ✔ except one Cain + Seth + Basil run on Saturn's Border (2 downs, still won). Cain dips to 3–28% HP in every rift. He is meant to live on the edge, but see open questions.

**Chapter 2 enemies:** all 16 appear in the three rifts. Each rift was cleared by all 9 test teams (7 different main DPS), so every enemy is beatable by at least 3 teams. Notes:
- **Border Warden** (Halt Field) is hardest on Cain, since he needs cooldowns and the Ultimate cycle to survive. His only close calls were on Saturn's Border.
- **Gilded Inquisitor** slows teams that keep one character on the field (Cain, Kairos), as designed (swap to reset).
- No enemy hard-counters a team to the point of losing.
