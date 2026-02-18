"use client";

import { motion } from "framer-motion";
import type { ActionLogEntry } from "@/lib/sim/types";

interface ActionLogProps {
  logs: ActionLogEntry[];
}

export default function ActionLog({ logs }: ActionLogProps) {
  return (
    <motion.section
      className="glass-card p-4 sm:p-5"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.12 }}
      aria-labelledby="action-log-heading"
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 id="action-log-heading" className="text-xl font-bold text-white">
          Action Log
        </h2>
        <p className="text-xs text-slate-300">Last 20 actions</p>
      </div>

      <div className="max-h-64 overflow-y-auto rounded-xl border border-white/15 bg-slate-950/55 p-2">
        {logs.length === 0 ? (
          <p className="p-3 text-sm text-slate-300">
            No actions yet. Press Step or Run to start.
          </p>
        ) : (
          <ol className="space-y-2">
            {logs.map((entry) => (
              <li
                key={`${entry.step}-${entry.timestamp}-${entry.action}`}
                className="rounded-lg border border-white/10 bg-white/5 px-3 py-2"
              >
                <p className="text-sm font-semibold text-sky-200">
                  Step {entry.step}: {entry.action}
                </p>
                <p className="text-xs text-slate-300">{entry.timestamp}</p>
              </li>
            ))}
          </ol>
        )}
      </div>
    </motion.section>
  );
}
