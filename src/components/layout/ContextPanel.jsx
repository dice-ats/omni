import { useState } from 'react'
import { useTicketStore } from '../../stores/ticketStore'
import { useAgentStore } from '../../stores/agentStore'
import { X, AlertCircle, Check, CheckCircle, RotateCcw, ChevronDown, ChevronRight, Code, TestTube, Shield, Sparkles, GitMerge, GitPullRequest, FileCode, MessageSquare } from 'lucide-react'
import { devCodeSamples, qaTestResults, securityAnalysis } from '../../data/mockAgentContent'
import { aiPlans } from '../../data/mockTickets'

const statusColors = {
  queued: 'text-slate-400 bg-slate-400/10',
  decorating: 'text-purple-400 bg-purple-400/10',
  ready: 'text-blue-400 bg-blue-400/10',
  'in-progress': 'text-yellow-400 bg-yellow-400/10',
  review: 'text-orange-400 bg-orange-400/10',
  done: 'text-green-400 bg-green-400/10',
}

const agentConfig = {
  dev: { label: 'Development', icon: Code, color: 'bg-agent-dev', borderColor: 'border-agent-dev' },
  qa: { label: 'QA Testing', icon: TestTube, color: 'bg-agent-qa', borderColor: 'border-agent-qa' },
  security: { label: 'Security', icon: Shield, color: 'bg-agent-security', borderColor: 'border-agent-security' },
}

export default function ContextPanel() {
  const [expandedSections, setExpandedSections] = useState({ dev: true, qa: false, security: false })

  const selectedTicketId = useTicketStore((state) => state.selectedTicketId)
  const ticket = useTicketStore((state) =>
    state.tickets.find((t) => t.id === selectedTicketId)
  )
  const selectTicket = useTicketStore((state) => state.selectTicket)
  const updateTicketStatus = useTicketStore((state) => state.updateTicketStatus)
  const updateSubTicketStatus = useTicketStore((state) => state.updateSubTicketStatus)
  const updateSubTicketOutput = useTicketStore((state) => state.updateSubTicketOutput)
  const completeTicket = useTicketStore((state) => state.completeTicket)
  const rejectTicket = useTicketStore((state) => state.rejectTicket)
  const setAiPlan = useTicketStore((state) => state.setAiPlan)

  const agents = useAgentStore((state) => state.agents)
  const assignTicket = useAgentStore((state) => state.assignTicket)
  const completeWork = useAgentStore((state) => state.completeWork)

  const workingAgents = useAgentStore((state) =>
    state.agents.filter((a) => a.currentTicketId === selectedTicketId)
  )

  const toggleSection = (type) => {
    setExpandedSections(prev => ({ ...prev, [type]: !prev[type] }))
  }

  if (!ticket) {
    return (
      <aside className="w-96 bg-slate-800 border-l border-slate-700 p-4">
        <div className="h-full flex items-center justify-center text-slate-500">
          <div className="text-center">
            <AlertCircle size={48} className="mx-auto mb-3 opacity-50" />
            <p className="text-sm">Select a ticket to view details</p>
          </div>
        </div>
      </aside>
    )
  }

  // Action handlers
  const handleDecorate = () => {
    updateTicketStatus(ticket.id, 'decorating')
    // Set AI plans when starting decoration
    for (const agentType of ['dev', 'qa', 'security']) {
      if (aiPlans[ticket.id]?.[agentType]) {
        setAiPlan(ticket.id, agentType, aiPlans[ticket.id][agentType])
      }
      updateSubTicketStatus(ticket.id, agentType, 'decorated')
    }
  }

  const handleStartAgent = (agentType, autoProgress = false) => {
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
    // Complete the working agent
    const workingAgent = agents.find(a => a.currentTicketId === ticket.id && a.type === agentType)
    if (workingAgent) {
      completeWork(workingAgent.id)
    }

    // Mark sub-ticket as complete with output
    updateSubTicketStatus(ticket.id, agentType, 'complete')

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
      output += `Findings:\n${analysis.findings.map(f => `• [${f.severity}] ${f.title}`).join('\n')}\n\n`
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

    // Auto-progress to next agent
    if (agentType === 'dev') {
      setTimeout(() => handleStartAgent('qa', true), 500)
    } else if (agentType === 'qa') {
      setTimeout(() => handleStartAgent('security', true), 500)
    } else if (agentType === 'security') {
      // All agents done, move to review
      updateTicketStatus(ticket.id, 'review')
    }
  }

  const handleCompleteAgent = (agentType) => {
    handleCompleteAgentAuto(agentType)
  }

  const handleComplete = () => {
    completeTicket(ticket.id)
  }

  const handleReject = () => {
    rejectTicket(ticket.id)
  }

  // Get the next action based on current state
  const getNextAction = () => {
    const devStatus = ticket.subTickets.dev.status
    const qaStatus = ticket.subTickets.qa.status
    const securityStatus = ticket.subTickets.security.status

    if (ticket.status === 'queued') {
      return { type: 'decorate', label: 'Decorate', icon: Sparkles, color: 'bg-purple-500 hover:bg-purple-600' }
    }

    if (ticket.status === 'decorating') {
      // Only show Start Dev if not yet started
      if (devStatus === 'decorated') {
        return { type: 'start-dev', label: 'Start Dev', icon: Code, color: 'bg-agent-dev hover:bg-blue-600' }
      }
    }

    // While agents are working, show progress indicator
    if (ticket.status === 'in-progress') {
      if (devStatus === 'in-progress') {
        return { type: 'working', label: 'Dev Working...', icon: Code, color: 'bg-agent-dev/50', disabled: true }
      }
      if (qaStatus === 'in-progress') {
        return { type: 'working', label: 'QA Working...', icon: TestTube, color: 'bg-agent-qa/50', disabled: true }
      }
      if (securityStatus === 'in-progress') {
        return { type: 'working', label: 'Security Working...', icon: Shield, color: 'bg-agent-security/50', disabled: true }
      }
    }

    if (ticket.status === 'review') {
      return { type: 'review', label: 'Review', icon: CheckCircle, color: 'bg-green-500 hover:bg-green-600' }
    }

    return null
  }

  const handleNextAction = () => {
    const action = getNextAction()
    if (!action || action.disabled) return

    switch (action.type) {
      case 'decorate':
        handleDecorate()
        break
      case 'start-dev':
        handleStartAgent('dev')
        break
    }
  }

  const nextAction = getNextAction()

  // Get content for a sub-ticket section
  const getSubTicketContent = (type, subTicket) => {
    if (subTicket.output) {
      return { label: 'Agent Output', content: subTicket.output }
    }
    if (subTicket.aiPlan) {
      return { label: 'AI Plan', content: subTicket.aiPlan }
    }
    if (aiPlans[ticket.id]?.[type]) {
      return { label: 'AI Plan (Preview)', content: aiPlans[ticket.id][type] }
    }
    return null
  }

  return (
    <aside className="w-96 bg-slate-800 border-l border-slate-700 flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-slate-700">
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-xs font-mono text-slate-400">
                {ticket.id}
              </span>
              <span
                className={`px-2 py-0.5 rounded text-xs font-medium ${
                  statusColors[ticket.status]
                }`}
              >
                {ticket.status}
              </span>
            </div>
            <h2 className="text-sm font-medium text-white leading-tight">
              {ticket.title}
            </h2>
          </div>
          <button
            onClick={() => selectTicket(null)}
            className="p-1 text-slate-400 hover:text-white transition-colors"
          >
            <X size={16} />
          </button>
        </div>
      </div>

      {/* Actions */}
      <div className="p-4 border-b border-slate-700">
        <h3 className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-3">
          Actions
        </h3>

        {ticket.status === 'done' ? (
          <MergedPullRequest ticket={ticket} />
        ) : ticket.status === 'review' ? (
          <MockPullRequest ticket={ticket} onMerge={handleComplete} onReject={handleReject} />
        ) : nextAction ? (
          <button
            onClick={handleNextAction}
            disabled={nextAction.disabled}
            className={`w-full flex items-center justify-center gap-2 px-3 py-2.5 ${nextAction.color} text-white text-sm font-medium rounded-lg transition-colors ${nextAction.disabled ? 'cursor-not-allowed animate-pulse' : ''}`}
          >
            <nextAction.icon size={16} />
            {nextAction.label}
          </button>
        ) : null}

        {/* Progress indicator */}
        {ticket.status !== 'queued' && ticket.status !== 'done' && (
          <div className="mt-3 flex items-center gap-1">
            {['dev', 'qa', 'security'].map((type) => {
              const status = ticket.subTickets[type].status
              const config = agentConfig[type]
              return (
                <div
                  key={type}
                  className={`flex-1 h-1.5 rounded-full ${
                    status === 'complete'
                      ? config.color
                      : status === 'in-progress'
                      ? `${config.color}/50`
                      : 'bg-slate-700'
                  }`}
                  title={`${config.label}: ${status}`}
                />
              )
            })}
          </div>
        )}
      </div>

      {/* Details - Scrollable */}
      <div className="flex-1 overflow-auto p-4 space-y-4">
        {/* Description */}
        <div>
          <h3 className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-2">
            Description
          </h3>
          <p className="text-sm text-slate-300 leading-relaxed">
            {ticket.description}
          </p>
        </div>

        {/* Agent Sections - Collapsible */}
        <div>
          <h3 className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-2">
            Agent Details
          </h3>
          <div className="space-y-2">
            {Object.entries(ticket.subTickets).map(([type, subTicket]) => {
              const config = agentConfig[type]
              const Icon = config.icon
              const isExpanded = expandedSections[type]
              const content = getSubTicketContent(type, subTicket)
              const workingAgent = workingAgents.find(a => a.type === type)

              return (
                <div key={type} className={`border ${config.borderColor}/30 rounded-lg overflow-hidden`}>
                  {/* Header - Always visible */}
                  <button
                    onClick={() => toggleSection(type)}
                    className="w-full flex items-center justify-between p-3 bg-slate-700/30 hover:bg-slate-700/50 transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      <div className={`w-2 h-2 rounded-full ${config.color}`} />
                      <Icon size={14} className="text-slate-400" />
                      <span className="text-sm font-medium text-white">{config.label}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-xs px-2 py-0.5 rounded ${
                          subTicket.status === 'complete'
                            ? 'bg-green-400/10 text-green-400'
                            : subTicket.status === 'in-progress'
                            ? 'bg-yellow-400/10 text-yellow-400'
                            : subTicket.status === 'decorated'
                            ? 'bg-blue-400/10 text-blue-400'
                            : 'bg-slate-400/10 text-slate-400'
                        }`}
                      >
                        {subTicket.status}
                      </span>
                      {isExpanded ? <ChevronDown size={14} className="text-slate-400" /> : <ChevronRight size={14} className="text-slate-400" />}
                    </div>
                  </button>

                  {/* Content - Collapsible */}
                  {isExpanded && (
                    <div className="p-3 bg-slate-900/50 border-t border-slate-700/50">
                      {/* Progress bar if in-progress */}
                      {workingAgent && (
                        <div className="mb-3">
                          <div className="flex justify-between text-xs text-slate-400 mb-1">
                            <span>Progress</span>
                            <span>{workingAgent.progress}%</span>
                          </div>
                          <div className="h-1.5 bg-slate-700 rounded-full overflow-hidden">
                            <div
                              className={`h-full ${config.color} transition-all duration-300`}
                              style={{ width: `${workingAgent.progress}%` }}
                            />
                          </div>
                        </div>
                      )}

                      {/* Content */}
                      {content ? (
                        <div>
                          <div className="text-xs text-slate-500 mb-2">{content.label}</div>
                          <pre className="text-xs text-slate-300 whitespace-pre-wrap font-mono bg-slate-800/50 p-2 rounded max-h-48 overflow-auto">
                            {content.content}
                          </pre>
                        </div>
                      ) : (
                        <div className="text-xs text-slate-500 italic">
                          No content yet. Click Decorate to generate AI plans.
                        </div>
                      )}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </aside>
  )
}

// Mock Pull Request Component
function MockPullRequest({ ticket, onMerge, onReject }) {
  const prNumber = parseInt(ticket.id.replace(/\D/g, '')) + 100
  const branchName = ticket.id.toLowerCase().replace(/[^a-z0-9]/g, '-')

  const filesChanged = [
    { name: `src/components/${branchName}/index.jsx`, additions: 145, deletions: 12 },
    { name: `src/components/${branchName}/styles.css`, additions: 67, deletions: 0 },
    { name: `src/tests/${branchName}.test.js`, additions: 89, deletions: 5 },
  ]

  const totalAdditions = filesChanged.reduce((sum, f) => sum + f.additions, 0)
  const totalDeletions = filesChanged.reduce((sum, f) => sum + f.deletions, 0)

  return (
    <div className="space-y-3">
      {/* PR Header */}
      <div className="p-3 bg-slate-700/50 rounded-lg border border-slate-600">
        <div className="flex items-start gap-2 mb-2">
          <GitPullRequest size={16} className="text-green-400 mt-0.5" />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-green-400">Open</span>
              <span className="text-xs text-slate-500">#{prNumber}</span>
            </div>
            <p className="text-sm font-medium text-white truncate">{ticket.title}</p>
          </div>
        </div>

        <div className="flex items-center gap-3 text-xs text-slate-400">
          <span className="flex items-center gap-1">
            <Code size={12} />
            feature/{branchName}
          </span>
          <span>→</span>
          <span>main</span>
        </div>
      </div>

      {/* Files Changed */}
      <div className="p-3 bg-slate-700/30 rounded-lg">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-slate-400 flex items-center gap-1">
            <FileCode size={12} />
            {filesChanged.length} files changed
          </span>
          <div className="flex items-center gap-2 text-xs">
            <span className="text-green-400">+{totalAdditions}</span>
            <span className="text-red-400">-{totalDeletions}</span>
          </div>
        </div>
        <div className="space-y-1">
          {filesChanged.map((file) => (
            <div key={file.name} className="flex items-center justify-between text-xs">
              <span className="text-slate-300 truncate flex-1">{file.name}</span>
              <div className="flex items-center gap-1 ml-2">
                <span className="text-green-400">+{file.additions}</span>
                <span className="text-red-400">-{file.deletions}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Checks */}
      <div className="p-3 bg-slate-700/30 rounded-lg">
        <div className="text-xs text-slate-400 mb-2">All checks passed</div>
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs">
            <CheckCircle size={12} className="text-green-400" />
            <span className="text-slate-300">Build passed</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <CheckCircle size={12} className="text-green-400" />
            <span className="text-slate-300">Tests passed (24/24)</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <CheckCircle size={12} className="text-green-400" />
            <span className="text-slate-300">Security scan passed</span>
          </div>
        </div>
      </div>

      {/* Review Comment */}
      <div className="p-3 bg-slate-700/30 rounded-lg">
        <div className="flex items-center gap-2 text-xs text-slate-400 mb-2">
          <MessageSquare size={12} />
          AI Review
        </div>
        <p className="text-xs text-slate-300">
          Code looks good. All tests pass and security checks are clean. Ready to merge.
        </p>
      </div>

      {/* Actions */}
      <div className="flex gap-2">
        <button
          onClick={onMerge}
          className="flex-1 flex items-center justify-center gap-2 px-3 py-2.5 bg-green-600 hover:bg-green-700 text-white text-sm font-medium rounded-lg transition-colors"
        >
          <GitMerge size={16} />
          Merge PR
        </button>
        <button
          onClick={onReject}
          className="flex items-center justify-center gap-2 px-3 py-2.5 bg-orange-600 hover:bg-orange-700 text-white text-sm font-medium rounded-lg transition-colors"
          title="Request rework - sends ticket back through Dev, QA, Security"
        >
          <RotateCcw size={16} />
          Rework
        </button>
      </div>
    </div>
  )
}

// Merged Pull Request Component (for completed tickets)
function MergedPullRequest({ ticket }) {
  const prNumber = parseInt(ticket.id.replace(/\D/g, '')) + 100
  const branchName = ticket.id.toLowerCase().replace(/[^a-z0-9]/g, '-')

  const filesChanged = [
    { name: `src/components/${branchName}/index.jsx`, additions: 145, deletions: 12 },
    { name: `src/components/${branchName}/styles.css`, additions: 67, deletions: 0 },
    { name: `src/tests/${branchName}.test.js`, additions: 89, deletions: 5 },
  ]

  const totalAdditions = filesChanged.reduce((sum, f) => sum + f.additions, 0)
  const totalDeletions = filesChanged.reduce((sum, f) => sum + f.deletions, 0)

  return (
    <div className="space-y-3">
      {/* Merged PR Header */}
      <div className="p-3 bg-purple-500/10 rounded-lg border border-purple-500/30">
        <div className="flex items-start gap-2 mb-2">
          <GitMerge size={16} className="text-purple-400 mt-0.5" />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-purple-400">Merged</span>
              <span className="text-xs text-slate-500">#{prNumber}</span>
            </div>
            <p className="text-sm font-medium text-white truncate">{ticket.title}</p>
          </div>
        </div>

        <div className="flex items-center gap-3 text-xs text-slate-400">
          <span className="flex items-center gap-1">
            <Code size={12} />
            feature/{branchName}
          </span>
          <span>→</span>
          <span>main</span>
        </div>
      </div>

      {/* Merge Details */}
      <div className="p-3 bg-slate-700/30 rounded-lg">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-slate-400 flex items-center gap-1">
            <FileCode size={12} />
            {filesChanged.length} files changed
          </span>
          <div className="flex items-center gap-2 text-xs">
            <span className="text-green-400">+{totalAdditions}</span>
            <span className="text-red-400">-{totalDeletions}</span>
          </div>
        </div>
        <div className="space-y-1">
          {filesChanged.map((file) => (
            <div key={file.name} className="flex items-center justify-between text-xs">
              <span className="text-slate-300 truncate flex-1">{file.name}</span>
              <div className="flex items-center gap-1 ml-2">
                <span className="text-green-400">+{file.additions}</span>
                <span className="text-red-400">-{file.deletions}</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Commit Info */}
      <div className="p-3 bg-slate-700/30 rounded-lg">
        <div className="flex items-center gap-2 text-xs text-slate-400 mb-2">
          <CheckCircle size={12} className="text-green-400" />
          Merged to main
        </div>
        <div className="text-xs text-slate-500 space-y-1">
          <p>Commit: <span className="text-slate-400 font-mono">{branchName.slice(0, 7)}a3f2</span></p>
          <p>Merged by: <span className="text-slate-400">AI Agent</span></p>
          <p>Merged at: <span className="text-slate-400">{new Date().toLocaleDateString()}</span></p>
        </div>
      </div>

      {/* All Checks Passed */}
      <div className="p-3 bg-green-500/10 border border-green-500/30 rounded-lg">
        <div className="text-xs text-green-400 mb-2 font-medium">All checks passed</div>
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-xs">
            <CheckCircle size={12} className="text-green-400" />
            <span className="text-slate-300">Build passed</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <CheckCircle size={12} className="text-green-400" />
            <span className="text-slate-300">Tests passed (24/24)</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <CheckCircle size={12} className="text-green-400" />
            <span className="text-slate-300">Security scan passed</span>
          </div>
        </div>
      </div>
    </div>
  )
}
