import { useTicketStore } from '../../stores/ticketStore'
import TicketCard from './TicketCard'
import { Search, Filter, SlidersHorizontal, Sparkles, Code, TestTube, Shield, GitMerge, CheckCircle, Inbox } from 'lucide-react'
import { useState, useMemo } from 'react'

// Phase column configuration
const phaseColumns = [
  { id: 'queued', label: 'Queued', icon: Inbox, color: 'text-slate-400', bgColor: 'bg-slate-500' },
  { id: 'decorating', label: 'Decorating', icon: Sparkles, color: 'text-purple-400', bgColor: 'bg-purple-500' },
  { id: 'dev', label: 'Dev', icon: Code, color: 'text-blue-400', bgColor: 'bg-agent-dev' },
  { id: 'qa', label: 'QA', icon: TestTube, color: 'text-green-400', bgColor: 'bg-agent-qa' },
  { id: 'security', label: 'Security', icon: Shield, color: 'text-orange-400', bgColor: 'bg-agent-security' },
  { id: 'review', label: 'Review', icon: GitMerge, color: 'text-yellow-400', bgColor: 'bg-yellow-500' },
  { id: 'done', label: 'Complete', icon: CheckCircle, color: 'text-green-400', bgColor: 'bg-green-500' },
]

export default function TicketQueue() {
  const tickets = useTicketStore((state) => state.tickets)
  const [searchQuery, setSearchQuery] = useState('')
  const [sourceFilter, setSourceFilter] = useState('all')

  const filteredTickets = useMemo(() => {
    return tickets.filter((ticket) => {
      const matchesSearch =
        searchQuery === '' ||
        ticket.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        ticket.id.toLowerCase().includes(searchQuery.toLowerCase())

      const matchesSource =
        sourceFilter === 'all' || ticket.source === sourceFilter

      return matchesSearch && matchesSource
    })
  }, [tickets, searchQuery, sourceFilter])

  // Group tickets by their current phase
  const ticketsByPhase = useMemo(() => {
    const groups = {
      queued: [],
      decorating: [],
      dev: [],
      qa: [],
      security: [],
      review: [],
      done: [],
    }

    filteredTickets.forEach((ticket) => {
      // Determine which phase column the ticket belongs to
      if (ticket.status === 'queued') {
        groups.queued.push(ticket)
      } else if (ticket.status === 'decorating' && ticket.subTickets.dev.status === 'decorated') {
        groups.decorating.push(ticket)
      } else if (ticket.status === 'in-progress') {
        // Check which agent is currently working
        if (ticket.subTickets.dev.status === 'in-progress') {
          groups.dev.push(ticket)
        } else if (ticket.subTickets.qa.status === 'in-progress') {
          groups.qa.push(ticket)
        } else if (ticket.subTickets.security.status === 'in-progress') {
          groups.security.push(ticket)
        } else {
          // Fallback - might be transitioning
          groups.dev.push(ticket)
        }
      } else if (ticket.status === 'review') {
        groups.review.push(ticket)
      } else if (ticket.status === 'done') {
        groups.done.push(ticket)
      } else {
        // Default to queued for any other status
        groups.queued.push(ticket)
      }
    })

    return groups
  }, [filteredTickets])

  if (tickets.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-slate-500">
        <SlidersHorizontal size={48} className="mb-4 opacity-50" />
        <h2 className="text-lg font-medium text-slate-400 mb-2">
          No tickets yet
        </h2>
        <p className="text-sm text-center max-w-md">
          Connect to Jira or Linear using the Integrations panel in the sidebar
          to import tickets.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-4 h-full flex flex-col">
      {/* Filters */}
      <div className="flex items-center gap-3">
        <div className="flex-1 relative">
          <Search
            size={16}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            type="text"
            placeholder="Search tickets..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-9 pr-4 py-2 bg-slate-700 border border-slate-600 rounded-lg text-sm text-white placeholder:text-slate-400 focus:outline-none focus:border-blue-500"
          />
        </div>

        <div className="flex items-center gap-2">
          <Filter size={16} className="text-slate-400" />
          <select
            value={sourceFilter}
            onChange={(e) => setSourceFilter(e.target.value)}
            className="px-3 py-2 bg-slate-700 border border-slate-600 rounded-lg text-sm text-white focus:outline-none focus:border-blue-500"
          >
            <option value="all">All Sources</option>
            <option value="jira">Jira</option>
            <option value="linear">Linear</option>
          </select>
        </div>
      </div>

      {/* Phase columns - horizontal scrollable */}
      <div className="flex-1 overflow-x-auto">
        <div className="flex gap-3 min-w-max pb-4">
          {phaseColumns.map((phase) => {
            const Icon = phase.icon
            const ticketsInPhase = ticketsByPhase[phase.id] || []

            return (
              <div key={phase.id} className="w-64 flex-shrink-0 flex flex-col">
                {/* Column header */}
                <div className="flex items-center gap-2 px-2 py-2 mb-2 rounded-lg bg-slate-800/50">
                  <div className={`w-2 h-2 rounded-full ${phase.bgColor}`} />
                  <Icon size={14} className={phase.color} />
                  <span className={`text-xs font-medium uppercase tracking-wider ${phase.color}`}>
                    {phase.label}
                  </span>
                  <span className="ml-auto text-xs text-slate-500 bg-slate-700/50 px-1.5 py-0.5 rounded">
                    {ticketsInPhase.length}
                  </span>
                </div>

                {/* Tickets in this phase */}
                <div className="space-y-2 flex-1 overflow-y-auto">
                  {ticketsInPhase.map((ticket) => (
                    <TicketCard key={ticket.id} ticket={ticket} />
                  ))}
                  {ticketsInPhase.length === 0 && (
                    <div className="p-4 border border-dashed border-slate-700 rounded-lg text-center">
                      <p className="text-xs text-slate-500">No tickets</p>
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
