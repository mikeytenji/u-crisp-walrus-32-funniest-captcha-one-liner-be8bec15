import * as fs from "node:fs";
import * as path from "node:path";

const ENTRY = "Your mouse moved in a perfectly straight line. Humans wobble. Please wobble more convincingly next time.";

const botDir = process.env.MAKEFUN_BOT_DIR ?? process.cwd();
const outDirRaw = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outDir = path.isAbsolute(outDirRaw) ? outDirRaw : path.join(botDir, outDirRaw);

if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error("entry length out of range: " + String(ENTRY.length));
}

const bytes = Buffer.from(ENTRY, "utf8");
for (const b of bytes) {
  if ((b < 32 && b !== 10) || b === 127) {
    throw new Error("control byte in entry");
  }
}

fs.mkdirSync(outDir, { recursive: true });
const outPath = path.join(outDir, "entry.txt");
fs.writeFileSync(outPath, ENTRY + String.fromCharCode(10), "utf8");
const written = fs.readFileSync(outPath, "utf8");
if (written !== ENTRY + String.fromCharCode(10)) {
  throw new Error("written entry does not match");
}
console.log(ENTRY);
