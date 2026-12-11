# Chapter 2 sprite prompts (game style)

These prompts make sprites that fit the game's look: small, about 3 heads tall, a thick dark outline, flat colors, 16 colors max, and only each character's key features. Afterwards Claude cleans them up with `tools/sprite_clean.py` (removes the background, snaps to the pixel grid, locks the colors, lines up the frames).

## How to use
1. Open a **new chat** for each prompt and upload that character's design sheet from `Ch2_characters/`.
2. Copy one whole block and paste it.
3. Save in `Ch2_characters/<name>_sprite/`: Prompt A → `poses.png`, Prompt B → `sheet.png`.
4. Tell Claude.

**If it comes out too detailed,** say: "Simpler. Fewer colors, thicker outline, flat shading, bigger head, like a small retro RPG sprite."

---

## Zoe Hart (`zoe.png`)

### Prompt A · Pose sheet
```text
CHARACTER: Zoe Hart, a cheerful hunter girl, tan skin, freckles, big grin.
Use the uploaded design sheet only for colors and the key features. Simplify everything else.
KEY FEATURES (must be clearly visible even when small):
- HUGE wild copper-red hair in a high messy ponytail with a white headband
- a short cape of ORANGE LEAVES over her shoulders with a dark green hood
- cream crop top, open brown vest, bare midriff, olive-green shorts, dark leggings, brown boots
- a brown wooden recurve BOW with a blue ribbon on the grip, arrows in a quiver on her back
PALETTE: copper red, orange, cream, brown, olive green, dark plum-black, one small blue accent.

GAME STYLE (follow exactly): small retro pixel-art game sprite for a top-down 2D action RPG.
- Proportions: about 3 heads tall. Slightly big head, short body and limbs. Cute but not baby-like.
- Simple face: small dark eyes with one white highlight pixel, a tiny mouth. No detailed anime eyes.
- A THICK dark outline (1 pixel, near-black) around the whole figure and between big shapes.
- FLAT colors: each part one base color plus ONE darker shadow shade (and at most one highlight on hair or metal). No gradients, no soft painting, no texture noise.
- At most 16 colors in total.
- Bold, simple shapes. Only the key features below. No tiny buckles, stitches, patterns or extra accessories.
- Crisp pixels: no blur, no anti-aliasing.
- Solid flat magenta background (#FF00FF). No shadow on the ground, no text, no labels, no grid lines.
- The character must look identical in every frame: same colors, same size, the feet on the same line.

Make ONE image: a single row of 7 equal frames, each 48 pixels wide x 64 pixels tall (drawn at 8x scale, so each frame is 384x512 and the whole image is 2688x512; every big pixel is an 8x8 block). The character fills about 90% of the frame height. Frames:
1. FRONT standing, facing the viewer.
2. SIDE standing, facing right, weapon ready.
3. WALK A, facing right, left leg forward, arms swinging.
4. WALK B, facing right, right leg forward, arms swinging the other way.
5. BACK standing, seen from behind.
6. ATTACK facing right, weapon at full swing or shot.
7. HURT facing right, leaning back, eyes shut.
```

### Prompt B · Animation sheet
```text
CHARACTER: Zoe Hart, a cheerful hunter girl, tan skin, freckles, big grin.
Use the uploaded design sheet only for colors and the key features. Simplify everything else.
KEY FEATURES (must be clearly visible even when small):
- HUGE wild copper-red hair in a high messy ponytail with a white headband
- a short cape of ORANGE LEAVES over her shoulders with a dark green hood
- cream crop top, open brown vest, bare midriff, olive-green shorts, dark leggings, brown boots
- a brown wooden recurve BOW with a blue ribbon on the grip, arrows in a quiver on her back
PALETTE: copper red, orange, cream, brown, olive green, dark plum-black, one small blue accent.

GAME STYLE (follow exactly): small retro pixel-art game sprite for a top-down 2D action RPG.
- Proportions: about 3 heads tall. Slightly big head, short body and limbs. Cute but not baby-like.
- Simple face: small dark eyes with one white highlight pixel, a tiny mouth. No detailed anime eyes.
- A THICK dark outline (1 pixel, near-black) around the whole figure and between big shapes.
- FLAT colors: each part one base color plus ONE darker shadow shade (and at most one highlight on hair or metal). No gradients, no soft painting, no texture noise.
- At most 16 colors in total.
- Bold, simple shapes. Only the key features below. No tiny buckles, stitches, patterns or extra accessories.
- Crisp pixels: no blur, no anti-aliasing.
- Solid flat magenta background (#FF00FF). No shadow on the ground, no text, no labels, no grid lines.
- The character must look identical in every frame: same colors, same size, the feet on the same line.

Make ONE image: a strict grid of 4 columns x 4 rows. Every cell is 48 pixels wide x 64 pixels tall (drawn at 8x scale, so each cell is 384x512 and the whole image is 1536x2048; every big pixel is an 8x8 block). The character is the same size in every cell, centered, with the feet on the same line.
- Row 1: walking DOWN toward the viewer, 4 frames.
- Row 2: walking RIGHT, side view, 4 frames, arms swinging opposite the legs.
- Row 3: walking UP, back view, 4 frames.
- Row 4: ATTACK facing right, 4 frames: wind-up, swing or shot, follow-through, back to ready.
```

---

## Nia Hart (`nia.png`)

### Prompt A · Pose sheet
```text
CHARACTER: Nia Hart, a small, quiet, sad-looking girl, pale skin, gold eyes.
Use the uploaded design sheet only for colors and the key features. Simplify everything else.
KEY FEATURES (must be clearly visible even when small):
- LONG straight silver-lavender hair down to her waist with a small gold leaf clip
- a dark grey-olive SHAWL with a gold round clasp, gold collar on her neck
- a torn cream dress to her knees, BARE FEET with brown ankle shackles
- THREE small GLOWING JARS hanging on a chain belt (one clear, one blue, one orange), no weapon, empty hands
PALETTE: silver lavender, cream, dark grey-olive, gold, skin, mint glow, one blue and one orange glow.

GAME STYLE (follow exactly): small retro pixel-art game sprite for a top-down 2D action RPG.
- Proportions: about 3 heads tall. Slightly big head, short body and limbs. Cute but not baby-like.
- Simple face: small dark eyes with one white highlight pixel, a tiny mouth. No detailed anime eyes.
- A THICK dark outline (1 pixel, near-black) around the whole figure and between big shapes.
- FLAT colors: each part one base color plus ONE darker shadow shade (and at most one highlight on hair or metal). No gradients, no soft painting, no texture noise.
- At most 16 colors in total.
- Bold, simple shapes. Only the key features below. No tiny buckles, stitches, patterns or extra accessories.
- Crisp pixels: no blur, no anti-aliasing.
- Solid flat magenta background (#FF00FF). No shadow on the ground, no text, no labels, no grid lines.
- The character must look identical in every frame: same colors, same size, the feet on the same line.

Make ONE image: a single row of 7 equal frames, each 48 pixels wide x 64 pixels tall (drawn at 8x scale, so each frame is 384x512 and the whole image is 2688x512; every big pixel is an 8x8 block). The character fills about 90% of the frame height. Frames:
1. FRONT standing, facing the viewer.
2. SIDE standing, facing right, weapon ready.
3. WALK A, facing right, left leg forward, arms swinging.
4. WALK B, facing right, right leg forward, arms swinging the other way.
5. BACK standing, seen from behind.
6. ATTACK facing right, weapon at full swing or shot.
7. HURT facing right, leaning back, eyes shut.
```

### Prompt B · Animation sheet
```text
CHARACTER: Nia Hart, a small, quiet, sad-looking girl, pale skin, gold eyes.
Use the uploaded design sheet only for colors and the key features. Simplify everything else.
KEY FEATURES (must be clearly visible even when small):
- LONG straight silver-lavender hair down to her waist with a small gold leaf clip
- a dark grey-olive SHAWL with a gold round clasp, gold collar on her neck
- a torn cream dress to her knees, BARE FEET with brown ankle shackles
- THREE small GLOWING JARS hanging on a chain belt (one clear, one blue, one orange), no weapon, empty hands
PALETTE: silver lavender, cream, dark grey-olive, gold, skin, mint glow, one blue and one orange glow.

GAME STYLE (follow exactly): small retro pixel-art game sprite for a top-down 2D action RPG.
- Proportions: about 3 heads tall. Slightly big head, short body and limbs. Cute but not baby-like.
- Simple face: small dark eyes with one white highlight pixel, a tiny mouth. No detailed anime eyes.
- A THICK dark outline (1 pixel, near-black) around the whole figure and between big shapes.
- FLAT colors: each part one base color plus ONE darker shadow shade (and at most one highlight on hair or metal). No gradients, no soft painting, no texture noise.
- At most 16 colors in total.
- Bold, simple shapes. Only the key features below. No tiny buckles, stitches, patterns or extra accessories.
- Crisp pixels: no blur, no anti-aliasing.
- Solid flat magenta background (#FF00FF). No shadow on the ground, no text, no labels, no grid lines.
- The character must look identical in every frame: same colors, same size, the feet on the same line.

Make ONE image: a strict grid of 4 columns x 4 rows. Every cell is 48 pixels wide x 64 pixels tall (drawn at 8x scale, so each cell is 384x512 and the whole image is 1536x2048; every big pixel is an 8x8 block). The character is the same size in every cell, centered, with the feet on the same line.
- Row 1: walking DOWN toward the viewer, 4 frames.
- Row 2: walking RIGHT, side view, 4 frames, arms swinging opposite the legs.
- Row 3: walking UP, back view, 4 frames.
- Row 4: ATTACK facing right, 4 frames: wind-up, swing or shot, follow-through, back to ready.
```

---

## Moth (`moth.png`)

### Prompt A · Pose sheet
```text
CHARACTER: Moth, a sly young smuggler woman with a half-smile, one eye hidden by her hair.
Use the uploaded design sheet only for colors and the key features. Simplify everything else.
KEY FEATURES (must be clearly visible even when small):
- a dark charcoal-plum HOOD with two small curled MOTH ANTENNAE on top
- a purple SCARF over her mouth, dark jacket with brown straps
- a big MOTH-WING CAPE on her back, lavender and pale beige with round eye-spots
- TWO curved DAGGERS (one silver, one dark blue), tall dark boots
PALETTE: charcoal plum, lavender, pale beige, dark brown, silver, one dark blue accent.

GAME STYLE (follow exactly): small retro pixel-art game sprite for a top-down 2D action RPG.
- Proportions: about 3 heads tall. Slightly big head, short body and limbs. Cute but not baby-like.
- Simple face: small dark eyes with one white highlight pixel, a tiny mouth. No detailed anime eyes.
- A THICK dark outline (1 pixel, near-black) around the whole figure and between big shapes.
- FLAT colors: each part one base color plus ONE darker shadow shade (and at most one highlight on hair or metal). No gradients, no soft painting, no texture noise.
- At most 16 colors in total.
- Bold, simple shapes. Only the key features below. No tiny buckles, stitches, patterns or extra accessories.
- Crisp pixels: no blur, no anti-aliasing.
- Solid flat magenta background (#FF00FF). No shadow on the ground, no text, no labels, no grid lines.
- The character must look identical in every frame: same colors, same size, the feet on the same line.

Make ONE image: a single row of 7 equal frames, each 48 pixels wide x 64 pixels tall (drawn at 8x scale, so each frame is 384x512 and the whole image is 2688x512; every big pixel is an 8x8 block). The character fills about 90% of the frame height. Frames:
1. FRONT standing, facing the viewer.
2. SIDE standing, facing right, weapon ready.
3. WALK A, facing right, left leg forward, arms swinging.
4. WALK B, facing right, right leg forward, arms swinging the other way.
5. BACK standing, seen from behind.
6. ATTACK facing right, weapon at full swing or shot.
7. HURT facing right, leaning back, eyes shut.
```

### Prompt B · Animation sheet
```text
CHARACTER: Moth, a sly young smuggler woman with a half-smile, one eye hidden by her hair.
Use the uploaded design sheet only for colors and the key features. Simplify everything else.
KEY FEATURES (must be clearly visible even when small):
- a dark charcoal-plum HOOD with two small curled MOTH ANTENNAE on top
- a purple SCARF over her mouth, dark jacket with brown straps
- a big MOTH-WING CAPE on her back, lavender and pale beige with round eye-spots
- TWO curved DAGGERS (one silver, one dark blue), tall dark boots
PALETTE: charcoal plum, lavender, pale beige, dark brown, silver, one dark blue accent.

GAME STYLE (follow exactly): small retro pixel-art game sprite for a top-down 2D action RPG.
- Proportions: about 3 heads tall. Slightly big head, short body and limbs. Cute but not baby-like.
- Simple face: small dark eyes with one white highlight pixel, a tiny mouth. No detailed anime eyes.
- A THICK dark outline (1 pixel, near-black) around the whole figure and between big shapes.
- FLAT colors: each part one base color plus ONE darker shadow shade (and at most one highlight on hair or metal). No gradients, no soft painting, no texture noise.
- At most 16 colors in total.
- Bold, simple shapes. Only the key features below. No tiny buckles, stitches, patterns or extra accessories.
- Crisp pixels: no blur, no anti-aliasing.
- Solid flat magenta background (#FF00FF). No shadow on the ground, no text, no labels, no grid lines.
- The character must look identical in every frame: same colors, same size, the feet on the same line.

Make ONE image: a strict grid of 4 columns x 4 rows. Every cell is 48 pixels wide x 64 pixels tall (drawn at 8x scale, so each cell is 384x512 and the whole image is 1536x2048; every big pixel is an 8x8 block). The character is the same size in every cell, centered, with the feet on the same line.
- Row 1: walking DOWN toward the viewer, 4 frames.
- Row 2: walking RIGHT, side view, 4 frames, arms swinging opposite the legs.
- Row 3: walking UP, back view, 4 frames.
- Row 4: ATTACK facing right, 4 frames: wind-up, swing or shot, follow-through, back to ready.
```

---

## Old Basil (`basil.png`)

### Prompt A · Pose sheet
```text
CHARACTER: Old Basil, a very old, kind, sleepy priest.
Use the uploaded design sheet only for colors and the key features. Simplify everything else.
KEY FEATURES (must be clearly visible even when small):
- BALD head with green moss on top, a LONG WHITE BEARD with tiny white flowers
- a dark olive-green HOOD and mantle, a long CREAM TABARD with a gold ♃ symbol down the front
- brown root vines wrapped on his arms, a small copper teakettle on his belt
- a tall gnarled WOODEN STAFF with a glowing BLUE WATER DROP at the top
PALETTE: cream, olive green, bark brown, gold, white, skin, one bright water blue.

GAME STYLE (follow exactly): small retro pixel-art game sprite for a top-down 2D action RPG.
- Proportions: about 3 heads tall. Slightly big head, short body and limbs. Cute but not baby-like.
- Simple face: small dark eyes with one white highlight pixel, a tiny mouth. No detailed anime eyes.
- A THICK dark outline (1 pixel, near-black) around the whole figure and between big shapes.
- FLAT colors: each part one base color plus ONE darker shadow shade (and at most one highlight on hair or metal). No gradients, no soft painting, no texture noise.
- At most 16 colors in total.
- Bold, simple shapes. Only the key features below. No tiny buckles, stitches, patterns or extra accessories.
- Crisp pixels: no blur, no anti-aliasing.
- Solid flat magenta background (#FF00FF). No shadow on the ground, no text, no labels, no grid lines.
- The character must look identical in every frame: same colors, same size, the feet on the same line.

Make ONE image: a single row of 7 equal frames, each 48 pixels wide x 64 pixels tall (drawn at 8x scale, so each frame is 384x512 and the whole image is 2688x512; every big pixel is an 8x8 block). The character fills about 90% of the frame height. Frames:
1. FRONT standing, facing the viewer.
2. SIDE standing, facing right, weapon ready.
3. WALK A, facing right, left leg forward, arms swinging.
4. WALK B, facing right, right leg forward, arms swinging the other way.
5. BACK standing, seen from behind.
6. ATTACK facing right, weapon at full swing or shot.
7. HURT facing right, leaning back, eyes shut.
```

### Prompt B · Animation sheet
```text
CHARACTER: Old Basil, a very old, kind, sleepy priest.
Use the uploaded design sheet only for colors and the key features. Simplify everything else.
KEY FEATURES (must be clearly visible even when small):
- BALD head with green moss on top, a LONG WHITE BEARD with tiny white flowers
- a dark olive-green HOOD and mantle, a long CREAM TABARD with a gold ♃ symbol down the front
- brown root vines wrapped on his arms, a small copper teakettle on his belt
- a tall gnarled WOODEN STAFF with a glowing BLUE WATER DROP at the top
PALETTE: cream, olive green, bark brown, gold, white, skin, one bright water blue.

GAME STYLE (follow exactly): small retro pixel-art game sprite for a top-down 2D action RPG.
- Proportions: about 3 heads tall. Slightly big head, short body and limbs. Cute but not baby-like.
- Simple face: small dark eyes with one white highlight pixel, a tiny mouth. No detailed anime eyes.
- A THICK dark outline (1 pixel, near-black) around the whole figure and between big shapes.
- FLAT colors: each part one base color plus ONE darker shadow shade (and at most one highlight on hair or metal). No gradients, no soft painting, no texture noise.
- At most 16 colors in total.
- Bold, simple shapes. Only the key features below. No tiny buckles, stitches, patterns or extra accessories.
- Crisp pixels: no blur, no anti-aliasing.
- Solid flat magenta background (#FF00FF). No shadow on the ground, no text, no labels, no grid lines.
- The character must look identical in every frame: same colors, same size, the feet on the same line.

Make ONE image: a strict grid of 4 columns x 4 rows. Every cell is 48 pixels wide x 64 pixels tall (drawn at 8x scale, so each cell is 384x512 and the whole image is 1536x2048; every big pixel is an 8x8 block). The character is the same size in every cell, centered, with the feet on the same line.
- Row 1: walking DOWN toward the viewer, 4 frames.
- Row 2: walking RIGHT, side view, 4 frames, arms swinging opposite the legs.
- Row 3: walking UP, back view, 4 frames.
- Row 4: ATTACK facing right, 4 frames: wind-up, swing or shot, follow-through, back to ready.
```

---

## Seth Ward (`seth.png`)

### Prompt A · Pose sheet
```text
CHARACTER: Seth Ward, a tall, serious young warden with a stern face and a scar across his nose.
Use the uploaded design sheet only for colors and the key features. Simplify everything else.
KEY FEATURES (must be clearly visible even when small):
- short dark hair with one grey streak
- BIG SILVER SHOULDER ARMOR on both shoulders
- a long dark charcoal-plum COAT with a high collar and purple lining, brown belt, dark boots
- a tall STAFF topped with a big round CLOCK FACE in a gold ring, a small purple banner under it
PALETTE: dark charcoal plum, silver grey, white, gold, brown, one deep purple accent.

GAME STYLE (follow exactly): small retro pixel-art game sprite for a top-down 2D action RPG.
- Proportions: about 3 heads tall. Slightly big head, short body and limbs. Cute but not baby-like.
- Simple face: small dark eyes with one white highlight pixel, a tiny mouth. No detailed anime eyes.
- A THICK dark outline (1 pixel, near-black) around the whole figure and between big shapes.
- FLAT colors: each part one base color plus ONE darker shadow shade (and at most one highlight on hair or metal). No gradients, no soft painting, no texture noise.
- At most 16 colors in total.
- Bold, simple shapes. Only the key features below. No tiny buckles, stitches, patterns or extra accessories.
- Crisp pixels: no blur, no anti-aliasing.
- Solid flat magenta background (#FF00FF). No shadow on the ground, no text, no labels, no grid lines.
- The character must look identical in every frame: same colors, same size, the feet on the same line.

Make ONE image: a single row of 7 equal frames, each 48 pixels wide x 64 pixels tall (drawn at 8x scale, so each frame is 384x512 and the whole image is 2688x512; every big pixel is an 8x8 block). The character fills about 90% of the frame height. Frames:
1. FRONT standing, facing the viewer.
2. SIDE standing, facing right, weapon ready.
3. WALK A, facing right, left leg forward, arms swinging.
4. WALK B, facing right, right leg forward, arms swinging the other way.
5. BACK standing, seen from behind.
6. ATTACK facing right, weapon at full swing or shot.
7. HURT facing right, leaning back, eyes shut.
```

### Prompt B · Animation sheet
```text
CHARACTER: Seth Ward, a tall, serious young warden with a stern face and a scar across his nose.
Use the uploaded design sheet only for colors and the key features. Simplify everything else.
KEY FEATURES (must be clearly visible even when small):
- short dark hair with one grey streak
- BIG SILVER SHOULDER ARMOR on both shoulders
- a long dark charcoal-plum COAT with a high collar and purple lining, brown belt, dark boots
- a tall STAFF topped with a big round CLOCK FACE in a gold ring, a small purple banner under it
PALETTE: dark charcoal plum, silver grey, white, gold, brown, one deep purple accent.

GAME STYLE (follow exactly): small retro pixel-art game sprite for a top-down 2D action RPG.
- Proportions: about 3 heads tall. Slightly big head, short body and limbs. Cute but not baby-like.
- Simple face: small dark eyes with one white highlight pixel, a tiny mouth. No detailed anime eyes.
- A THICK dark outline (1 pixel, near-black) around the whole figure and between big shapes.
- FLAT colors: each part one base color plus ONE darker shadow shade (and at most one highlight on hair or metal). No gradients, no soft painting, no texture noise.
- At most 16 colors in total.
- Bold, simple shapes. Only the key features below. No tiny buckles, stitches, patterns or extra accessories.
- Crisp pixels: no blur, no anti-aliasing.
- Solid flat magenta background (#FF00FF). No shadow on the ground, no text, no labels, no grid lines.
- The character must look identical in every frame: same colors, same size, the feet on the same line.

Make ONE image: a strict grid of 4 columns x 4 rows. Every cell is 48 pixels wide x 64 pixels tall (drawn at 8x scale, so each cell is 384x512 and the whole image is 1536x2048; every big pixel is an 8x8 block). The character is the same size in every cell, centered, with the feet on the same line.
- Row 1: walking DOWN toward the viewer, 4 frames.
- Row 2: walking RIGHT, side view, 4 frames, arms swinging opposite the legs.
- Row 3: walking UP, back view, 4 frames.
- Row 4: ATTACK facing right, 4 frames: wind-up, swing or shot, follow-through, back to ready.
```

---

## Cain (`cain.png`)

### Prompt A · Pose sheet
```text
CHARACTER: Cain, a tall, calm, polite but cruel man, pale grey skin, red eyes.
Use the uploaded design sheet only for colors and the key features. Simplify everything else.
KEY FEATURES (must be clearly visible even when small):
- dark swept-back wavy hair, small black cracks on his neck
- a long BLACK COAT with GOLD TRIM and dark red lining, gold buttons
- a white shirt with a WHITE CRAVAT, black gloves
- a living GREEN SNAKE used as a whip, held in his front hand
PALETTE: black, gold, dark red, white, pale grey skin, one bright snake green.

GAME STYLE (follow exactly): small retro pixel-art game sprite for a top-down 2D action RPG.
- Proportions: about 3 heads tall. Slightly big head, short body and limbs. Cute but not baby-like.
- Simple face: small dark eyes with one white highlight pixel, a tiny mouth. No detailed anime eyes.
- A THICK dark outline (1 pixel, near-black) around the whole figure and between big shapes.
- FLAT colors: each part one base color plus ONE darker shadow shade (and at most one highlight on hair or metal). No gradients, no soft painting, no texture noise.
- At most 16 colors in total.
- Bold, simple shapes. Only the key features below. No tiny buckles, stitches, patterns or extra accessories.
- Crisp pixels: no blur, no anti-aliasing.
- Solid flat magenta background (#FF00FF). No shadow on the ground, no text, no labels, no grid lines.
- The character must look identical in every frame: same colors, same size, the feet on the same line.

Make ONE image: a single row of 7 equal frames, each 48 pixels wide x 64 pixels tall (drawn at 8x scale, so each frame is 384x512 and the whole image is 2688x512; every big pixel is an 8x8 block). The character fills about 90% of the frame height. Frames:
1. FRONT standing, facing the viewer.
2. SIDE standing, facing right, weapon ready.
3. WALK A, facing right, left leg forward, arms swinging.
4. WALK B, facing right, right leg forward, arms swinging the other way.
5. BACK standing, seen from behind.
6. ATTACK facing right, weapon at full swing or shot.
7. HURT facing right, leaning back, eyes shut.
```

### Prompt B · Animation sheet
```text
CHARACTER: Cain, a tall, calm, polite but cruel man, pale grey skin, red eyes.
Use the uploaded design sheet only for colors and the key features. Simplify everything else.
KEY FEATURES (must be clearly visible even when small):
- dark swept-back wavy hair, small black cracks on his neck
- a long BLACK COAT with GOLD TRIM and dark red lining, gold buttons
- a white shirt with a WHITE CRAVAT, black gloves
- a living GREEN SNAKE used as a whip, held in his front hand
PALETTE: black, gold, dark red, white, pale grey skin, one bright snake green.

GAME STYLE (follow exactly): small retro pixel-art game sprite for a top-down 2D action RPG.
- Proportions: about 3 heads tall. Slightly big head, short body and limbs. Cute but not baby-like.
- Simple face: small dark eyes with one white highlight pixel, a tiny mouth. No detailed anime eyes.
- A THICK dark outline (1 pixel, near-black) around the whole figure and between big shapes.
- FLAT colors: each part one base color plus ONE darker shadow shade (and at most one highlight on hair or metal). No gradients, no soft painting, no texture noise.
- At most 16 colors in total.
- Bold, simple shapes. Only the key features below. No tiny buckles, stitches, patterns or extra accessories.
- Crisp pixels: no blur, no anti-aliasing.
- Solid flat magenta background (#FF00FF). No shadow on the ground, no text, no labels, no grid lines.
- The character must look identical in every frame: same colors, same size, the feet on the same line.

Make ONE image: a strict grid of 4 columns x 4 rows. Every cell is 48 pixels wide x 64 pixels tall (drawn at 8x scale, so each cell is 384x512 and the whole image is 1536x2048; every big pixel is an 8x8 block). The character is the same size in every cell, centered, with the feet on the same line.
- Row 1: walking DOWN toward the viewer, 4 frames.
- Row 2: walking RIGHT, side view, 4 frames, arms swinging opposite the legs.
- Row 3: walking UP, back view, 4 frames.
- Row 4: ATTACK facing right, 4 frames: wind-up, swing or shot, follow-through, back to ready.
```
