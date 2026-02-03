import { Link } from 'react-router-dom'
import { useTicketStore } from '../../stores/ticketStore'
import { ChevronRight } from 'lucide-react'

const sourceIcons = {
  jira: (
    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
      <path
        d="M11.571 11.513H0a5.218 5.218 0 0 0 5.232 5.215h2.13v2.057A5.215 5.215 0 0 0 12.575 24V12.518a1.005 1.005 0 0 0-1.005-1.005z"
        fill="#2684FF"
      />
    </svg>
  ),
  linear: (
    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
      <path
        d="M3.025 12.967a9.07 9.07 0 0 0 8.008 8.008l-8.008-8.008z"
        fill="#5E6AD2"
      />
    </svg>
  ),
}

export default function TicketCard({ ticket }) {
  const selectTicket = useTicketStore((state) => state.selectTicket)
  const selectedTicketId = useTicketStore((state) => state.selectedTicketId)

  const isSelected = selectedTicketId === ticket.id

  return (
    <div
      onClick={() => selectTicket(ticket.id)}
      className={`p-3 rounded-lg border cursor-pointer transition-all ${
        isSelected
          ? 'border-blue-500 bg-blue-500/10'
          : 'border-slate-700 bg-slate-800 hover:border-slate-600'
      }`}
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-2">
          {sourceIcons[ticket.source]}
          <span className="text-xs font-mono text-slate-400">{ticket.id}</span>
        </div>
        <Link
          to={`/ticket/${ticket.id}`}
          onClick={(e) => e.stopPropagation()}
          className="p-1 text-slate-400 hover:text-white transition-colors"
        >
          <ChevronRight size={14} />
        </Link>
      </div>

      {/* Title */}
      <h3 className="text-sm font-medium text-white line-clamp-2">
        {ticket.title}
      </h3>
    </div>
  )
}
