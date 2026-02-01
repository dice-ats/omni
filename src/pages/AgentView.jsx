import { useParams, Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { useAgentStore } from '../stores/agentStore'
import { useTicketStore } from '../stores/ticketStore'
import AgentWorkspace from '../components/agents/AgentWorkspace'
import StatusBar from '../components/layout/StatusBar'

export default function AgentView() {
  const { agentId } = useParams()
  const agent = useAgentStore(state => state.agents.find(a => a.id === agentId))
  const ticket = useTicketStore(state =>
    agent?.currentTicketId ? state.tickets.find(t => t.id === agent.currentTicketId) : null
  )

  if (!agent) {
    return (
      <div className="flex flex-col h-screen bg-slate-900">
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h2 className="text-xl text-white mb-4">Agent not found</h2>
            <Link to="/" className="text-blue-400 hover:text-blue-300">
              Return to Dashboard
            </Link>
          </div>
        </div>
        <StatusBar />
      </div>
    )
  }

  return (
    <div className="flex flex-col h-screen bg-slate-900">
      <div className="flex-1 overflow-hidden">
        <div className="h-full flex flex-col">
          <div className="px-6 py-4 border-b border-slate-700">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-slate-400 hover:text-white transition-colors"
            >
              <ArrowLeft size={16} />
              Back to Dashboard
            </Link>
          </div>
          <div className="flex-1 overflow-auto">
            <AgentWorkspace agent={agent} ticket={ticket} />
          </div>
        </div>
      </div>
      <StatusBar />
    </div>
  )
}
