import type { Module } from "../src/types";

const emptySource = {
  organisation: "TEST FIXTURE",
  document: "Not clinical guidance",
  edition: "fixture",
  published: "2026-08-17",
  url: "",
  fetched: "2026-08-17",
};

const emptyIndex = {
  organisation: "TEST FIXTURE",
  document: "Not an SDCEP page",
  url: "",
  note: "Non-clinical engine fixture. Do not treat as guidance.",
};

function base(partial: Partial<Module> & Pick<Module, "id" | "title" | "steps">): Module {
  return {
    scope: "in-scope",
    index: emptyIndex,
    source: emptySource,
    transcribed: { by: "fixture", on: "2026-08-17" },
    review: { clinician: "fixture", on: "2026-08-17", status: "approved" },
    triggers: ["fixture"],
    confirm: [],
    timers: [],
    handover: {
      spoken: "FIXTURE handover",
      display: "FIXTURE handover",
      fields: ["event_times", "actions_taken", "practice_access_notes"],
    },
    ...partial,
  };
}

export const linearFixture: Module = base({
  id: "fixture-linear",
  title: "Fixture linear",
  steps: [
    {
      id: "a",
      type: "action",
      spoken: "FIXTURE A",
      display: "FIXTURE A",
      next: { done: "b" },
    },
    {
      id: "b",
      type: "action",
      spoken: "FIXTURE B",
      display: "FIXTURE B",
      next: { done: "__handover" },
    },
  ],
});

export const branchFixture: Module = base({
  id: "fixture-branch",
  title: "Fixture branch",
  confirm: [
    {
      id: "ask",
      type: "confirm",
      spoken: "FIXTURE ask",
      display: "FIXTURE ask",
      next: { done: "yes-path", no: "no-path" },
    },
  ],
  steps: [
    {
      id: "yes-path",
      type: "action",
      spoken: "FIXTURE yes",
      display: "FIXTURE yes",
      next: { done: "__handover" },
    },
    {
      id: "no-path",
      type: "action",
      spoken: "FIXTURE no",
      display: "FIXTURE no",
      next: { done: "__handover" },
    },
  ],
});

export const timerFixture: Module = base({
  id: "fixture-timer",
  title: "Fixture timer",
  timers: [{ id: "wait", duration: "PT2S", on_expiry: "after" }],
  steps: [
    {
      id: "wait-node",
      type: "timer",
      spoken: "FIXTURE waiting",
      display: "FIXTURE waiting",
      timer: "wait",
      next: { timeout: "after" },
    },
    {
      id: "after",
      type: "action",
      spoken: "FIXTURE after timer",
      display: "FIXTURE after timer",
      next: { done: "__handover" },
    },
  ],
});

export const todoTimerFixture: Module = base({
  id: "fixture-todo-timer",
  title: "Fixture TODO timer",
  review: { clinician: "fixture", on: "2026-08-17", status: "approved" },
  timers: [{ id: "wait", duration: "TODO(clinical)", on_expiry: "after" }],
  steps: [
    {
      id: "wait-node",
      type: "timer",
      spoken: "FIXTURE waiting",
      display: "FIXTURE waiting",
      timer: "wait",
    },
    {
      id: "after",
      type: "action",
      spoken: "FIXTURE after",
      display: "FIXTURE after",
      next: { done: "__handover" },
    },
  ],
});

export const unreviewedFixture: Module = base({
  id: "fixture-unreviewed",
  title: "Fixture unreviewed",
  review: {
    clinician: "TODO(clinical)",
    on: "TODO(clinical)",
    status: "unreviewed",
  },
  triggers: ["TODO(clinical)"],
  steps: [
    {
      id: "start",
      type: "action",
      spoken: "TODO(clinical)",
      display: "TODO(clinical)",
      next: { done: "TODO(clinical)" },
    },
  ],
});

export const reviewerDecisionFixture: Module = base({
  id: "fixture-reviewer-decision",
  title: "Fixture reviewer decision",
  scope: "reviewer-decision",
  steps: [
    {
      id: "start",
      type: "action",
      spoken: "FIXTURE",
      display: "FIXTURE",
      next: { done: "__handover" },
    },
  ],
});

export function packOf(...modules: Module[]) {
  return {
    schemaVersion: 1,
    packVersion: "fixture-1",
    modules,
  };
}
