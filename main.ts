import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const recipe = [
  "RENDANG DAGING PADANG (serves 4)",
  "Dark, dry and glossy: beef slow-braised for hours until coconut milk reduces to a spiced, caramelised, deep-mahogany coating clinging to every fibre — spoon-tender yet holding its cube, rich with toasted coconut, slow chilli warmth, lemongrass and kaffir-lime perfume; serve over steaming jasmine rice with sambal hijau, crisp cucumber and kerupuk to cut the richness.",
  "Ingredients: 600g beef chuck in 4cm cubes; 800ml thick coconut milk; 2 tbsp oil; paste of 8 shallots, 5 garlic cloves, 60g red chillies, 30g ginger, 30g galangal, 15g turmeric; 2 bruised lemongrass stalks, 4 kaffir lime leaves, 1 turmeric leaf, 1 cinnamon stick, 3 cloves, 1 tsp salt, 1 tsp palm sugar.",
  "1. Blend the paste smooth. Fry in oil over medium heat 6-8 minutes until brick-red and oil beads at the edges.",
  "2. Add coconut milk, aromatics, salt and sugar; boil, stirring, 5 minutes.",
  "3. Add beef; simmer gently, uncovered, 2.5-3 hours. Stir every 15 minutes, then constantly for the last 30 as it thickens and darkens.",
  "4. Done when almost dry, deep mahogany and glistening, the beef yielding to a spoon yet holding its cube. Rest 15 minutes; serve with hot rice.",
].join("\n");

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), recipe + "\n", "utf8");
console.log(recipe);
