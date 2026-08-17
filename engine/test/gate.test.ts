import { describe, expect, it } from "vitest";
import { gateModuleStart } from "../src/gate";
import { startEvent } from "../src/session";
import {
  linearFixture,
  packOf,
  reviewerDecisionFixture,
  unreviewedFixture,
} from "./fixtures";

describe("live start gate", () => {
  it("refuses unreviewed modules in live mode", () => {
    const result = gateModuleStart(unreviewedFixture, {
      mode: "live",
      releaseBuild: false,
    });
    expect(result).toEqual({
      ok: false,
      code: "UNREVIEWED",
      message: "Live emergency will not start: content is unreviewed.",
    });
    const started = startEvent({
      pack: packOf(unreviewedFixture),
      module: unreviewedFixture,
      mode: "live",
      releaseBuild: false,
    });
    expect(started.ok).toBe(false);
  });

  it("allows unreviewed modules in training when not a release build", () => {
    const result = gateModuleStart(unreviewedFixture, {
      mode: "training",
      releaseBuild: false,
    });
    expect(result.ok).toBe(true);
  });

  it("excludes unreviewed modules from release builds in every mode", () => {
    expect(
      gateModuleStart(unreviewedFixture, { mode: "training", releaseBuild: true }).code,
    ).toBe("RELEASE_EXCLUDES_UNREVIEWED");
    expect(
      gateModuleStart(unreviewedFixture, { mode: "reference", releaseBuild: true }).code,
    ).toBe("RELEASE_EXCLUDES_UNREVIEWED");
  });

  it("refuses reviewer-decision modules in live mode even if approved", () => {
    const result = gateModuleStart(reviewerDecisionFixture, {
      mode: "live",
      releaseBuild: false,
    });
    expect(result.code).toBe("REVIEWER_DECISION");
  });

  it("allows an approved fixture in live mode", () => {
    expect(
      gateModuleStart(linearFixture, { mode: "live", releaseBuild: false }).ok,
    ).toBe(true);
  });
});
