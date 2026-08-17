import { readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { parse as parseYaml } from "yaml";

const TODO = "TODO(clinical)";

function hasTodo(value) {
  if (typeof value === "string") {
    return value.trim() === TODO;
  }
  if (Array.isArray(value)) {
    return value.some(hasTodo);
  }
  if (value && typeof value === "object") {
    return Object.values(value).some(hasTodo);
  }
  return false;
}

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), "../..");
const dir = join(repoRoot, "content/modules");
const files = readdirSync(dir).filter((name) => name.endsWith(".yaml"));
const blocked = [];

for (const name of files) {
  const mod = parseYaml(readFileSync(join(dir, name), "utf8"));
  const ready =
    mod.review?.status === "approved" &&
    mod.scope === "in-scope" &&
    !hasTodo(mod);
  if (!ready) {
    blocked.push(`${mod.id} (${mod.review?.status ?? "unknown"})`);
  }
}

if (blocked.length > 0) {
  console.error(
    `Release gate failed: ${blocked.length} module(s) are unreviewed or still TODO(clinical):`,
  );
  for (const line of blocked) {
    console.error(`- ${line}`);
  }
  process.exit(1);
}

console.log(`Release gate passed: ${files.length} module(s) approved.`);
