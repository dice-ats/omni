# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A React.js demo for a "vibe coding" IDE that orchestrates AI agents (Dev, QA, Security) to work on development tickets. Integrates with Jira and Linear for ticket management.

## Tech Stack

- React.js 18+ with functional components and hooks
- Zustand for state management
- Tailwind CSS + shadcn/ui for styling
- React Router v6 for routing
- Monaco Editor for code display

## Development Commands

```bash
npm run dev          # Start development server
npm run build        # Production build
npm run preview      # Preview production build
npm run lint         # Run ESLint
```

## Architecture

### State Management (Zustand stores in `src/stores/`)
- `ticketStore.js` - Ticket queue, selection, and sub-ticket updates
- `agentStore.js` - Agent pool counts and individual agent status
- `integrationStore.js` - Jira/Linear connection state

### Core Data Flow
1. Tickets sync from integrations (Jira/Linear) into the queue
2. User "decorates" tickets by reviewing/editing AI-generated sub-tickets (Dev/QA/Security)
3. Approved tickets enter the agent work queue
4. Agents (scalable pools per type) process tickets and produce outputs
5. Agent workspace views show real-time progress with type-specific displays

### Agent Types
- **Dev** (Blue #3B82F6): Code generation, file changes
- **QA** (Green #10B981): Test cases, coverage metrics
- **Security** (Orange #F59E0B): Risk analysis, mitigation suggestions

### Ticket Lifecycle
`queued` → `decorating` → `ready` → `in-progress` → `review` → `done`

### Sub-ticket Status
`pending` → `decorated` → `in-progress` → `complete`

## UI Layout

- Left sidebar: Navigation, integrations
- Center: Main content (tickets, agent workspace)
- Right sidebar: Context panel (details)
- Bottom: Status bar with agent pool summary

## Demo Nature

This is a demo application. "AI work" is simulated with timed intervals and typing animations rather than real AI integration. Mock data lives in `src/data/`.
