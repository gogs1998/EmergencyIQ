import { describe, expect, it } from "vitest";
import { startEvent } from "../src/session";
import {
  branchFixture,
  linearFixture,
  packOf,
  timerFixture,
  todoTimerFixture,
} from "./fixtures";

function clock(start = 1_000_000) {
  let now = start;
  return {
    now: () => now,
    advance: (ms: number) => {
      now += ms;
    },
  };
}

describe("linear graph", () => {
  it("walks done edges and does not rewrite history on back", () => {
    const time = clock();
    const started = startEvent({
      pack: packOf(linearFixture),
      module: linearFixture,
      mode: "training",
      releaseBuild: false,
      clock: time,
      eventId: "e1",
    });
    expect(started.ok).toBe(true);
    if (!started.ok) {
      return;
    }
    const session = started.session;
    expect(session.currentNode()?.id).toBe("a");
    session.dispatch("done");
    expect(session.currentNode()?.id).toBe("b");
    session.dispatch("back");
    expect(session.currentNode()?.id).toBe("a");
    expect(session.snapshot().log.filter((e) => e.type === "node").map((e) => e.nodeId)).toEqual([
      "a",
      "b",
      "a",
    ]);
    session.dispatch("done");
    session.dispatch("done");
    session.dispatch("stop");
    expect(session.snapshot().phase).toBe("handover");
    session.dispatch("done");
    expect(session.snapshot().phase).toBe("ended");
  });

  it("prefixes training display and spoken text", () => {
    const started = startEvent({
      pack: packOf(linearFixture),
      module: linearFixture,
      mode: "training",
      releaseBuild: false,
      eventId: "e2",
    });
    expect(started.ok).toBe(true);
    if (!started.ok) {
      return;
    }
    expect(started.session.displayText()).toBe("TRAINING. FIXTURE A");
    expect(started.session.spokenText()).toBe("Training. FIXTURE A");
  });

  it("repeat and mark_999 do not change the node", () => {
    const started = startEvent({
      pack: packOf(linearFixture),
      module: linearFixture,
      mode: "training",
      releaseBuild: false,
      eventId: "e3",
    });
    expect(started.ok).toBe(true);
    if (!started.ok) {
      return;
    }
    started.session.dispatch("repeat");
    started.session.dispatch("mark_999");
    const snap = started.session.snapshot();
    expect(snap.currentNodeId).toBe("a");
    expect(snap.marked999).toBe(true);
    expect(snap.log.some((e) => e.type === "repeated")).toBe(true);
    expect(snap.log.some((e) => e.type === "marked_999")).toBe(true);
  });
});

describe("branching", () => {
  it("follows done and no from a confirm node", () => {
    const started = startEvent({
      pack: packOf(branchFixture),
      module: branchFixture,
      mode: "live",
      releaseBuild: false,
      eventId: "e4",
    });
    expect(started.ok).toBe(true);
    if (!started.ok) {
      return;
    }
    expect(started.session.currentNode()?.id).toBe("ask");
    started.session.dispatch("no");
    expect(started.session.currentNode()?.id).toBe("no-path");
  });
});

describe("timers", () => {
  it("does not expire early and advances only after the content duration", () => {
    const time = clock();
    const started = startEvent({
      pack: packOf(timerFixture),
      module: timerFixture,
      mode: "training",
      releaseBuild: false,
      clock: time,
      eventId: "e5",
    });
    expect(started.ok).toBe(true);
    if (!started.ok) {
      return;
    }
    expect(started.session.currentNode()?.id).toBe("wait-node");
    expect(started.session.snapshot().activeTimer?.durationMs).toBe(2000);
    time.advance(1999);
    started.session.tick();
    expect(started.session.currentNode()?.id).toBe("wait-node");
    time.advance(1);
    started.session.tick();
    expect(started.session.currentNode()?.id).toBe("after");
  });

  it("fails closed when duration is TODO(clinical)", () => {
    const started = startEvent({
      pack: packOf(todoTimerFixture),
      module: todoTimerFixture,
      mode: "training",
      releaseBuild: false,
      eventId: "e6",
    });
    expect(started.ok).toBe(true);
    if (!started.ok) {
      return;
    }
    expect(started.session.snapshot().error?.code).toBe("UNPARSEABLE_DURATION");
    started.session.tick();
    expect(started.session.currentNode()?.id).toBe("wait-node");
  });
});

describe("missing edges", () => {
  it("does not invent a next step", () => {
    const started = startEvent({
      pack: packOf(linearFixture),
      module: linearFixture,
      mode: "training",
      releaseBuild: false,
      eventId: "e7",
    });
    expect(started.ok).toBe(true);
    if (!started.ok) {
      return;
    }
    started.session.dispatch("no");
    const snap = started.session.snapshot();
    expect(snap.currentNodeId).toBe("a");
    expect(snap.error?.code).toBe("MISSING_EDGE");
  });
});
