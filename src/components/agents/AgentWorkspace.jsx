import DevAgentView from './DevAgentView'
import QAAgentView from './QAAgentView'
import SecurityAgentView from './SecurityAgentView'
import { Bot, Circle } from 'lucide-react'

const agentColors = {
  dev: { bg: 'bg-agent-dev', text: 'text-agent-dev' },
  qa: { bg: 'bg-agent-qa', text: 'text-agent-qa' },
  security: { bg: 'bg-agent-security', text: 'text-agent-security' },
}

const agentLabels = {
  dev: 'Development Agent',
  qa: 'QA Testing Agent',
  security: 'Security Agent',
}

export default function AgentWorkspace({ agent, ticket }) {
  const colors = agentColors[agent.type]

  return (
    <div className="h-full flex flex-col">
      {/* Agent Header */}
      <div className="px-6 py-4 border-b border-slate-700 bg-slate-800/50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`w-4 h-4 rounded-full ${colors.bg} ${agent.status === 'working' ? 'animate-pulse' : ''}`} />
            <div>
              <h1 className="text-lg font-semibold text-white">{agent.id}</h1>
              <p className="text-sm text-slate-400">{agentLabels[agent.type]}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className={`px-3 py-1 rounded-full text-sm ${
              agent.status === 'working'
                ? 'bg-yellow-400/10 text-yellow-400'
                : 'bg-green-400/10 text-green-400'
            }`}>
              {agent.status === 'working' ? 'Working' : 'Idle'}
            </span>
          </div>
        </div>

        {/* Progress bar */}
        {agent.status === 'working' && (
          <div className="mt-3">
            <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
              <span>Progress</span>
              <span>{agent.progress}%</span>
            </div>
            <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
              <div
                className={`h-full ${colors.bg} transition-all duration-300`}
                style={{ width: `${agent.progress}%` }}
              />
            </div>
          </div>
        )}
      </div>

      {/* Ticket Info */}
      {ticket && (
        <div className="px-6 py-3 border-b border-slate-700 bg-slate-800/30">
          <div className="flex items-center gap-2 text-sm">
            <span className="text-slate-400">Working on:</span>
            <span className="font-mono text-slate-300">{ticket.id}</span>
            <span className="text-slate-400">-</span>
            <span className="text-white">{ticket.title}</span>
          </div>
        </div>
      )}

      {/* Agent-specific content */}
      <div className="flex-1 overflow-hidden">
        {agent.status === 'idle' ? (
          <IdleState agent={agent} />
        ) : (
          <>
            {agent.type === 'dev' && <DevAgentView agent={agent} ticket={ticket} />}
            {agent.type === 'qa' && <QAAgentView agent={agent} ticket={ticket} />}
            {agent.type === 'security' && <SecurityAgentView agent={agent} ticket={ticket} />}
          </>
        )}
      </div>
    </div>
  )
}

function IdleState({ agent }) {
  const colors = agentColors[agent.type]

  return (
    <div className="h-full flex items-center justify-center">
      <div className="text-center">
        <Bot size={64} className={`mx-auto mb-4 ${colors.text} opacity-50`} />
        <h2 className="text-lg font-medium text-white mb-2">Agent Idle</h2>
        <p className="text-sm text-slate-400 max-w-md">
          This agent is waiting for work. Approve tickets from the queue
          to assign them to available agents.
        </p>
      </div>
    </div>
  )
}
