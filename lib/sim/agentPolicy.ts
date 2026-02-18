import type {
  AgentAction,
  PolicyDecision,
  Position,
  SimulationState,
} from "@/lib/sim/types";
import { findPathIndex, isSamePosition, serpentinePath } from "@/lib/sim/utils";

function getMoveToward(
  current: Position,
  target: Position,
): { action: AgentAction; position: Position } | null {
  if (current.r < target.r) {
    return {
      action: "MOVE_DOWN",
      position: { r: current.r + 1, c: current.c },
    };
  }

  if (current.r > target.r) {
    return {
      action: "MOVE_UP",
      position: { r: current.r - 1, c: current.c },
    };
  }

  if (current.c < target.c) {
    return {
      action: "MOVE_RIGHT",
      position: { r: current.r, c: current.c + 1 },
    };
  }

  if (current.c > target.c) {
    return {
      action: "MOVE_LEFT",
      position: { r: current.r, c: current.c - 1 },
    };
  }

  return null;
}

export function computeSweepIndex(position: Position, gridSize: number): number {
  const path = serpentinePath(gridSize);
  const index = findPathIndex(path, position);
  return index === -1 ? 0 : index;
}

export function computeNextTarget(
  position: Position,
  gridSize: number,
): Position | null {
  const path = serpentinePath(gridSize);
  if (path.length <= 1) {
    return null;
  }

  const currentIndex = computeSweepIndex(position, gridSize);
  const nextIndex = (currentIndex + 1) % path.length;
  return path[nextIndex];
}

export function decideNextAction(state: SimulationState): PolicyDecision | null {
  const currentCellDirty = state.grid[state.agent.r]?.[state.agent.c] ?? false;

  if (currentCellDirty) {
    return {
      action: "SUCK",
      nextPosition: state.agent,
      nextSweepIndex: state.sweepIndex,
      target: state.target,
    };
  }

  const path = serpentinePath(state.gridSize);
  if (path.length === 0) {
    return null;
  }

  const currentPathIndex = findPathIndex(path, state.agent);
  const resolvedCurrentIndex =
    currentPathIndex === -1 ? state.sweepIndex : currentPathIndex;

  let nextIndex = (resolvedCurrentIndex + 1) % path.length;
  let target = path[nextIndex];

  if (path.length > 1 && isSamePosition(target, state.agent)) {
    nextIndex = (nextIndex + 1) % path.length;
    target = path[nextIndex];
  }

  const move = getMoveToward(state.agent, target);
  if (!move) {
    return null;
  }

  const reachedTarget = isSamePosition(move.position, target);
  return {
    action: move.action,
    nextPosition: move.position,
    nextSweepIndex: reachedTarget ? nextIndex : resolvedCurrentIndex,
    target,
  };
}
