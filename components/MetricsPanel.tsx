"use client";

import { motion } from "framer-motion";
import type { Position } from "@/lib/sim/types";

interface MetricsPanelProps {
  stepCount: number;
  moveCount: number;
  suckCount: number;
  cellsCleaned: number;
  efficiency: number;
  dirtyCount: number;
  agent: Position;
  compactState: string;
}

function MetricTile({
  label,
  value,
}: Readonly<{ label: string; value: string | number }>) {
  return (
    <div className="metric-tile">
      <p className="text-xs uppercase tracking-wide text-slate-300">{label}</p>
      <p className="mt-1 text-lg font-semibold text-white">{value}</p>
    </div>
  );
}

export default function MetricsPanel({
  stepCount,
  moveCount,
  suckCount,
  cellsCleaned,
  efficiency,
  dirtyCount,
  agent,
  compactState,
}: MetricsPanelProps) {
  return (
    <motion.section
      className="glass-card p-4 sm:p-5"
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      aria-labelledby="metrics-heading"
    >
      <h2 id="metrics-heading" className="text-xl font-bold text-white">
        Metrics
      </h2>

      <div className="mt-4 grid grid-cols-2 gap-2">
        <MetricTile label="Steps" value={stepCount} />
        <MetricTile label="Moves" value={moveCount} />
        <MetricTile label="Sucks" value={suckCount} />
        <MetricTile label="Cells Cleaned" value={cellsCleaned} />
        <MetricTile
          label="Efficiency"
          value={`${(efficiency * 100).toFixed(1)}%`}
        />
        <MetricTile label="Dirty Cells" value={dirtyCount} />
      </div>

      <div className="mt-4 space-y-2 text-sm text-slate-200">
        <p>
          <span className="font-semibold text-white">Current State Tuple:</span>{" "}
          {`((${agent.r},${agent.c}), ${dirtyCount})`}
        </p>
        <div>
          <p className="font-semibold text-white">Compact Grid State:</p>
          <code className="mt-1 block break-all rounded-lg bg-slate-950/70 px-3 py-2 text-xs text-sky-200">
            {compactState}
          </code>
        </div>
      </div>
    </motion.section>
  );
}
