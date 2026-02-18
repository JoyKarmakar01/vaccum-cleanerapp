# Vacuum Cleaner Problem Demo (Next.js + TypeScript + Tailwind)

Single-page, frontend-only AI demo for the classic Vacuum Cleaner Problem.

## Tech

- Next.js (App Router)
- TypeScript
- Tailwind CSS
- Framer Motion (subtle UI/interaction polish)

## Run Locally

```bash
npm install
npm run dev
```

Then open `http://localhost:3000`.

Using pnpm:

```bash
pnpm install
pnpm dev
```

Production build:

```bash
npm run build
npm run start
```

## Demo Features

- Grid world with switchable sizes: `2x2`, `3x3`, `4x4`, `5x5`
- Click cells to toggle `Dirty/Clean`
- Random dirt generation with density slider (`0%` to `100%`, default `35%`)
- Set agent start position with `Set Start` mode
- Reflex/rule-based simulation:
  - If current cell is dirty: `SUCK`
  - Else follow deterministic serpentine coverage
- Controls: `Run/Pause`, `Step`, `Reset`, speed slider (`0.25x` to `2x`)
- Metrics panel:
  - Steps, moves, sucks, cells cleaned
  - Efficiency (`cleaned / steps`)
  - State tuple and compact grid-state string
- Action log with last 20 actions and timestamps
- AI explanation sidebar with environment classification + collapsible behavior summary

## Class Demo Script (30-60 seconds)

1. Show the grid and mention state: `(AgentPos, DirtyCount, GridState)`.
2. Click a few cells to make dirt manually; then set density and press `Random Dirt`.
3. Toggle `Set Start`, click a new start cell, and explain that the start state changed.
4. Press `Step` 2-3 times to show the reflex rule:
   - Dirty cell -> `SUCK`
   - Clean cell -> move on serpentine path
5. Press `Run`, adjust speed, and point to live metrics + action log.
6. End by noting the environment type: fully observable, deterministic, sequential, static, discrete, single-agent.

## What To Explain In Presentation

- Perceive-decide-act loop of the agent
- State representation and action set
- Deterministic policy (reflex + serpentine sweep)
- Why metrics matter (efficiency tradeoff)
- How changing start state and dirt distribution affects trajectory

## Key Files To Show

- `app/page.tsx`
- `components/GridWorld.tsx`
- `components/Controls.tsx`
- `components/MetricsPanel.tsx`
- `components/ExplanationPanel.tsx`
- `components/ActionLog.tsx`
- `lib/sim/types.ts`
- `lib/sim/agentPolicy.ts`
- `lib/sim/simEngine.ts`
- `lib/sim/utils.ts`
