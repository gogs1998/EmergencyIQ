import { describe, expect, it } from "vitest";
import { parseIsoDurationMs } from "../src/duration";

describe("parseIsoDurationMs", () => {
  it("parses hour minute second forms", () => {
    expect(parseIsoDurationMs("PT2S")).toBe(2000);
    expect(parseIsoDurationMs("PT1M")).toBe(60_000);
    expect(parseIsoDurationMs("PT1H")).toBe(3_600_000);
    expect(parseIsoDurationMs("P1DT2S")).toBe(86_402_000);
  });

  it("fails closed on clinical placeholders and junk", () => {
    expect(parseIsoDurationMs("TODO(clinical)")).toBeNull();
    expect(parseIsoDurationMs("")).toBeNull();
    expect(parseIsoDurationMs("2")).toBeNull();
    expect(parseIsoDurationMs("2 minutes")).toBeNull();
    expect(parseIsoDurationMs("PT0S")).toBeNull();
  });
});
