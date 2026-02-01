import { Link } from 'react-router-dom'
import { useTicketStore } from '../../stores/ticketStore'
import { useAgentStore } from '../../stores/agentStore'
import { Ticket, Bot, CheckCircle, Clock, AlertCircle, Play, ChevronRight } from 'lucide-react'

const statusConfig = {
  queued: { label: 'Queued', color: 'bg-slate-500', textColor: 'text-slate-400' },
  decorating: { label: 'Decorating', color: 'bg-purple-500', textColor: 'text-purple-400' },
  ready: { label: 'Ready', color: 'bg-blue-500', textColor: 'text-blue-400' },
  'in-progress': { label: 'In Progress', color: 'bg-yellow-500', textColor: 'text-yellow-400' },
  review: { label: 'Review', color: 'bg-orange-500', textColor: 'text-orange-400' },
  done: { label: 'Done', color: 'bg-green-500', textColor: 'text-green-400' },
}

const agentTypeConfig = {
  dev: { label: 'Development', color: 'bg-agent-dev' },
  qa: { label: 'QA Testing', color: 'bg-agent-qa' },
  security: { label: 'Security', color: 'bg-agent-security' },
}

export default function DashboardOverview() {
  const tickets = useTicketStore((state) => state.tickets)
  const selectTicket = useTicketStore((state) => state.selectTicket)
  const agents = useAgentStore((state) => state.agents)

  // Calculate ticket stats
  const ticketStats = tickets.reduce((acc, ticket) => {
    acc[ticket.status] = (acc[ticket.status] || 0) + 1
    return acc
  }, {})

  // Calculate agent stats
  const agentStats = agents.reduce((acc, agent) => {
    if (!acc[agent.type]) {
      acc[agent.type] = { total: 0, working: 0, idle: 0 }
    }
    acc[agent.type].total++
    if (agent.status === 'working') {
      acc[agent.type].working++
    } else {
      acc[agent.type].idle++
    }
    return acc
  }, {})

  const totalTickets = tickets.length
  const activeTickets = tickets.filter(t => ['in-progress', 'decorating', 'ready'].includes(t.status)).length
  const completedTickets = tickets.filter(t => t.status === 'done').length
  const workingAgents = agents.filter(a => a.status === 'working').length

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-4 gap-4">
        <div className="p-4 bg-slate-800 rounded-lg border border-slate-700">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-500/20 rounded-lg">
              <Ticket size={20} className="text-blue-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">{totalTickets}</p>
              <p className="text-xs text-slate-400">Total Tickets</p>
            </div>
          </div>
        </div>

        <div className="p-4 bg-slate-800 rounded-lg border border-slate-700">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-yellow-500/20 rounded-lg">
              <Clock size={20} className="text-yellow-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">{activeTickets}</p>
              <p className="text-xs text-slate-400">Active Tickets</p>
            </div>
          </div>
        </div>

        <div className="p-4 bg-slate-800 rounded-lg border border-slate-700">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-green-500/20 rounded-lg">
              <CheckCircle size={20} className="text-green-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">{completedTickets}</p>
              <p className="text-xs text-slate-400">Completed</p>
            </div>
          </div>
        </div>

        <div className="p-4 bg-slate-800 rounded-lg border border-slate-700">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-500/20 rounded-lg">
              <Bot size={20} className="text-purple-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">{workingAgents}/{agents.length}</p>
              <p className="text-xs text-slate-400">Agents Working</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-6">
        {/* All Tickets */}
        <div className="bg-slate-800 rounded-lg border border-slate-700">
          <div className="flex items-center justify-between p-4 border-b border-slate-700">
            <h2 className="text-lg font-semibold text-white flex items-center gap-2">
              <Ticket size={18} />
              All Tickets
            </h2>
            <Link to="/tickets" className="text-xs text-blue-400 hover:text-blue-300">
              View All →
            </Link>
          </div>

          {tickets.length === 0 ? (
            <div className="p-8 text-center">
              <AlertCircle size={32} className="mx-auto mb-2 text-slate-600" />
              <p className="text-sm text-slate-500">No tickets yet</p>
              <p className="text-xs text-slate-600 mt-1">Connect an integration to load tickets</p>
            </div>
          ) : (
            <div className="divide-y divide-slate-700 max-h-96 overflow-auto">
              {tickets.map((ticket) => {
                const status = statusConfig[ticket.status]
                return (
                  <div
                    key={ticket.id}
                    onClick={() => selectTicket(ticket.id)}
                    className="p-3 hover:bg-slate-700/50 cursor-pointer transition-colors"
                  >
                    <div className="flex items-start justify-between">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-mono text-slate-500">{ticket.id}</span>
                          <span className={`px-1.5 py-0.5 text-xs rounded ${status.color}/20 ${status.textColor}`}>
                            {status.label}
                          </span>
                        </div>
                        <p className="text-sm text-white truncate">{ticket.title}</p>
                      </div>
                      <ChevronRight size={16} className="text-slate-600 flex-shrink-0 mt-1" />
                    </div>

                    {/* Sub-ticket progress */}
                    <div className="flex items-center gap-1 mt-2">
                      {Object.entries(ticket.subTickets).map(([type, subTicket]) => (
                        <div
                          key={type}
                          className={`h-1 flex-1 rounded-full ${
                            subTicket.status === 'complete'
                              ? agentTypeConfig[type].color
                              : subTicket.status === 'in-progress'
                              ? `${agentTypeConfig[type].color}/50`
                              : 'bg-slate-700'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </div>

        {/* All Agents */}
        <div className="bg-slate-800 rounded-lg border border-slate-700">
          <div className="flex items-center justify-between p-4 border-b border-slate-700">
            <h2 className="text-lg font-semibold text-white flex items-center gap-2">
              <Bot size={18} />
              All Agents
            </h2>
            <Link to="/agents" className="text-xs text-blue-400 hover:text-blue-300">
              View All →
            </Link>
          </div>

          {/* Agent Type Summary */}
          <div className="p-4 border-b border-slate-700">
            <div className="grid grid-cols-3 gap-3">
              {Object.entries(agentTypeConfig).map(([type, config]) => {
                const stats = agentStats[type] || { total: 0, working: 0, idle: 0 }
                return (
                  <div key={type} className="p-3 bg-slate-900/50 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <div className={`w-2 h-2 rounded-full ${config.color}`} />
                      <span className="text-xs font-medium text-white">{config.label}</span>
                    </div>
                    <div className="text-lg font-bold text-white">{stats.total}</div>
                    <div className="text-xs text-slate-500">
                      {stats.working} working, {stats.idle} idle
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Agent List */}
          <div className="divide-y divide-slate-700 max-h-64 overflow-auto">
            {agents.map((agent) => {
              const config = agentTypeConfig[agent.type]
              const ticket = tickets.find(t => t.id === agent.currentTicketId)

              return (
                <div key={agent.id} className="p-3 hover:bg-slate-700/50 transition-colors">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${config.color} ${agent.status === 'working' ? 'animate-pulse' : ''}`} />
                      <div>
                        <p className="text-sm font-medium text-white">{agent.id}</p>
                        <p className="text-xs text-slate-500">{config.label}</p>
                      </div>
                    </div>

                    <div className="text-right">
                      {agent.status === 'working' ? (
                        <div>
                          <div className="flex items-center gap-1 text-yellow-400 text-xs mb-1">
                            <Play size={10} />
                            Working
                          </div>
                          {ticket && (
                            <p className="text-xs text-slate-500 truncate max-w-32">{ticket.id}</p>
                          )}
                          <div className="w-20 h-1 bg-slate-700 rounded-full mt-1">
                            <div
                              className={`h-full ${config.color} rounded-full transition-all`}
                              style={{ width: `${agent.progress}%` }}
                            />
                          </div>
                        </div>
                      ) : (
                        <span className="text-xs text-slate-500">Idle</span>
                      )}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </div>

      {/* Status Breakdown */}
      <div className="bg-slate-800 rounded-lg border border-slate-700 p-4">
        <h3 className="text-sm font-medium text-white mb-3">Ticket Status Breakdown</h3>
        <div className="flex items-center gap-2">
          {Object.entries(statusConfig).map(([status, config]) => {
            const count = ticketStats[status] || 0
            const percentage = totalTickets > 0 ? (count / totalTickets) * 100 : 0

            return (
              <div key={status} className="flex-1">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-xs text-slate-400">{config.label}</span>
                  <span className="text-xs text-white">{count}</span>
                </div>
                <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${config.color} transition-all`}
                    style={{ width: `${percentage}%` }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
