export type Grid = boolean[][];

export interface Position {
  r: number;
  c: number;
}

export type AgentAction =
  | "SUCK"
  | "MOVE_UP"
  | "MOVE_DOWN"
  | "MOVE_LEFT"
  | "MOVE_RIGHT";

export interface ActionLogEntry {
  step: number;
  action: AgentAction;
  timestamp: string;
}

export interface PolicyDecision {
  action: AgentAction;
  nextPosition: Position;
  nextSweepIndex: number;
  target: Position | null;
}

export interface SimulationState {
  gridSize: number;
  grid: Grid;
  baseGrid: Grid;
  agent: Position;
  baseAgent: Position;
  sweepIndex: number;
  running: boolean;
  speed: number;
  stepCount: number;
  moveCount: number;
  suckCount: number;
  cellsCleaned: number;
  logs: ActionLogEntry[];
  target: Position | null;
}
