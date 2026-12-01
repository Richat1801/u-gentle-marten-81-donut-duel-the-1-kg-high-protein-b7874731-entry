// Donut Duel: The 1 kg High-Protein Recipe — one complete donut recipe for
// 1 kg of high-protein flour. Writes the recipe (1-1000 chars) to
// $MAKEFUN_OUTPUT_DIR/entry.txt (or ./output/entry.txt when run locally).
//
// Baker's math (v2, revised): 1000 g strong flour at ~60% hydration — 250 g
// milk + 200 g eggs (4 large) + 80 g butter; yeast 1.2%, sugar 10%,
// salt 1.6%. Yields ~24 rings of ~65 g dough each. v1 was 1054 chars,
// over the 1000-char gate, so v2 tightens wording without dropping any
// amount, time or temperature.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `1 KG HIGH-PROTEIN DONUTS — makes 24 rings

Dough: 1000 g high-protein flour, 12 g instant yeast, 100 g sugar, 16 g salt, 4 eggs (200 g), 250 g warm milk (35°C), 80 g butter, 2 tsp vanilla.

1. Mix flour, yeast, sugar, salt. Add eggs, milk, vanilla; knead 8 min.
2. Add butter; knead 8-10 min until smooth and stretchy (windowpane).
3. Proof 60-75 min at 24-26°C until doubled.
4. Roll 1.5 cm thick, cut 9 cm rings; proof 30-40 min until puffy.
5. Fry 175-180°C, 60-75 s a side, until deep golden; drain on a rack.

Toppings: (a) Vanilla glaze: 200 g icing sugar + 3 tbsp milk + 1 tsp vanilla, dip warm. (b) Cinnamon sugar: 100 g sugar + 2 tsp cinnamon, toss warm.

Tips: 1) Oil at 175-180°C, thermometer-checked — cooler soaks in grease, hotter burns outside, raw inside. 2) Poke test: a dent springing back slowly is ready; one that collapses is over-proofed. 3) Drain on a rack, never paper — paper traps steam and sogs the donuts; glaze while just warm.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), RECIPE, "utf8");
