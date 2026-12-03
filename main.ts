// Entrypoint contract: write the finished recipe text to entry.txt
// inside MAKEFUN_OUTPUT_DIR (default /output). No other output.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = `Midnight Brown-Butter Honey Toast

Take one thick slice of sourdough. Melt 1 tablespoon salted butter in a small pan over medium heat for 2 minutes, swirling, until it smells nutty and turns golden brown. Brush it over the bread, then toast the slice in the pan for 2 minutes a side until crisp and amber at the edges. Drizzle 1 tablespoon honey over the hot toast so it melts into the crumb, dust with 1/4 teaspoon cinnamon, and finish with a pinch of flaky sea salt. The salt makes the honey taste like caramel. Eat it standing up, over the sink, at midnight.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe, "utf8");
