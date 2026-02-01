import { useAgentStore } from '../../stores/agentStore'
import { useTicketStore } from '../../stores/ticketStore'
import { useIntegrationStore } from '../../stores/integrationStore'
import { Bot, Ticket, Plug, Circle } from 'lucide-react'

export default function StatusBar() {
  const agents = useAgentStore((state) => state.agents)
  const poolCounts = useAgentStore((state) => state.poolCounts)
  const tickets = useTicketStore((state) => state.tickets)
  const integrations = useIntegrationStore((state) => state.integrations)

  const workingAgents = agents.filter((a) => a.status === 'working')
  const idleAgents = agents.filter((a) => a.status === 'idle')

  const ticketsByStatus = {
    queued: tickets.filter((t) => t.status === 'queued').length,
    inProgress: tickets.filter((t) => t.status === 'in-progress').length,
    ready: tickets.filter((t) => t.status === 'ready').length,
  }

  const connectedIntegrations = Object.values(integrations).filter(
    (i) => i.connected
  ).length

  return (
    <footer className="h-8 bg-slate-800 border-t border-slate-700 px-4 flex items-center justify-between text-xs">
      {/* Left section - Agent pools */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1 text-slate-400">
          <Bot size={14} />
          <span>Agents:</span>
        </div>

        <div className="flex items-center gap-3">
          {/* Dev pool */}
          <div className="flex items-center gap-1.5">
            <Circle
              size={8}
              className="fill-agent-dev text-agent-dev"
            />
            <span className="text-slate-300">
              Dev: {agents.filter((a) => a.type === 'dev' && a.status === 'working').length}/
              {poolCounts.dev}
            </span>
          </div>

          {/* QA pool */}
          <div className="flex items-center gap-1.5">
            <Circle
              size={8}
              className="fill-agent-qa text-agent-qa"
            />
            <span className="text-slate-300">
              QA: {agents.filter((a) => a.type === 'qa' && a.status === 'working').length}/
              {poolCounts.qa}
            </span>
          </div>

          {/* Security pool */}
          <div className="flex items-center gap-1.5">
            <Circle
              size={8}
              className="fill-agent-security text-agent-security"
            />
            <span className="text-slate-300">
              Sec: {agents.filter((a) => a.type === 'security' && a.status === 'working').length}/
              {poolCounts.security}
            </span>
          </div>
        </div>

        <span className="text-slate-600">|</span>

        <span className="text-slate-400">
          {workingAgents.length} working, {idleAgents.length} idle
        </span>
      </div>

      {/* Center section - Tickets */}
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1 text-slate-400">
          <Ticket size={14} />
          <span>Tickets:</span>
        </div>
        <div className="flex items-center gap-3 text-slate-300">
          <span>{ticketsByStatus.queued} queued</span>
          <span>{ticketsByStatus.ready} ready</span>
          <span>{ticketsByStatus.inProgress} in progress</span>
        </div>
      </div>

      {/* Right section - Integrations */}
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1 text-slate-400">
          <Plug size={14} />
          <span>Integrations:</span>
        </div>

        <div className="flex items-center gap-2">
          {Object.values(integrations).map((integration) => (
            <div
              key={integration.id}
              className={`flex items-center gap-1 px-2 py-0.5 rounded ${
                integration.connected
                  ? 'bg-green-400/10 text-green-400'
                  : 'bg-slate-700 text-slate-500'
              }`}
            >
              <Circle
                size={6}
                className={
                  integration.connected ? 'fill-green-400' : 'fill-slate-500'
                }
              />
              <span>{integration.name}</span>
            </div>
          ))}
        </div>
      </div>
    </footer>
  )
}
