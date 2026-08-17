import type {
  ActiveTimer,
  Clock,
  Command,
  ContentPack,
  EngineError,
  EventMode,
  LogEntry,
  Module,
  SessionSnapshot,
  StartOk,
  StartRefusal,
  StepNode,
} from "./types";
import { parseIsoDurationMs } from "./duration";
import { gateModuleStart } from "./gate";
import {
  END_NODE_ID,
  HANDOVER_NODE_ID,
  nodeMap,
  resolveEdge,
  startNodeId,
} from "./graph";

export type StartEventInput = {
  pack: ContentPack;
  module: Module;
  mode: EventMode;
  releaseBuild: boolean;
  clock?: Clock;
  eventId?: string;
};

export type StartEventResult =
  | (StartOk & { session: EventSession })
  | StartRefusal;

export class EventSession {
  readonly eventId: string;
  readonly mode: EventMode;
  readonly module: Module;
  readonly contentPackVersion: string;
  readonly startedAt: number;

  private readonly clock: Clock;
  private readonly nodes: Map<string, StepNode>;
  private currentId: string | null;
  private phase: SessionSnapshot["phase"] = "guiding";
  private endedAt: number | null = null;
  private marked999 = false;
  private history: string[] = [];
  private activeTimer: ActiveTimer | null = null;
  private error: EngineError | null = null;
  private readonly entries: LogEntry[] = [];

  constructor(input: {
    eventId: string;
    pack: ContentPack;
    module: Module;
    mode: EventMode;
    clock: Clock;
    startId: string;
  }) {
    this.eventId = input.eventId;
    this.mode = input.mode;
    this.module = input.module;
    this.contentPackVersion = input.pack.packVersion;
    this.clock = input.clock;
    this.nodes = nodeMap(input.module);
    this.startedAt = this.clock.now();
    this.currentId = input.startId;
    this.history = [input.startId];
    this.log("started", { nodeId: input.startId });
    this.log("node", { nodeId: input.startId });
    this.armTimerIfNeeded();
  }

  snapshot(): SessionSnapshot {
    return {
      eventId: this.eventId,
      mode: this.mode,
      moduleId: this.module.id,
      contentPackVersion: this.contentPackVersion,
      currentNodeId: this.currentId,
      phase: this.phase,
      startedAt: this.startedAt,
      endedAt: this.endedAt,
      marked999: this.marked999,
      history: [...this.history],
      activeTimer: this.activeTimer ? { ...this.activeTimer } : null,
      error: this.error,
      log: [...this.entries],
    };
  }

  currentNode(): StepNode | null {
    if (!this.currentId) {
      return null;
    }
    return this.nodes.get(this.currentId) ?? null;
  }

  displayText(): string {
    const node = this.currentNode();
    if (!node) {
      return "";
    }
    if (this.mode === "training" && node.display) {
      return `TRAINING. ${node.display}`;
    }
    return node.display;
  }

  spokenText(): string {
    const node = this.currentNode();
    if (!node) {
      return "";
    }
    if (this.mode === "training" && node.spoken) {
      return `Training. ${node.spoken}`;
    }
    return node.spoken;
  }

  dispatch(command: Command): SessionSnapshot {
    if (this.phase === "ended") {
      this.error = { code: "ENDED", message: "Event has ended." };
      return this.snapshot();
    }

    this.error = null;
    this.log("command", { command, nodeId: this.currentId ?? undefined });

    if (command === "mark_999") {
      this.marked999 = true;
      this.log("marked_999", { nodeId: this.currentId ?? undefined });
      return this.snapshot();
    }

    if (command === "repeat") {
      this.log("repeated", { nodeId: this.currentId ?? undefined });
      return this.snapshot();
    }

    if (command === "stop") {
      this.goToHandover();
      return this.snapshot();
    }

    if (command === "back") {
      this.goBack();
      return this.snapshot();
    }

    if (this.phase === "handover") {
      if (command === "done") {
        this.endEvent();
      }
      return this.snapshot();
    }

    const node = this.currentNode();
    if (!node) {
      this.error = { code: "UNKNOWN_NODE", message: "No current node." };
      return this.snapshot();
    }

    const edgeKey = command === "no" ? "no" : "done";
    const target = resolveEdge(node.next?.[edgeKey]);
    if (!target) {
      this.failEdge(edgeKey, node.id);
      return this.snapshot();
    }
    this.enter(target);
    return this.snapshot();
  }

  tick(): SessionSnapshot {
    if (this.phase !== "guiding" || !this.activeTimer) {
      return this.snapshot();
    }
    const now = this.clock.now();
    if (now < this.activeTimer.startedAt + this.activeTimer.durationMs) {
      return this.snapshot();
    }
    const expiry = this.activeTimer.expiryNodeId;
    this.log("timer_expired", {
      nodeId: this.activeTimer.nodeId,
      detail: this.activeTimer.timerId,
    });
    this.activeTimer = null;
    this.enter(expiry);
    return this.snapshot();
  }

  private goBack(): void {
    if (this.history.length < 2) {
      return;
    }
    this.history.pop();
    const previous = this.history[this.history.length - 1];
    if (!previous) {
      return;
    }
    this.currentId = previous;
    this.phase = previous === HANDOVER_NODE_ID ? "handover" : "guiding";
    this.activeTimer = null;
    this.log("node", { nodeId: previous, detail: "back" });
    this.armTimerIfNeeded();
  }

  private goToHandover(): void {
    this.enter(HANDOVER_NODE_ID);
  }

  private enter(id: string): void {
    if (id === END_NODE_ID) {
      this.endEvent();
      return;
    }
    if (id === HANDOVER_NODE_ID) {
      this.currentId = HANDOVER_NODE_ID;
      this.phase = "handover";
      this.activeTimer = null;
      this.history.push(HANDOVER_NODE_ID);
      this.log("handover", { nodeId: HANDOVER_NODE_ID });
      this.log("node", { nodeId: HANDOVER_NODE_ID });
      return;
    }
    if (!this.nodes.has(id)) {
      this.error = {
        code: "UNKNOWN_NODE",
        message: `No node '${id}' in this module.`,
      };
      return;
    }
    const node = this.nodes.get(id);
    if (node?.type === "end") {
      this.endEvent();
      return;
    }
    if (node?.type === "handover") {
      this.currentId = id;
      this.phase = "handover";
      this.activeTimer = null;
      this.history.push(id);
      this.log("handover", { nodeId: id });
      this.log("node", { nodeId: id });
      return;
    }
    this.currentId = id;
    this.phase = "guiding";
    this.history.push(id);
    this.log("node", { nodeId: id });
    this.armTimerIfNeeded();
  }

  private armTimerIfNeeded(): void {
    this.activeTimer = null;
    const node = this.currentNode();
    if (!node || node.type !== "timer") {
      return;
    }
    const timerId = node.timer;
    if (!timerId) {
      this.error = {
        code: "UNKNOWN_TIMER",
        message: "Timer node has no timer id.",
      };
      this.log("timer_failed", { nodeId: node.id, detail: "missing timer id" });
      return;
    }
    const def = this.module.timers.find((item) => item.id === timerId);
    if (!def) {
      this.error = {
        code: "UNKNOWN_TIMER",
        message: `Unknown timer '${timerId}'.`,
      };
      this.log("timer_failed", { nodeId: node.id, detail: timerId });
      return;
    }
    const durationMs = parseIsoDurationMs(def.duration);
    const expiry = resolveEdge(def.on_expiry) ?? resolveEdge(node.next?.timeout);
    if (durationMs === null) {
      this.error = {
        code: "UNPARSEABLE_DURATION",
        message: "Timer duration is missing or not an ISO-8601 duration.",
      };
      this.log("timer_failed", { nodeId: node.id, detail: def.duration });
      return;
    }
    if (!expiry) {
      this.failEdge("timeout", node.id);
      return;
    }
    this.activeTimer = {
      timerId: def.id,
      nodeId: node.id,
      startedAt: this.clock.now(),
      durationMs,
      expiryNodeId: expiry,
    };
    this.log("timer_started", { nodeId: node.id, detail: def.id });
  }

  private failEdge(edge: string, nodeId: string): void {
    this.error = {
      code: "MISSING_EDGE",
      message: `No '${edge}' edge from '${nodeId}'. Engine will not invent a next step.`,
    };
    this.log("edge_missing", { nodeId, detail: edge });
  }

  private endEvent(): void {
    this.phase = "ended";
    this.endedAt = this.clock.now();
    this.currentId = END_NODE_ID;
    this.activeTimer = null;
    this.log("ended", { nodeId: END_NODE_ID });
  }

  private log(
    type: LogEntry["type"],
    extra: { nodeId?: string; command?: Command; detail?: string },
  ): void {
    this.entries.push({
      at: this.clock.now(),
      type,
      ...extra,
    });
  }
}

function newEventId(): string {
  const cryptoObj = globalThis.crypto;
  if (cryptoObj && typeof cryptoObj.randomUUID === "function") {
    return cryptoObj.randomUUID();
  }
  return `evt_${Date.now().toString(36)}_${Math.random().toString(16).slice(2)}`;
}

export function startEvent(input: StartEventInput): StartEventResult {
  const gated = gateModuleStart(input.module, {
    mode: input.mode,
    releaseBuild: input.releaseBuild,
  });
  if (!gated.ok) {
    return gated;
  }
  const startId = startNodeId(input.module);
  if (!startId) {
    return {
      ok: false,
      code: "MISSING_GRAPH",
      message: "Module has no confirm or step nodes.",
    };
  }
  const clock = input.clock ?? { now: () => Date.now() };
  const session = new EventSession({
    eventId: input.eventId ?? newEventId(),
    pack: input.pack,
    module: input.module,
    mode: input.mode,
    clock,
    startId,
  });
  return { ok: true, session };
}
