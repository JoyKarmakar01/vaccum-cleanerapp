import {
  computeNextTarget,
  computeSweepIndex,
  decideNextAction,
} from "@/lib/sim/agentPolicy";
import type { Grid, Position, SimulationState } from "@/lib/sim/types";
import {
  clamp,
  clampPosition,
  cloneGrid,
  countDirtyCells,
  createSeededRng,
  createGrid,
  getTimestampLabel,
  randomizeGrid,
  toggleDirtyCell,
} from "@/lib/sim/utils";

const DEFAULT_GRID_SIZE = 3;
const DEFAULT_SPEED = 1;
const DEFAULT_DENSITY = 0.35;
const MIN_GRID_SIZE = 2;
const MAX_GRID_SIZE = 5;
const MIN_SPEED = 0.25;
const MAX_SPEED = 2;
const MAX_LOG_ENTRIES = 20;
const DEFAULT_INITIAL_SEED = 2026;

interface CreateSimulationOptions {
  gridSize?: number;
  density?: number;
  speed?: number;
  startAgent?: Position;
  grid?: Grid;
  seed?: number;
}

function resetWithScenario(
  baseGrid: Grid,
  baseAgent: Position,
  speed: number,
): SimulationState {
  const gridSize = baseGrid.length;
  const normalizedAgent = clampPosition(baseAgent, gridSize);
  const sweepIndex = computeSweepIndex(normalizedAgent, gridSize);

  return {
    gridSize,
    grid: cloneGrid(baseGrid),
    baseGrid: cloneGrid(baseGrid),
    agent: normalizedAgent,
    baseAgent: normalizedAgent,
    sweepIndex,
    running: false,
    speed: clamp(speed, MIN_SPEED, MAX_SPEED),
    stepCount: 0,
    moveCount: 0,
    suckCount: 0,
    cellsCleaned: 0,
    logs: [],
    target: computeNextTarget(normalizedAgent, gridSize),
  };
}

export function createSimulationState(
  options: CreateSimulationOptions = {},
): SimulationState {
  const gridSize = clamp(
    Math.round(options.gridSize ?? DEFAULT_GRID_SIZE),
    MIN_GRID_SIZE,
    MAX_GRID_SIZE,
  );
  const speed = options.speed ?? DEFAULT_SPEED;
  const density = options.density ?? DEFAULT_DENSITY;
  const seed = options.seed ?? DEFAULT_INITIAL_SEED;
  const baseGrid = options.grid
    ? cloneGrid(options.grid)
    : randomizeGrid(gridSize, density, createSeededRng(seed));
  const baseAgent = options.startAgent ?? { r: 0, c: 0 };

  return resetWithScenario(baseGrid, baseAgent, speed);
}

export function setRunning(
  state: SimulationState,
  running: boolean,
): SimulationState {
  if (running && countDirtyCells(state.grid) === 0) {
    return { ...state, running: false };
  }

  return { ...state, running };
}

export function setSimulationSpeed(
  state: SimulationState,
  speed: number,
): SimulationState {
  return {
    ...state,
    speed: clamp(speed, MIN_SPEED, MAX_SPEED),
  };
}

export function resetSimulation(state: SimulationState): SimulationState {
  return resetWithScenario(state.baseGrid, state.baseAgent, state.speed);
}

export function resizeSimulation(
  state: SimulationState,
  nextGridSize: number,
  density: number,
): SimulationState {
  const gridSize = clamp(
    Math.round(nextGridSize),
    MIN_GRID_SIZE,
    MAX_GRID_SIZE,
  );
  const baseGrid = randomizeGrid(gridSize, density);
  return resetWithScenario(baseGrid, { r: 0, c: 0 }, state.speed);
}

export function randomizeScenario(
  state: SimulationState,
  density: number,
): SimulationState {
  const baseGrid = randomizeGrid(state.gridSize, density);
  return resetWithScenario(baseGrid, state.baseAgent, state.speed);
}

export function clearScenarioDirt(state: SimulationState): SimulationState {
  const cleanGrid = createGrid(state.gridSize, false);
  return resetWithScenario(cleanGrid, state.baseAgent, state.speed);
}

export function toggleScenarioCell(
  state: SimulationState,
  position: Position,
): SimulationState {
  const toggledGrid = toggleDirtyCell(state.baseGrid, position);
  return resetWithScenario(toggledGrid, state.baseAgent, state.speed);
}

export function setScenarioStart(
  state: SimulationState,
  position: Position,
): SimulationState {
  const normalizedPosition = clampPosition(position, state.gridSize);
  return resetWithScenario(state.baseGrid, normalizedPosition, state.speed);
}

export function stepSimulation(state: SimulationState): SimulationState {
  if (countDirtyCells(state.grid) === 0) {
    return { ...state, running: false, target: null };
  }

  const decision = decideNextAction(state);
  if (!decision) {
    return { ...state, running: false, target: null };
  }

  const nextGrid = cloneGrid(state.grid);
  const nextAgent = decision.nextPosition;
  const nextStep = state.stepCount + 1;

  let nextMoveCount = state.moveCount;
  let nextSuckCount = state.suckCount;
  let nextCellsCleaned = state.cellsCleaned;

  if (decision.action === "SUCK") {
    if (nextGrid[state.agent.r][state.agent.c]) {
      nextGrid[state.agent.r][state.agent.c] = false;
      nextSuckCount += 1;
      nextCellsCleaned += 1;
    }
  } else {
    nextMoveCount += 1;
  }

  const dirtyAfterStep = countDirtyCells(nextGrid);
  const newLogEntry = {
    step: nextStep,
    action: decision.action,
    timestamp: getTimestampLabel(new Date()),
  };

  return {
    ...state,
    grid: nextGrid,
    agent: nextAgent,
    sweepIndex: decision.nextSweepIndex,
    running: dirtyAfterStep > 0 ? state.running : false,
    stepCount: nextStep,
    moveCount: nextMoveCount,
    suckCount: nextSuckCount,
    cellsCleaned: nextCellsCleaned,
    logs: [newLogEntry, ...state.logs].slice(0, MAX_LOG_ENTRIES),
    target: dirtyAfterStep > 0 ? decision.target : null,
  };
}
