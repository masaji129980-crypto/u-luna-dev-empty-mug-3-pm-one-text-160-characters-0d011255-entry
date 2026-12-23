// Empty Mug, 3 PM: One Text, 160 Characters
// Writes one witty text from an empty desk mug begging for a 3 PM
// afternoon refill to /output/entry.txt (or $MAKEFUN_OUTPUT when set,
// for local testing). Node 22, zero dependencies.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const TEXT =
  "3 PM. I'm empty, you're yawning, and the kettle is right there. This isn't a coincidence — it's a cry for help. Refill me, hero.";

const outPath = process.env.MAKEFUN_OUTPUT ?? "/output/entry.txt";

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, TEXT, "utf8");
