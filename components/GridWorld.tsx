"use client";

import { motion } from "framer-motion";
import type { Position } from "@/lib/sim/types";
import { isSamePosition } from "@/lib/sim/utils";

interface GridWorldProps {
  grid: boolean[][];
  agent: Position;
  target: Position | null;
  setStartMode: boolean;
  disabled?: boolean;
  onCellInteract: (position: Position) => void;
}

export default function GridWorld({
  grid,
  agent,
  target,
  setStartMode,
  disabled = false,
  onCellInteract,
}: GridWorldProps) {
  return (
    <motion.section
      className="glass-card p-4 sm:p-5"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      aria-labelledby="grid-world-heading"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 id="grid-world-heading" className="text-xl font-bold text-white">
          Environment Grid
        </h2>
        <p className="rounded-full border border-white/25 bg-white/10 px-3 py-1 text-xs font-medium text-slate-200">
          {setStartMode ? "Set Start mode: click a cell" : "Click a cell to toggle dirt"}
        </p>
      </div>

      <div
        role="grid"
        aria-label="Vacuum cleaner environment grid"
        className="mx-auto grid w-full max-w-[680px] gap-2"
        style={{ gridTemplateColumns: `repeat(${grid.length}, minmax(0, 1fr))` }}
      >
        {grid.map((row, r) =>
          row.map((isDirty, c) => {
            const position = { r, c };
            const isAgent = isSamePosition(agent, position);
            const isTarget = target ? isSamePosition(target, position) : false;
            const cellLabel = `Row ${r + 1}, Column ${c + 1}, ${
              isDirty ? "Dirty" : "Clean"
            }${isAgent ? ", Agent here" : ""}`;

            return (
              <motion.button
                key={`${r}-${c}`}
                type="button"
                aria-label={cellLabel}
                aria-pressed={isDirty}
                disabled={disabled}
                whileHover={disabled ? undefined : { scale: 1.02 }}
                whileTap={disabled ? undefined : { scale: 0.98 }}
                onClick={() => onCellInteract(position)}
                className={[
                  "relative aspect-square overflow-hidden rounded-xl border transition",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300",
                  isDirty
                    ? "border-orange-300/70 bg-orange-500/45"
                    : "border-white/20 bg-slate-900/55",
                  setStartMode ? "cursor-crosshair" : "cursor-pointer",
                  disabled ? "opacity-80" : "",
                ].join(" ")}
              >
                {isTarget && !isAgent ? (
                  <motion.div
                    aria-hidden
                    className="pointer-events-none absolute inset-1 rounded-lg border border-dashed border-sky-300/80"
                    initial={{ opacity: 0.3 }}
                    animate={{ opacity: [0.35, 0.95, 0.35] }}
                    transition={{ duration: 1.4, repeat: Infinity }}
                  />
                ) : null}

                {isDirty ? (
                  <div
                    aria-hidden
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <svg
                      viewBox="0 0 24 24"
                      className="h-6 w-6 text-orange-100"
                      fill="currentColor"
                    >
                      <circle cx="8" cy="11" r="3" />
                      <circle cx="14" cy="14" r="4" />
                      <circle cx="16.5" cy="8" r="2.5" />
                    </svg>
                  </div>
                ) : null}

                {isAgent ? (
                  <motion.div
                    layoutId="vacuum-agent-marker"
                    className="absolute inset-2 flex items-center justify-center rounded-full border border-sky-200/80 bg-sky-400/30 shadow-glow"
                    transition={{
                      type: "spring",
                      stiffness: 350,
                      damping: 30,
                    }}
                  >
                    <span
                      className="rounded-full bg-sky-950/70 px-2 py-1 text-xs font-bold text-sky-100"
                      aria-hidden
                    >
                      AI
                    </span>
                  </motion.div>
                ) : null}
              </motion.button>
            );
          }),
        )}
      </div>
    </motion.section>
  );
}
