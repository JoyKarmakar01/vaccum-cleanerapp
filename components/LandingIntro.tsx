"use client";

import { motion } from "framer-motion";

interface LandingIntroProps {
  userName: string;
  appTitle: string;
  onUserNameChange: (value: string) => void;
  onAppTitleChange: (value: string) => void;
  onStart: () => void;
}

export default function LandingIntro({
  userName,
  appTitle,
  onUserNameChange,
  onAppTitleChange,
  onStart,
}: LandingIntroProps) {
  return (
    <main className="min-h-screen px-4 py-8 sm:px-6 lg:px-8">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-6">
        <motion.header
          className="glass-card p-6 sm:p-8"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <p className="text-xs uppercase tracking-[0.24em] text-sky-200">
            Welcome
          </p>
          <h1 className="mt-2 text-3xl font-bold text-white sm:text-4xl">
            Vacuum Cleaner Problem Presentation App
          </h1>
          <p className="mt-3 max-w-3xl text-sm text-slate-200 sm:text-base">
            Rule-based AI agent demo for class presentation. Start with your
            name, set the app title, and launch the simulation.
          </p>
        </motion.header>

        <section className="grid gap-6 lg:grid-cols-[1.1fr_0.9fr]">
          <motion.article
            className="glass-card p-5 sm:p-6"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.05 }}
          >
            <h2 className="text-2xl font-bold text-white">How To Use</h2>
            <ul className="mt-4 list-disc space-y-2 pl-5 text-sm text-slate-200 sm:text-base">
              <li>Use Set Start to pick the initial agent position.</li>
              <li>Click cells to toggle dirty or clean state before running.</li>
              <li>Use Step for single action or Run for automatic actions.</li>
              <li>Use Random Dirt to generate dirt with default density.</li>
              <li>Monitor metrics and action log for performance analysis.</li>
            </ul>

            <h3 className="mt-6 text-xl font-bold text-white">Setup Notes</h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-slate-200 sm:text-base">
              <li>Frontend-only app, no backend required.</li>
              <li>Works on mobile and desktop.</li>
              <li>Your name and app title are saved locally in this browser.</li>
            </ul>
          </motion.article>

          <motion.aside
            className="glass-card p-5 sm:p-6"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, delay: 0.1 }}
          >
            <h2 className="text-2xl font-bold text-white">Quick Start</h2>

            <div className="mt-4 space-y-4">
              <label className="block text-sm text-slate-100" htmlFor="user-name-input">
                <span className="mb-1 block font-semibold">Your Name</span>
                <input
                  id="user-name-input"
                  type="text"
                  value={userName}
                  onChange={(event) => onUserNameChange(event.target.value)}
                  placeholder="e.g. Karim"
                  className="w-full rounded-lg border border-white/25 bg-slate-900/70 px-3 py-2 text-slate-100 placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
                />
              </label>

              <label className="block text-sm text-slate-100" htmlFor="app-title-input">
                <span className="mb-1 block font-semibold">App Title</span>
                <input
                  id="app-title-input"
                  type="text"
                  value={appTitle}
                  onChange={(event) => onAppTitleChange(event.target.value)}
                  placeholder="My AI Demo"
                  className="w-full rounded-lg border border-white/25 bg-slate-900/70 px-3 py-2 text-slate-100 placeholder:text-slate-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-300"
                />
              </label>

              <button
                type="button"
                onClick={onStart}
                className="primary-btn w-full"
                aria-label="Start simulation workspace"
              >
                Continue to Settings
              </button>
            </div>
          </motion.aside>
        </section>
      </div>
    </main>
  );
}
