# Delegation Bootstrap Demo

This is a lightweight React + Bootstrap companion demo inspired by the ideas in `arturitu/the-delegation`.

## What this demo shows
- A small multi-agent team
- A project brief input
- Kanban-style task progression
- Human-in-the-loop approval for review tasks
- Action log visibility

## Why this is useful
The original repository is a much richer Vite + React application with 3D simulation, configurable team flows, kanban, logs, and Gemini-based multi-agent orchestration. This small app narrows the concept to the core workflow so you can explain or demo it quickly.

## Run locally
```bash
npm install
npm run dev
```

## Suggested next enhancement
1. Replace the static agents with configuration loaded from the actual repo's team editor structures.
2. Connect actions to a real model provider.
3. Add review comments and task revision history.
4. Embed this demo alongside documentation for GitHub Copilot or internal enablement.
