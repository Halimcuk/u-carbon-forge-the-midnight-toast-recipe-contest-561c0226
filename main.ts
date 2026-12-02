// The Midnight Toast Recipe Contest — entry program.
// Writes one short toast recipe (a single constant) to entry.txt
// in the output directory. Deterministic: no network, no randomness,
// no wall-clock decisions. Node built-ins only (fs, path).
import { existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The recipe: one slice of sourdough, four pantry ingredients
// (crunchy peanut butter, honey, salted butter, chilli flakes),
// ready in under five minutes with no special equipment.
// The twist is the chilli flakes: a little heat against sweet honey.
const RECIPE = `Midnight Fire Honey Toast

Toast one thick slice of sourdough until golden and crisp at the edges. While it is still hot, spread on 1 tablespoon of crunchy peanut butter so it melts into the crumb. Drizzle 1 teaspoon of honey over the top, then dot with a small knob of salted butter. Finish with a pinch of chilli flakes. The heat blooms against the sweet honey and salty peanut butter, and the first bite crackles, creamy and sticky and warm, with a slow tingle that makes midnight taste like a secret worth keeping.`;

// Output directory: MAKEFUN_OUTPUT_DIR when set, else "output"
// at the root of the filesystem (the grader mounts /output there).
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

// Never delete the output directory itself (it may be a mount point):
// create it if missing, then remove its contents one entry at a time.
if (!existsSync(outputDir)) {
  mkdirSync(outputDir, { recursive: true });
}
for (const name of readdirSync(outputDir)) {
  rmSync(join(outputDir, name), { recursive: true, force: true });
}

const outFile = join(outputDir, "entry.txt");
writeFileSync(outFile, RECIPE, "utf8");
console.log(`entry.txt: ${RECIPE.length} characters`);
