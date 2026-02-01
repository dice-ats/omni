import { Link } from 'react-router-dom'
import { useTicketStore } from '../../stores/ticketStore'
import { useAgentStore } from '../../stores/agentStore'
import { ChevronRight, Check, CheckCircle, Sparkles, Code, TestTube, Shield, GitMerge } from 'lucide-react'
import { devCodeSamples, qaTestResults, securityAnalysis } from '../../data/mockAgentContent'
import { aiPlans } from '../../data/mockTickets'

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

// Phase configuration
const phases = [
  { id: 'decorate', label: 'Plan', icon: Sparkles, color: 'bg-purple-500', activeColor: 'bg-purple-500', textColor: 'text-purple-400' },
  { id: 'dev', label: 'Dev', icon: Code, color: 'bg-agent-dev', activeColor: 'bg-agent-dev', textColor: 'text-blue-400' },
  { id: 'qa', label: 'QA', icon: TestTube, color: 'bg-agent-qa', activeColor: 'bg-agent-qa', textColor: 'text-green-400' },
  { id: 'security', label: 'Sec', icon: Shield, color: 'bg-agent-security', activeColor: 'bg-agent-security', textColor: 'text-orange-400' },
  { id: 'review', label: 'PR', icon: GitMerge, color: 'bg-green-500', activeColor: 'bg-green-500', textColor: 'text-green-400' },
]

export default function TicketCard({ ticket }) {
  const selectTicket = useTicketStore((state) => state.selectTicket)
  const selectedTicketId = useTicketStore((state) => state.selectedTicketId)
  const updateTicketStatus = useTicketStore((state) => state.updateTicketStatus)
  const updateSubTicketStatus = useTicketStore((state) => state.updateSubTicketStatus)
  const updateSubTicketOutput = useTicketStore((state) => state.updateSubTicketOutput)
  const completeTicket = useTicketStore((state) => state.completeTicket)
  const setAiPlan = useTicketStore((state) => state.setAiPlan)

  const agents = useAgentStore((state) => state.agents)
  const assignTicket = useAgentStore((state) => state.assignTicket)
  const completeWork = useAgentStore((state) => state.completeWork)

  const isSelected = selectedTicketId === ticket.id

  // Determine phase status for each phase
  const getPhaseStatus = (phaseId) => {
    const devStatus = ticket.subTickets.dev.status
    const qaStatus = ticket.subTickets.qa.status
    const securityStatus = ticket.subTickets.security.status

    if (ticket.status === 'done') {
      return 'complete'
    }

    switch (phaseId) {
      case 'decorate':
        if (ticket.status === 'queued') return 'pending'
        return 'complete'

      case 'dev':
        if (ticket.status === 'queued') return 'pending'
        if (devStatus === 'complete') return 'complete'
        if (devStatus === 'in-progress') return 'active'
        if (devStatus === 'decorated') return 'ready'
        return 'pending'

      case 'qa':
        if (devStatus !== 'complete') return 'pending'
        if (qaStatus === 'complete') return 'complete'
        if (qaStatus === 'in-progress') return 'active'
        if (qaStatus === 'decorated') return 'ready'
        return 'pending'

      case 'security':
        if (qaStatus !== 'complete') return 'pending'
        if (securityStatus === 'complete') return 'complete'
        if (securityStatus === 'in-progress') return 'active'
        if (securityStatus === 'decorated') return 'ready'
        return 'pending'

      case 'review':
        if (securityStatus !== 'complete') return 'pending'
        if (ticket.status === 'review') return 'ready'
        if (ticket.status === 'done') return 'complete'
        return 'pending'

      default:
        return 'pending'
    }
  }

  // Get current active phase
  const getCurrentPhase = () => {
    for (const phase of phases) {
      const status = getPhaseStatus(phase.id)
      if (status === 'active' || status === 'ready') {
        return phase.id
      }
    }
    if (ticket.status === 'queued') return 'decorate'
    if (ticket.status === 'done') return null
    return null
  }

  const currentPhase = getCurrentPhase()

  // Action handlers
  const handleDecorate = (e) => {
    e.stopPropagation()
    updateTicketStatus(ticket.id, 'decorating')
    for (const agentType of ['dev', 'qa', 'security']) {
      if (aiPlans[ticket.id]?.[agentType]) {
        setAiPlan(ticket.id, agentType, aiPlans[ticket.id][agentType])
      }
      updateSubTicketStatus(ticket.id, agentType, 'decorated')
    }
  }

  const handleStartAgent = (e, agentType, autoProgress = false) => {
    if (e) e.stopPropagation()
    const idleAgent = agents.find((a) => a.type === agentType && a.status === 'idle')
    if (idleAgent) {
      assignTicket(idleAgent.id, ticket.id)
      updateSubTicketStatus(ticket.id, agentType, 'in-progress')
      if (ticket.status !== 'in-progress') {
        updateTicketStatus(ticket.id, 'in-progress')
      }

      // Auto-complete after a delay and progress to next phase
      if (autoProgress || agentType === 'dev') {
        setTimeout(() => {
          handleCompleteAgentAuto(agentType)
        }, 2000 + Math.random() * 1000) // 2-3 seconds per agent
      }
    }
  }

  const handleCompleteAgentAuto = (agentType) => {
    const workingAgent = agents.find(a => a.currentTicketId === ticket.id && a.type === agentType)
    if (workingAgent) {
      completeWork(workingAgent.id)
    }

    updateSubTicketStatus(ticket.id, agentType, 'complete')

    let output = ''
    if (agentType === 'dev' && devCodeSamples[ticket.id]) {
      output = devCodeSamples[ticket.id]
    } else if (agentType === 'qa' && qaTestResults[ticket.id]) {
      const results = qaTestResults[ticket.id]
      output = `Test Results: ${results.summary.passed}/${results.summary.total} passed\nCoverage: ${results.coverage.statements}%`
    } else if (agentType === 'security' && securityAnalysis[ticket.id]) {
      const analysis = securityAnalysis[ticket.id]
      output = `Risk Level: ${analysis.riskLevel.toUpperCase()}\nFindings: ${analysis.findings.length}`
    } else {
      output = `${agentType} work complete.`
    }
    updateSubTicketOutput(ticket.id, agentType, output)

    // Auto-progress to next agent
    if (agentType === 'dev') {
      setTimeout(() => handleStartAgent(null, 'qa', true), 500)
    } else if (agentType === 'qa') {
      setTimeout(() => handleStartAgent(null, 'security', true), 500)
    } else if (agentType === 'security') {
      // All agents done, move to review
      updateTicketStatus(ticket.id, 'review')
    }
  }

  const handleCompleteAgent = (e, agentType) => {
    e.stopPropagation()
    const workingAgent = agents.find(a => a.currentTicketId === ticket.id && a.type === agentType)
    if (workingAgent) {
      completeWork(workingAgent.id)
    }

    updateSubTicketStatus(ticket.id, agentType, 'complete')

    let output = ''
    if (agentType === 'dev' && devCodeSamples[ticket.id]) {
      output = devCodeSamples[ticket.id]
    } else if (agentType === 'qa' && qaTestResults[ticket.id]) {
      const results = qaTestResults[ticket.id]
      output = `Test Results: ${results.summary.passed}/${results.summary.total} passed\nCoverage: ${results.coverage.statements}%`
    } else if (agentType === 'security' && securityAnalysis[ticket.id]) {
      const analysis = securityAnalysis[ticket.id]
      output = `Risk Level: ${analysis.riskLevel.toUpperCase()}\nFindings: ${analysis.findings.length}`
    } else {
      output = `${agentType} work complete.`
    }
    updateSubTicketOutput(ticket.id, agentType, output)

    // Check if all complete
    const updatedSubTickets = {
      ...ticket.subTickets,
      [agentType]: { ...ticket.subTickets[agentType], status: 'complete' }
    }
    const allComplete = Object.values(updatedSubTickets).every(st => st.status === 'complete')
    if (allComplete) {
      updateTicketStatus(ticket.id, 'review')
    }
  }

  const handleMerge = (e) => {
    e.stopPropagation()
    completeTicket(ticket.id)
  }

  const handlePhaseClick = (e, phaseId) => {
    e.stopPropagation()
    const status = getPhaseStatus(phaseId)

    if (status === 'ready') {
      switch (phaseId) {
        case 'decorate': handleDecorate(e); break
        case 'dev': handleStartAgent(e, 'dev'); break // Will auto-progress through QA, Security, and Review
        case 'review': handleMerge(e); break
      }
    }
    // Active phases auto-progress, no need to manually click
  }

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
      <h3 className="text-sm font-medium text-white mb-3 line-clamp-2">
        {ticket.title}
      </h3>

      {/* Phase Progress */}
      <div className="flex items-center gap-1">
        {phases.map((phase, index) => {
          const status = getPhaseStatus(phase.id)
          const Icon = phase.icon
          const isCurrent = currentPhase === phase.id

          // Only Plan, Dev (when ready), and Review are clickable
          const canClick = (phase.id === 'decorate' && status === 'ready') ||
                          (phase.id === 'dev' && status === 'ready') ||
                          (phase.id === 'review' && status === 'ready')

          return (
            <div key={phase.id} className="flex items-center flex-1">
              <button
                onClick={(e) => canClick ? handlePhaseClick(e, phase.id) : e.stopPropagation()}
                disabled={!canClick}
                className={`
                  flex-1 flex items-center justify-center gap-1 py-1.5 px-1 rounded text-xs font-medium transition-all
                  ${status === 'complete' ? `${phase.color} text-white` : ''}
                  ${status === 'active' ? `${phase.color}/70 text-white animate-pulse` : ''}
                  ${status === 'ready' ? `${phase.color} text-white hover:opacity-90` : ''}
                  ${status === 'pending' ? 'bg-slate-700/50 text-slate-500' : ''}
                  ${canClick ? 'cursor-pointer' : 'cursor-default'}
                `}
                title={`${phase.label}: ${status}`}
              >
                {status === 'complete' ? (
                  <Check size={12} />
                ) : (
                  <Icon size={12} />
                )}
                <span className="hidden sm:inline">{phase.label}</span>
              </button>
              {index < phases.length - 1 && (
                <div className={`w-1 h-1 mx-0.5 rounded-full ${
                  status === 'complete' ? 'bg-slate-500' : 'bg-slate-700'
                }`} />
              )}
            </div>
          )
        })}
      </div>

      {/* Done state */}
      {ticket.status === 'done' && (
        <div className="mt-2 flex items-center justify-center gap-1 text-green-400 text-xs">
          <CheckCircle size={12} />
          Completed
        </div>
      )}
    </div>
  )
}
