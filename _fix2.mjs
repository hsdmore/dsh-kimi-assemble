import { readFileSync, writeFileSync } from "node:fs";
const p = "C:/Users/DONG/Documents/deepseek-harness/default-workspace/dsh-kimicu/market/index.json";
let t = readFileSync(p, "utf8");
t = t.replaceAll('"version": "1.3.1"', '"version": "1.3.2"');
writeFileSync(p, t, "utf8");
console.log("done");
