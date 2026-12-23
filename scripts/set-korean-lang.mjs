// The root layout renders <html lang="en"> for every page. After the static export,
// mark the Korean pages (out/ko) as Korean.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const files = readdirSync("out/ko", { recursive: true }).filter((file) => file.endsWith(".html"));

if (files.length === 0) {
  throw new Error("No Korean pages found in out/ko.");
}

for (const file of files) {
  const path = join("out/ko", file);
  const html = readFileSync(path, "utf8");
  if (!html.includes('<html lang="en"')) {
    throw new Error(`Expected <html lang="en"> in ${path}.`);
  }
  writeFileSync(path, html.replace('<html lang="en"', '<html lang="ko"'));
}

console.log(`Set lang="ko" on ${files.length} pages.`);
