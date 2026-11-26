// One Star, Five Stars for the Food — u-po-pu-one-star-five-stars-for-the-food-f9166ee7
// A one-star review of Earth from an alien tourist that still slips in a real
// compliment about the food. Joke template (playbook): rule -> literal
// violation -> flat consequence. Beat 1: trapped in a two-hour queue (alien
// grievance, tentacles). Beat 2: a man yelling at a parking meter (outsider's
// bafflement at human habits). Beat 3 / turn: a street vendor hands over sate
// so good the reviewer has applied for a visa and a second stomach — the
// compliment lands as a concrete action, never as an explanation.
// Node 22, stdlib only, no network; writes /output/entry.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const line =
  "One star: Earth trapped my tentacles in a two-hour queue behind a man yelling at a parking meter, then a street vendor handed me sate so good I have applied for a visa and a second stomach.";

const MAX_CHARS = 200;
const MIN_CHARS = 1;

const points = [...line].length;
if (points < MIN_CHARS || points > MAX_CHARS || line.trim().length === 0) {
  throw new Error(`entry must be ${MIN_CHARS}-${MAX_CHARS} code points, got ${points}`);
}
// One sentence: exactly one period, at the very end.
const periods = (line.match(/\./g) ?? []).length;
if (periods !== 1 || !line.endsWith(".")) {
  throw new Error(`entry must be exactly one sentence, got ${periods} period(s)`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");

const back = readFileSync("/output/entry.txt", "utf8");
if (back !== line) {
  throw new Error("read-back mismatch: /output/entry.txt differs from the line");
}
