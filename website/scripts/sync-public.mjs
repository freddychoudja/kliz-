// The brand files, pictures and the guide page live in ../docs so the README
// and the brand guide keep one source. Copy them into public/ before a build.
import { cpSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const docs = join(here, "..", "..", "docs");
const pub = join(here, "..", "public");

mkdirSync(pub, { recursive: true });
for (const name of ["brand", "media", "assets", "guide.html", "styles.css", "app.js"]) {
  cpSync(join(docs, name), join(pub, name), { recursive: true });
}
console.log("public/ synced from docs/");
