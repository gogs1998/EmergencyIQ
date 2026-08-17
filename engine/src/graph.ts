import type { Module, StepNode } from "./types";
import { isTodoClinical } from "./todo";

export const HANDOVER_NODE_ID = "__handover";
export const END_NODE_ID = "__end";

export function allNodes(module: Module): StepNode[] {
  return [...module.confirm, ...module.steps];
}

export function nodeMap(module: Module): Map<string, StepNode> {
  const map = new Map<string, StepNode>();
  for (const node of allNodes(module)) {
    map.set(node.id, node);
  }
  map.set(HANDOVER_NODE_ID, {
    id: HANDOVER_NODE_ID,
    type: "handover",
    spoken: module.handover.spoken,
    display: module.handover.display,
  });
  map.set(END_NODE_ID, {
    id: END_NODE_ID,
    type: "end",
    spoken: "",
    display: "",
  });
  return map;
}

export function startNodeId(module: Module): string | null {
  const firstConfirm = module.confirm[0];
  if (firstConfirm) {
    return firstConfirm.id;
  }
  const firstStep = module.steps[0];
  if (firstStep) {
    return firstStep.id;
  }
  return null;
}

export function resolveEdge(raw: string | undefined): string | null {
  if (raw === undefined || raw.trim() === "" || isTodoClinical(raw)) {
    return null;
  }
  return raw;
}
