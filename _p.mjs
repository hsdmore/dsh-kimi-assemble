import { readFileSync } from "node:fs";
const t = readFileSync("C:/Users/DONG/Documents/deepseek-harness/default-workspace/dsh-kimicu/package.json", "utf8");
const i = t.indexOf("<<<<<<<");
console.log(t.slice(Math.max(0, i - 100), i + 400));
