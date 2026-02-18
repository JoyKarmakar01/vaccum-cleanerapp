"use client";

import { motion } from "framer-motion";

export interface ControlsProps {
  running: boolean;
  dirtyCount: number;
  setStartMode: boolean;
  onToggleRun: () => void;
  onStep: () => void;
  onReset: () => void;
  onToggleSetStart: () => void;
}

export default function Controls({
  running,
  dirtyCount,
  setStartMode,
  onToggleRun,
  onStep,
  onReset,
  onToggleSetStart,
}: ControlsProps) {
  return (
    <motion.section
      className="glass-card p-4 sm:p-5"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.1 }}
      aria-labelledby="controls-heading"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h2 id="controls-heading" className="text-xl font-bold text-white">
          Agent Controls
        </h2>
        <p className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs text-slate-200">
          Minimal Workspace
        </p>
      </div>
      <p className="mt-3 text-xs text-slate-300">
        Settings are pre-configured from the setup page.
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        <motion.button
          type="button"
          whileTap={{ scale: 0.98 }}
          onClick={onToggleRun}
          className="primary-btn"
          aria-label={running ? "Pause simulation" : "Run simulation"}
          disabled={!running && dirtyCount === 0}
        >
          {running ? "Pause" : "Run"}
        </motion.button>
        <motion.button
          type="button"
          whileTap={{ scale: 0.98 }}
          onClick={onStep}
          className="secondary-btn"
          aria-label="Run one simulation step"
          disabled={running || dirtyCount === 0}
        >
          Step
        </motion.button>
        <motion.button
          type="button"
          whileTap={{ scale: 0.98 }}
          onClick={onReset}
          className="secondary-btn"
          aria-label="Reset simulation"
        >
          Reset
        </motion.button>
        <motion.button
          type="button"
          whileTap={{ scale: 0.98 }}
          onClick={onToggleSetStart}
          className={setStartMode ? "primary-btn" : "secondary-btn"}
          aria-label="Enable mode to set agent start position"
          disabled={running}
        >
          Set Start
        </motion.button>
      </div>
    </motion.section>
  );
}
