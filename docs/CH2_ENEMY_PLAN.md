# Chapter 2 Enemy Plan · "The Lot"

A design plan only; nothing here is coded yet. It builds on Chapter 1 (`CH1_ENEMY_ROSTER.md`) and the Chapter 2 story (`Lore_Updates_v1.3.md`, `Ch2_Characters.md`).

**Design goals:**
- **Lore first:**
  - Every Vice is a planet's broken gift.
  - Chapter 2 is about **Jupiter**: growth and luck turned into overgrowth and misfortune.
  - Saturn appears at the border.
  - Chapter 2 also brings the first **human** enemies: the Church, the Wardens and Pleroma House.
- **Test the new meta:** reactions and element stealing (Nia, Zoe, Basil), marks and quick swaps (Moth, Zoe), crits and big Ultimates (Cain, Seth). Each enemy rewards one playstyle and slightly punishes another. No enemy should *require* one character.
- **Readable:** one clear verb per enemy, a visible tell, and a counter shown on the HUD hint. This matters on phones.

**HP is given as a multiple of a Chapter 1 Gossip (×1).**

---

## Tier 1 · Small Vices (swarm)

| # | Name | Planet / meaning | HP | Verb | Mechanic | Counter (what feels good) |
|---|---|---|---|---|---|---|
| 1 | **Bloomling** | Jupiter · growth with no limit | ×0.8 | **grow** | Grows one size every 5s: faster, then bigger. At size 3 it **bursts into 3 new Bloomlings**. | Any **burn** stops its growth. Fire teams (Zoe, Cassie) clear them; slow teams get swarmed. |
| 2 | **Tallyfly** | Jupiter · misfortune, the Abraxas Count | ×0.4 | **curse** | Fast flies in clouds of 5. Each touch adds a **Bad Luck** stack to the active character: −5% crit rate and −5% Essence per stack, up to 5, lasting 6s. | AoE (Storm, Wildfire, Dust). **Shields block the stacks** (Seth, Bram). It teaches you not to tank hits on a crit carry. |
| 3 | **Sapdrinker** | Jupiter's Collector, small | ×1 | **drink** | Flies to the enemy with the **fullest element meter** and drinks it, which removes that element. | Kill it first, or have **Nia absorb before it drinks**: she wins the race. It's the anti-reaction pest. |
| 4 | **Second Hand** | Saturn · time that won't let go | ×0.6 | **rewind** | Tiny clockwork tick. If it survives **4s after first being hit, it rewinds to full HP** (a visible clock ring counts down). | Burst. Moth's +30% Entrance, Cain's chain, Zoe's named arrow. It punishes chip damage. |

## Tier 2 · Bigger Vices

| # | Name | Planet / meaning | HP | Verb | Mechanic | Counter |
|---|---|---|---|---|---|---|
| 5 | **Rootback** | Jupiter · overgrowth | ×6 | **anchor** | A slow beast with **bark armor (80% damage reduction)**. It slams roots that **snare** you (dodge the green line). | **Earth reactions (Magma, Mud, Dust) strip the bark** for 6s. Basil's roots also chew it: each root explosion takes off 10% of the bark. |
| 6 | **Heavyborn Shade** | Jupiter's curse · a lot no one wanted | ×3 | **pass on** | When it dies it **curses whoever landed the killing blow**: −25% damage for 6s. | Kill it with **off-field damage**: Zoe's Hunting Call, Moth's Parting Gift, Agnes's Overwatch, Basil's roots. Then the curse finds no one. That's the story's "misfortune needs an address." |
| 7 | **Tithe Runner** (human, Pleroma House) | Jupiter · greed | ×3 | **tax** | Holds gold chains to up to 3 nearby Vices: they get **+30% damage and +30% damage reduction**. | Break the chain by killing the Runner. **A Moth mark on the Runner spreads to every Vice it's chained to.** |
| 8 | **Border Warden** (human, Saturn) | Saturn · everything in its place | ×4 | **hold** | Plants a **grey Halt Field** (2.5s tell). Inside it your **cooldowns and Pneuma stop ticking**. Its front shield blocks shots. | Step out, or break the field with **Air** (Shear or Storm pops it). Melee flankers get behind the shield. |

## Tier 3 · Elites (one per wave, golden name)

| # | Name | HP | Signature | Why it's fun |
|---|---|---|---|---|
| 9 | **Gilded Inquisitor** (Office of Correction) | ×14 | **Indictment:** the longer one character keeps hitting it, the less damage it takes from that character (−10% per 2s, down to −60%). It resets when you swap. Its censer burns the field. | Rewards **quick-swap teams** (Zoe, Moth, Seth). Hurts Cain staying on the field and bleeding, so you have to rotate. A rematch with the Church that took Cassie. |
| 10 | **Abraxas Stone** | ×16 | A walking tally stone. Every **10th non-reaction hit heals it 10%** and carves a tally mark. A **reaction cracks off a mark** and stuns it for 1s. At 0 marks it shatters for bonus Pneuma. | The reaction team's showcase (Nia, Zoe, Basil). Crit teams can still win by counting hits. |
| 11 | **The Overdue** | ×12 | Saturn's elite Deadline. It carries a **15s countdown**. At 0 it detonates: wipes all shields and deals 40% max HP. **Every Ultimate hit adds 5s**, and a crit Ultimate adds 8s. | The Cain + Seth team's showcase: Ultimates matter, and Seth's guaranteed crit buys time. |
| 12 | **Hoarder Bloom** | ×12 | A Collector grown fat on the jungle. It **eats 20% of any Ultimate cast near it** (that becomes its HP) and steals Pneuma like the Ch1 Collector. **A marked Hoarder can't eat.** | Pushes Moth marks, or casting Ultimates away from it. Kill it to get the stolen Pneuma back. |

## Tier 4 · Bosses and mini-bosses (story beats)

### 13 · Seth, the Border (mini-boss, Act 2)
**Arena:** grey border with frozen clocks.

| Phase | HP | What happens |
|---|---|---|
| 1 | — | **Halt:** freezes you for 1s (dodge the clock ring). **Checkpoint shields** on his Wardens. |
| 2 | 50% | **Slow Hour:** the arena runs at half speed for you but not for him. Hit the 3 clock pillars to restore time. |
| End | 15% | He kneels. **Story choice:** spare him (canon; Kairos does it). |

**Teaches** dodging rings and pillar priority.

### 14 · The Dreaming Grove (Act 3 set piece: the jungle as a boss)
- **Iao's dream** grows the arena: every 8s a giant tree rises and **shrinks the floor**.
- **Burning a tree** (fire, or Wildfire or Magma) opens the space again and drops a healing fruit.
- A heart-seed moves between the trees. Find it and hit it; it's Spotted by default.

**Teaches** reading the field. Fire carries the fight, and Basil turns into a strong anchor.

### 15 · Cain, the Collector (mini-boss, Act 4, Pleroma House)
**Before he joins you:** he fights like his kit, turned against you.

- **Misfortune bar** visible over his head.
  - At 100 he unleashes *Poorer Address* (a 1.5s tell, then a huge hit).
  - **Staggering him** (Bram, Seth's Halt, heavy hits) drops it by 30.
- He bleeds 1% per second and gets **stronger below 50%**: +30% damage, faster chain.
- **Patient Debt** on you: damage you take is banked into his Ultimate, so cleanse it by swapping out.

**Story:** you never "beat" him. At 20% he steps back, smiling: "Not today. You might be useful."

### 16 · Simon Kerr, Lord of Pleroma House (final boss, Act 5)

| Phase | HP | Mechanic |
|---|---|---|
| 1 · The Bank | 100–65% | **Lot Shift:** every 10s he moves his debuffs onto your active character. Marks, burns and slows bounce back to you as a "bad luck" debuff, so swap to shed them. **Gold jars** around the arena heal him; break them. |
| 2 · Collector Form | 65–30% | He **eats elements off the whole field every 6s**, the anti-reaction phase. **Twist: if Nia absorbs from *him*, he's stunned 3s** ("You take from me?"). **Cain abandons him** (story beat): Kerr loses his misfortune carrier and starts taking +25% damage. |
| 3 · The Burning Lot | 30–0% | Cassie's lot burns at the Gate as an **escort object**. Kerr drains it with a tether, so break the tether with any Ultimate. If the lot hits 0 you fail. When he falls, the Gate cracks shut anyway: the scripted, wasted sacrifice. |

---

## How the roster maps to the meta

| Playstyle | Enemies that reward it | Enemies that push back |
|---|---|---|
| Reactions (Nia, Zoe, Basil, Cassie) | Bloomling, Rootback, Abraxas Stone, Dreaming Grove | Sapdrinker, Kerr phase 2 |
| Quick swap and off-field (Zoe, Moth, Agnes) | Heavyborn Shade, Gilded Inquisitor | Second Hand (needs burst on the field) |
| Crit and Ultimates (Cain, Seth, Kairos, Lucas) | The Overdue, Second Hand | Tallyfly, Hoarder Bloom |
| Shields and sustain (Seth, Bram, Basil, Naomi) | Tallyfly, Cain fight | Border Warden (Halt stops cooldowns) |

## Where they appear (Chapter 2 beats)

| Act | Fights | Enemies |
|---|---|---|
| 1 · Meridian | Mercy barrel raid, Dess captured | Ch1 Vices + Gilded Inquisitor (first human elite) |
| 2 · Saturn's border | Frozen clocks, **Seth** | Second Hand, Border Warden, The Overdue, **Seth** |
| 3 · Jupiter's jungle | Harrow hunt, the Hollow, ruins | Bloomling, Tallyfly, Sapdrinker, Rootback, Abraxas Stone, **Dreaming Grove** |
| 4 · Pleroma House | Fortress raid, Nia's rescue | Tithe Runner, Heavyborn Shade, Hoarder Bloom, **Cain** |
| 5 · The sanctuary | The Gate | Mixed elites, **Simon Kerr**, then Inquisitors and Wardens (scripted loss) |

## Build order (when approved)

1. **Commons:** Bloomling, Tallyfly, Sapdrinker, Second Hand. They reuse the Ch1 enemy movement code, so they're cheap.
2. **Mid-tier:** Rootback and Border Warden. These need a new "armor strip" and a "field" system that later bosses reuse.
3. **Elites:** Abraxas Stone, The Overdue, Gilded Inquisitor, Hoarder Bloom. One new rule each, hooked into the existing damage pipeline.
4. **Bosses:** Seth, Cain, Dreaming Grove, Kerr. Kerr's lot escort reuses the Ch1 escort mission type.
5. **Testing:** a balance pass with every team in the table above, plus phone readability checks.
