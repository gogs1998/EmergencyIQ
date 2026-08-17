import { mkdirSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { parse as parseYaml } from "yaml";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const modulesDir = join(root, "content/modules");
const outDir = join(root, "app/assets");
const files = readdirSync(modulesDir)
  .filter((name) => name.endsWith(".yaml"))
  .sort();

const pack = {
  schemaVersion: 1,
  packVersion: "0.0.0-dev",
  modules: files.map((name) =>
    parseYaml(readFileSync(join(modulesDir, name), "utf8")),
  ),
};

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "pack.json"), `${JSON.stringify(pack, null, 2)}\n`);
console.log(`Wrote ${pack.modules.length} modules to app/assets/pack.json`);
