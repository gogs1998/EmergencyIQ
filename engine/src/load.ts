import { parse as parseYaml } from "yaml";
import type { ContentPack, Module } from "./types";
import { SCHEMA_VERSION } from "./types";

const REQUIRED_MODULE_KEYS = [
  "id",
  "title",
  "scope",
  "index",
  "source",
  "transcribed",
  "review",
  "triggers",
  "confirm",
  "steps",
  "timers",
  "handover",
] as const;

export function parseModule(raw: unknown, from: string): Module {
  if (!raw || typeof raw !== "object") {
    throw new Error(`${from}: module is not an object`);
  }
  const rec = raw as Record<string, unknown>;
  for (const key of REQUIRED_MODULE_KEYS) {
    if (!(key in rec)) {
      throw new Error(`${from}: missing ${key}`);
    }
  }
  return rec as unknown as Module;
}

export function loadModuleYaml(text: string, from: string): Module {
  return parseModule(parseYaml(text), from);
}

export function loadPackFromObject(raw: unknown): ContentPack {
  if (!raw || typeof raw !== "object") {
    throw new Error("pack is not an object");
  }
  const rec = raw as Record<string, unknown>;
  if (!Array.isArray(rec.modules)) {
    throw new Error("pack.modules is not an array");
  }
  return {
    schemaVersion:
      typeof rec.schemaVersion === "number" ? rec.schemaVersion : SCHEMA_VERSION,
    packVersion: typeof rec.packVersion === "string" ? rec.packVersion : "0.0.0",
    modules: rec.modules.map((mod, i) => parseModule(mod, `pack.modules[${i}]`)),
  };
}

export function findModule(pack: ContentPack, id: string): Module | undefined {
  return pack.modules.find((mod) => mod.id === id);
}
