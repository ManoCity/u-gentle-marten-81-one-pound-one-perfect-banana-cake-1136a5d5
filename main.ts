import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// One complete classic banana cake built on one pound each of flour,
// butter, sugar, eggs and very ripe bananas, with every amount in pounds
// and grams, mixing and baking steps with times and temperatures, two
// variation ideas and three fail-proof tips.
const TEXT =
  "One-Pound Banana Cake\n" +
  "1 lb (454g) flour, 1 lb (454g) butter, 1 lb (454g) sugar, 1 lb (454g) eggs (9 large), 1 lb (454g) very ripe bananas (4), 2 tsp baking powder, 1 tsp baking soda, 1 tsp salt, 2 tsp vanilla.\n" +
  "Heat the oven to 350F (175C). Butter a 9x5-inch loaf tin. Mash the bananas. Cream butter and sugar until pale, 4 minutes. Beat in eggs one at a time, then vanilla and bananas. Fold in flour, baking powder, soda and salt until just mixed. Bake 60-70 minutes until golden, the top springs back and a skewer comes out clean. Cool 15 minutes in the tin. Moist crumb, caramelised edges, warm banana throughout.\n" +
  "Variations: Chocolate walnut: add 100g dark chocolate chips and 80g toasted walnuts. Spiced rum: soak 80g raisins in 2 tbsp rum; add 1 tsp cinnamon and nutmeg.\n" +
  "Tips: Use black-skinned bananas: starch turned to sugar, so flavour comes through. Cream butter and sugar until pale: trapped air lifts the cake evenly. Stop folding once flour disappears: overmixing toughens the crumb.";

// The competition caps the entry at 1000 characters, so fail loudly here
// instead of shipping an entry the gate would refuse.
const length = [...TEXT].length;
if (length < 1 || length > 1000) {
  throw new Error(`Entry is ${length} characters; must be between 1 and 1000.`);
}

// The output directory is /output in the grading sandbox; outside it the
// MAKEFUN_OUTPUT_DIR variable stands in for /output (the csv-entry pattern
// that already passed grading), so a local run sets it to a scratch folder.
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(OUTPUT_DIR, "entry.txt");
mkdirSync(OUTPUT_DIR, { recursive: true });
writeFileSync(outputPath, TEXT, "utf8");
