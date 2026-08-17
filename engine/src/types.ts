export const SCHEMA_VERSION = 1;

export type ReviewStatus = "unreviewed" | "approved" | "rejected";
export type Scope = "in-scope" | "reviewer-decision";
export type NodeType = "confirm" | "action" | "timer" | "handover" | "end";
export type EventMode = "live" | "training";
export type Command = "done" | "no" | "back" | "repeat" | "stop" | "mark_999";

export type SourceBlock = {
  organisation: string;
  document: string;
  edition: string;
  published: string;
  url: string;
  fetched: string;
};

export type IndexBlock = {
  organisation: string;
  document: string;
  url: string;
  note: string;
};

export type NextEdges = {
  done?: string;
  no?: string;
  timeout?: string;
};

export type StepNode = {
  id: string;
  type: NodeType;
  spoken: string;
  display: string;
  next?: NextEdges;
  timer?: string;
};

export type TimerDef = {
  id: string;
  duration: string;
  on_expiry: string;
};

export type Handover = {
  spoken: string;
  display: string;
  fields: Array<"event_times" | "actions_taken" | "practice_access_notes">;
};

export type Module = {
  id: string;
  title: string;
  scope: Scope;
  index: IndexBlock;
  source: SourceBlock;
  transcribed: { by: string; on: string };
  review: { clinician: string; on: string; status: ReviewStatus };
  triggers: string[];
  confirm: StepNode[];
  steps: StepNode[];
  timers: TimerDef[];
  handover: Handover;
};

export type ContentPack = {
  schemaVersion: number;
  packVersion: string;
  modules: Module[];
};

export type LogEntryType =
  | "started"
  | "node"
  | "command"
  | "timer_started"
  | "timer_expired"
  | "timer_failed"
  | "edge_missing"
  | "repeated"
  | "marked_999"
  | "handover"
  | "ended";

export type LogEntry = {
  at: number;
  type: LogEntryType;
  nodeId?: string;
  command?: Command;
  detail?: string;
};

export type EngineErrorCode =
  | "MISSING_EDGE"
  | "UNKNOWN_NODE"
  | "UNPARSEABLE_DURATION"
  | "UNKNOWN_TIMER"
  | "ENDED";

export type EngineError = {
  code: EngineErrorCode;
  message: string;
};

export type ActiveTimer = {
  timerId: string;
  nodeId: string;
  startedAt: number;
  durationMs: number;
  expiryNodeId: string;
};

export type SessionSnapshot = {
  eventId: string;
  mode: EventMode;
  moduleId: string;
  contentPackVersion: string;
  currentNodeId: string | null;
  phase: "guiding" | "handover" | "ended";
  startedAt: number;
  endedAt: number | null;
  marked999: boolean;
  history: string[];
  activeTimer: ActiveTimer | null;
  error: EngineError | null;
  log: LogEntry[];
};

export type StartRefusalCode =
  | "UNREVIEWED"
  | "TODO_CLINICAL"
  | "REVIEWER_DECISION"
  | "REJECTED"
  | "SCHEMA"
  | "RELEASE_EXCLUDES_UNREVIEWED"
  | "MISSING_GRAPH";

export type StartRefusal = {
  ok: false;
  code: StartRefusalCode;
  message: string;
};

export type StartOk = {
  ok: true;
};

export type Clock = {
  now: () => number;
};
