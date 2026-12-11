# Sprite prompts for all characters (the style of the in-game Zoe)

This is the prompt that made the Zoe you liked: anime-style pixel art in a 4×4 animation sheet. Claude then cleans it with `tools/sprite_clean.py` and puts it in the game.

## How to use (one character at a time)
1. Open a **new chat** in Gemini.
2. Upload that character's design sheet (the path is under each name).
3. Copy the whole block and paste it.
4. Save the image as `sprites_src/<name>.png` in the project folder (for example `sprites_src/kairos.png`).
5. Tell Claude which ones are ready.

**If the frames come out different sizes,** say: "Redo it. Every cell must be exactly the same size, the character centered, the feet on the same line."

---

## Kairos
Design sheet: `Ch1_characters/kairos.png`

```text
CHARACTER: Kairos (from the game Starfall: The Ascent), the main hero, a dark-haired young man with a celestial scarf and two blades.

Use the uploaded design sheet of Kairos as the exact reference: same face, hair, outfit, colors and weapon.

Make ONE image: a character animation sheet laid out as a strict grid of 4 columns x 4 rows. Every cell is exactly 96 pixels wide x 128 pixels tall (the whole image is 384x512). Kairos is the same size in every cell, centered, with the feet on the same line.
- Row 1: walking DOWN toward the viewer (front view), 4 frames of a walk cycle.
- Row 2: walking RIGHT (side view facing right), 4 frames of a walk cycle, arms swinging opposite the legs.
- Row 3: walking UP, away from the viewer (back view), 4 frames of a walk cycle.
- Row 4: ATTACK facing right, 4 frames: wind-up, swing or shot, follow-through, back to ready.
- Arms clearly separate from the body. The weapon held in the front hand and fully visible in every frame.

Style: detailed ANIME-STYLE PIXEL ART (high-detail 2D RPG pixel sprites, NOT chibi). Anime proportions taken from the full-body drawings on the uploaded sheet, with an expressive anime face. Rendered as real pixel art: visible crisp square pixels, a limited palette taken from the sheet, a clean dark pixel outline, pixel shading with 3-4 shades per color and pixel highlights on hair and metal. No blur, no anti-aliasing, no smooth painted gradients. Copy every outfit detail from the sheet. Do not invent anything that is not on the sheet. The character must look identical in every frame. Solid flat magenta background (#FF00FF) everywhere: no shadow, no ground, no text, no labels, no grid lines, no border.
```

---

## Agnes
Design sheet: `Ch1_characters/agnes.png`

```text
CHARACTER: Agnes (from the game Starfall: The Ascent), a dark-haired sergeant and sniper with a long rifle.

Use the uploaded design sheet of Agnes as the exact reference: same face, hair, outfit, colors and weapon.

Make ONE image: a character animation sheet laid out as a strict grid of 4 columns x 4 rows. Every cell is exactly 96 pixels wide x 128 pixels tall (the whole image is 384x512). Agnes is the same size in every cell, centered, with the feet on the same line.
- Row 1: walking DOWN toward the viewer (front view), 4 frames of a walk cycle.
- Row 2: walking RIGHT (side view facing right), 4 frames of a walk cycle, arms swinging opposite the legs.
- Row 3: walking UP, away from the viewer (back view), 4 frames of a walk cycle.
- Row 4: ATTACK facing right, 4 frames: wind-up, swing or shot, follow-through, back to ready.
- Arms clearly separate from the body. The weapon held in the front hand and fully visible in every frame.

Style: detailed ANIME-STYLE PIXEL ART (high-detail 2D RPG pixel sprites, NOT chibi). Anime proportions taken from the full-body drawings on the uploaded sheet, with an expressive anime face. Rendered as real pixel art: visible crisp square pixels, a limited palette taken from the sheet, a clean dark pixel outline, pixel shading with 3-4 shades per color and pixel highlights on hair and metal. No blur, no anti-aliasing, no smooth painted gradients. Copy every outfit detail from the sheet. Do not invent anything that is not on the sheet. The character must look identical in every frame. Solid flat magenta background (#FF00FF) everywhere: no shadow, no ground, no text, no labels, no grid lines, no border.
```

---

## Bram
Design sheet: `Ch1_characters/bram.png`

```text
CHARACTER: Bram (from the game Starfall: The Ascent), a big, brown-haired armored fighter with a large shield.

Use the uploaded design sheet of Bram as the exact reference: same face, hair, outfit, colors and weapon.

Make ONE image: a character animation sheet laid out as a strict grid of 4 columns x 4 rows. Every cell is exactly 96 pixels wide x 128 pixels tall (the whole image is 384x512). Bram is the same size in every cell, centered, with the feet on the same line.
- Row 1: walking DOWN toward the viewer (front view), 4 frames of a walk cycle.
- Row 2: walking RIGHT (side view facing right), 4 frames of a walk cycle, arms swinging opposite the legs.
- Row 3: walking UP, away from the viewer (back view), 4 frames of a walk cycle.
- Row 4: ATTACK facing right, 4 frames: wind-up, swing or shot, follow-through, back to ready.
- Arms clearly separate from the body. The weapon held in the front hand and fully visible in every frame.

Style: detailed ANIME-STYLE PIXEL ART (high-detail 2D RPG pixel sprites, NOT chibi). Anime proportions taken from the full-body drawings on the uploaded sheet, with an expressive anime face. Rendered as real pixel art: visible crisp square pixels, a limited palette taken from the sheet, a clean dark pixel outline, pixel shading with 3-4 shades per color and pixel highlights on hair and metal. No blur, no anti-aliasing, no smooth painted gradients. Copy every outfit detail from the sheet. Do not invent anything that is not on the sheet. The character must look identical in every frame. Solid flat magenta background (#FF00FF) everywhere: no shadow, no ground, no text, no labels, no grid lines, no border.
```

---

## Naomi
Design sheet: `Ch1_characters/naomi.png`

```text
CHARACTER: Naomi (from the game Starfall: The Ascent), a green-haired doctor and medic.

Use the uploaded design sheet of Naomi as the exact reference: same face, hair, outfit, colors and weapon.

Make ONE image: a character animation sheet laid out as a strict grid of 4 columns x 4 rows. Every cell is exactly 96 pixels wide x 128 pixels tall (the whole image is 384x512). Naomi is the same size in every cell, centered, with the feet on the same line.
- Row 1: walking DOWN toward the viewer (front view), 4 frames of a walk cycle.
- Row 2: walking RIGHT (side view facing right), 4 frames of a walk cycle, arms swinging opposite the legs.
- Row 3: walking UP, away from the viewer (back view), 4 frames of a walk cycle.
- Row 4: ATTACK facing right, 4 frames: wind-up, swing or shot, follow-through, back to ready.
- Arms clearly separate from the body. The weapon held in the front hand and fully visible in every frame.

Style: detailed ANIME-STYLE PIXEL ART (high-detail 2D RPG pixel sprites, NOT chibi). Anime proportions taken from the full-body drawings on the uploaded sheet, with an expressive anime face. Rendered as real pixel art: visible crisp square pixels, a limited palette taken from the sheet, a clean dark pixel outline, pixel shading with 3-4 shades per color and pixel highlights on hair and metal. No blur, no anti-aliasing, no smooth painted gradients. Copy every outfit detail from the sheet. Do not invent anything that is not on the sheet. The character must look identical in every frame. Solid flat magenta background (#FF00FF) everywhere: no shadow, no ground, no text, no labels, no grid lines, no border.
```

---

## Theo
Design sheet: `Ch1_characters/theo.png`

```text
CHARACTER: Theo (from the game Starfall: The Ascent), an auburn-haired inventor with goggles and a long coat.

Use the uploaded design sheet of Theo as the exact reference: same face, hair, outfit, colors and weapon.

Make ONE image: a character animation sheet laid out as a strict grid of 4 columns x 4 rows. Every cell is exactly 96 pixels wide x 128 pixels tall (the whole image is 384x512). Theo is the same size in every cell, centered, with the feet on the same line.
- Row 1: walking DOWN toward the viewer (front view), 4 frames of a walk cycle.
- Row 2: walking RIGHT (side view facing right), 4 frames of a walk cycle, arms swinging opposite the legs.
- Row 3: walking UP, away from the viewer (back view), 4 frames of a walk cycle.
- Row 4: ATTACK facing right, 4 frames: wind-up, swing or shot, follow-through, back to ready.
- Arms clearly separate from the body. The weapon held in the front hand and fully visible in every frame.

Style: detailed ANIME-STYLE PIXEL ART (high-detail 2D RPG pixel sprites, NOT chibi). Anime proportions taken from the full-body drawings on the uploaded sheet, with an expressive anime face. Rendered as real pixel art: visible crisp square pixels, a limited palette taken from the sheet, a clean dark pixel outline, pixel shading with 3-4 shades per color and pixel highlights on hair and metal. No blur, no anti-aliasing, no smooth painted gradients. Copy every outfit detail from the sheet. Do not invent anything that is not on the sheet. The character must look identical in every frame. Solid flat magenta background (#FF00FF) everywhere: no shadow, no ground, no text, no labels, no grid lines, no border.
```

---

## Lucas
Design sheet: `Ch1_characters/lucas.png`

```text
CHARACTER: Lucas (from the game Starfall: The Ascent), a silver-haired clerk in a formal coat, a long-range air gunner.

Use the uploaded design sheet of Lucas as the exact reference: same face, hair, outfit, colors and weapon.

Make ONE image: a character animation sheet laid out as a strict grid of 4 columns x 4 rows. Every cell is exactly 96 pixels wide x 128 pixels tall (the whole image is 384x512). Lucas is the same size in every cell, centered, with the feet on the same line.
- Row 1: walking DOWN toward the viewer (front view), 4 frames of a walk cycle.
- Row 2: walking RIGHT (side view facing right), 4 frames of a walk cycle, arms swinging opposite the legs.
- Row 3: walking UP, away from the viewer (back view), 4 frames of a walk cycle.
- Row 4: ATTACK facing right, 4 frames: wind-up, swing or shot, follow-through, back to ready.
- Arms clearly separate from the body. The weapon held in the front hand and fully visible in every frame.

Style: detailed ANIME-STYLE PIXEL ART (high-detail 2D RPG pixel sprites, NOT chibi). Anime proportions taken from the full-body drawings on the uploaded sheet, with an expressive anime face. Rendered as real pixel art: visible crisp square pixels, a limited palette taken from the sheet, a clean dark pixel outline, pixel shading with 3-4 shades per color and pixel highlights on hair and metal. No blur, no anti-aliasing, no smooth painted gradients. Copy every outfit detail from the sheet. Do not invent anything that is not on the sheet. The character must look identical in every frame. Solid flat magenta background (#FF00FF) everywhere: no shadow, no ground, no text, no labels, no grid lines, no border.
```

---

## Cassie
Design sheet: `Ch1_characters/cassie.png`

```text
CHARACTER: Cassie (from the game Starfall: The Ascent), a hooded church inspector in a cleric robe, with a fire censer.

Use the uploaded design sheet of Cassie as the exact reference: same face, hair, outfit, colors and weapon.

Make ONE image: a character animation sheet laid out as a strict grid of 4 columns x 4 rows. Every cell is exactly 96 pixels wide x 128 pixels tall (the whole image is 384x512). Cassie is the same size in every cell, centered, with the feet on the same line.
- Row 1: walking DOWN toward the viewer (front view), 4 frames of a walk cycle.
- Row 2: walking RIGHT (side view facing right), 4 frames of a walk cycle, arms swinging opposite the legs.
- Row 3: walking UP, away from the viewer (back view), 4 frames of a walk cycle.
- Row 4: ATTACK facing right, 4 frames: wind-up, swing or shot, follow-through, back to ready.
- Arms clearly separate from the body. The weapon held in the front hand and fully visible in every frame.

Style: detailed ANIME-STYLE PIXEL ART (high-detail 2D RPG pixel sprites, NOT chibi). Anime proportions taken from the full-body drawings on the uploaded sheet, with an expressive anime face. Rendered as real pixel art: visible crisp square pixels, a limited palette taken from the sheet, a clean dark pixel outline, pixel shading with 3-4 shades per color and pixel highlights on hair and metal. No blur, no anti-aliasing, no smooth painted gradients. Copy every outfit detail from the sheet. Do not invent anything that is not on the sheet. The character must look identical in every frame. Solid flat magenta background (#FF00FF) everywhere: no shadow, no ground, no text, no labels, no grid lines, no border.
```

---

## Dess
Design sheet: `Ch1_characters/dess.png`

```text
CHARACTER: Dess (from the game Starfall: The Ascent), a mint-haired researcher with glasses and a notebook.

Use the uploaded design sheet of Dess as the exact reference: same face, hair, outfit, colors and weapon.

Make ONE image: a character animation sheet laid out as a strict grid of 4 columns x 4 rows. Every cell is exactly 96 pixels wide x 128 pixels tall (the whole image is 384x512). Dess is the same size in every cell, centered, with the feet on the same line.
- Row 1: walking DOWN toward the viewer (front view), 4 frames of a walk cycle.
- Row 2: walking RIGHT (side view facing right), 4 frames of a walk cycle, arms swinging opposite the legs.
- Row 3: walking UP, away from the viewer (back view), 4 frames of a walk cycle.
- Row 4: ATTACK facing right, 4 frames: wind-up, swing or shot, follow-through, back to ready.
- Arms clearly separate from the body. The weapon held in the front hand and fully visible in every frame.

Style: detailed ANIME-STYLE PIXEL ART (high-detail 2D RPG pixel sprites, NOT chibi). Anime proportions taken from the full-body drawings on the uploaded sheet, with an expressive anime face. Rendered as real pixel art: visible crisp square pixels, a limited palette taken from the sheet, a clean dark pixel outline, pixel shading with 3-4 shades per color and pixel highlights on hair and metal. No blur, no anti-aliasing, no smooth painted gradients. Copy every outfit detail from the sheet. Do not invent anything that is not on the sheet. The character must look identical in every frame. Solid flat magenta background (#FF00FF) everywhere: no shadow, no ground, no text, no labels, no grid lines, no border.
```

---

## Zoe
Design sheet: `Ch2_characters/zoe.png`

```text
CHARACTER: Zoe (from the game Starfall: The Ascent), a red-haired hunter girl with a leaf cape and a root bow.

Use the uploaded design sheet of Zoe as the exact reference: same face, hair, outfit, colors and weapon.

Make ONE image: a character animation sheet laid out as a strict grid of 4 columns x 4 rows. Every cell is exactly 96 pixels wide x 128 pixels tall (the whole image is 384x512). Zoe is the same size in every cell, centered, with the feet on the same line.
- Row 1: walking DOWN toward the viewer (front view), 4 frames of a walk cycle.
- Row 2: walking RIGHT (side view facing right), 4 frames of a walk cycle, arms swinging opposite the legs.
- Row 3: walking UP, away from the viewer (back view), 4 frames of a walk cycle.
- Row 4: ATTACK facing right, 4 frames: wind-up, swing or shot, follow-through, back to ready.
- Arms clearly separate from the body. The weapon held in the front hand and fully visible in every frame.

Style: detailed ANIME-STYLE PIXEL ART (high-detail 2D RPG pixel sprites, NOT chibi). Anime proportions taken from the full-body drawings on the uploaded sheet, with an expressive anime face. Rendered as real pixel art: visible crisp square pixels, a limited palette taken from the sheet, a clean dark pixel outline, pixel shading with 3-4 shades per color and pixel highlights on hair and metal. No blur, no anti-aliasing, no smooth painted gradients. Copy every outfit detail from the sheet. Do not invent anything that is not on the sheet. The character must look identical in every frame. Solid flat magenta background (#FF00FF) everywhere: no shadow, no ground, no text, no labels, no grid lines, no border.
```

---

## Nia
Design sheet: `Ch2_characters/nia.png`

```text
CHARACTER: Nia (from the game Starfall: The Ascent), a small silver-haired girl with a dark shawl, three glowing jars on a chain belt, barefoot with ankle shackles.

Use the uploaded design sheet of Nia as the exact reference: same face, hair, outfit, colors and weapon.

Make ONE image: a character animation sheet laid out as a strict grid of 4 columns x 4 rows. Every cell is exactly 96 pixels wide x 128 pixels tall (the whole image is 384x512). Nia is the same size in every cell, centered, with the feet on the same line.
- Row 1: walking DOWN toward the viewer (front view), 4 frames of a walk cycle.
- Row 2: walking RIGHT (side view facing right), 4 frames of a walk cycle, arms swinging opposite the legs.
- Row 3: walking UP, away from the viewer (back view), 4 frames of a walk cycle.
- Row 4: ATTACK facing right, 4 frames: wind-up, swing or shot, follow-through, back to ready.
- Arms clearly separate from the body. The weapon held in the front hand and fully visible in every frame.

Style: detailed ANIME-STYLE PIXEL ART (high-detail 2D RPG pixel sprites, NOT chibi). Anime proportions taken from the full-body drawings on the uploaded sheet, with an expressive anime face. Rendered as real pixel art: visible crisp square pixels, a limited palette taken from the sheet, a clean dark pixel outline, pixel shading with 3-4 shades per color and pixel highlights on hair and metal. No blur, no anti-aliasing, no smooth painted gradients. Copy every outfit detail from the sheet. Do not invent anything that is not on the sheet. The character must look identical in every frame. Solid flat magenta background (#FF00FF) everywhere: no shadow, no ground, no text, no labels, no grid lines, no border.
```

---

## Moth
Design sheet: `Ch2_characters/moth.png`

```text
CHARACTER: Moth (from the game Starfall: The Ascent), a hooded smuggler woman with moth antennae, a purple scarf, a moth-wing cape and twin daggers.

Use the uploaded design sheet of Moth as the exact reference: same face, hair, outfit, colors and weapon.

Make ONE image: a character animation sheet laid out as a strict grid of 4 columns x 4 rows. Every cell is exactly 96 pixels wide x 128 pixels tall (the whole image is 384x512). Moth is the same size in every cell, centered, with the feet on the same line.
- Row 1: walking DOWN toward the viewer (front view), 4 frames of a walk cycle.
- Row 2: walking RIGHT (side view facing right), 4 frames of a walk cycle, arms swinging opposite the legs.
- Row 3: walking UP, away from the viewer (back view), 4 frames of a walk cycle.
- Row 4: ATTACK facing right, 4 frames: wind-up, swing or shot, follow-through, back to ready.
- Arms clearly separate from the body. The weapon held in the front hand and fully visible in every frame.

Style: detailed ANIME-STYLE PIXEL ART (high-detail 2D RPG pixel sprites, NOT chibi). Anime proportions taken from the full-body drawings on the uploaded sheet, with an expressive anime face. Rendered as real pixel art: visible crisp square pixels, a limited palette taken from the sheet, a clean dark pixel outline, pixel shading with 3-4 shades per color and pixel highlights on hair and metal. No blur, no anti-aliasing, no smooth painted gradients. Copy every outfit detail from the sheet. Do not invent anything that is not on the sheet. The character must look identical in every frame. Solid flat magenta background (#FF00FF) everywhere: no shadow, no ground, no text, no labels, no grid lines, no border.
```

---

## Basil
Design sheet: `Ch2_characters/basil.png`

```text
CHARACTER: Basil (from the game Starfall: The Ascent), a very old bald priest with a long flowered beard, a cream tabard with a gold Jupiter symbol, and a living wooden staff with a glowing water drop.

Use the uploaded design sheet of Basil as the exact reference: same face, hair, outfit, colors and weapon.

Make ONE image: a character animation sheet laid out as a strict grid of 4 columns x 4 rows. Every cell is exactly 96 pixels wide x 128 pixels tall (the whole image is 384x512). Basil is the same size in every cell, centered, with the feet on the same line.
- Row 1: walking DOWN toward the viewer (front view), 4 frames of a walk cycle.
- Row 2: walking RIGHT (side view facing right), 4 frames of a walk cycle, arms swinging opposite the legs.
- Row 3: walking UP, away from the viewer (back view), 4 frames of a walk cycle.
- Row 4: ATTACK facing right, 4 frames: wind-up, swing or shot, follow-through, back to ready.
- Arms clearly separate from the body. The weapon held in the front hand and fully visible in every frame.

Style: detailed ANIME-STYLE PIXEL ART (high-detail 2D RPG pixel sprites, NOT chibi). Anime proportions taken from the full-body drawings on the uploaded sheet, with an expressive anime face. Rendered as real pixel art: visible crisp square pixels, a limited palette taken from the sheet, a clean dark pixel outline, pixel shading with 3-4 shades per color and pixel highlights on hair and metal. No blur, no anti-aliasing, no smooth painted gradients. Copy every outfit detail from the sheet. Do not invent anything that is not on the sheet. The character must look identical in every frame. Solid flat magenta background (#FF00FF) everywhere: no shadow, no ground, no text, no labels, no grid lines, no border.
```

---

## Seth
Design sheet: `Ch2_characters/seth.png`

```text
CHARACTER: Seth (from the game Starfall: The Ascent), a stern warden with silver shoulder armor, a long dark coat, a nose scar and a clock-topped staff.

Use the uploaded design sheet of Seth as the exact reference: same face, hair, outfit, colors and weapon.

Make ONE image: a character animation sheet laid out as a strict grid of 4 columns x 4 rows. Every cell is exactly 96 pixels wide x 128 pixels tall (the whole image is 384x512). Seth is the same size in every cell, centered, with the feet on the same line.
- Row 1: walking DOWN toward the viewer (front view), 4 frames of a walk cycle.
- Row 2: walking RIGHT (side view facing right), 4 frames of a walk cycle, arms swinging opposite the legs.
- Row 3: walking UP, away from the viewer (back view), 4 frames of a walk cycle.
- Row 4: ATTACK facing right, 4 frames: wind-up, swing or shot, follow-through, back to ready.
- Arms clearly separate from the body. The weapon held in the front hand and fully visible in every frame.

Style: detailed ANIME-STYLE PIXEL ART (high-detail 2D RPG pixel sprites, NOT chibi). Anime proportions taken from the full-body drawings on the uploaded sheet, with an expressive anime face. Rendered as real pixel art: visible crisp square pixels, a limited palette taken from the sheet, a clean dark pixel outline, pixel shading with 3-4 shades per color and pixel highlights on hair and metal. No blur, no anti-aliasing, no smooth painted gradients. Copy every outfit detail from the sheet. Do not invent anything that is not on the sheet. The character must look identical in every frame. Solid flat magenta background (#FF00FF) everywhere: no shadow, no ground, no text, no labels, no grid lines, no border.
```

---

## Cain
Design sheet: `Ch2_characters/cain.png`

```text
CHARACTER: Cain (from the game Starfall: The Ascent), a pale man with red eyes in a long black and gold coat with a white cravat; his weapon is a living green snake used as a whip (not a chain).

Use the uploaded design sheet of Cain as the exact reference: same face, hair, outfit, colors and weapon.

Make ONE image: a character animation sheet laid out as a strict grid of 4 columns x 4 rows. Every cell is exactly 96 pixels wide x 128 pixels tall (the whole image is 384x512). Cain is the same size in every cell, centered, with the feet on the same line.
- Row 1: walking DOWN toward the viewer (front view), 4 frames of a walk cycle.
- Row 2: walking RIGHT (side view facing right), 4 frames of a walk cycle, arms swinging opposite the legs.
- Row 3: walking UP, away from the viewer (back view), 4 frames of a walk cycle.
- Row 4: ATTACK facing right, 4 frames: wind-up, swing or shot, follow-through, back to ready.
- Arms clearly separate from the body. The weapon held in the front hand and fully visible in every frame.

Style: detailed ANIME-STYLE PIXEL ART (high-detail 2D RPG pixel sprites, NOT chibi). Anime proportions taken from the full-body drawings on the uploaded sheet, with an expressive anime face. Rendered as real pixel art: visible crisp square pixels, a limited palette taken from the sheet, a clean dark pixel outline, pixel shading with 3-4 shades per color and pixel highlights on hair and metal. No blur, no anti-aliasing, no smooth painted gradients. Copy every outfit detail from the sheet. Do not invent anything that is not on the sheet. The character must look identical in every frame. Solid flat magenta background (#FF00FF) everywhere: no shadow, no ground, no text, no labels, no grid lines, no border.
```
