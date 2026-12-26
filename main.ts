// Debra has a backup clipboard.
// Sixteen candidates were written and compared this round.
// Concrete scene, unexpected turn at the end.
// Edit alpha this session: hook kept, wording tightened.
import { mkdirSync, writeFileSync } from "node:fs";
const line =
  "Meet Debra: she has a clipboard, a backup clipboard, and strong opinions about your route.";
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", { mode: 0o644 });
// Edit beta this session: final entry locked under the cap.
