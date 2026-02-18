import type { Grid, Position } from "@/lib/sim/types";

export const clamp = (value: number, min: number, max: number): number =>
  Math.min(max, Math.max(min, value));

export function createGrid(size: number, dirty = false): Grid {
  return Array.from({ length: size }, () =>
    Array.from({ length: size }, () => dirty),
  );
}

export function cloneGrid(grid: Grid): Grid {
  return grid.map((row) => [...row]);
}

export function countDirtyCells(grid: Grid): number {
  return grid.reduce(
    (total, row) =>
      total + row.reduce((rowTotal, cell) => rowTotal + (cell ? 1 : 0), 0),
    0,
  );
}

export function randomizeGrid(
  size: number,
  density: number,
  rng: () => number = Math.random,
): Grid {
  const normalizedDensity = clamp(density, 0, 1);

  return Array.from({ length: size }, () =>
    Array.from({ length: size }, () => rng() < normalizedDensity),
  );
}

export function createSeededRng(seed: number): () => number {
  let state = seed >>> 0;

  return () => {
    state += 0x6d2b79f5;
    let t = state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function isSamePosition(a: Position, b: Position): boolean {
  return a.r === b.r && a.c === b.c;
}

export function clampPosition(position: Position, size: number): Position {
  return {
    r: clamp(position.r, 0, size - 1),
    c: clamp(position.c, 0, size - 1),
  };
}

export function toggleDirtyCell(grid: Grid, position: Position): Grid {
  if (
    position.r < 0 ||
    position.r >= grid.length ||
    position.c < 0 ||
    position.c >= grid.length
  ) {
    return cloneGrid(grid);
  }

  const nextGrid = cloneGrid(grid);
  nextGrid[position.r][position.c] = !nextGrid[position.r][position.c];
  return nextGrid;
}

export function gridToCompactString(grid: Grid): string {
  return grid
    .map((row) => row.map((isDirty) => (isDirty ? "1" : "0")).join(""))
    .join("/");
}

export function serpentinePath(size: number): Position[] {
  const path: Position[] = [];

  for (let r = 0; r < size; r += 1) {
    if (r % 2 === 0) {
      for (let c = 0; c < size; c += 1) {
        path.push({ r, c });
      }
      continue;
    }

    for (let c = size - 1; c >= 0; c -= 1) {
      path.push({ r, c });
    }
  }

  return path;
}

export function findPathIndex(path: Position[], position: Position): number {
  return path.findIndex((point) => isSamePosition(point, position));
}

export function getTimestampLabel(date: Date): string {
  return date.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
}
