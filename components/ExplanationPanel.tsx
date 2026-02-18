"use client";

import { motion } from "framer-motion";

export default function ExplanationPanel() {
  return (
    <motion.aside
      className="glass-card p-4 sm:p-5"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.05 }}
      aria-labelledby="explanation-heading"
    >
      <h2 id="explanation-heading" className="text-xl font-bold text-white">
        AI Explanation
      </h2>

      <div className="mt-4 space-y-3 text-sm text-slate-200">
        <p>
          <span className="font-semibold text-white">State Representation:</span>{" "}
          <code className="rounded bg-slate-950/70 px-1.5 py-0.5 text-sky-200">
            (AgentPos, DirtyCount, Grid)
          </code>
        </p>
        <p>
          <span className="font-semibold text-white">Actions Set:</span>{" "}
          <code className="rounded bg-slate-950/70 px-1.5 py-0.5 text-sky-200">
            {`{SUCK, MOVE_UP, MOVE_DOWN, MOVE_LEFT, MOVE_RIGHT}`}
          </code>
        </p>
        <p>
          <span className="font-semibold text-white">Goal:</span> Clean all dirty
          cells using a reflex rule plus deterministic coverage.
        </p>
        <p>
          <span className="font-semibold text-white">
            Environment Classification:
          </span>{" "}
          Fully observable, deterministic, sequential, static, discrete,
          single-agent.
        </p>
      </div>

      <details className="mt-4 rounded-xl border border-white/20 bg-slate-900/45 p-3">
        <summary className="cursor-pointer list-none font-semibold text-white">
          How it works
        </summary>
        <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-slate-200">
          <li>The agent perceives only its current cell each step.</li>
          <li>If that cell is dirty, it immediately applies SUCK.</li>
          <li>
            If clean, it follows a serpentine sweep path to systematically cover
            the grid.
          </li>
          <li>
            Metrics are updated after every action to quantify performance.
          </li>
          <li>The simulation auto-pauses when no dirty cells remain.</li>
        </ul>
      </details>
    </motion.aside>
  );
}
