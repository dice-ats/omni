# Vibe Coding IDE - Product Requirements Document

## Overview

A demo for a "vibe coding" IDE that orchestrates AI agents (Dev, QA, Security) to work on development tickets with Jira/Linear integration.

## Original Requirements

I am building a demo for a new vibe coding IDE

I want an IDE interface that allows me to open the code.

Then I should be able to link my ticketing system(s)/sources. In the demo have me connected to Jira and Linear. Tickets that are assigned to me are automatically placed into my local queue. I should be able to browse and select ticket.

Once I have a list of tickets, I want to decorate each ticket. It should have a series of expanding tickets for different AI agents to work on. All the traditional software development players will have their own version of the ticket, there is the dev version, the QA version, the security version.

When I click on the ticket I can see the planning information that the code AI has put on. I then want to be able to edit and enhance each of the sub tickets, for security, QA, etc requirements. Once the ticket is fully decorated it puts it into the code AI's queue.

We should have some settings that allow us to scale our agents, list three types of agents, Devs, QA, Security with a plus or minus to increase or decrease the bots.

When a ticket is reviewed and approved, allow me see it being worked by the AI agent.

Click on the agent should pull up a new screen, the agent view, I should be able to see the current ticket it is working on, the AI's plan on how to do the ticket, there should be a different set of data for the dev (where I see the code) the QA (where I see the unit test) and the security (where risks are highlighted and there are suggestions on how to fix).

---

## Implementation Status

### Phase 1: Project Setup - COMPLETE

**What was implemented:**
- Vite React project with React 18+
- Dependencies installed: zustand, tailwindcss, react-router-dom, @monaco-editor/react, lucide-react
- Tailwind CSS configured with custom agent colors
- Folder structure created

**Files created:**
- `vite.config.js` - Vite configuration with path aliases
- `tailwind.config.js` - Tailwind with agent color scheme
- `postcss.config.js` - PostCSS configuration
- `src/index.css` - Global styles with dark theme
- `src/lib/utils.js` - Utility functions (cn for classnames)

### Phase 2: State Management - COMPLETE

**What was implemented:**
- Three Zustand stores for managing application state
- Integration store for Jira/Linear connection state
- Ticket store for ticket queue and sub-ticket management
- Agent store for agent pools and work status

**Files created:**
- `src/stores/integrationStore.js` - Manages Jira/Linear connections
- `src/stores/ticketStore.js` - Manages ticket queue, selection, sub-tickets
- `src/stores/agentStore.js` - Manages agent pools and individual agent status

### Phase 3: Mock Data - COMPLETE

**What was implemented:**
- Sample Jira tickets (3 tickets)
- Sample Linear tickets (2 tickets)
- AI-generated sub-ticket content for Dev/QA/Security
- Simulated code output for Dev agent
- Test results for QA agent
- Security analysis findings

**Files created:**
- `src/data/mockTickets.js` - Mock tickets with sub-ticket plans
- `src/data/mockAgentContent.js` - Simulated agent outputs

### Phase 4: Layout & Navigation - COMPLETE

**What was implemented:**
- App shell with sidebar, main content, context panel
- React Router setup with Dashboard, TicketDetail, AgentView routes
- Bottom status bar showing agent pool summary
- Collapsible integration and agent settings panels

**Files created:**
- `src/components/layout/Sidebar.jsx` - Navigation and settings panels
- `src/components/layout/MainContent.jsx` - Tab-based content area
- `src/components/layout/ContextPanel.jsx` - Ticket details sidebar
- `src/components/layout/StatusBar.jsx` - Agent and ticket status summary

**Pages:**
- `src/pages/Dashboard.jsx` - Main dashboard view
- `src/pages/TicketDetail.jsx` - Ticket decoration view
- `src/pages/AgentView.jsx` - Agent workspace view

### Phase 5: Core Features - COMPLETE

**What was implemented:**

1. **Integration Panel** (`src/components/integrations/IntegrationPanel.jsx`)
   - Connect/disconnect to Jira and Linear
   - Sync functionality
   - Displays connection status and ticket counts

2. **Ticket Queue** (`src/components/tickets/TicketQueue.jsx`, `TicketCard.jsx`)
   - Browse tickets from all sources
   - Filter by status and source
   - Search by title or ID
   - Three-column Kanban-style layout

3. **Ticket Decoration** (`src/components/tickets/TicketDecorator.jsx`, `SubTicketEditor.jsx`)
   - View AI-generated plans for each agent type
   - Edit and add user notes to sub-tickets
   - Approve tickets for agent processing

4. **Agent Settings** (`src/components/agents/AgentSettings.jsx`)
   - Scale agent pools (0-5 per type)
   - View working/idle counts per type

5. **Agent Workspace** (`src/components/agents/AgentWorkspace.jsx`)
   - Agent header with progress bar
   - Type-specific views:
     - **Dev** (`DevAgentView.jsx`): Monaco code editor with typing animation, file tree
     - **QA** (`QAAgentView.jsx`): Test results list, coverage metrics
     - **Security** (`SecurityAgentView.jsx`): Findings with severity, security checklist

### Phase 6: Simulation & Polish - COMPLETE

**What was implemented:**
- Agent simulation hook that automatically processes tickets
- Progress updates every 500ms
- Typing animation for code generation
- Test results appear one by one
- Security findings progressively reveal
- Automatic ticket status transitions

**Files created:**
- `src/hooks/useAgentSimulation.js` - Main simulation logic

---

## How to Use

### Getting Started

```bash
npm install
npm run dev
```

### Workflow

1. **Connect Integrations**
   - Click "Integrations" in sidebar
   - Click "Connect" for Jira and/or Linear
   - Mock tickets will be imported

2. **Browse & Select Tickets**
   - View tickets in the "Ticket Queue" tab
   - Click a ticket to see details in the right panel
   - Click the arrow to open ticket decoration view

3. **Decorate Tickets**
   - Review AI-generated plans for Dev/QA/Security
   - Add your notes and modifications
   - Click "Approve & Queue for Agents"

4. **Scale Agents**
   - Click "Agent Settings" in sidebar
   - Use +/- to adjust agent pool sizes (0-5)

5. **Watch Agents Work**
   - Switch to "Agent Activity" tab
   - Click on a working agent to see workspace
   - Dev: Watch code being typed with Monaco editor
   - QA: See tests running with coverage
   - Security: Review findings and checklist

### Agent Colors

- **Dev (Blue #3B82F6)**: Code generation, file changes
- **QA (Green #10B981)**: Test cases, coverage metrics
- **Security (Orange #F59E0B)**: Risk analysis, mitigation suggestions

### Ticket Lifecycle

`queued` → `decorating` → `ready` → `in-progress` → `review` → `done`

### Sub-ticket Status

`pending` → `decorated` → `in-progress` → `complete`

---

## Tech Stack

- **React 18+** with functional components and hooks
- **Vite** for development and build
- **Zustand** for state management
- **Tailwind CSS** for styling
- **React Router v6** for routing
- **Monaco Editor** for code display
- **Lucide React** for icons
