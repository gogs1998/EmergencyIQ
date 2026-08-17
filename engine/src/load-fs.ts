import { readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import type { ContentPack } from "./types";
import { SCHEMA_VERSION } from "./types";
import { loadModuleYaml } from "./load";

export function loadPackFromDirectory(
  dir: string,
  packVersion = "0.0.0-dev",
): ContentPack {
  const files = readdirSync(dir)
    .filter((name) => name.endsWith(".yaml") || name.endsWith(".yml"))
    .sort();
  const modules = files.map((name) => {
    const path = join(dir, name);
    return loadModuleYaml(readFileSync(path, "utf8"), path);
  });
  return {
    schemaVersion: SCHEMA_VERSION,
    packVersion,
    modules,
  };
}
