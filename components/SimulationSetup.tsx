"use client";

import { motion } from "framer-motion";

interface SimulationSetupProps {
  appTitle: string;
  userName: string;
  gridSize: number;
  speed: number;
  dirtDensity: number;
  onGridSizeChange: (value: number) => void;
  onSpeedChange: (value: number) => void;
  onDirtDensityChange: (value: number) => void;
  onBack: () => void;
  onLaunch: () => void;
}

const GRID_SIZE_OPTIONS = [2, 3, 4, 5];

export default function SimulationSetup({
  appTitle,
  userName,
  gridSize,
  speed,
  dirtDensity,
  onGridSizeChange,
  onSpeedChange,
  onDirtDensityChange,
  onBack,
  onLaunch,
}: SimulationSetupProps) {
  return (
    <main className="min-h-screen overflow-x-hidden px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-5xl flex-col gap-6">
        <motion.header
          className="glass-card p-6 sm:p-8"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <p className="text-xs uppercase tracking-[0.24em] text-sky-200">
            Settings
          </p>
          <h1 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
            {appTitle}
          </h1>
          <p className="mt-2 text-sm text-slate-200 sm:text-base">
            {userName}, configure your settings before launching the workspace.
          </p>
        </motion.header>

        <motion.section
          className="glass-card p-5 sm:p-6"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <h2 className="text-xl font-bold text-white">Environment Setup</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            <label className="block text-sm text-slate-100" htmlFor="setup-grid-size">
              <span className="mb-1 block font-semibold">Grid Size</span>
              <select
                id="setup-grid-size"
                className="w-full rounded-lg border border-white/25 bg-slate-900/70 px-3 py-2 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
                value={gridSize}
                onChange={(event) => onGridSizeChange(Number(event.target.value))}
              >
                {GRID_SIZE_OPTIONS.map((size) => (
                  <option key={size} value={size}>
                    {size} x {size}
                  </option>
                ))}
              </select>
            </label>

            <label className="block text-sm text-slate-100" htmlFor="setup-speed">
              <span className="mb-1 block font-semibold">
                Speed: {speed.toFixed(2)}x
              </span>
              <input
                id="setup-speed"
                type="range"
                min={0.25}
                max={2}
                step={0.25}
                value={speed}
                onChange={(event) => onSpeedChange(Number(event.target.value))}
                className="w-full accent-sky-400"
                aria-label="Simulation speed"
              />
            </label>

            <label
              className="block text-sm text-slate-100"
              htmlFor="setup-dirt-density"
            >
              <span className="mb-1 block font-semibold">
                Dirt Density: {Math.round(dirtDensity)}%
              </span>
              <input
                id="setup-dirt-density"
                type="range"
                min={0}
                max={100}
                step={1}
                value={dirtDensity}
                onChange={(event) =>
                  onDirtDensityChange(Number(event.target.value))
                }
                className="w-full accent-orange-400"
                aria-label="Random dirt density percentage"
              />
            </label>
          </div>
        </motion.section>

        <motion.section
          className="glass-card p-5 sm:p-6"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: 0.08 }}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-slate-200">
              After launch, the workspace page stays clean without settings.
            </p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                className="secondary-btn"
                onClick={onBack}
                aria-label="Back to landing page"
              >
                Back
              </button>
              <button
                type="button"
                className="primary-btn"
                onClick={onLaunch}
                aria-label="Launch agent workspace"
              >
                Launch Workspace
              </button>
            </div>
          </div>
        </motion.section>
      </div>
    </main>
  );
}
