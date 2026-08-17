import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { gateModuleStart, isReleaseReady } from "../src/gate";
import { loadPackFromDirectory } from "../src/load-fs";
import { hasTodoClinical } from "../src/todo";

const repoRoot = join(dirname(fileURLToPath(import.meta.url)), "../..");
const modulesDir = join(repoRoot, "content/modules");

describe("shipped content pack", () => {
  const pack = loadPackFromDirectory(modulesDir, "0.0.0-dev");

  it("parses every module stub", () => {
    expect(pack.modules.length).toBeGreaterThan(0);
    const ids = pack.modules.map((mod) => mod.id);
    expect(ids).toContain("anaphylaxis");
    expect(ids).toContain("cardiac-adult-bls");
    expect(ids).toContain("aspiration");
    expect(ids).toContain("local-anaesthetic-toxicity");
  });

  it("keeps every shipped module unreviewed and not release-ready", () => {
    for (const mod of pack.modules) {
      expect(mod.review.status).toBe("unreviewed");
      expect(hasTodoClinical(mod)).toBe(true);
      expect(isReleaseReady(mod)).toBe(false);
      expect(
        gateModuleStart(mod, { mode: "live", releaseBuild: false }).ok,
      ).toBe(false);
    }
  });

  it("marks local anaesthetic toxicity as a reviewer decision", () => {
    const mod = pack.modules.find((item) => item.id === "local-anaesthetic-toxicity");
    expect(mod?.scope).toBe("reviewer-decision");
  });

  it("allows training on stubs only in non-release builds", () => {
    const anaphylaxis = pack.modules.find((item) => item.id === "anaphylaxis");
    expect(anaphylaxis).toBeTruthy();
    if (!anaphylaxis) {
      return;
    }
    expect(
      gateModuleStart(anaphylaxis, { mode: "training", releaseBuild: false }).ok,
    ).toBe(true);
    expect(
      gateModuleStart(anaphylaxis, { mode: "training", releaseBuild: true }).ok,
    ).toBe(false);
  });
});
