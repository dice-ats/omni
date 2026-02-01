import { useState, useEffect } from 'react'
import { securityAnalysis } from '../../data/mockAgentContent'
import { Shield, AlertTriangle, CheckCircle, XCircle, Clock, AlertOctagon } from 'lucide-react'

const severityColors = {
  critical: { bg: 'bg-red-500/10', border: 'border-red-500/30', text: 'text-red-400' },
  high: { bg: 'bg-orange-500/10', border: 'border-orange-500/30', text: 'text-orange-400' },
  medium: { bg: 'bg-yellow-500/10', border: 'border-yellow-500/30', text: 'text-yellow-400' },
  low: { bg: 'bg-blue-500/10', border: 'border-blue-500/30', text: 'text-blue-400' },
}

const riskLevelColors = {
  high: 'text-red-400 bg-red-500/10',
  medium: 'text-yellow-400 bg-yellow-500/10',
  low: 'text-green-400 bg-green-500/10',
}

export default function SecurityAgentView({ agent, ticket }) {
  const [visibleFindings, setVisibleFindings] = useState(0)
  const [visibleChecklist, setVisibleChecklist] = useState(0)
  const analysis = ticket ? securityAnalysis[ticket.id] : null

  useEffect(() => {
    if (agent.status !== 'working' || !analysis) {
      setVisibleFindings(analysis?.findings?.length || 0)
      setVisibleChecklist(analysis?.checklist?.length || 0)
      return
    }

    // Simulate findings appearing one by one
    const findingsInterval = setInterval(() => {
      setVisibleFindings((prev) => {
        if (prev < analysis.findings.length) {
          return prev + 1
        }
        clearInterval(findingsInterval)
        return prev
      })
    }, 1200)

    // Simulate checklist appearing
    const checklistInterval = setInterval(() => {
      setVisibleChecklist((prev) => {
        if (prev < analysis.checklist.length) {
          return prev + 1
        }
        clearInterval(checklistInterval)
        return prev
      })
    }, 600)

    return () => {
      clearInterval(findingsInterval)
      clearInterval(checklistInterval)
    }
  }, [agent.status, analysis])

  if (!analysis) {
    return (
      <div className="h-full flex items-center justify-center text-slate-400">
        <div className="text-center">
          <Clock size={48} className="mx-auto mb-4 opacity-50" />
          <p>Waiting for security analysis...</p>
        </div>
      </div>
    )
  }

  const displayedFindings = analysis.findings.slice(0, visibleFindings)
  const displayedChecklist = analysis.checklist.slice(0, visibleChecklist)

  return (
    <div className="h-full flex">
      {/* Findings */}
      <div className="flex-1 overflow-auto p-4">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-sm font-medium text-white flex items-center gap-2">
            <Shield size={16} className="text-agent-security" />
            Security Findings
          </h3>
          <span className={`px-2 py-1 rounded text-xs font-medium ${riskLevelColors[analysis.riskLevel]}`}>
            {analysis.riskLevel.toUpperCase()} RISK
          </span>
        </div>

        <div className="space-y-3">
          {displayedFindings.map((finding, index) => {
            const colors = severityColors[finding.severity]
            return (
              <div
                key={index}
                className={`p-4 rounded-lg border ${colors.bg} ${colors.border}`}
              >
                <div className="flex items-start gap-3">
                  <AlertOctagon size={18} className={colors.text} />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h4 className="text-sm font-medium text-white">{finding.title}</h4>
                      <span className={`px-1.5 py-0.5 rounded text-xs ${colors.text} ${colors.bg}`}>
                        {finding.severity}
                      </span>
                    </div>
                    <p className="text-sm text-slate-400 mb-2">{finding.description}</p>
                    <div className="p-2 bg-slate-800/50 rounded">
                      <p className="text-xs text-slate-400 mb-1">Recommendation:</p>
                      <p className="text-xs text-white">{finding.recommendation}</p>
                    </div>
                    <div className="mt-2">
                      <span className={`text-xs ${
                        finding.status === 'acceptable' ? 'text-green-400' : 'text-yellow-400'
                      }`}>
                        Status: {finding.status === 'acceptable' ? 'Acceptable Risk' : 'Needs Fix'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )
          })}

          {agent.status === 'working' && visibleFindings < analysis.findings.length && (
            <div className="p-4 rounded-lg border border-slate-700 bg-slate-800/50 animate-pulse">
              <div className="flex items-center gap-2">
                <Clock size={14} className="text-slate-400" />
                <span className="text-sm text-slate-400">Analyzing security risks...</span>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Checklist Panel */}
      <div className="w-72 border-l border-slate-700 bg-slate-900/50 p-4">
        <h3 className="text-sm font-medium text-white mb-4 flex items-center gap-2">
          <CheckCircle size={16} className="text-agent-security" />
          Security Checklist
        </h3>

        <div className="space-y-2">
          {displayedChecklist.map((item, index) => (
            <div
              key={index}
              className={`p-2 rounded border ${
                item.passed
                  ? 'bg-green-500/5 border-green-500/20'
                  : 'bg-red-500/5 border-red-500/20'
              }`}
            >
              <div className="flex items-center gap-2">
                {item.passed ? (
                  <CheckCircle size={14} className="text-green-400" />
                ) : (
                  <XCircle size={14} className="text-red-400" />
                )}
                <span className="text-sm text-white">{item.item}</span>
              </div>
            </div>
          ))}

          {agent.status === 'working' && visibleChecklist < analysis.checklist.length && (
            <div className="p-2 rounded border border-slate-700 bg-slate-800/50 animate-pulse">
              <div className="flex items-center gap-2">
                <Clock size={14} className="text-slate-400" />
                <span className="text-sm text-slate-400">Checking...</span>
              </div>
            </div>
          )}
        </div>

        {/* Summary Stats */}
        <div className="mt-6 p-3 bg-slate-800 rounded-lg">
          <h4 className="text-xs font-medium text-slate-400 uppercase tracking-wider mb-3">
            Summary
          </h4>
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-400">Total Checks</span>
              <span className="text-sm font-mono text-white">{analysis.checklist.length}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-green-400">Passed</span>
              <span className="text-sm font-mono text-white">
                {analysis.checklist.filter((c) => c.passed).length}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-red-400">Failed</span>
              <span className="text-sm font-mono text-white">
                {analysis.checklist.filter((c) => !c.passed).length}
              </span>
            </div>
          </div>
        </div>

        {/* Risk Level */}
        <div className="mt-4 p-3 bg-slate-800 rounded-lg">
          <div className="flex items-center justify-between">
            <span className="text-sm text-slate-400">Overall Risk</span>
            <span className={`px-2 py-1 rounded text-sm font-medium ${riskLevelColors[analysis.riskLevel]}`}>
              {analysis.riskLevel.toUpperCase()}
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
