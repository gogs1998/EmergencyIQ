import { SCHEMA_VERSION, type Module, type StartOk, type StartRefusal } from "./types";
import { collectTodoClinical } from "./todo";
import { startNodeId } from "./graph";

export type GateOptions = {
  mode: "live" | "training" | "reference";
  releaseBuild: boolean;
  engineSchemaVersion?: number;
};

export function gateModuleStart(
  module: Module,
  options: GateOptions,
): StartOk | StartRefusal {
  const engineSchema = options.engineSchemaVersion ?? SCHEMA_VERSION;
  if (engineSchema < SCHEMA_VERSION) {
    return {
      ok: false,
      code: "SCHEMA",
      message: "Content schema is newer than this engine.",
    };
  }

  if (!startNodeId(module)) {
    return {
      ok: false,
      code: "MISSING_GRAPH",
      message: "Module has no confirm or step nodes.",
    };
  }

  if (module.review.status === "rejected") {
    return {
      ok: false,
      code: "REJECTED",
      message: "This module was rejected in review.",
    };
  }

  if (module.scope === "reviewer-decision" && options.mode === "live") {
    return {
      ok: false,
      code: "REVIEWER_DECISION",
      message: "This module is not in scope until a clinical reviewer decides.",
    };
  }

  const todos = collectTodoClinical(module);
  const unreviewed = module.review.status !== "approved";

  if (options.releaseBuild && (unreviewed || todos.length > 0)) {
    return {
      ok: false,
      code: "RELEASE_EXCLUDES_UNREVIEWED",
      message: "Release builds exclude unreviewed or incomplete modules.",
    };
  }

  if (options.mode === "live") {
    if (unreviewed) {
      return {
        ok: false,
        code: "UNREVIEWED",
        message: "Live emergency will not start: content is unreviewed.",
      };
    }
    if (todos.length > 0) {
      return {
        ok: false,
        code: "TODO_CLINICAL",
        message: "Live emergency will not start: clinical fields are still TODO(clinical).",
      };
    }
  }

  return { ok: true };
}

export function isReleaseReady(module: Module): boolean {
  return (
    module.review.status === "approved" &&
    module.scope === "in-scope" &&
    collectTodoClinical(module).length === 0
  );
}
