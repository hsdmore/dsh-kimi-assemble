import { readFileSync, writeFileSync } from "node:fs";
const p = "C:/Users/DONG/Documents/deepseek-harness/default-workspace/dsh-kimicu/CHANGELOG.md";
let t = readFileSync(p, "utf8");
const entry = `\n## [1.3.2] - 2026-11-13\n\n### Changed\n\n- Merged upstream: bilingual README consolidation, test cleanup for leaked fixture tabs\n`;
// 插到第一个 ## 标题前（保持最新版本在最上方）
const i = t.indexOf("\n## [");
if (i >= 0) t = t.slice(0, i) + entry + t.slice(i);
else t += entry;
writeFileSync(p, t, "utf8");
console.log("done");
