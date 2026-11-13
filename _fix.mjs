import { readFileSync, writeFileSync } from "node:fs";
const p = "C:/Users/DONG/Documents/deepseek-harness/default-workspace/dsh-kimicu/market/index.json";
const j = JSON.parse(readFileSync(p, "utf8"));
j.version = "1.3.2";
writeFileSync(p, JSON.stringify(j, null, 2) + "\n", "utf8");
console.log("market/index.json 版本已更新");
