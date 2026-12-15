import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The fridge's 3am text: dry, slightly needy, and the only witness
// to both the 7pm self and the 3am self.
const entryText =
  "7pm you: kale. 3am you: shredded cheese by the handful, standing in my light. I'm the only one who's met both of you.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), entryText, "utf8");
