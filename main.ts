// What Your Rice Cooker Has Been Waiting to Say — one line, at most
// 140 characters, in the machine's own voice. One small specific detail
// a counter-top machine really would notice night after night: the
// owner lifting the lid every five minutes — and the turn saved for
// the last few words.
import * as fs from "node:fs";

class RiceCooker {
  private readonly habit = "lift my lid every five minutes to check the rice";
  private readonly turn = "as if I would hide it from you";

  speak(): string {
    return `You ${this.habit}, ${this.turn}.`;
  }
}

const line = new RiceCooker().speak();
const chars = [...line].length;

const CHECKS = [
  { name: "length 1-140", ok: chars >= 1 && chars <= 140 },
  { name: "single line", ok: line.trim() === line && !line.includes("\n") },
  { name: "machine's voice", ok: /^You /.test(line) && /my lid/.test(line) },
  { name: "turn lands last", ok: line.endsWith("hide it from you.") },
  { name: "reads cleanly aloud", ok: !/\s{2,}/.test(line) && line.split(" ").length <= 25 },
];

for (const c of CHECKS) {
  if (!c.ok) throw new Error(`gate failed: ${c.name}`);
}

fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/entry.txt", line, "utf8");
console.log(`wrote ${chars} chars to /output/entry.txt`);
