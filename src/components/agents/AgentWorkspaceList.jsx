import { Link } from 'react-router-dom'
import { useAgentStore } from '../../stores/agentStore'
import { useTicketStore } from '../../stores/ticketStore'
import { Bot, ArrowRight, Clock, CheckCircle } from 'lucide-react'

const agentColors = {
  dev: { bg: 'bg-agent-dev', text: 'text-agent-dev', border: 'border-agent-dev/30' },
  qa: { bg: 'bg-agent-qa', text: 'text-agent-qa', border: 'border-agent-qa/30' },
  security: { bg: 'bg-agent-security', text: 'text-agent-security', border: 'border-agent-security/30' },
}

const agentLabels = {
  dev: 'Development',
  qa: 'QA Testing',
  security: 'Security',
}

export default function AgentWorkspaceList() {
  const agents = useAgentStore((state) => state.agents)
  const tickets = useTicketStore((state) => state.tickets)

  const workingAgents = agents.filter((a) => a.status === 'working')
  const idleAgents = agents.filter((a) => a.status === 'idle')

  const getTicketForAgent = (agent) => {
    return tickets.find((t) => t.id === agent.currentTicketId)
  }

  if (agents.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-slate-500">
        <Bot size={48} className="mb-4 opacity-50" />
        <h2 className="text-lg font-medium text-slate-400 mb-2">
          No agents configured
        </h2>
        <p className="text-sm text-center max-w-md">
          Use the Agent Settings in the sidebar to scale up your agent pools.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      {/* Working Agents */}
      {workingAgents.length > 0 && (
        <div>
          <h2 className="text-sm font-medium text-white mb-3 flex items-center gap-2">
            <Clock size={16} className="text-yellow-400" />
            Working ({workingAgents.length})
          </h2>
          <div className="grid gap-3">
            {workingAgents.map((agent) => {
              const ticket = getTicketForAgent(agent)
              const colors = agentColors[agent.type]

              return (
                <Link
                  key={agent.id}
                  to={`/agent/${agent.id}`}
                  className={`p-4 bg-slate-800 border ${colors.border} rounded-lg hover:bg-slate-700/50 transition-colors`}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${colors.bg} animate-pulse`} />
                      <div>
                        <span className="text-sm font-medium text-white">
                          {agent.id}
                        </span>
                        <span className="text-xs text-slate-500 ml-2">
                          {agentLabels[agent.type]}
                        </span>
                      </div>
                    </div>
                    <ArrowRight size={16} className="text-slate-400" />
                  </div>

                  {ticket && (
                    <div className="mb-3">
                      <div className="text-xs text-slate-400 mb-1">Working on:</div>
                      <div className="text-sm text-white">{ticket.title}</div>
                      <div className="text-xs text-slate-500">{ticket.id}</div>
                    </div>
                  )}

                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 bg-slate-700 rounded-full overflow-hidden">
                      <div
                        className={`h-full ${colors.bg} transition-all duration-300`}
                        style={{ width: `${agent.progress}%` }}
                      />
                    </div>
                    <span className="text-xs text-slate-400 w-10 text-right">
                      {agent.progress}%
                    </span>
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      )}

      {/* Idle Agents */}
      {idleAgents.length > 0 && (
        <div>
          <h2 className="text-sm font-medium text-white mb-3 flex items-center gap-2">
            <CheckCircle size={16} className="text-green-400" />
            Idle ({idleAgents.length})
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2">
            {idleAgents.map((agent) => {
              const colors = agentColors[agent.type]

              return (
                <Link
                  key={agent.id}
                  to={`/agent/${agent.id}`}
                  className={`p-3 bg-slate-800 border border-slate-700 rounded-lg hover:border-slate-600 transition-colors`}
                >
                  <div className="flex items-center gap-2">
                    <div className={`w-2 h-2 rounded-full ${colors.bg}`} />
                    <span className="text-sm text-white">{agent.id}</span>
                  </div>
                  <div className="text-xs text-slate-500 mt-1">
                    {agentLabels[agent.type]} - Idle
                  </div>
                </Link>
              )
            })}
          </div>
        </div>
      )}
    </div>
  )
}
