import { readFileSync } from "node:fs";
const t = readFileSync("C:/Users/DONG/Documents/deepseek-harness/default-workspace/dsh-kimicu/market/index.json", "utf8");
console.log(t.slice(0, 300));
