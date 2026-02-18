"use client";

import { motion } from "framer-motion";
import { useEffect, useMemo, useState } from "react";
import ActionLog from "@/components/ActionLog";
import Controls from "@/components/Controls";
import ExplanationPanel from "@/components/ExplanationPanel";
import GridWorld from "@/components/GridWorld";
import LandingIntro from "@/components/LandingIntro";
import MetricsPanel from "@/components/MetricsPanel";
import SimulationSetup from "@/components/SimulationSetup";
import type { Position } from "@/lib/sim/types";
import {
  createSimulationState,
  resetSimulation,
  resizeSimulation,
  setRunning,
  setScenarioStart,
  setSimulationSpeed,
  stepSimulation,
  toggleScenarioCell,
} from "@/lib/sim/simEngine";
import { countDirtyCells, gridToCompactString } from "@/lib/sim/utils";

const DEFAULT_GRID_SIZE = 3;
const DEFAULT_DENSITY = 35;
const DEFAULT_SPEED = 1;
const DEFAULT_APP_TITLE = "Vacuum Cleaner Problem";
const DEFAULT_USER_NAME = "Guest Learner";
type ViewStage = "landing" | "setup" | "workspace";
const STORAGE_KEYS = {
  userName: "vacuum-demo-user-name",
  appTitle: "vacuum-demo-app-title",
} as const;

export default function HomePage() {
  const [isReady, setIsReady] = useState<boolean>(false);
  const [viewStage, setViewStage] = useState<ViewStage>("landing");
  const [userName, setUserName] = useState<string>("");
  const [appTitle, setAppTitle] = useState<string>(DEFAULT_APP_TITLE);
  const [setupGridSize, setSetupGridSize] = useState<number>(DEFAULT_GRID_SIZE);
  const [setupSpeed, setSetupSpeed] = useState<number>(DEFAULT_SPEED);
  const [setupDirtDensity, setSetupDirtDensity] =
    useState<number>(DEFAULT_DENSITY);
  const [setStartMode, setSetStartMode] = useState<boolean>(false);
  const [simState, setSimState] = useState(() =>
    createSimulationState({
      gridSize: DEFAULT_GRID_SIZE,
      density: DEFAULT_DENSITY / 100,
      speed: DEFAULT_SPEED,
      startAgent: { r: 0, c: 0 },
    }),
  );

  useEffect(() => {
    if (typeof window === "undefined") {
      return;
    }

    const storedUserName = window.localStorage.getItem(STORAGE_KEYS.userName);
    const storedAppTitle = window.localStorage.getItem(STORAGE_KEYS.appTitle);

    if (storedUserName) {
      setUserName(storedUserName);
    }
    if (storedAppTitle) {
      setAppTitle(storedAppTitle);
    }

    setIsReady(true);
  }, []);

  useEffect(() => {
    if (!isReady || typeof window === "undefined") {
      return;
    }

    window.localStorage.setItem(
      STORAGE_KEYS.userName,
      userName.trim() || DEFAULT_USER_NAME,
    );
    window.localStorage.setItem(
      STORAGE_KEYS.appTitle,
      appTitle.trim() || DEFAULT_APP_TITLE,
    );
  }, [appTitle, isReady, userName]);

  const dirtyCount = useMemo(
    () => countDirtyCells(simState.grid),
    [simState.grid],
  );

  const compactState = useMemo(
    () => gridToCompactString(simState.grid),
    [simState.grid],
  );

  const efficiency = useMemo(
    () =>
      simState.stepCount === 0
        ? 0
        : simState.cellsCleaned / Math.max(simState.stepCount, 1),
    [simState.cellsCleaned, simState.stepCount],
  );

  useEffect(() => {
    if (viewStage !== "workspace" || !simState.running) {
      return undefined;
    }

    const intervalMs = Math.max(120, Math.round(500 / simState.speed));
    const intervalId = window.setInterval(() => {
      setSimState((current) => stepSimulation(current));
    }, intervalMs);

    return () => {
      window.clearInterval(intervalId);
    };
  }, [simState.running, simState.speed, viewStage]);

  const handleCellInteract = (position: Position): void => {
    if (simState.running) {
      return;
    }

    if (setStartMode) {
      setSimState((current) => setScenarioStart(current, position));
      setSetStartMode(false);
      return;
    }

    setSimState((current) => toggleScenarioCell(current, position));
  };

  const handleToggleRun = (): void => {
    if (simState.running) {
      setSimState((current) => setRunning(current, false));
      return;
    }

    if (dirtyCount === 0) {
      return;
    }

    setSimState((current) => setRunning(current, true));
  };

  const handleStep = (): void => {
    if (simState.running || dirtyCount === 0) {
      return;
    }

    setSimState((current) => stepSimulation(current));
  };

  const handleReset = (): void => {
    setSetStartMode(false);
    setSimState((current) => resetSimulation(current));
  };

  const handleStartWorkspace = (): void => {
    const normalizedName = userName.trim() || DEFAULT_USER_NAME;
    const normalizedAppTitle = appTitle.trim() || DEFAULT_APP_TITLE;
    setUserName(normalizedName);
    setAppTitle(normalizedAppTitle);
    setSetStartMode(false);
    setViewStage("setup");
  };

  const handleBackToLanding = (): void => {
    setSimState((current) => setRunning(current, false));
    setSetStartMode(false);
    setViewStage("landing");
  };

  const handleOpenWorkspace = (): void => {
    setSimState((current) => {
      const resized = resizeSimulation(
        current,
        setupGridSize,
        setupDirtDensity / 100,
      );
      return setSimulationSpeed(resized, setupSpeed);
    });
    setSetStartMode(false);
    setViewStage("workspace");
  };

  const handleBackToSetup = (): void => {
    setSimState((current) => setRunning(current, false));
    setSetStartMode(false);
    setViewStage("setup");
  };

  if (!isReady) {
    return (
      <main className="min-h-screen px-4 py-8 sm:px-6 lg:px-8">
        <div className="mx-auto w-full max-w-4xl">
          <div className="glass-card p-8 text-center">
            <p className="text-sm text-slate-300">Preparing workspace...</p>
          </div>
        </div>
      </main>
    );
  }

  if (viewStage === "landing") {
    return (
      <LandingIntro
        userName={userName}
        appTitle={appTitle}
        onUserNameChange={setUserName}
        onAppTitleChange={setAppTitle}
        onStart={handleStartWorkspace}
      />
    );
  }

  if (viewStage === "setup") {
    return (
      <SimulationSetup
        appTitle={appTitle}
        userName={userName}
        gridSize={setupGridSize}
        speed={setupSpeed}
        dirtDensity={setupDirtDensity}
        onGridSizeChange={setSetupGridSize}
        onSpeedChange={setSetupSpeed}
        onDirtDensityChange={setSetupDirtDensity}
        onBack={handleBackToLanding}
        onLaunch={handleOpenWorkspace}
      />
    );
  }

  return (
    <main className="min-h-screen overflow-x-hidden px-3 py-4 sm:px-5 sm:py-5 lg:px-6">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-5">
        <motion.header
          className="glass-card px-5 py-6 sm:px-7"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h1 className="text-3xl font-bold text-white sm:text-4xl">
                {appTitle}
              </h1>
              <p className="mt-2 text-sm text-slate-200 sm:text-base">
                Welcome, {userName}. Reflex-agent demo: perceive, decide, act.
              </p>
            </div>
            <button
              type="button"
              className="secondary-btn"
              onClick={handleBackToSetup}
              aria-label="Go back to settings page"
            >
              Settings
            </button>
          </div>
        </motion.header>

        <Controls
          running={simState.running}
          dirtyCount={dirtyCount}
          setStartMode={setStartMode}
          onToggleRun={handleToggleRun}
          onStep={handleStep}
          onReset={handleReset}
          onToggleSetStart={() => setSetStartMode((value) => !value)}
        />

        <section className="grid gap-5 xl:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)]">
          <GridWorld
            grid={simState.grid}
            agent={simState.agent}
            target={simState.target}
            setStartMode={setStartMode}
            disabled={simState.running}
            onCellInteract={handleCellInteract}
          />

          <div className="flex flex-col gap-6">
            <MetricsPanel
              stepCount={simState.stepCount}
              moveCount={simState.moveCount}
              suckCount={simState.suckCount}
              cellsCleaned={simState.cellsCleaned}
              efficiency={efficiency}
              dirtyCount={dirtyCount}
              agent={simState.agent}
              compactState={compactState}
            />
            <ExplanationPanel />
          </div>
        </section>

        <ActionLog logs={simState.logs} />
      </div>
    </main>
  );
}
