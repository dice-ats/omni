import { useState } from 'react'
import { useTicketStore } from '../../stores/ticketStore'
import { useAgentStore } from '../../stores/agentStore'
import SubTicketEditor from './SubTicketEditor'
import { Check, Play, RotateCcw, CheckCircle, FastForward, Zap } from 'lucide-react'
import { devCodeSamples, qaTestResults, securityAnalysis } from '../../data/mockAgentContent'

const agentTypes = [
  { type: 'dev', label: 'Development', color: 'bg-agent-dev', textColor: 'text-agent-dev' },
  { type: 'qa', label: 'QA Testing', color: 'bg-agent-qa', textColor: 'text-agent-qa' },
  { type: 'security', label: 'Security', color: 'bg-agent-security', textColor: 'text-agent-security' },
]

export default function TicketDecorator({ ticket }) {
  const [activeTab, setActiveTab] = useState('dev')
  const updateTicketStatus = useTicketStore((state) => state.updateTicketStatus)
  const approveTicket = useTicketStore((state) => state.approveTicket)
  const completeTicket = useTicketStore((state) => state.completeTicket)
  const rejectTicket = useTicketStore((state) => state.rejectTicket)
  const updateSubTicketStatus = useTicketStore((state) => state.updateSubTicketStatus)
  const updateSubTicketOutput = useTicketStore((state) => state.updateSubTicketOutput)
  const agents = useAgentStore((state) => state.agents)
  const assignTicket = useAgentStore((state) => state.assignTicket)
  const completeWork = useAgentStore((state) => state.completeWork)

  const allDecorated = Object.values(ticket.subTickets).every(
    (st) => st.status !== 'pending' || st.userNotes.trim() !== ''
  )

  const allPlansGenerated = Object.values(ticket.subTickets).every(
    (st) => st.aiPlan && st.aiPlan.trim() !== ''
  )

  const handleMarkAllReviewed = () => {
    for (const agentType of ['dev', 'qa', 'security']) {
      if (ticket.subTickets[agentType].status === 'pending') {
        updateSubTicketStatus(ticket.id, agentType, 'decorated')
      }
    }
  }

  const handleApprove = () => {
    approveTicket(ticket.id)
  }

  const handleStartDecoration = () => {
    if (ticket.status === 'queued') {
      updateTicketStatus(ticket.id, 'decorating')
    }
  }

  const handleComplete = () => {
    completeTicket(ticket.id)
  }

  const handleReject = () => {
    rejectTicket(ticket.id)
  }

  // Manual control: Start agent work
  const handleStartAgentWork = () => {
    // Find idle agents for each type and assign them
    for (const agentType of ['dev', 'qa', 'security']) {
      const idleAgent = agents.find((a) => a.type === agentType && a.status === 'idle')
      if (idleAgent && ticket.subTickets[agentType].status === 'decorated') {
        assignTicket(idleAgent.id, ticket.id)
        updateSubTicketStatus(ticket.id, agentType, 'in-progress')
      }
    }
    updateTicketStatus(ticket.id, 'in-progress')
  }

  // Manual control: Complete all agent work instantly
  const handleCompleteInstantly = () => {
    // Complete all working agents on this ticket
    const workingAgents = agents.filter((a) => a.currentTicketId === ticket.id)
    for (const agent of workingAgents) {
      completeWork(agent.id)
    }

    // Mark all sub-tickets as complete with real outputs
    for (const agentType of ['dev', 'qa', 'security']) {
      updateSubTicketStatus(ticket.id, agentType, 'complete')

      // Use mock content if available, otherwise use generic output
      let output = ''
      if (agentType === 'dev' && devCodeSamples[ticket.id]) {
        output = devCodeSamples[ticket.id]
      } else if (agentType === 'qa' && qaTestResults[ticket.id]) {
        const results = qaTestResults[ticket.id]
        output = `Test Results: ${results.summary.passed}/${results.summary.total} passed (${results.summary.duration})\n`
        output += `Coverage: ${results.coverage.statements}% statements, ${results.coverage.branches}% branches\n\n`
        output += results.tests.map(t => `${t.status === 'passed' ? '✓' : '✗'} ${t.name}`).join('\n')
      } else if (agentType === 'security' && securityAnalysis[ticket.id]) {
        const analysis = securityAnalysis[ticket.id]
        output = `Risk Level: ${analysis.riskLevel.toUpperCase()}\n\n`
        output += `Findings:\n${analysis.findings.map(f => `• [${f.severity}] ${f.title}: ${f.description}`).join('\n')}\n\n`
        output += `Checklist:\n${analysis.checklist.map(c => `${c.passed ? '✓' : '✗'} ${c.item}`).join('\n')}`
      } else {
        const defaultOutputs = {
          dev: 'Code generation complete. All files created successfully.',
          qa: 'All tests passed. Coverage thresholds met.',
          security: 'Security analysis complete. See findings for details.',
        }
        output = defaultOutputs[agentType]
      }

      updateSubTicketOutput(ticket.id, agentType, output)
    }

    // Move to review
    updateTicketStatus(ticket.id, 'review')
  }

  return (
    <div className="max-w-4xl mx-auto">
      {/* Ticket Header */}
      <div className="mb-6">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-sm font-mono text-slate-400">{ticket.id}</span>
          <span className="px-2 py-0.5 text-xs rounded bg-slate-700 text-slate-300 capitalize">
            {ticket.source}
          </span>
          <span className={`px-2 py-0.5 text-xs rounded capitalize ${
            ticket.status === 'done'
              ? 'bg-green-500/20 text-green-400'
              : ticket.status === 'review'
              ? 'bg-purple-500/20 text-purple-400'
              : ticket.status === 'in-progress'
              ? 'bg-yellow-500/20 text-yellow-400'
              : 'bg-slate-700 text-slate-300'
          }`}>
            {ticket.status}
          </span>
          {ticket.epic && (
            <span className="px-2 py-0.5 text-xs rounded bg-indigo-500/20 text-indigo-400">
              {ticket.epic}
            </span>
          )}
        </div>
        <h1 className="text-2xl font-bold text-white mb-3">{ticket.title}</h1>
        <p className="text-slate-400 leading-relaxed">{ticket.description}</p>
        {ticket.storyPoints && (
          <div className="mt-3 flex items-center gap-2">
            <span className="text-xs text-slate-500">Story Points:</span>
            <span className="px-2 py-0.5 text-xs rounded bg-slate-700 text-white font-medium">
              {ticket.storyPoints}
            </span>
          </div>
        )}
      </div>

      {/* Decoration Status */}
      {ticket.status === 'queued' && (
        <div className="mb-6 p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-blue-400">Ready to Decorate</h3>
              <p className="text-xs text-slate-400 mt-1">
                Review and customize AI-generated plans for each agent type
              </p>
            </div>
            <button
              onClick={handleStartDecoration}
              className="flex items-center gap-2 px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white text-sm rounded-lg transition-colors"
            >
              <Play size={14} />
              Start Decoration
            </button>
          </div>
        </div>
      )}

      {/* Ready Status - Manual control to start agents */}
      {ticket.status === 'ready' && (
        <div className="mb-6 p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-medium text-green-400">Queued for Agents</h3>
              <p className="text-xs text-slate-400 mt-1">
                Ticket is approved and ready for agent processing
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={handleStartAgentWork}
                className="flex items-center gap-2 px-4 py-2 bg-yellow-500 hover:bg-yellow-600 text-white text-sm rounded-lg transition-colors"
              >
                <Play size={14} />
                Start Agents
              </button>
              <button
                onClick={handleCompleteInstantly}
                className="flex items-center gap-2 px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white text-sm rounded-lg transition-colors"
              >
                <FastForward size={14} />
                Skip to Review
              </button>
            </div>
          </div>
        </div>
      )}

      {/* In Progress Status - Manual control to complete */}
      {ticket.status === 'in-progress' && (
        <div className="mb-6 p-4 bg-yellow-500/10 border border-yellow-500/30 rounded-lg">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-5 h-5 border-2 border-yellow-400 border-t-transparent rounded-full animate-spin" />
              <div>
                <h3 className="text-sm font-medium text-yellow-400">Agents Working</h3>
                <p className="text-xs text-slate-400 mt-1">
                  Dev, QA, and Security agents are processing this ticket
                </p>
              </div>
            </div>
            <button
              onClick={handleCompleteInstantly}
              className="flex items-center gap-2 px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white text-sm rounded-lg transition-colors"
            >
              <Zap size={14} />
              Complete Instantly
            </button>
          </div>

          {/* Progress indicators */}
          <div className="mt-4 grid grid-cols-3 gap-3">
            {agentTypes.map(({ type, label, color }) => {
              const subTicket = ticket.subTickets[type]
              const workingAgent = agents.find(a => a.currentTicketId === ticket.id && a.type === type)
              const progress = workingAgent?.progress || (subTicket.status === 'complete' ? 100 : 0)

              return (
                <div key={type} className="p-2 bg-slate-800/50 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <div className={`w-2 h-2 rounded-full ${color}`} />
                    <span className="text-xs text-white">{label}</span>
                    <span className="text-xs text-slate-500 ml-auto">{progress}%</span>
                  </div>
                  <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${color} transition-all duration-300`}
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      )}

      {/* Review Stage */}
      {ticket.status === 'review' && (
        <div className="mb-6 p-4 bg-purple-500/10 border border-purple-500/30 rounded-lg">
          <div className="mb-4">
            <h3 className="text-sm font-medium text-purple-400">Review Agent Outputs</h3>
            <p className="text-xs text-slate-400 mt-1">
              All agents have completed their work. Review the outputs and decide to complete or reject.
            </p>
          </div>

          {/* Agent Summary */}
          <div className="grid grid-cols-3 gap-3 mb-4">
            {agentTypes.map(({ type, label, color }) => {
              const subTicket = ticket.subTickets[type]
              return (
                <div key={type} className="p-3 bg-slate-800/50 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <div className={`w-2 h-2 rounded-full ${color}`} />
                    <span className="text-xs font-medium text-white">{label}</span>
                    {subTicket.status === 'complete' && (
                      <CheckCircle size={12} className="text-green-400 ml-auto" />
                    )}
                  </div>
                  <p className="text-xs text-slate-500 truncate">
                    {subTicket.output ? 'Output generated' : 'No output'}
                  </p>
                </div>
              )
            })}
          </div>

          {/* Action Buttons */}
          <div className="flex items-center gap-3">
            <button
              onClick={handleComplete}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-green-500 hover:bg-green-600 text-white text-sm font-medium rounded-lg transition-colors"
            >
              <CheckCircle size={16} />
              Complete & Close Ticket
            </button>
            <button
              onClick={handleReject}
              className="flex-1 flex items-center justify-center gap-2 px-4 py-3 bg-slate-700 hover:bg-slate-600 text-white text-sm font-medium rounded-lg transition-colors"
            >
              <RotateCcw size={16} />
              Reject & Requeue
            </button>
          </div>
        </div>
      )}

      {/* Done Status */}
      {ticket.status === 'done' && (
        <div className="mb-6 p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
          <div className="flex items-center gap-2 text-green-400">
            <CheckCircle size={16} />
            <span className="text-sm font-medium">
              Ticket completed successfully
            </span>
          </div>
        </div>
      )}

      {/* Agent Tabs */}
      <div className="border-b border-slate-700 mb-4">
        <div className="flex gap-1">
          {agentTypes.map(({ type, label, color, textColor }) => {
            const subTicket = ticket.subTickets[type]
            const isActive = activeTab === type
            const isReady = subTicket.status !== 'pending' || subTicket.userNotes.trim() !== ''

            return (
              <button
                key={type}
                onClick={() => setActiveTab(type)}
                className={`relative px-4 py-3 text-sm font-medium transition-colors ${
                  isActive ? 'text-white' : 'text-slate-400 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${color}`} />
                  {label}
                  {isReady && (
                    <Check size={14} className="text-green-400" />
                  )}
                </div>
                {isActive && (
                  <div className={`absolute bottom-0 left-0 right-0 h-0.5 ${color}`} />
                )}
              </button>
            )
          })}
        </div>
      </div>

      {/* Sub-ticket Editor */}
      <SubTicketEditor
        ticket={ticket}
        subTicketType={activeTab}
        subTicket={ticket.subTickets[activeTab]}
      />

      {/* Actions for decorating status */}
      {ticket.status === 'decorating' && (
        <div className="mt-6 flex items-center justify-between p-4 bg-slate-800 rounded-lg border border-slate-700">
          <div>
            <p className="text-sm text-white">
              {allDecorated
                ? 'All sub-tickets have been reviewed'
                : 'Review all sub-tickets before approving'}
            </p>
            <p className="text-xs text-slate-400 mt-1">
              {Object.values(ticket.subTickets).filter(
                (st) => st.status !== 'pending' || st.userNotes.trim() !== ''
              ).length}{' '}
              of 3 sub-tickets ready
            </p>
          </div>
          <div className="flex items-center gap-2">
            {!allDecorated && allPlansGenerated && (
              <button
                onClick={handleMarkAllReviewed}
                className="flex items-center gap-2 px-4 py-2 text-sm rounded-lg transition-colors bg-slate-600 hover:bg-slate-500 text-white"
              >
                <Check size={14} />
                Mark All Reviewed
              </button>
            )}
            <button
              onClick={handleApprove}
              disabled={!allDecorated}
              className={`flex items-center gap-2 px-4 py-2 text-sm rounded-lg transition-colors ${
                allDecorated
                  ? 'bg-green-500 hover:bg-green-600 text-white'
                  : 'bg-slate-700 text-slate-500 cursor-not-allowed'
              }`}
            >
              <Check size={14} />
              Approve & Queue for Agents
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
