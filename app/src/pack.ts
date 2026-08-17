import { loadPackFromObject, type ContentPack } from "@emergencyiq/engine";
import raw from "../assets/pack.json";

export const RELEASE_BUILD = false;

export const pack: ContentPack = loadPackFromObject(raw);

export function inScopeModules() {
  return pack.modules.filter((mod) => mod.scope === "in-scope");
}
